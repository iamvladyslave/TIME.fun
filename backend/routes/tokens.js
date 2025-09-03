const express = require('express');
const router = express.Router();
const Token = require('../models/Token');
const Review = require('../models/Review');
const { validateToken, validateTokenUpdate, validateSearch } = require('../middleware/validation');

// GET /api/tokens - Get all active tokens with pagination
router.get('/', async (req, res) => {
    try {
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 10;
        const skip = (page - 1) * limit;
        
        // Build filter
        const filter = { status: 'active' };
        
        if (req.query.network) {
            filter.network = req.query.network;
        }
        
        if (req.query.minRating) {
            filter.rating = { $gte: parseFloat(req.query.minRating) };
        }
        
        if (req.query.maxRating) {
            if (filter.rating) {
                filter.rating.$lte = parseFloat(req.query.maxRating);
            } else {
                filter.rating = { $lte: parseFloat(req.query.maxRating) };
            }
        }
        
        // Search query
        if (req.query.search) {
            const searchRegex = new RegExp(req.query.search, 'i');
            filter.$or = [
                { name: searchRegex },
                { symbol: searchRegex },
                { description: searchRegex }
            ];
        }
        
        // Get tokens with pagination
        const tokens = await Token.find(filter)
            .sort({ rating: -1, createdAt: -1 })
            .skip(skip)
            .limit(limit)
            .select('-__v');
        
        // Get total count for pagination
        const total = await Token.countDocuments(filter);
        
        // Get reviews for each token
        const tokensWithReviews = await Promise.all(
            tokens.map(async (token) => {
                const reviews = await Review.findApprovedByToken(token._id).limit(3);
                return {
                    ...token.toObject(),
                    recentReviews: reviews
                };
            })
        );
        
        res.json({
            success: true,
            data: tokensWithReviews,
            pagination: {
                page,
                limit,
                total,
                pages: Math.ceil(total / limit),
                hasNext: page * limit < total,
                hasPrev: page > 1
            }
        });
        
    } catch (error) {
        console.error('Error fetching tokens:', error);
        res.status(500).json({
            success: false,
            error: 'Failed to fetch tokens',
            message: error.message
        });
    }
});

// GET /api/tokens/:id - Get specific token by ID
router.get('/:id', async (req, res) => {
    try {
        const token = await Token.findById(req.params.id);
        
        if (!token) {
            return res.status(404).json({
                success: false,
                error: 'Token not found'
            });
        }
        
        // Get reviews for this token
        const reviews = await Review.findApprovedByToken(token._id);
        
        res.json({
            success: true,
            data: {
                ...token.toObject(),
                reviews
            }
        });
        
    } catch (error) {
        console.error('Error fetching token:', error);
        res.status(500).json({
            success: false,
            error: 'Failed to fetch token',
            message: error.message
        });
    }
});

// POST /api/tokens - Create new token
router.post('/', validateToken, async (req, res) => {
    try {
        // Check if contract address already exists
        const existingToken = await Token.findOne({ 
            contractAddress: req.body.contractAddress 
        });
        
        if (existingToken) {
            return res.status(400).json({
                success: false,
                error: 'Token with this contract address already exists'
            });
        }
        
        // Create new token
        const token = new Token({
            ...req.body,
            status: 'pending', // All new tokens start as pending
            submittedAt: new Date()
        });
        
        await token.save();
        
        res.status(201).json({
            success: true,
            message: 'Token submitted successfully and is pending approval',
            data: {
                id: token._id,
                name: token.name,
                symbol: token.symbol,
                status: token.status
            }
        });
        
    } catch (error) {
        console.error('Error creating token:', error);
        
        if (error.name === 'ValidationError') {
            return res.status(400).json({
                success: false,
                error: 'Validation failed',
                details: Object.values(error.errors).map(err => ({
                    field: err.path,
                    message: err.message
                }))
            });
        }
        
        res.status(500).json({
            success: false,
            error: 'Failed to create token',
            message: error.message
        });
    }
});

// PUT /api/tokens/:id - Update token
router.put('/:id', validateTokenUpdate, async (req, res) => {
    try {
        const token = await Token.findById(req.params.id);
        
        if (!token) {
            return res.status(404).json({
                success: false,
                error: 'Token not found'
            });
        }
        
        // Update token
        Object.keys(req.body).forEach(key => {
            if (req.body[key] !== undefined) {
                token[key] = req.body[key];
            }
        });
        
        await token.save();
        
        res.json({
            success: true,
            message: 'Token updated successfully',
            data: token
        });
        
    } catch (error) {
        console.error('Error updating token:', error);
        res.status(500).json({
            success: false,
            error: 'Failed to update token',
            message: error.message
        });
    }
});

// DELETE /api/tokens/:id - Delete token (soft delete)
router.delete('/:id', async (req, res) => {
    try {
        const token = await Token.findById(req.params.id);
        
        if (!token) {
            return res.status(404).json({
                success: false,
                error: 'Token not found'
            });
        }
        
        // Soft delete - change status to suspended
        token.status = 'suspended';
        await token.save();
        
        res.json({
            success: true,
            message: 'Token suspended successfully'
        });
        
    } catch (error) {
        console.error('Error deleting token:', error);
        res.status(500).json({
            success: false,
            error: 'Failed to delete token',
            message: error.message
        });
    }
});

// GET /api/tokens/stats/overview - Get platform statistics
router.get('/stats/overview', async (req, res) => {
    try {
        const stats = await Token.aggregate([
            {
                $group: {
                    _id: null,
                    totalTokens: { $sum: 1 },
                    activeTokens: { $sum: { $cond: [{ $eq: ['$status', 'active'] }, 1, 0] } },
                    pendingTokens: { $sum: { $cond: [{ $eq: ['$status', 'pending'] }, 1, 0] } },
                    avgRating: { $avg: '$rating' },
                    totalReviews: { $sum: '$reviewCount' }
                }
            }
        ]);
        
        const networkStats = await Token.aggregate([
            { $match: { status: 'active' } },
            {
                $group: {
                    _id: '$network',
                    count: { $sum: 1 },
                    avgRating: { $avg: '$rating' }
                }
            },
            { $sort: { count: -1 } }
        ]);
        
        res.json({
            success: true,
            data: {
                overview: stats[0] || {
                    totalTokens: 0,
                    activeTokens: 0,
                    pendingTokens: 0,
                    avgRating: 0,
                    totalReviews: 0
                },
                networks: networkStats
            }
        });
        
    } catch (error) {
        console.error('Error fetching stats:', error);
        res.status(500).json({
            success: false,
            error: 'Failed to fetch statistics',
            message: error.message
        });
    }
});

module.exports = router;
