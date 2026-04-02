# 📚 API Documentation - SRR Platform

## Base URL
```
Development: http://localhost:5000/api
Production: https://api.srrplatform.com/api
```

## Authentication
All protected endpoints require:
```
Header: Authorization: Bearer <JWT_TOKEN>
```

---

## 🔐 Authentication Endpoints

### Send OTP
Generate and send OTP to phone number

**Request**
```
POST /auth/send-otp
Content-Type: application/json

{
  "phone": "9999999999"
}
```

**Response (200)**
```json
{
  "success": true,
  "message": "OTP sent successfully",
  "phone": "9999999999",
  "expiresIn": 600
}
```

**Errors**
- 400: Invalid phone number
- 500: Failed to send OTP

---

### Verify OTP
Verify OTP and get JWT token

**Request (Login)**
```
POST /auth/verify-otp
Content-Type: application/json

{
  "phone": "9999999999",
  "otp": "123456"
}
```

**Request (Sign Up)**
```
POST /auth/verify-otp
Content-Type: application/json

{
  "phone": "9999999999",
  "otp": "123456",
  "name": "John Doe",
  "email": "john@example.com"
}
```

**Response (200)**
```json
{
  "success": true,
  "message": "OTP verified successfully",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "user_id_here",
    "name": "John Doe",
    "phone": "9999999999",
    "email": "john@example.com",
    "roles": ["customer"],
    "primaryRole": "customer"
  }
}
```

**Errors**
- 400: Invalid OTP
- 400: OTP expired
- 404: User not found

---

### Resend OTP
Request a new OTP

**Request**
```
POST /auth/resend-otp
Content-Type: application/json

{
  "phone": "9999999999"
}
```

**Response (200)**
```json
{
  "success": true,
  "message": "OTP resent successfully",
  "expiresIn": 600
}
```

**Errors**
- 429: Too many requests (wait 30 seconds)
- 404: User not found

---

## 👤 User Endpoints

### Get Profile
Fetch logged-in user's profile

**Request**
```
GET /users/profile
Authorization: Bearer <token>
```

**Response (200)**
```json
{
  "success": true,
  "user": {
    "_id": "user_id",
    "name": "John Doe",
    "phone": "9999999999",
    "email": "john@example.com",
    "roles": ["customer", "ngo"],
    "primaryRole": "customer",
    "avatar": "https://...",
    "bio": "I love helping people",
    "rating": 4.8,
    "totalRatings": 50,
    "address": {
      "city": "Bangalore",
      "state": "Karnataka"
    },
    "phoneVerified": true,
    "emailVerified": true
  }
}
```

---

### Update Profile
Update user information

**Request**
```
PUT /users/profile
Authorization: Bearer <token>
Content-Type: application/json

{
  "name": "Jane Doe",
  "bio": "Social entrepreneur",
  "address": {
    "street": "123 Main St",
    "city": "Bangalore",
    "state": "Karnataka",
    "zipCode": "560001"
  }
}
```

**Response (200)**
```json
{
  "success": true,
  "message": "Profile updated successfully",
  "user": { ... }
}
```

---

### Add Role
Add a new role to user

**Request**
```
POST /users/add-role
Authorization: Bearer <token>
Content-Type: application/json

{
  "role": "ngo"
}
```

**Response (200)**
```json
{
  "success": true,
  "message": "ngo role added successfully",
  "roles": ["customer", "ngo"]
}
```

---

### Switch Role
Switch primary role (no re-login required)

**Request**
```
POST /users/switch-role
Authorization: Bearer <token>
Content-Type: application/json

{
  "role": "ngo"
}
```

**Response (200)**
```json
{
  "success": true,
  "message": "Switched to ngo role",
  "primaryRole": "ngo"
}
```

---

### Get Nearby NGOs
Find NGOs near user's location

**Request**
```
GET /users/nearby-ngos
Authorization: Bearer <token>
```

**Response (200)**
```json
{
  "success": true,
  "ngos": [
    {
      "_id": "ngo_id",
      "orgName": "Help Foundation",
      "description": "Supporting underprivileged communities",
      "verified": true,
      "volunteers": 150,
      "distance": 2.5
    }
  ]
}
```

