# IntelliPrep AI

AI-assisted interview practice using React, Express, MongoDB, JWT, and Groq-hosted Llama 3.

## Features
- Register/login with bcrypt password hashing and JWT authentication.
- Generate role-specific interview questions, evaluation focus, answer outlines, and sample answers.
- Select experience level, difficulty, question count, and topics.
- Protected REST API, request validation, Helmet, CORS, and rate limiting.

## Requirements
- Node.js 18.18+ (Node 20 LTS recommended), npm
- MongoDB local instance or MongoDB Atlas
- Groq API key

## Setup
1. Configure backend:
   ```bash
   cd server
   cp .env.example .env
   npm install
   ```
   On PowerShell: `Copy-Item .env.example .env`

2. Edit `server/.env` with your MongoDB URI, a long random JWT secret, and Groq API key. Keep `.env` private.
3. Configure frontend:
   ```bash
   cd ../client
   npm install
   cp .env.example .env
   ```
4. Start MongoDB.
5. Run backend in terminal 1:
   ```bash
   cd server
   npm run dev
   ```
6. Run frontend in terminal 2:
   ```bash
   cd client
   npm run dev
   ```
7. Open http://localhost:5173.

## Environment
Backend `server/.env`:
```env
PORT=5000
NODE_ENV=development
CLIENT_ORIGIN=http://localhost:5173
MONGODB_URI=mongodb://127.0.0.1:27017/intelliprep
JWT_SECRET=replace_with_a_long_random_secret_at_least_32_characters
JWT_EXPIRES_IN=7d
GROQ_API_KEY=your_groq_api_key
GROQ_MODEL=llama-3.3-70b-versatile
```
Frontend `client/.env`:
```env
VITE_API_URL=http://localhost:5000/api
```
If Groq changes model availability for your account, set `GROQ_MODEL` to a currently available Llama model in your Groq console. The API key must remain on the backend.

## REST API
| Method | Route | Auth | Description |
|---|---|---|---|
| GET | `/api/health` | No | API health |
| POST | `/api/auth/register` | No | Create account |
| POST | `/api/auth/login` | No | Login |
| GET | `/api/auth/me` | Yes | Current user |
| POST | `/api/interviews/generate` | Yes | Generate interview set |

Example generation body:
```json
{"role":"Junior Data Analyst","experience":"Fresher","difficulty":"Beginner","count":5,"topics":"SQL, Python, statistics"}
```

## GitHub
Create a new GitHub repository named `IntelliPrep-AI`, then:
```bash
git init
git add .
git commit -m "Build IntelliPrep AI interview preparation app"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/IntelliPrep-AI.git
git push -u origin main
```

## Production checklist
Use HTTPS, a strong secret, strict CORS, managed MongoDB, monitoring, and automated tests. Add email verification, password reset, and refresh-token rotation before real customer use. This is a portfolio-ready starter, not a security-audited production service.
