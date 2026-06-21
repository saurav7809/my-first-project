# Backend - Interview Preparation Platform

Node.js + Express backend with MySQL database and OpenAI integration.

## Prerequisites

- Node.js 18+
- MySQL 8.0+
- OpenAI API Key

## Environment Variables

Create a `.env` file in the backend directory:

```env
DATABASE_URL="mysql://username:password@localhost:3306/interview_platform"
PORT=5000
JWT_SECRET=your_jwt_secret_key
OPENAI_API_KEY=your_openai_api_key
NODE_ENV=development
```

## Installation

```bash
cd backend
npm install
```

## Database Setup

1. Create MySQL database:
```bash
mysql -u root -p
CREATE DATABASE interview_platform;
```

2. Run Prisma migrations:
```bash
npm run prisma:generate
npm run prisma:migrate
```

## Running the Server

Development mode:
```bash
npm run dev
```

Production mode:
```bash
npm run build
npm start
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `POST /api/auth/logout` - Logout user

### Interviews
- `GET /api/interviews` - Get all interviews
- `POST /api/interviews` - Start new interview
- `GET /api/interviews/:id` - Get interview details
- `PUT /api/interviews/:id` - Update interview
- `DELETE /api/interviews/:id` - Delete interview

### Questions
- `GET /api/questions` - Get all questions
- `POST /api/questions` - Create new question
- `GET /api/questions/:id` - Get question details

### Feedback
- `GET /api/feedback/:interviewId` - Get feedback for interview
- `POST /api/feedback` - Generate AI feedback

## Project Structure

```
backend/
├── src/
│   ├── index.ts           # Main server file
│   ├── routes/            # API routes
│   ├── controllers/        # Route handlers
│   ├── services/          # Business logic
│   ├── middleware/        # Express middleware
│   └── utils/             # Helper functions
├── prisma/
│   └── schema.prisma      # Database schema
├── package.json
├── tsconfig.json
└── .env
```

## License

MIT
