# 🚀 SRR PLATFORM - COMPLETE SETUP GUIDE

## ✅ SERVERS STATUS
- **Backend**: Running on http://localhost:5001 ✅
- **Frontend**: Running on http://localhost:3000 ✅

---

## 🎯 COMPLETE SETUP INSTRUCTIONS

### **Open 2 Terminal Windows**

**Terminal 1 - Backend Server:**
```bash
cd c:\SRR\backend
npm run dev
```

Expected Output:
```
⚠️  Twilio not configured. Using mock OTP service for development.
⚠️  Stripe not configured. Using mock payment service for development.
🚀 Server running on port 5001
✅ Database connected (or standalone mode)
```

---

**Terminal 2 - Frontend Server:**
```bash
cd c:\SRR\frontend
npm start
```

Expected Output:
```
Compiled successfully!

You can now view frontend in the browser.

Local: http://localhost:3000
```

---

## 🌐 OPEN BROWSER

Navigate to: **http://localhost:3000**

---

## 🧪 TEST LOGIN FLOW

### **Step 1: Enter Phone Number**
- Phone: `9999999999`
- Click "Send OTP" button

### **Step 2: Check Backend Terminal for OTP**
Look for this line in Backend Terminal (Terminal 1):
```
📱 [DEV MODE] OTP for 9999999999: 123456
```

**Copy the 6-digit OTP** (e.g., `123456`)

### **Step 3: Enter OTP in Frontend**
- Paste OTP in the input field
- Click "Verify OTP"
- ✅ You should be logged in!

---

## 📱 TEST FEATURES

### **1. Create Listing**
- Click "Create Listing"
- Select category (Food, Clothes, etc.)
- Fill details and submit
- ✅ Listing created

### **2. Switch Role**
- Go to Dashboard
- Click "Switch Role"
- Select: NGO, Volunteer, Sponsor
- ✅ UI adapts to role

### **3. View Listings**
- Go to "Browse Listings"
- Filter by category
- Click on listing for details
- ✅ View responses

### **4. Chat System**
- Click on a user
- Start real-time chat
- ✅ Messages sync instantly

---

## 🔌 API ENDPOINTS

Base URL: `http://localhost:5001/api`

### **Auth Endpoints**
- `POST /auth/send-otp` - Send OTP
- `POST /auth/verify-otp` - Verify OTP & Login

### **User Endpoints**
- `GET /users/profile` - Get profile
- `PUT /users/profile` - Update profile
- `POST /users/switch-role` - Switch role

### **Listing Endpoints**
- `GET /listings` - Get all listings
- `GET /listings/:id` - Get listing details
- `POST /listings` - Create listing
- `PUT /listings/:id` - Update listing
- `DELETE /listings/:id` - Delete listing

### **NGO Endpoints**
- `GET /ngos` - Get all NGOs
- `POST /ngos` - Create NGO
- `GET /ngos/nearby` - Get nearby NGOs

### **Payment Endpoints**
- `POST /payment/create-payment` - Create payment
- `POST /payment/confirm-payment` - Confirm payment
- `GET /payment/transactions` - Get transactions

### **Chat Endpoints**
- `POST /chat/start` - Start chat
- `GET /chat` - Get all conversations
- `GET /chat/:conversationId` - Get chat messages

---

## 📊 ADMIN DASHBOARD

- URL: `http://localhost:3000/admin`
- Check:
  - Total Users
  - Total NGOs
  - Total Deliveries
  - NGO Fund (10% of transactions)
  - Pending Verifications

---

## 🎨 KEY FEATURES IMPLEMENTED

✅ Multi-role authentication (OTP-based)
✅ Dynamic role switching
✅ Food & item redistribution
✅ Real-time chat (Socket.io)
✅ NGO verification system
✅ Delivery partner management
✅ Payment system (mock in dev)
✅ 10% NGO fund tracking
✅ Admin dashboard
✅ Responsive UI (Tailwind CSS)

---

## 🛠️ TROUBLESHOOTING

### Frontend shows "Site can't be reached"
- Verify frontend is running: `http://localhost:3000`
- Check Terminal 2 for errors

### Backend throws "Port already in use"
- Kill process on port 5001: `netstat -ano | grep :5001`
- Or use different port: `PORT=5002 npm run dev`

### OTP not appearing in backend
- Check Backend Terminal (Terminal 1)
- Look for line: `📱 [DEV MODE] OTP for...`
- If not showing, backend crashed. Restart it.

### Database connection error
- MongoDB required for full features
- App works in standalone mode (limited)
- To connect: Edit `.env` with MongoDB URI

### Chat not working
- Verify Socket.io is running
- Check browser console for connection errors
- Restart both servers

---

## 📝 MOCK CREDENTIALS (Development)

| Service | Status | Credentials |
|---------|--------|-------------|
| Twilio OTP | ✅ Mock | Auto-generates OTP |
| Stripe Payment | ✅ Mock | Auto-confirms payments |
| MongoDB | ⚠️ Optional | Using in-memory if not connected |
| Admin | ✅ Enabled | No special credentials |

---

## 🚀 NEXT STEPS

1. **Production Setup**
   - Add real Twilio credentials
   - Add real Stripe credentials
   - Connect MongoDB production instance
   - Change JWT_SECRET

2. **Deploy**
   - Backend: Deploy to Heroku/Railway
   - Frontend: Deploy to Vercel/Netlify

3. **Additional Features**
   - Email notifications
   - Push notifications
   - Analytics dashboard
   - Advanced payment options

---

## ✨ YOU'RE ALL SET! 🎉

**Happy Testing!** 🚀
