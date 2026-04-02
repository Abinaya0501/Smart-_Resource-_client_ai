# 🌱 SRR Platform - Full Stack Application
## Smart Resource Redistribution & Social Impact Platform

**Share More. Waste Less. Change Lives.**

---

## 🚀 QUICK START - 3 STEPS

### Step 1: Backend is Already Running ✅
```bash
# Backend running on http://localhost:5000
# Check status: curl http://localhost:5000/health
```

### Step 2: Start Frontend
```bash
cd c:\SRR\frontend
npm start
```

### Step 3: Open Browser
```
http://localhost:3000
```

---

## 📋 What's Included

### Backend ✅ RUNNING
- Express.js server on port 5000
- 6 MongoDB models
- 8 API route modules  
- JWT + OTP authentication
- Real-time Socket.io
- Mock Twilio & Stripe (dev mode)

### Frontend ✅ READY
- React with Router & Zustand
- 6 main pages
- Responsive design
- Real-time chat ready

---

## 🧪 TEST LOGIN

1. Go to http://localhost:3000
2. Enter phone: `9999999999`
3. Click "Send OTP"
4. Check backend terminal for OTP
5. Enter that OTP and login
6. Explore dashboard!

---

## 📁 Project Structure

```
C:\SRR\
├── backend/           # Node.js + Express
│   ├── src/
│   │   ├── models/    # 6 database schemas
│   │   ├── routes/    # 8 API modules
│   │   ├── middleware/
│   │   ├── services/
│   │   └── server.js
│   ├── package.json
│   └── .env
│
├── frontend/          # React
│   ├── src/
│   │   ├── pages/     # 6 pages
│   │   ├── components/
│   │   ├── services/
│   │   └── styles/    # CSS files
│   ├── package.json
│   └── .env
│
└── README.md
```

---

## 🎯 API Endpoints

### Auth
- POST /api/auth/send-otp
- POST /api/auth/verify-otp

### Users
- GET /api/users/profile
- PUT /api/users/profile
- POST /api/users/switch-role

### Listings
- POST /api/listings
- GET /api/listings
- GET /api/listings/:id
- PUT /api/listings/:id
- DELETE /api/listings/:id

### NGOs
- POST /api/ngos
- GET /api/ngos
- GET /api/ngos/nearby

### Payments
- POST /api/payment/create-payment
- POST /api/payment/confirm-payment
- GET /api/payment/transactions

### Admin
- GET /api/admin/dashboard
- PUT /api/admin/verify-ngo/:id

---

## 🔧 Configuration

### Backend .env
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/srr-platform
JWT_SECRET=your_secret_key
NODE_ENV=development
FRONTEND_URL=http://localhost:3000
```

### Frontend .env
```
REACT_APP_API_URL=http://localhost:5000/api
```

---

## ✨ Features

✅ OTP-based login
✅ Multi-role system
✅ Listings CRUD
✅ Real-time chat
✅ NGO verification
✅ Payment tracking
✅ Admin dashboard
✅ 10% NGO fund contribution

---

## 📚 Technologies

### Backend
- Express.js
- MongoDB & Mongoose
- JWT & bcryptjs
- Socket.io
- Stripe API
- Twilio API

### Frontend
- React 18
- React Router v6
- Zustand
- Axios
- Socket.io Client

---

## 🚀 Ready to Deploy?

Backend: Vercel, Heroku, Railway, AWS
Frontend: Vercel, Netlify, build → host anywhere

---

**💚 10% of every transaction goes to NGOs**