---

## 📋 Listing Endpoints

### Create Listing
Create a new listing (give or receive)

**Request**
```
POST /listings/create
Authorization: Bearer <token>
Content-Type: application/json

{
  "title": "Organic Vegetables",
  "category": "vegetables",
  "type": "give",
  "description": "Fresh vegetables from my farm",
  "price": 200,
  "quantity": 10,
  "location": {
    "city": "Bangalore",
    "state": "Karnataka"
  },
  "images": ["https://image1.jpg", "https://image2.jpg"]
}
```

**Response (201)**
```json
{
  "success": true,
  "message": "Listing created successfully",
  "listing": {
    "_id": "listing_id",
    "title": "Organic Vegetables",
    "category": "vegetables",
    "type": "give",
    "price": 200,
    "platformProfit": 20,
    "ngoFund": 20,
    "status": "active",
    "views": 0
  }
}
```

---

### Get All Listings
Browse all listings with filters

**Request**
```
GET /listings?category=vegetables&type=give&city=Bangalore&page=1&limit=10
```

**Query Parameters**
| Parameter | Type | Description |
|-----------|------|-------------|
| category | string | food, vegetables, clothes, furniture, books, learning, teaching, volunteering |
| type | string | give or receive |
| city | string | Filter by city |
| page | number | Page number (default: 1) |
| limit | number | Items per page (default: 10) |

**Response (200)**
```json
{
  "success": true,
  "listings": [
    {
      "_id": "listing_id",
      "title": "Organic Vegetables",
      "category": "vegetables",
      "type": "give",
      "description": "Fresh vegetables",
      "price": 200,
      "images": ["https://..."],
      "userId": {
        "_id": "user_id",
        "name": "John Doe",
        "avatar": "https://...",
        "rating": 4.8
      },
      "views": 45,
      "status": "active"
    }
  ],
  "pagination": {
    "total": 145,
    "pages": 15,
    "currentPage": 1
  }
}
```

---

### Get Single Listing
Get detailed information about a listing

**Request**
```
GET /listings/{listingId}
```

**Response (200)**
```json
{
  "success": true,
  "listing": {
    "_id": "listing_id",
    "title": "Organic Vegetables",
    "description": "Fresh vegetables from my farm",
    "category": "vegetables",
    "type": "give",
    "price": 200,
    "quantity": 10,
    "images": ["https://..."],
    "location": {
      "city": "Bangalore",
      "state": "Karnataka",
      "coordinates": [77.5946, 12.9716]
    },
    "userId": {
      "_id": "user_id",
      "name": "John Doe",
      "phone": "9999999999",
      "avatar": "https://...",
      "rating": 4.8
    },
    "views": 150,
    "applicants": ["user_id_1", "user_id_2"],
    "status": "active",
    "createdAt": "2024-01-15T10:30:00Z"
  }
}
```

---

### Apply for Listing
Express interest in a listing

**Request**
```
POST /listings/{listingId}/apply
Authorization: Bearer <token>
```

**Response (200)**
```json
{
  "success": true,
  "message": "Application submitted successfully",
  "applicationCount": 5
}
```

---

### Accept Applicant
Accept an applicant for a listing (only listing creator)

**Request**
```
POST /listings/{listingId}/accept/{applicantId}
Authorization: Bearer <token>
```

**Response (200)**
```json
{
  "success": true,
  "message": "Applicant accepted",
  "listing": { ... }
}
```

---

## 🏢 NGO Endpoints

### Register as NGO
Register as an NGO

**Request**
```
POST /ngos/register
Authorization: Bearer <token>
Content-Type: application/json

{
  "orgName": "Help Foundation",
  "registrationId": "REG123456",
  "category": "healthcare",
  "mission": "Providing healthcare to underprivileged",
  "description": "We work in rural areas...",
  "headquarters": {
    "city": "Bangalore",
    "state": "Karnataka"
  },
  "contactPerson": "Ahmed",
  "phone": "9999999998"
}
```

