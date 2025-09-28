# TIME Token Backend

Backend API for the TIME.FUN crypto token showcase platform

## 🚀 Features

- **Token Management**: Adding, editing, deleting tokens
- **Review System**: Users can leave reviews and ratings
- **Data Validation**: Checking correctness of incoming data
- **Moderation**: System for approving tokens and reviews
- **Search and Filtering**: Search by name, symbol, network
- **Statistics**: Analytics for tokens and reviews

## 🛠 Technologies

- **Node.js** + **Express.js** - web server
- **MongoDB** + **Mongoose** - database
- **JWT** - authentication
- **Express Validator** - data validation
- **Helmet** - security
- **Rate Limiting** - DDoS protection

## 📁 Project Structure

```
backend/
├── models/          # Mongoose models
│   ├── Token.js     # Token model
│   └── Review.js    # Review model
├── routes/          # Express routes
│   ├── tokens.js    # API for tokens
│   └── reviews.js   # API for reviews
├── middleware/      # Middleware functions
│   └── validation.js # Data validation
├── index.js         # Main server file
├── package.json     # Dependencies
└── README.md        # Documentation
```

## 🚀 Installation and Setup

### 1. Install dependencies
```bash
cd backend
npm install
```

### 2. Configure environment variables
Create `.env` file based on `.env.example`:
```bash
cp .env.example .env
```

Configure variables:
```env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/time-tokens
FRONTEND_URL=http://localhost:3000
JWT_SECRET=your-secret-key
```

### 3. Start MongoDB
```bash
# Locally
mongod

# Or use MongoDB Atlas (cloud database)
```

### 4. Start server
```bash
# Development mode
npm run dev

# Production
npm start
```

## 📚 API Endpoints

### Tokens

#### `GET /api/tokens`
Get all active tokens
```bash
curl "http://localhost:5000/api/tokens?page=1&limit=10&network=Solana"
```

#### `POST /api/tokens`
Add new token
```bash
curl -X POST "http://localhost:5000/api/tokens" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "My Token",
    "symbol": "MTK",
    "description": "Amazing token description",
    "contractAddress": "7xKXtg2CW87d97TXJSDpbD5jBkheTqA83TZRuJosgAsU",
    "network": "Solana",
    "submittedBy": "John Doe"
  }'
```

#### `GET /api/tokens/:id`
Get specific token
```bash
curl "http://localhost:5000/api/tokens/64f1a2b3c4d5e6f7a8b9c0d1"
```

#### `PUT /api/tokens/:id`
Update token
```bash
curl -X PUT "http://localhost:5000/api/tokens/64f1a2b3c4d5e6f7a8b9c0d1" \
  -H "Content-Type: application/json" \
  -d '{"description": "Updated description"}'
```

#### `DELETE /api/tokens/:id`
Delete token (soft delete)
```bash
curl -X DELETE "http://localhost:5000/api/tokens/64f1a2b3c4d5e6f7a8b9c0d1"
```

### Reviews

#### `GET /api/reviews/token/:tokenId`
Get reviews for token
```bash
curl "http://localhost:5000/api/reviews/token/64f1a2b3c4d5e6f7a8b9c0d1?page=1&limit=10&sort=newest"
```

#### `POST /api/reviews`
Add review
```bash
curl -X POST "http://localhost:5000/api/reviews" \
  -H "Content-Type: application/json" \
  -d '{
    "tokenId": "64f1a2b3c4d5e6f7a8b9c0d1",
    "reviewerName": "Alice",
    "rating": 5,
    "content": "Great token! Highly recommended."
  }'
```

#### `PUT /api/reviews/:id/helpful`
Mark review as helpful
```bash
curl -X PUT "http://localhost:5000/api/reviews/64f1a2b3c4d5e6f7a8b9c0d1/helpful"
```

## 🔒 Security

- **Rate Limiting**: Request rate limiting
- **Input Validation**: Validation of all incoming data
- **CORS**: Cross-Origin Resource Sharing configuration
- **Helmet**: Security headers
- **MongoDB Injection Protection**: Mongoose protects against SQL injections

## 📊 Data Models

### Token Schema
```javascript
{
  name: String,           // Token name
  symbol: String,         // Token symbol
  description: String,    // Description
  contractAddress: String, // Contract address
  network: String,        // Network (Solana, Ethereum, etc.)
  logoUrl: String,        // Logo URL
  website: String,        // Website
  twitter: String,        // Twitter
  telegram: String,       // Telegram
  instagram: String,      // Instagram
  chartLink: String,      // Chart link
  rating: Number,         // Average rating
  reviewCount: Number,    // Review count
  status: String,         // Status (pending/active/rejected)
  submittedBy: String,    // Who added it
  submittedAt: Date,      // Submission date
  tags: [String]          // Tags
}
```

### Review Schema
```javascript
{
  tokenId: ObjectId,      // Token ID
  reviewerName: String,   // Reviewer name
  reviewerEmail: String,  // Email (optional)
  rating: Number,         // Rating (1-5)
  title: String,          // Review title
  content: String,        // Review content
  status: String,         // Status (pending/approved/rejected)
  helpfulCount: Number,   // Helpful count
  reportedCount: Number,  // Report count
  isVerified: Boolean     // Verified user
}
```

## 🚀 Deployment

### Vercel Functions
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel --prod
```

### Docker
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
EXPOSE 5000
CMD ["npm", "start"]
```

## 🤝 Development

### Adding new fields
1. Update schema in `models/`
2. Add validation in `middleware/validation.js`
3. Update API endpoints
4. Add tests

### Logging
```javascript
console.log('Info:', message);
console.error('Error:', error);
console.warn('Warning:', warning);
```

## 📝 License

MIT License - see LICENSE file

## 🆘 Support

If you encounter problems:
1. Check server logs
2. Make sure MongoDB is running
3. Check environment variables
4. Create an issue in the repository