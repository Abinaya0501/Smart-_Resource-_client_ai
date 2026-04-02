# 🚀 Deployment Guide - SRR Platform

## Table of Contents
1. [Local Development Setup](#local-development-setup)
2. [Docker Deployment](#docker-deployment)
3. [Cloud Deployment (Heroku/AWS)](#cloud-deployment)
4. [Environment Variables](#environment-variables)
5. [Database Setup](#database-setup)
6. [Troubleshooting](#troubleshooting)

---

## Local Development Setup

### Step 1: Prerequisites
- Node.js 14+ installed
- MongoDB 5+ (local or Atlas)
- Git installed
- Code editor (VS Code recommended)

### Step 2: Clone & Install

```bash
# Clone repository
git clone https://github.com/yourusername/srr-platform.git
cd srr-platform

# Backend setup
cd backend
npm install
cp .env.example .env
# Edit .env with your credentials

# Frontend setup
cd ../frontend
npm install
cp .env.example .env
# Edit .env with API_URL
```

### Step 3: Configure Environment

**Backend (.env)**
```env
MONGODB_URI=mongodb://localhost:27017/srr-platform
JWT_SECRET=your_secret_key_here
TWILIO_ACCOUNT_SID=your_twilio_sid
TWILIO_AUTH_TOKEN=your_twilio_token
TWILIO_PHONE_NUMBER=+1234567890
STRIPE_SECRET_KEY=your_stripe_secret
```

**Frontend (.env)**
```env
REACT_APP_API_URL=http://localhost:5000/api
REACT_APP_SOCKET_URL=http://localhost:5000
REACT_APP_STRIPE_PUBLIC_KEY=your_stripe_public_key
```

### Step 4: Start Services

```bash
# Terminal 1: Backend
cd backend
npm run dev
# Server running on http://localhost:5000

# Terminal 2: Frontend
cd frontend
npm start
# App running on http://localhost:3000
```

### Step 5: Verify Installation

- Visit http://localhost:3000
- Try OTP login (test phone: 9999999999)
- Check admin panel at /admin

---

## Docker Deployment

### Quick Start with Docker Compose

```bash
# Build and start all services
docker-compose up --build

# Services running:
# - Frontend: http://localhost:3000
# - Backend API: http://localhost:5000
# - MongoDB: localhost:27017
# - Nginx: http://localhost:80
```

### Individual Docker Setup

**Build Backend**
```bash
cd backend
docker build -t srr-backend:latest .
docker run -p 5000:5000 \
  -e MONGODB_URI=mongodb://mongo:27017/srr \
  -e JWT_SECRET=your_secret \
  srr-backend:latest
```

**Build Frontend**
```bash
cd frontend
docker build -t srr-frontend:latest .
docker run -p 3000:3000 \
  -e REACT_APP_API_URL=http://localhost:5000/api \
  srr-frontend:latest
```

### Docker Compose with Custom Network

```bash
# Create network
docker network create srr-network

# Start services
docker-compose -f docker-compose.yml up -d

# Check logs
docker-compose logs -f backend
docker-compose logs -f frontend

# Stop services
docker-compose down
```

---

## Cloud Deployment

### Heroku Deployment (Backend)

```bash
# Install Heroku CLI
npm install -g heroku

# Login to Heroku
heroku login

# Create app
heroku create srr-platform-api

# Add MongoDB Atlas
heroku addons:create mongolab:sandbox

# Set environment variables
heroku config:set JWT_SECRET=your_secret
heroku config:set TWILIO_ACCOUNT_SID=your_sid
heroku config:set STRIPE_SECRET_KEY=your_key

# Deploy
git push heroku main

# Check logs
heroku logs --tail
```

### Vercel Deployment (Frontend)

```bash
# Install Vercel CLI
npm install -g vercel

# Login & deploy
vercel

# Configure environment
# In Vercel Dashboard:
# Settings > Environment Variables
# REACT_APP_API_URL=https://srr-platform-api.herokuapp.com/api
```

### AWS Deployment (ECS + RDS)

**1. Create RDS MongoDB**
```
AWS Console > RDS > Create Database
- Select MongoDB
- Instance: db.t3.small
- Storage: 100GB
- Copy connection string
```

**2. Create ECR Repository**
```bash
aws ecr create-repository --repository-name srr-backend
aws ecr create-repository --repository-name srr-frontend
```

**3. Build & Push Images**
```bash
docker build -t srr-backend:latest ./backend
docker tag srr-backend:latest $AWS_ACCOUNT_ID.dkr.ecr.$AWS_REGION.amazonaws.com/srr-backend:latest
docker push $AWS_ACCOUNT_ID.dkr.ecr.$AWS_REGION.amazonaws.com/srr-backend:latest
```

**4. Deploy to ECS**
```
AWS Console > ECS > Create Cluster
- Launch type: Fargate
- Task definition: srr-backend
- Image URI: your_ecr_uri
- Port: 5000
- Environment: MONGODB_URI, JWT_SECRET, etc.
```

---

## DigitalOcean App Platform

```bash
# Connect GitHub repository
# In DigitalOcean App Platform:

1. Create App > Connect your GitHub
2. Configure:
   - Backend (Node.js)
     - Build: npm install
     - Run: npm start
     - Port: 5000
   - Frontend (React)
     - Build: npm run build
     - Port: 3000
   - Database (MongoDB)
     - Standard plan

3. Add Environment Variables
4. Deploy
```

---

## Database Setup

### MongoDB Local Setup

```bash
# Start MongoDB service
mongod

# Connect via Mongo Shell
mongosh

# Create database
use srr-platform

# Create collections with validation
db.createCollection("users", {
  validator: {
    $jsonSchema: {
      bsonType: "object",
      required: ["phone", "email"],
      properties: {
        phone: { bsonType: "string" },
        email: { bsonType: "string" }
      }
    }
  }
})
```

### MongoDB Atlas Setup

```
1. Visit atlas.mongodb.com
2. Create account & organization
3. Create cluster:
   - Provider: AWS
   - Region: ap-south-1
   - Tier: M0 (free)
4. Create database user
5. Whitelist IP
6. Copy connection string
7. Update MONGODB_URI in .env
```

### Create Indexes for Performance

```javascript
// Run in MongoDB
db.users.createIndex({ phone: 1 }, { unique: true })
db.users.createIndex({ email: 1 }, { unique: true })
db.listings.createIndex({ "location.coordinates": "2dsphere" })
db.ngos.createIndex({ "headquarters.coordinates": "2dsphere" })
db.deliverypartners.createIndex({ "currentLocation.coordinates": "2dsphere" })
```

---

## Environment Variables Reference

### Backend Required
```env
MONGODB_URI          # MongoDB connection string
JWT_SECRET           # JWT signing secret
TWILIO_ACCOUNT_SID   # Twilio SID
TWILIO_AUTH_TOKEN    # Twilio token
STRIPE_SECRET_KEY    # Stripe secret key
```

### Backend Optional
```env
STRIPE_PUBLIC_KEY    # Stripe public key
STRIPE_WEBHOOK_SECRET # Stripe webhook secret
AWS_ACCESS_KEY_ID    # AWS key
AWS_SECRET_ACCESS_KEY # AWS secret
EMAIL_USER           # Email sender
EMAIL_PASS           # Email password
ADMIN_SECRET         # Admin panel secret
```

### Frontend Required
```env
REACT_APP_API_URL         # Backend API URL
REACT_APP_SOCKET_URL      # Socket.io URL
REACT_APP_STRIPE_PUBLIC_KEY # Stripe public key
```

---

## Production Checklist

- [ ] Update all environment variables
- [ ] Enable HTTPS (SSL certificate)
- [ ] Set JWT_SECRET to strong value
- [ ] Configure CORS for frontend domain
- [ ] Set up database backups
- [ ] Enable MongoDB access controls
- [ ] Configure rate limiting
- [ ] Set up logging & monitoring
- [ ] Enable Stripe production keys
- [ ] Test payment flow
- [ ] Configure email templates
- [ ] Set up error tracking (Sentry)
- [ ] Enable CDN for static assets
- [ ] Configure auto-scaling
- [ ] Set up CI/CD pipeline
- [ ] Document API endpoints
- [ ] Create admin user

---

## Troubleshooting

### MongoDB Connection Issues
```bash
# Check if MongoDB is running
mongosh --eval "db.version()"

# Verify connection string
MONGODB_URI=mongodb://localhost:27017/srr-platform

# For Atlas, ensure:
# - Network access is whitelisted
# - Credentials are correct
# - SRV connection protocol is used
```

### OTP Not Sending
```bash
# Verify Twilio credentials
# Check phone number format (with country code)
# Ensure SMS account has funds
# Check logs: docker-compose logs backend
```

### Payment Integration Issues
```bash
# Verify Stripe keys
# Check webhook configuration
# Ensure API version matches
# Test with Stripe test cards:
# 4242 4242 4242 4242 (Success)
# 4000 0000 0000 0002 (Decline)
```

### Port Already in Use
```bash
# Kill process on port 5000
lsof -ti:5000 | xargs kill -9

# Kill process on port 3000
lsof -ti:3000 | xargs kill -9
```

### Docker Build Issues
```bash
# Clear Docker cache
docker system prune -a

# Rebuild with no cache
docker-compose build --no-cache

# Check Docker logs
docker logs container_name
```

---

## Monitoring & Logging

### Server Logs
```bash
# Local development
npm run dev 2>&1 | tee server.log

# Docker
docker-compose logs -f backend

# Production (PM2)
pm2 logs backend
```

### Performance Monitoring
```javascript
// Add to server.js
const responseTime = require('response-time')
app.use(responseTime())

// Monitor memory usage
setInterval(() => {
  const usage = process.memoryUsage()
  console.log(`Memory: ${Math.round(usage.heapUsed / 1024 / 1024)}MB`)
}, 60000)
```

---

## Backup & Recovery

### MongoDB Backup
```bash
# Local backup
mongodump --db srr-platform --out ./backup

# Restore
mongorestore ./backup

# Atlas backup (automatic)
# - Daily snapshots
# - 30-day retention
# - Point-in-time restore
```

---

## Support & Resources

- Docs: https://docs.srrplatform.com
- Issues: https://github.com/yourusername/srr-platform/issues
- Email: support@srrplatform.com
- Discord: https://discord.gg/srr

---

**Last Updated**: 2024
**Version**: 1.0.0
