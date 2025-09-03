const mongoose = require('mongoose');
const Token = require('../models/Token');
const Review = require('../models/Review');
require('dotenv').config();

// MongoDB connection
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/time-tokens', {
    useNewUrlParser: true,
    useUnifiedTopology: true,
})
.then(() => console.log('✅ Connected to MongoDB'))
.catch(err => console.error('❌ MongoDB connection error:', err));

// Sample tokens data
const sampleTokens = [
    {
        name: "TIME Token",
        symbol: "TIME",
        description: "The future of time-based tokens on Solana blockchain. Revolutionary concept combining time mechanics with DeFi.",
        contractAddress: "7xKXtg2CW87d97TXJSDpbD5jBkheTqA83TZRuJosgAsU",
        network: "Solana",
        logoUrl: "https://example.com/time-logo.png",
        website: "https://time.fun",
        twitter: "https://twitter.com/time_token",
        telegram: "https://t.me/time_community",
        instagram: "https://instagram.com/time_token",
        chartLink: "https://dexscreener.com/solana/time",
        rating: 5.0,
        reviewCount: 127,
        status: "active",
        submittedBy: "TIME Team",
        tags: ["DeFi", "Time", "Solana", "Innovation"]
    },
    {
        name: "DiamondHands",
        symbol: "DIAMOND",
        description: "Community-driven Solana token focused on long-term value creation and diamond hand mentality.",
        contractAddress: "9WzDXwBbmkg8ZTbNMqUxvQRAyrZzDsGYdLVL9zYtAWWM",
        network: "Solana",
        logoUrl: "https://example.com/diamond-logo.png",
        website: "https://diamondhands.fun",
        twitter: "https://twitter.com/diamond_hands",
        telegram: "https://t.me/diamond_hands",
        instagram: "https://instagram.com/diamond_hands",
        chartLink: "https://dexscreener.com/solana/diamond",
        rating: 5.0,
        reviewCount: 89,
        status: "active",
        submittedBy: "Diamond Community",
        tags: ["Community", "Long-term", "Solana", "Diamond"]
    },
    {
        name: "FireToken",
        symbol: "FIRE",
        description: "High-yield farming Solana token with revolutionary burn mechanics and incredible staking rewards.",
        contractAddress: "EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v",
        network: "Solana",
        logoUrl: "https://example.com/fire-logo.png",
        website: "https://firetoken.fun",
        twitter: "https://twitter.com/fire_token",
        telegram: "https://t.me/fire_token",
        instagram: "https://instagram.com/fire_token",
        chartLink: "https://dexscreener.com/solana/fire",
        rating: 5.0,
        reviewCount: 203,
        status: "active",
        submittedBy: "Fire Team",
        tags: ["Yield Farming", "Staking", "Solana", "Burn"]
    }
];

// Sample reviews data
const sampleReviews = [
    {
        reviewerName: "John Doe",
        reviewerEmail: "john@example.com",
        rating: 5,
        title: "Amazing Token!",
        content: "MoonToken is absolutely amazing! The staking rewards are incredible and the community is super active. Highly recommended!",
        status: "approved",
        helpfulCount: 15,
        reportedCount: 0,
        isVerified: true
    },
    {
        reviewerName: "Alice Smith",
        reviewerEmail: "alice@example.com",
        rating: 5,
        title: "Best Investment",
        content: "DiamondHands has been my best investment this year. The team is transparent and tokenomics are solid!",
        status: "approved",
        helpfulCount: 23,
        reportedCount: 0,
        isVerified: true
    },
    {
        reviewerName: "Mike Johnson",
        reviewerEmail: "mike@example.com",
        rating: 5,
        title: "Incredible Yields",
        content: "Incredible yields! The burn mechanism is genius and keeps the price stable.",
        status: "approved",
        helpfulCount: 31,
        reportedCount: 0,
        isVerified: true
    }
];

// Initialize database
async function initializeDatabase() {
    try {
        console.log('🗑️  Clearing existing data...');
        await Token.deleteMany({});
        await Review.deleteMany({});
        
        console.log('📝 Creating sample tokens...');
        const createdTokens = await Token.insertMany(sampleTokens);
        console.log(`✅ Created ${createdTokens.length} tokens`);
        
        console.log('💬 Creating sample reviews...');
        for (let i = 0; i < createdTokens.length; i++) {
            const token = createdTokens[i];
            const reviewData = {
                ...sampleReviews[i],
                tokenId: token._id
            };
            
            const review = new Review(reviewData);
            await review.save();
        }
        console.log(`✅ Created ${createdTokens.length} reviews`);
        
        console.log('📊 Updating token statistics...');
        for (const token of createdTokens) {
            const reviews = await Review.find({ tokenId: token._id, status: 'approved' });
            if (reviews.length > 0) {
                const totalRating = reviews.reduce((sum, review) => sum + review.rating, 0);
                const averageRating = totalRating / reviews.length;
                
                await Token.findByIdAndUpdate(token._id, {
                    rating: averageRating,
                    reviewCount: reviews.length
                });
            }
        }
        
        console.log('🎉 Database initialization completed successfully!');
        console.log('\n📋 Sample data summary:');
        console.log(`   Tokens: ${createdTokens.length}`);
        console.log(`   Reviews: ${createdTokens.length}`);
        console.log(`   Networks: Solana`);
        
        // Display created tokens
        console.log('\n🚀 Created tokens:');
        createdTokens.forEach(token => {
            console.log(`   • ${token.symbol} (${token.name}) - Rating: ${token.rating}/5 (${token.reviewCount} reviews)`);
        });
        
    } catch (error) {
        console.error('❌ Error initializing database:', error);
    } finally {
        mongoose.connection.close();
        console.log('🔌 Database connection closed');
    }
}

// Run initialization
if (require.main === module) {
    initializeDatabase();
}

module.exports = { initializeDatabase };