**Response (201)**
```json
{
  "success": true,
  "message": "NGO registration submitted. Awaiting admin approval.",
  "ngo": {
    "_id": "ngo_id",
    "orgName": "Help Foundation",
    "verificationStatus": "pending"
  }
}
```

---

### Get My NGO Profile
Get NGO profile (requires NGO role)

**Request**
```
GET /ngos/my-profile
Authorization: Bearer <token>
```

**Response (200)**
```json
{
  "success": true,
  "ngo": {
    "_id": "ngo_id",
    "orgName": "Help Foundation",
    "registrationId": "REG123456",
    "verified": true,
    "verifiedBadge": true,
    "category": "healthcare",
    "mission": "Providing healthcare to underprivileged",
    "volunteers": 150,
    "totalTransactions": 450,
    "totalBeneficiaries": 2000
  }
}
```

---

### Get All NGOs
Browse all verified NGOs

**Request**
```
GET /ngos?page=1&limit=10&category=healthcare
```

**Response (200)**
```json
{
  "success": true,
  "ngos": [
    {
      "_id": "ngo_id",
      "orgName": "Help Foundation",
      "category": "healthcare",
      "volunteers": 150,
      "verified": true,
      "distance": 5.2
    }
  ],
  "pagination": { ... }
}
```

---

## 🚚 Delivery Endpoints

### Register as Delivery Partner
Register as a delivery partner

**Request**
```
POST /delivery/register
Authorization: Bearer <token>
Content-Type: application/json

{
  "vehicleType": "bike",
  "vehicleNumber": "DL-01-AB-1234",
  "insuranceValidity": "2025-12-31",
  "documents": {
    "profilePhoto": "https://...",
    "drivingLicense": "https://...",
    "vehicleRC": "https://..."
  },
  "bankDetails": {
    "accountHolderName": "John Doe",
    "accountNumber": "1234567890",
    "ifscCode": "SBIN0001234",
    "bankName": "State Bank of India"
  }
}
```

**Response (201)**
```json
{
  "success": true,
  "message": "Registration submitted. Awaiting admin verification.",
  "partner": {
    "_id": "partner_id",
    "vehicleType": "bike",
    "verificationStatus": "pending"
  }
}
```

---

### Get Available Deliveries
Get list of available deliveries to accept

**Request**
```
GET /delivery/available-deliveries
Authorization: Bearer <token>
```

**Response (200)**
```json
{
  "success": true,
  "deliveries": [
    {
      "_id": "transaction_id",
      "senderId": {
        "name": "John Doe",
        "phone": "9999999999"
      },
      "receiverId": {
        "name": "Jane Doe",
        "phone": "8888888888",
        "address": "123 Main St, Bangalore"
      },
      "listingId": {
        "category": "vegetables"
      },
      "finalAmount": 220,
      "status": "pending"
    }
  ]
}
```

---

### Accept Delivery
Accept a delivery job

**Request**
```
POST /delivery/accept-delivery/{transactionId}
Authorization: Bearer <token>
```

**Response (200)**
```json
{
  "success": true,
  "message": "Delivery accepted!",
  "transaction": { ... }
}
```

---

### Complete Delivery
Mark delivery as completed with OTP verification

**Request**
```
POST /delivery/complete-delivery/{transactionId}
Authorization: Bearer <token>
Content-Type: application/json

{
  "deliveryOTP": "123456"
}
```

**Response (200)**
```json
{
  "success": true,
  "message": "Delivery completed successfully"
}
```

---

### Get Earnings
View earnings dashboard

**Request**
```
GET /delivery/earnings
Authorization: Bearer <token>
```

**Response (200)**
```json
{
  "success": true,
  "earnings": {
    "total": 5000,
    "monthly": 2500,
    "completedDeliveries": 45,
    "rating": 4.9
  }
}
```

---

## 💰 Payment Endpoints

### Create Payment Intent
Initialize payment for a transaction

**Request**
```
POST /payment/create-payment
Authorization: Bearer <token>
Content-Type: application/json

{
  "listingId": "listing_id",
  "receiverId": "receiver_id",
  "amount": 200
}
```

