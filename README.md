# TIME Token Showcase Platform

Modern platform for showcasing and promoting crypto tokens on the Solana blockchain.

## 🌟 Features

### Frontend
- **Hero Section** with animated pink clocks in "floating between clouds" style
- **Token display** in vertical format with beautiful cards
- **Review system** with 5-star rating
- **Token submission form** for users
- **Responsive design** for all devices
- **Dark theme** with pink and turquoise accents

### Backend API
- **RESTful API** for managing tokens and reviews
- **MongoDB database** with Mongoose ODM
- **Data validation** at all levels
- **Moderation system** for tokens and reviews
- **Search and filtering** by various parameters
- **Statistics and analytics** for the platform

## 🏗️ Architecture

```
Project/
├── frontend/           # React/HTML frontend
│   ├── index.html     # Main page
│   ├── styles.css     # Styles
│   └── script.js      # JavaScript logic
├── backend/           # Node.js backend
│   ├── models/        # Mongoose models
│   ├── routes/        # API routes
│   ├── middleware/    # Middleware functions
│   └── scripts/       # Initialization scripts
└── README.md          # Documentation
```

## 🚀 Quick Start

### 1. Frontend (already ready)
```bash
# Frontend is already deployed on Vercel
# URL: https://timefun-sappy-gver7yi7b-vlads-projects-ce565d02.vercel.app
```

### 2. Backend
```bash
cd backend

# Install dependencies
npm install

# Create .env file
cp .env.example .env
# Configure environment variables

# Start MongoDB (locally or Atlas)
mongod

# Initialize database
node scripts/init-db.js

# Start server
npm run dev
```

### 3. Environment Variables
```env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/time-tokens
FRONTEND_URL=http://localhost:3000
JWT_SECRET=your-secret-key
```

## 📱 Demo

**Frontend**: https://timefun-sappy-gver7yi7b-vlads-projects-ce565d02.vercel.app

**Backend API**: http://localhost:5000 (after starting)

## 🔧 API Endpoints

### Tokens
- `GET /api/tokens` - Get all tokens
- `POST /api/tokens` - Add new token
- `GET /api/tokens/:id` - Get specific token
- `PUT /api/tokens/:id` - Update token
- `DELETE /api/tokens/:id` - Delete token

### Reviews
- `GET /api/reviews/token/:tokenId` - Get token reviews
- `POST /api/reviews` - Add review
- `PUT /api/reviews/:id/helpful` - Mark as helpful

### Statistics
- `GET /api/tokens/stats/overview` - Platform overview statistics
- `GET /api/reviews/stats/token/:tokenId` - Token review statistics

## 💾 Data Models

### Token
```javascript
{
  name: "TIME Token",
  symbol: "TIME",
  description: "Token description...",
  contractAddress: "7xKXtg2CW87d97TXJSDpbD5jBkheTqA83TZRuJosgAsU",
  network: "Solana",
  rating: 5.0,
  reviewCount: 127,
  status: "active"
}
```

### Review
```javascript
{
  tokenId: "token_id",
  reviewerName: "John Doe",
  rating: 5,
  content: "Great token!",
  status: "approved"
}
```

## 🔒 Security

- **Rate Limiting** - DDoS attack protection
- **Input Validation** - validation of all incoming data
- **CORS** - Cross-Origin Resource Sharing configuration
- **Helmet** - security headers
- **MongoDB Injection Protection** - injection protection

## 🎨 Design

- **Dark theme** with modern minimalist design
- **Pink and turquoise accents** to highlight important elements
- **Animations** on hover and loading
- **Responsive layout** for all devices
- **Beautiful gradients** and shadows

## 🚀 Deployment

### Frontend (Vercel)
```bash
vercel --prod
```

### Backend
- **Vercel Functions** - for simple deployment
- **Railway** - for full Node.js application
- **Heroku** - classic choice
- **DigitalOcean** - for full control

## 🤝 Development

### Adding new features
1. Update models in `backend/models/`
2. Add validation in `backend/middleware/validation.js`
3. Create API endpoints in `backend/routes/`
4. Update frontend to work with new API
5. Add tests

### Commit structure
```
feat: add new token submission form
fix: resolve CORS issue with frontend
docs: update API documentation
style: improve button hover effects
refactor: optimize database queries
```

## 📊 Monitoring

- **Health Check**: `/health` endpoint for status check
- **Logging**: detailed logs of all operations
- **Error handling**: centralized error handling
- **Validation**: validation of all incoming data

## 🆘 Support

If you encounter problems:

1. **Check server logs**
2. **Make sure** MongoDB is running
3. **Check** environment variables
4. **Create an issue** in the repository

## 📝 License

MIT License - free use and modification

## 🌟 Future Improvements

- [ ] **User authentication** with JWT
- [ ] **Admin panel** for moderation
- [ ] **Notifications** about new tokens
- [ ] **Blockchain integration** for verification
- [ ] **Mobile app** React Native
- [ ] **WebSocket** for real-time updates
- [ ] **Caching** Redis for performance
- [ ] **Analytics** Google Analytics
- [ ] **SEO optimization** for better ranking

---

**Created with ❤️ for the crypto community**