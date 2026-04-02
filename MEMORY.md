# SRR Platform Development - Memory

## Project Summary
Full-stack Smart Resource Redistribution platform with 10% NGO profit-sharing model.

## Tech Stack
- **Backend**: Node.js + Express + MongoDB
- **Frontend**: React 18 + Tailwind CSS
- **Real-time**: Socket.io
- **Payments**: Stripe
- **Auth**: OTP (Twilio) + JWT
- **Deployment**: Docker + Docker Compose

## Key Files Created
### Backend
- `/backend/src/server.js` - Express server
- `/backend/src/models/` - 6 MongoDB schemas
- `/backend/src/routes/` - 8 route modules
- `/backend/src/services/` - Twilio & Socket.io services
- `/backend/src/middleware/` - Auth middleware

### Frontend
- `/frontend/src/pages/` - 9 page components
- `/frontend/src/context/` - Auth & Notification context
- `/frontend/src/api/apiClient.js` - Axios instance
- `/frontend/src/App.js` - Main routing

### Documentation
- `README.md` - Project overview & features
- `DEPLOYMENT.md` - Full deployment guide
- `API.md` - Complete API reference
- `.env.example` files for both frontend and backend

## Key Features Implemented
✅ OTP-based authentication (no passwords)
✅ Role-based dynamic UI (Customer, NGO, Volunteer, Sponsor, Delivery)
✅ Multi-role switching without re-login
✅ 8-category resource distribution
✅ Smart NGO matching with geo-location
✅ Real-time Socket.io chat
✅ Payment integration with Stripe
✅ Admin verification system
✅ Delivery partner tracking
✅ 10% NGO profit fund transparency

## Database Schemas
- User (authentication, profiles, roles)
- NGO (verification, details, beneficiaries)
- Listing (items/services for share)
- DeliveryPartner (drivers, verification)
- Transaction (payments and orders)
- Chat (real-time messaging)

## API Endpoints
- 8 Auth routes
- 6 User routes
- 8 Listing routes
- 7 NGO routes
- 7 Delivery routes
- 3 Payment routes
- 4 Chat routes
- 8 Admin routes

## Docker Setup
- Docker Compose with MongoDB, Backend, Frontend, Nginx
- Individual Dockerfiles for backend and frontend
- Production-ready configuration

## Next Steps for User
1. Update .env files with credentials (Twilio, Stripe, MongoDB)
2. Run `docker-compose up` for full stack
3. Or run `npm install && npm run dev` for local development
4. Access frontend at http://localhost:3000
5. Login with phone OTP
6. Test role switching and core features

## Important Notes
- JWT expires in 7 days (configurable)
- OTP expires in 10 minutes
- Platform takes 10% commission (goes to NGO fund)
- All messaging uses Socket.io for real-time
- MongoDB indexing for geo-location queries
- Stripe webhooks for async payment updates
