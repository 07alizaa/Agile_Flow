# Task Management System - Backend

## Folder Structure

```text
backend/
├── src/
│   ├── config/          # Database configuration
│   ├── controllers/     # Controller logic (request handling)
│   ├── middleware/      # Custom middleware (auth, error handling)
│   ├── routes/          # API route definitions
│   ├── services/        # Business logic (optional)
│   ├── utils/           # Utility functions
│   ├── app.js           # Express app setup
│   └── server.js        # Server entry point
├── .env.example         # Environment variables template
├── package.json         # Dependencies and scripts
└── README.md            # Backend documentation
```

## Setup

1. Copy `.env.example` to `.env`
2. Update database credentials in `.env`
3. Run `npm install`
4. Run `npm run dev` (requires nodemon)
