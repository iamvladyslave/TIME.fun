const mongoose = require('mongoose');

const reviewSchema = new mongoose.Schema({
    // Token reference
    tokenId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Token',
        required: [true, 'Token ID is required']
    },
    
    // Reviewer info
    reviewerName: {
        type: String,
        required: [true, 'Reviewer name is required'],
        trim: true,
        maxlength: [50, 'Reviewer name cannot exceed 50 characters']
    },
    reviewerEmail: {
        type: String,
        trim: true,
        lowercase: true,
        validate: {
            validator: function(v) {
                if (!v) return true; // Optional
                return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
            },
            message: 'Invalid email format'
        }
    },
    
    // Review content
    rating: {
        type: Number,
        required: [true, 'Rating is required'],
        min: [1, 'Rating must be at least 1'],
        max: [5, 'Rating cannot exceed 5']
    },
    title: {
        type: String,
        trim: true,
        maxlength: [100, 'Review title cannot exceed 100 characters']
    },
    content: {
        type: String,
        required: [true, 'Review content is required'],
        trim: true,
        maxlength: [1000, 'Review content cannot exceed 1000 characters']
    },
    
    // Status and moderation
    status: {
        type: String,
        enum: ['pending', 'approved', 'rejected'],
        default: 'pending'
    },
    moderatedBy: {
        type: String
    },
    moderatedAt: {
        type: Date
    },
    moderationNote: {
        type: String,
        trim: true
    },
    
    // Metadata
    helpfulCount: {
        type: Number,
        default: 0,
        min: [0, 'Helpful count cannot be negative']
    },
    reportedCount: {
        type: Number,
        default: 0,
        min: [0, 'Reported count cannot be negative']
    },
    isVerified: {
        type: Boolean,
        default: false
    }
}, {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true }
});

// Indexes
reviewSchema.index({ tokenId: 1, createdAt: -1 });
reviewSchema.index({ status: 1 });
reviewSchema.index({ rating: -1 });

// Virtual for review age
reviewSchema.virtual('age').get(function() {
    const now = new Date();
    const diffTime = Math.abs(now - this.createdAt);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays === 1) return '1 day ago';
    if (diffDays < 7) return `${diffDays} days ago`;
    if (diffDays < 30) return `${Math.floor(diffDays / 7)} weeks ago`;
    if (diffDays < 365) return `${Math.floor(diffDays / 30)} months ago`;
    return `${Math.floor(diffDays / 365)} years ago`;
});

// Pre-save middleware to update token rating
reviewSchema.pre('save', async function(next) {
    if (this.isNew || this.isModified('rating') || this.isModified('status')) {
        try {
            const Token = mongoose.model('Token');
            const token = await Token.findById(this.tokenId);
            
            if (token) {
                // Get all approved reviews for this token
                const approvedReviews = await mongoose.model('Review').find({
                    tokenId: this.tokenId,
                    status: 'approved'
                });
                
                if (approvedReviews.length > 0) {
                    const totalRating = approvedReviews.reduce((sum, review) => sum + review.rating, 0);
                    const averageRating = totalRating / approvedReviews.length;
                    
                    await token.updateRating(averageRating, approvedReviews.length);
                }
            }
        } catch (error) {
            console.error('Error updating token rating:', error);
        }
    }
    next();
});

// Static method to find approved reviews for a token
reviewSchema.statics.findApprovedByToken = function(tokenId) {
    return this.find({ 
        tokenId: tokenId, 
        status: 'approved' 
    }).sort({ createdAt: -1 });
};

// Instance method to mark as helpful
reviewSchema.methods.markHelpful = function() {
    this.helpfulCount += 1;
    return this.save();
};

// Instance method to report
reviewSchema.methods.report = function() {
    this.reportedCount += 1;
    return this.save();
};

module.exports = mongoose.model('Review', reviewSchema);
