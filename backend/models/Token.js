const mongoose = require('mongoose');

const tokenSchema = new mongoose.Schema({
    // Basic token info
    name: {
        type: String,
        required: [true, 'Token name is required'],
        trim: true,
        maxlength: [100, 'Token name cannot exceed 100 characters']
    },
    symbol: {
        type: String,
        required: [true, 'Token symbol is required'],
        trim: true,
        uppercase: true,
        maxlength: [10, 'Token symbol cannot exceed 10 characters']
    },
    description: {
        type: String,
        required: [true, 'Token description is required'],
        trim: true,
        maxlength: [1000, 'Description cannot exceed 1000 characters']
    },
    
    // Blockchain info
    contractAddress: {
        type: String,
        required: [true, 'Contract address is required'],
        trim: true,
        unique: true,
        validate: {
            validator: function(v) {
                // Basic validation for Solana addresses (base58, 32-44 chars)
                return /^[1-9A-HJ-NP-Za-km-z]{32,44}$/.test(v);
            },
            message: 'Invalid Solana contract address format'
        }
    },
    network: {
        type: String,
        required: [true, 'Network is required'],
        enum: ['Solana', 'Ethereum', 'Binance Smart Chain', 'Polygon'],
        default: 'Solana'
    },
    
    // Media and links
    logoUrl: {
        type: String,
        trim: true,
        validate: {
            validator: function(v) {
                if (!v) return true; // Optional
                return /^https?:\/\/.+/.test(v);
            },
            message: 'Logo URL must be a valid HTTP/HTTPS URL'
        }
    },
    website: {
        type: String,
        trim: true,
        validate: {
            validator: function(v) {
                if (!v) return true; // Optional
                return /^https?:\/\/.+/.test(v);
            },
            message: 'Website URL must be a valid HTTP/HTTPS URL'
        }
    },
    twitter: {
        type: String,
        trim: true,
        validate: {
            validator: function(v) {
                if (!v) return true; // Optional
                return /^https?:\/\/(www\.)?twitter\.com\/.+/.test(v);
            },
            message: 'Twitter URL must be a valid Twitter profile URL'
        }
    },
    telegram: {
        type: String,
        trim: true,
        validate: {
            validator: function(v) {
                if (!v) return true; // Optional
                return /^https?:\/\/t\.me\/.+/.test(v);
            },
            message: 'Telegram URL must be a valid Telegram channel/group URL'
        }
    },
    instagram: {
        type: String,
        trim: true,
        validate: {
            validator: function(v) {
                if (!v) return true; // Optional
                return /^https?:\/\/(www\.)?instagram\.com\/.+/.test(v);
            },
            message: 'Instagram URL must be a valid Instagram profile URL'
        }
    },
    chartLink: {
        type: String,
        trim: true,
        validate: {
            validator: function(v) {
                if (!v) return true; // Optional
                return /^https?:\/\/.+/.test(v);
            },
            message: 'Chart link must be a valid HTTP/HTTPS URL'
        }
    },
    
    // Statistics
    rating: {
        type: Number,
        default: 0,
        min: [0, 'Rating cannot be negative'],
        max: [5, 'Rating cannot exceed 5']
    },
    reviewCount: {
        type: Number,
        default: 0,
        min: [0, 'Review count cannot be negative']
    },
    
    // Status and metadata
    status: {
        type: String,
        enum: ['pending', 'active', 'rejected', 'suspended'],
        default: 'pending'
    },
    submittedBy: {
        type: String,
        required: [true, 'Submitter information is required'],
        trim: true
    },
    submittedAt: {
        type: Date,
        default: Date.now
    },
    approvedAt: {
        type: Date
    },
    approvedBy: {
        type: String
    },
    
    // Additional metadata
    tags: [{
        type: String,
        trim: true,
        maxlength: [20, 'Tag cannot exceed 20 characters']
    }],
    marketCap: {
        type: Number,
        min: [0, 'Market cap cannot be negative']
    },
    price: {
        type: Number,
        min: [0, 'Price cannot be negative']
    },
    volume24h: {
        type: Number,
        min: [0, '24h volume cannot be negative']
    }
}, {
    timestamps: true, // Adds createdAt and updatedAt
    toJSON: { virtuals: true },
    toObject: { virtuals: true }
});

// Indexes for better performance
tokenSchema.index({ contractAddress: 1 });
tokenSchema.index({ network: 1 });
tokenSchema.index({ status: 1 });
tokenSchema.index({ rating: -1 });
tokenSchema.index({ createdAt: -1 });

// Virtual for average rating display
tokenSchema.virtual('ratingDisplay').get(function() {
    return this.rating.toFixed(1);
});

// Pre-save middleware to ensure symbol is uppercase
tokenSchema.pre('save', function(next) {
    if (this.symbol) {
        this.symbol = this.symbol.toUpperCase();
    }
    next();
});

// Static method to find active tokens
tokenSchema.statics.findActive = function() {
    return this.find({ status: 'active' }).sort({ rating: -1, createdAt: -1 });
};

// Instance method to update rating
tokenSchema.methods.updateRating = function(newRating, reviewCount) {
    this.rating = newRating;
    this.reviewCount = reviewCount;
    return this.save();
};

module.exports = mongoose.model('Token', tokenSchema);
