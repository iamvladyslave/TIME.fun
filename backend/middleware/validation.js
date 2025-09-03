const { body, validationResult } = require('express-validator');

// Validation middleware
const validate = (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({
            error: 'Validation failed',
            details: errors.array().map(err => ({
                field: err.path,
                message: err.msg,
                value: err.value
            }))
        });
    }
    next();
};

// Token validation rules
const validateToken = [
    body('name')
        .trim()
        .isLength({ min: 1, max: 100 })
        .withMessage('Token name must be between 1 and 100 characters'),
    
    body('symbol')
        .trim()
        .isLength({ min: 1, max: 10 })
        .withMessage('Token symbol must be between 1 and 10 characters')
        .matches(/^[A-Z0-9]+$/)
        .withMessage('Token symbol must contain only uppercase letters and numbers'),
    
    body('description')
        .trim()
        .isLength({ min: 10, max: 1000 })
        .withMessage('Description must be between 10 and 1000 characters'),
    
    body('contractAddress')
        .trim()
        .isLength({ min: 32, max: 44 })
        .withMessage('Contract address must be between 32 and 44 characters')
        .matches(/^[1-9A-HJ-NP-Za-km-z]+$/)
        .withMessage('Invalid contract address format'),
    
    body('network')
        .isIn(['Solana', 'Ethereum', 'Binance Smart Chain', 'Polygon'])
        .withMessage('Invalid network selection'),
    
    body('logoUrl')
        .optional()
        .isURL()
        .withMessage('Logo URL must be a valid URL'),
    
    body('website')
        .optional()
        .isURL()
        .withMessage('Website URL must be a valid URL'),
    
    body('twitter')
        .optional()
        .matches(/^https?:\/\/(www\.)?twitter\.com\/.+/)
        .withMessage('Twitter URL must be a valid Twitter profile URL'),
    
    body('telegram')
        .optional()
        .matches(/^https?:\/\/t\.me\/.+/)
        .withMessage('Telegram URL must be a valid Telegram channel/group URL'),
    
    body('instagram')
        .optional()
        .matches(/^https?:\/\/(www\.)?instagram\.com\/.+/)
        .withMessage('Instagram URL must be a valid Instagram profile URL'),
    
    body('chartLink')
        .optional()
        .isURL()
        .withMessage('Chart link must be a valid URL'),
    
    body('submittedBy')
        .trim()
        .isLength({ min: 1, max: 100 })
        .withMessage('Submitter information is required and must be between 1 and 100 characters'),
    
    validate
];

// Review validation rules
const validateReview = [
    body('tokenId')
        .isMongoId()
        .withMessage('Invalid token ID'),
    
    body('reviewerName')
        .trim()
        .isLength({ min: 1, max: 50 })
        .withMessage('Reviewer name must be between 1 and 50 characters'),
    
    body('reviewerEmail')
        .optional()
        .isEmail()
        .withMessage('Invalid email format'),
    
    body('rating')
        .isInt({ min: 1, max: 5 })
        .withMessage('Rating must be between 1 and 5'),
    
    body('title')
        .optional()
        .trim()
        .isLength({ min: 1, max: 100 })
        .withMessage('Review title must be between 1 and 100 characters'),
    
    body('content')
        .trim()
        .isLength({ min: 10, max: 1000 })
        .withMessage('Review content must be between 10 and 1000 characters'),
    
    validate
];

// Update token validation (partial)
const validateTokenUpdate = [
    body('name')
        .optional()
        .trim()
        .isLength({ min: 1, max: 100 })
        .withMessage('Token name must be between 1 and 100 characters'),
    
    body('symbol')
        .optional()
        .trim()
        .isLength({ min: 1, max: 10 })
        .withMessage('Token symbol must be between 1 and 10 characters')
        .matches(/^[A-Z0-9]+$/)
        .withMessage('Token symbol must contain only uppercase letters and numbers'),
    
    body('description')
        .optional()
        .trim()
        .isLength({ min: 10, max: 1000 })
        .withMessage('Description must be between 10 and 1000 characters'),
    
    body('status')
        .optional()
        .isIn(['pending', 'active', 'rejected', 'suspended'])
        .withMessage('Invalid status'),
    
    validate
];

// Search validation
const validateSearch = [
    body('query')
        .optional()
        .trim()
        .isLength({ min: 1, max: 100 })
        .withMessage('Search query must be between 1 and 100 characters'),
    
    body('network')
        .optional()
        .isIn(['Solana', 'Ethereum', 'Binance Smart Chain', 'Polygon'])
        .withMessage('Invalid network selection'),
    
    body('status')
        .optional()
        .isIn(['pending', 'active', 'rejected', 'suspended'])
        .withMessage('Invalid status selection'),
    
    body('minRating')
        .optional()
        .isFloat({ min: 0, max: 5 })
        .withMessage('Minimum rating must be between 0 and 5'),
    
    body('maxRating')
        .optional()
        .isFloat({ min: 0, max: 5 })
        .withMessage('Maximum rating must be between 0 and 5'),
    
    validate
];

module.exports = {
    validateToken,
    validateReview,
    validateTokenUpdate,
    validateSearch,
    validate
};
