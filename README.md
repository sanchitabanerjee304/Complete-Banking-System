# VaultIQ — Complete Banking System

A full-stack banking application built using the MERN stack. VaultIQ simulates digital banking operations, allowing users to securely manage accounts, perform transactions, and monitor their financial activity.

**Live Backend:** [VaultIQ API](https://vaultiq-backend-iopx.onrender.com)

> VaultIQ is an educational banking simulation. It does not handle real money or connect to real banking institutions.

## Features

### Authentication
- User registration and login
- JWT-based authentication
- Password hashing using bcrypt
- Protected routes
- Secure logout

### Banking Operations
- Automatic bank account number generation
- Account balance management
- Deposit money
- Withdraw money
- Transfer money between accounts
- Transaction history
- Transaction input validation

### Dashboard
- User account information
- Account balance display
- Navigation between banking services
- Transaction monitoring

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React.js |
| Styling | Tailwind CSS |
| Backend | Node.js, Express.js |
| Database | MongoDB Atlas |
| Authentication | JSON Web Tokens, bcrypt |
| Version Control | Git, GitHub |
| Deployment | Render, Vercel |

## System Architecture

```text
┌──────────────────────────┐
│     React Frontend       │
│  Dashboard & Banking UI  │
└────────────┬─────────────┘
             │ REST API
             ▼
┌──────────────────────────┐
│   Node.js + Express.js   │
│ Authentication & Banking │
│         Logic            │
└────────────┬─────────────┘
             │ Mongoose
             ▼
┌──────────────────────────┐
│      MongoDB Atlas       │
│ Users, Accounts and      │
│ Transactions             │
└──────────────────────────┘
```

## Project Structure

```text
Complete-Banking-System/
├── backend/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── models/
│   │   ├── routes/
│   │   └── services/
│   ├── server.js
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   └── App.jsx
│   └── package.json
│
├── .gitignore
└── README.md
```

## Getting Started

### Prerequisites

- Node.js and npm
- MongoDB Atlas account
- Git

### 1. Clone the repository

```bash
git clone https://github.com/sanchitabanerjee304/Complete-Banking-System.git
cd Complete-Banking-System
```

### 2. Backend setup

```bash
cd backend
npm install
```

Create a `.env` file and configure the required environment variables:

```env
PORT=3000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secure_jwt_secret
```

Add any additional environment variables required by your email service.

Start the backend:

```bash
npm run dev
```

### 3. Frontend setup

Open another terminal:

```bash
cd frontend
npm install
```

Configure the frontend API URL according to your environment, then run:

```bash
npm run dev
```

## Deployment

| Service | Platform |
|---|---|
| Frontend | Vercel |
| Backend | Render |
| Database | MongoDB Atlas |

The frontend communicates with the deployed Express backend, which connects to MongoDB Atlas for persistent data storage.

## Learning Outcomes

This project helped me gain practical experience in:

- Building a complete full-stack application
- Designing backend APIs
- Implementing authentication and protected routes
- Working with MongoDB and Mongoose
- Connecting frontend and backend applications
- Managing environment variables
- Debugging deployment and database connection issues
- Deploying cloud-based applications

## Future Improvements

- Google authentication
- Account statements
- Recurring deposits and fixed deposits
- Loan management
- UPI simulation
- Docker containerization
- Automated testing
- CI/CD pipeline

## Author

**Sanchita Banerjee**

B.Tech Computer Science and Engineering  
MCKV Institute of Engineering

- [GitHub](https://github.com/sanchitabanerjee304)
- [LinkedIn](https://www.linkedin.com/in/sanchita-banerjee-05b477333/)

---

If you find this project useful, consider giving it a star! ⭐
