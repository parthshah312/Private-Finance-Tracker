# Server (Express + MongoDB)
1. Copy `.env.example` to `.env` and update MONGO_URI and JWT_SECRET.
2. `npm install`
3. `npm run dev` (requires nodemon) or `npm start`
API endpoints:
- POST /api/auth/register {name,email,password}
- POST /api/auth/login {email,password}
- GET /api/transactions (auth header x-auth-token: <token>)
- POST /api/transactions {type,amount,category,date,note}
- GET /api/transactions/summary
