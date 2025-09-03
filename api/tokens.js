// Vercel Function для работы с токенами
const mongoose = require('mongoose');

// Подключение к MongoDB Atlas (бесплатно)
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb+srv://username:password@cluster.mongodb.net/time-tokens?retryWrites=true&w=majority';

// Схема токена (упрощенная для Vercel)
const tokenSchema = new mongoose.Schema({
    name: String,
    symbol: String,
    description: String,
    contractAddress: String,
    network: String,
    logoUrl: String,
    website: String,
    twitter: String,
    telegram: String,
    instagram: String,
    chartLink: String,
    rating: { type: Number, default: 0 },
    reviewCount: { type: Number, default: 0 },
    status: { type: String, default: 'pending' },
    submittedBy: String,
    submittedAt: { type: Date, default: Date.now }
});

let Token;
try {
    Token = mongoose.model('Token');
} catch {
    Token = mongoose.model('Token', tokenSchema);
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

// GET - получить все токены
async function getTokens(req, res) {
    try {
        await connectDB();
        
        const tokens = await Token.find({ status: 'active' })
            .sort({ rating: -1, createdAt: -1 })
            .limit(10);
        
        res.json({
            success: true,
            data: tokens,
            count: tokens.length
        });
    } catch (error) {
        console.error('Error fetching tokens:', error);
        res.status(500).json({
            success: false,
            error: 'Failed to fetch tokens'
        });
    }
}

// POST - добавить новый токен
async function createToken(req, res) {
    try {
        await connectDB();
        
        const tokenData = req.body;
        
        // Простая валидация
        if (!tokenData.name || !tokenData.symbol || !tokenData.contractAddress) {
            return res.status(400).json({
                success: false,
                error: 'Missing required fields'
            });
        }
        
        // Проверяем, не существует ли уже токен с таким адресом
        const existingToken = await Token.findOne({ 
            contractAddress: tokenData.contractAddress 
        });
        
        if (existingToken) {
            return res.status(400).json({
                success: false,
                error: 'Token with this contract address already exists'
            });
        }
        
        const token = new Token({
            ...tokenData,
            status: 'pending',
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
        res.status(500).json({
            success: false,
            error: 'Failed to create token'
        });
    }
}

// Основной обработчик
export default async function handler(req, res) {
    // CORS headers
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
    
    if (req.method === 'OPTIONS') {
        res.status(200).end();
        return;
    }
    
    switch (req.method) {
        case 'GET':
            return getTokens(req, res);
        case 'POST':
            return createToken(req, res);
        default:
            res.setHeader('Allow', ['GET', 'POST']);
            res.status(405).end(`Method ${req.method} Not Allowed`);
    }
}
