// Vercel Function для работы с отзывами
const mongoose = require('mongoose');

// Подключение к MongoDB Atlas (бесплатно)
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb+srv://username:password@cluster.mongodb.net/time-tokens?retryWrites=true&w=majority';

// Схема отзыва (упрощенная для Vercel)
const reviewSchema = new mongoose.Schema({
    tokenId: String,
    reviewerName: String,
    reviewerEmail: String,
    rating: { type: Number, min: 1, max: 5 },
    title: String,
    content: String,
    status: { type: String, default: 'pending' },
    helpfulCount: { type: Number, default: 0 },
    reportedCount: { type: Number, default: 0 },
    createdAt: { type: Date, default: Date.now }
});

let Review;
try {
    Review = mongoose.model('Review');
} catch {
    Review = mongoose.model('Review', reviewSchema);
}

// Подключение к базе данных
async function connectDB() {
    if (mongoose.connection.readyState >= 1) return;
    
    try {
        await mongoose.connect(MONGODB_URI, {
            useNewUrlParser: true,
            useUnifiedTopology: true,
        });
        console.log('✅ Connected to MongoDB');
    } catch (error) {
        console.error('❌ MongoDB connection error:', error);
        throw error;
    }
}

// GET - получить отзывы для токена
async function getReviews(req, res) {
    try {
        await connectDB();
        
        const { tokenId } = req.query;
        
        if (!tokenId) {
            return res.status(400).json({
                success: false,
                error: 'Token ID is required'
            });
        }
        
        const reviews = await Review.find({ 
            tokenId: tokenId, 
            status: 'approved' 
        })
        .sort({ createdAt: -1 })
        .limit(10);
        
        res.json({
            success: true,
            data: reviews,
            count: reviews.length
        });
    } catch (error) {
        console.error('Error fetching reviews:', error);
        res.status(500).json({
            success: false,
            error: 'Failed to fetch reviews'
        });
    }
}

// POST - добавить новый отзыв
async function createReview(req, res) {
    try {
        await connectDB();
        
        const reviewData = req.body;
        
        // Простая валидация
        if (!reviewData.tokenId || !reviewData.reviewerName || !reviewData.rating || !reviewData.content) {
            return res.status(400).json({
                success: false,
                error: 'Missing required fields'
            });
        }
        
        // Проверяем рейтинг
        if (reviewData.rating < 1 || reviewData.rating > 5) {
            return res.status(400).json({
                success: false,
                error: 'Rating must be between 1 and 5'
            });
        }
        
        const review = new Review({
            ...reviewData,
            status: 'pending',
            createdAt: new Date()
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
        res.status(500).json({
            success: false,
            error: 'Failed to create review'
        });
    }
}

// PUT - отметить отзыв как полезный
async function markHelpful(req, res) {
    try {
        await connectDB();
        
        const { id } = req.query;
        
        if (!id) {
            return res.status(400).json({
                success: false,
                error: 'Review ID is required'
            });
        }
        
        const review = await Review.findById(id);
        
        if (!review) {
            return res.status(404).json({
                success: false,
                error: 'Review not found'
            });
        }
        
        review.helpfulCount += 1;
        await review.save();
        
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
            error: 'Failed to mark review as helpful'
        });
    }
}

// Основной обработчик
export default async function handler(req, res) {
    // CORS headers
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
    
    if (req.method === 'OPTIONS') {
        res.status(200).end();
        return;
    }
    
    switch (req.method) {
        case 'GET':
            return getReviews(req, res);
        case 'POST':
            return createReview(req, res);
        case 'PUT':
            return markHelpful(req, res);
        default:
            res.setHeader('Allow', ['GET', 'POST', 'PUT']);
            res.status(405).end(`Method ${req.method} Not Allowed`);
    }
}