**Response (200)**
```json
{
  "success": true,
  "clientSecret": "pi_1234567890...",
  "transactionId": "transaction_id",
  "amount": 220
}
```

---

### Confirm Payment
Confirm payment completion

**Request**
```
POST /payment/confirm-payment
Authorization: Bearer <token>
Content-Type: application/json

{
  "transactionId": "transaction_id",
  "paymentIntentId": "pi_1234567890"
}
```

**Response (200)**
```json
{
  "success": true,
  "message": "Payment confirmed successfully",
  "transaction": { ... },
  "ngoContribution": 20
}
```

---

### Get Transaction History
View all transactions

**Request**
```
GET /payment/transactions?page=1&limit=10
Authorization: Bearer <token>
```

**Response (200)**
```json
{
  "success": true,
  "transactions": [
    {
      "_id": "transaction_id",
      "senderId": { "name": "John" },
      "receiverId": { "name": "Jane" },
      "amount": 200,
      "platformProfit": 20,
      "ngoFund": 20,
      "status": "completed"
    }
  ],
  "pagination": { ... }
}
```

---

## 💬 Chat Endpoints

### Send Message
Send a message to another user

**Request**
```
POST /chat/send
Authorization: Bearer <token>
Content-Type: application/json

{
  "recipientId": "user_id",
  "text": "Hi, are you still available?"
}
```

**Response (200)**
```json
{
  "success": true,
  "message": "Message sent"
}
```

---

### Get Conversation
Fetch messages with a specific user

**Request**
```
GET /chat/conversation/{userId}?page=1&limit=50
Authorization: Bearer <token>
```

**Response (200)**
```json
{
  "success": true,
  "conversation": { ... },
  "messages": [
    {
      "senderId": "user_id",
      "text": "Hi, are you available?",
      "timestamp": "2024-01-15T10:30:00Z",
      "read": true
    }
  ]
}
```

---

## ⚙️ Admin Endpoints

### Get Dashboard Stats
Get admin dashboard statistics

**Request**
```
GET /admin/dashboard
Headers: admin-secret: your_admin_secret
```

**Response (200)**
```json
{
  "success": true,
  "stats": {
    "totalUsers": 5000,
    "totalNGOs": 150,
    "totalDeliveries": 450,
    "totalTransactions": 15000,
    "platformRevenue": 150000,
    "ngoFundGenerated": 150000
  }
}
```

---

### Get Pending NGOs
Get NGOs pending verification

**Request**
```
GET /admin/ngos/pending
Headers: admin-secret: your_admin_secret
```

**Response (200)**
```json
{
  "success": true,
  "ngos": [ ... ]
}
```

---

### Approve NGO
Approve an NGO for verification

**Request**
```
POST /admin/ngos/approve/{ngoId}
Headers: admin-secret: your_admin_secret
```

**Response (200)**
```json
{
  "success": true,
  "message": "NGO approved successfully"
}
```

---

## Error Responses

### Standard Error Format
```json
{
  "success": false,
  "message": "Error description",
  "errors": [
    {
      "field": "email",
      "msg": "Invalid email format"
    }
  ]
}
```

### Common Status Codes
| Code | Meaning |
|------|---------|
| 200 | Success |
| 201 | Created |
| 400 | Bad Request |
| 401 | Unauthorized |
| 403 | Forbidden |
| 404 | Not Found |
| 429 | Too Many Requests |
| 500 | Server Error |

---

## Rate Limiting

- **Default**: 100 requests per 15 minutes per IP
- **Auth endpoints**: 5 OTP requests per 30 minutes
- **Payment endpoints**: 10 requests per minute

---

## Webhooks

### Stripe Payment Webhook
```
POST /payment/webhook
Headers: stripe-signature: <signature>

Events handled:
- payment_intent.succeeded
- payment_intent.payment_failed
```

---

## Testing

### Test Credentials
```
Phone: 9999999999 (works in development)
Test OTP: 123456 (any 6-digit OTP in dev)

Stripe Test Cards:
- 4242 4242 4242 4242 (Success)
- 4000 0000 0000 0002 (Decline)
```

---

**Last Updated**: 2024-04-02
**Version**: 1.0.0
