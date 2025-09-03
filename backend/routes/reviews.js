const express = require('express');
const router = express.Router();
const Review = require('../models/Review');
const Token = require('../models/Token');
const { validateReview } = require('../middleware/validation');

// GET /api/reviews/token/:tokenId - Get reviews for a specific token
router.get('/token/:tokenId', async (req, res) => {
    try {
        const { page = 1, limit = 10, sort = 'newest' } = req.query;
        const skip = (page - 1) * limit;
        
        // Validate token ID
        if (!req.params.tokenId.match(/^[0-9a-fA-F]{24}$/)) {
            return res.status(400).json({
                success: false,
                error: 'Invalid token ID format'
            });
        }
        
        // Check if token exists
        const token = await Token.findById(req.params.tokenId);
        if (!token) {
            return res.status(404).json({
                success: false,
                error: 'Token not found'
            });
        }
        
        // Build sort object
        let sortObj = {};
        switch (sort) {
            case 'newest':
                sortObj = { createdAt: -1 };
                break;
            case 'oldest':
                sortObj = { createdAt: 1 };
                break;
            case 'rating':
                sortObj = { rating: -1, createdAt: -1 };
                break;
            case 'helpful':
                sortObj = { helpfulCount: -1, createdAt: -1 };
                break;
            default:
                sortObj = { createdAt: -1 };
        }
        
        // Get reviews with pagination
        const reviews = await Review.find({
            tokenId: req.params.tokenId,
            status: 'approved'
        })
        .sort(sortObj)
        .skip(skip)
        .limit(parseInt(limit))
        .select('-__v');
        
        // Get total count
        const total = await Review.countDocuments({
            tokenId: req.params.tokenId,
            status: 'approved'
        });
        
        res.json({
            success: true,
            data: reviews,
            pagination: {
                page: parseInt(page),
                limit: parseInt(limit),
                total,
                pages: Math.ceil(total / limit),
                hasNext: page * limit < total,
                hasPrev: page > 1
            }
        });
        
    } catch (error) {
        console.error('Error fetching reviews:', error);
        res.status(500).json({
            success: false,
            error: 'Failed to fetch reviews',
            message: error.message
        });
    }
});

// POST /api/reviews - Create new review
router.post('/', validateReview, async (req, res) => {
    try {
        // Check if token exists
        const token = await Token.findById(req.body.tokenId);
        if (!token) {
            return res.status(404).json({
                success: false,
                error: 'Token not found'
            });
        }
        
        // Check if token is active
        if (token.status !== 'active') {
            return res.status(400).json({
                success: false,
                error: 'Cannot review inactive tokens'
            });
        }
        
        // Create new review
        const review = new Review({
            ...req.body,
            status: 'pending' // All new reviews start as pending
        });
        
        await review.save();
        
        res.status(201).json({
            success: true,
            message: 'Review submitted successfully and is pending approval',
            data: {
                id: review._id,
                tokenId: review.tokenId,
                rating: review.rating,
                status: review.status
            }
        });
        
    } catch (error) {
        console.error('Error creating review:', error);
        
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
            error: 'Failed to create review',
            message: error.message
        });
    }
});

// PUT /api/reviews/:id/helpful - Mark review as helpful
router.put('/:id/helpful', async (req, res) => {
    try {
        const review = await Review.findById(req.params.id);
        
        if (!review) {
            return res.status(404).json({
                success: false,
                error: 'Review not found'
            });
        }
        
        if (review.status !== 'approved') {
            return res.status(400).json({
                success: false,
                error: 'Cannot mark unapproved review as helpful'
            });
        }
        
        await review.markHelpful();
        
        res.json({
            success: true,
            message: 'Review marked as helpful',
            data: {
                helpfulCount: review.helpfulCount
            }
        });
        
    } catch (error) {
        console.error('Error marking review helpful:', error);
        res.status(500).json({
            success: false,
            error: 'Failed to mark review as helpful',
            message: error.message
        });
    }
});

// PUT /api/reviews/:id/report - Report a review
router.put('/:id/report', async (req, res) => {
    try {
        const review = await Review.findById(req.params.id);
        
        if (!review) {
            return res.status(404).json({
                success: false,
                error: 'Review not found'
            });
        }
        
        await review.report();
        
        res.json({
            success: true,
            message: 'Review reported successfully',
            data: {
                reportedCount: review.reportedCount
            }
        });
        
    } catch (error) {
        console.error('Error reporting review:', error);
        res.status(500).json({
            success: false,
            error: 'Failed to report review',
            message: error.message
        });
    }
});

// GET /api/reviews/stats/token/:tokenId - Get review statistics for a token
router.get('/stats/token/:tokenId', async (req, res) => {
    try {
        // Validate token ID
        if (!req.params.tokenId.match(/^[0-9a-fA-F]{24}$/)) {
            return res.status(400).json({
                success: false,
                error: 'Invalid token ID format'
            });
        }
        
        const stats = await Review.aggregate([
            {
                $match: {
                    tokenId: mongoose.Types.ObjectId(req.params.tokenId),
                    status: 'approved'
                }
            },
            {
                $group: {
                    _id: null,
                    totalReviews: { $sum: 1 },
                    avgRating: { $avg: '$rating' },
                    ratingDistribution: {
                        $push: '$rating'
                    },
                    totalHelpful: { $sum: '$helpfulCount' }
                }
            }
        ]);
        
        if (stats.length === 0) {
            return res.json({
                success: true,
                data: {
                    totalReviews: 0,
                    avgRating: 0,
                    ratingDistribution: {
                        1: 0, 2: 0, 3: 0, 4: 0, 5: 0
                    },
                    totalHelpful: 0
                }
            });
        }
        
        // Calculate rating distribution
        const ratingDistribution = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
        stats[0].ratingDistribution.forEach(rating => {
            ratingDistribution[rating]++;
        });
        
        res.json({
            success: true,
            data: {
                totalReviews: stats[0].totalReviews,
                avgRating: Math.round(stats[0].avgRating * 10) / 10,
                ratingDistribution,
                totalHelpful: stats[0].totalHelpful
            }
        });
        
    } catch (error) {
        console.error('Error fetching review stats:', error);
        res.status(500).json({
            success: false,
            error: 'Failed to fetch review statistics',
            message: error.message
        });
    }
});

module.exports = router;
