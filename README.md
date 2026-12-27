# VaultIQ — Full-Stack Banking System

VaultIQ is a full-stack banking simulation application that allows users
to create accounts, securely manage their balance, transfer money, and
track their transactions.

The project focuses on secure authentication, RESTful APIs, database
transactions, and frontend-backend integration.

## Features

- User registration and login
- JWT-based authentication
- Protected routes
- Automatic bank account number generation
- Available balance display
- Money deposit and withdrawal
- Money transfer between registered accounts
- Insufficient balance validation
- Prevention of self-transfers
- Transaction history
- Forgot and reset password functionality
- Swagger API documentation
- Responsive user interface

## Tech Stack

### Frontend
- React.js
- Vite
- Tailwind CSS
- React Router DOM
- Axios
- Lucide React

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT
- Swagger

## Project Structure

```text
VaultIQ/
├── backend/
│   ├── src/
│   │   ├── controllers/
│   │   ├── middlewares/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── db/
│   │   └── app.js
│   ├── server.js
│   ├── package.json
│   └── package-lock.json
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── package.json
│   └── vite.config.js
│
└── README.md
```

## System Architecture

```text
React Frontend
      |
      | HTTP Requests
      v
Express REST API
      |
      | JWT Authentication
      v
Controllers and Business Logic
      |
      | Mongoose
      v
MongoDB Database
```

## Database Models

### User
Stores registered user information and authentication details.

### Account
Stores the user's bank account number and available balance.

### Transaction
Stores deposit, withdrawal, and transfer records, including transaction
amount, account references, status, and timestamps.

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/transactions/deposit | Deposit money |
| POST | /api/transactions/withdraw | Withdraw money |
| POST | /api/transactions/transfer | Transfer money |
| GET | /api/transactions/history | Get transaction history |

## Installation and Setup

### 1. Clone the repository

```bash
git clone <repository-url>
cd VaultIQ
```

### 2. Setup the backend

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder and configure the
environment variables required by your application.

Start the backend:

```bash
npm run dev
```

The backend runs locally on:

```text
http://localhost:3000
```

### 3. Setup the frontend

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Configure the frontend API URL if required by your local environment.

## Security and Transaction Management

VaultIQ implements:

- JWT authentication for protected banking operations.
- Server-side validation of transaction amounts.
- Account ownership verification.
- Insufficient balance checks before withdrawal and transfer.
- MongoDB sessions and transactions to maintain data consistency.
- Transaction rollback when an operation fails.

## Future Improvements

- Google OAuth authentication
- User profile management
- Email transaction notifications
- Transaction search and filtering
- Monthly spending analytics
- Docker containerization
- Cloud deployment
- Automated API testing

## Learning Outcomes

Through this project, I gained practical experience in:

- Building full-stack web applications.
- Designing RESTful APIs.
- Implementing authentication and authorization.
- Working with MongoDB relationships.
- Handling atomic database transactions.
- Integrating React with an Express backend.
- Managing Git and GitHub repositories.

## Disclaimer

VaultIQ is an educational banking simulation project. It does not
process real money or connect to actual banking systems.

---

Developed by **Sanchita Banerjee**
