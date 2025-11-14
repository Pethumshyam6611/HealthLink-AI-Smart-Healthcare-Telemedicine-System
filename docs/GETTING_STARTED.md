# Getting Started with HealthLink AI

This guide will help you set up and run the HealthLink AI healthcare system locally.

## Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** >= 18.0.0
- **npm** >= 9.0.0
- **MySQL** >= 8.0
- **Git**
- **Redis** (optional, for caching)

## Installation Steps

### 1. Clone the Repository

```bash
git clone https://github.com/yourusername/HealthLink-AI-Smart-Healthcare-Telemedicine-System.git
cd HealthLink-AI-Smart-Healthcare-Telemedicine-System
```

### 2. Install Dependencies

Install all dependencies for the monorepo:

```bash
npm install
```

This will install dependencies for all workspaces (web, mobile, backend, shared).

### 3. Set Up Environment Variables

Copy the example environment file and configure it:

```bash
cp .env.example .env
```

Edit the `.env` file and add your configuration:

```env
# Database
DATABASE_URL="mysql://username:password@localhost:3306/healthlink_ai"

# JWT Secret (generate a strong secret)
JWT_SECRET="your-super-secret-jwt-key"
JWT_REFRESH_SECRET="your-refresh-token-secret"

# Google Gemini AI
GEMINI_API_KEY="your-gemini-api-key"

# Video Consultation (choose one)
TWILIO_ACCOUNT_SID="your-twilio-account-sid"
TWILIO_API_KEY="your-twilio-api-key"
TWILIO_API_SECRET="your-twilio-api-secret"

# Firebase (for storage and notifications)
FIREBASE_API_KEY="your-firebase-api-key"
# ... other Firebase config

# Payment Integration
STRIPE_SECRET_KEY="your-stripe-secret-key"

# Email Service
SENDGRID_API_KEY="your-sendgrid-api-key"

# Server URLs
FRONTEND_URL="http://localhost:5173"
BACKEND_URL="http://localhost:3000"
```

### 4. Set Up the Database

Create a MySQL database:

```bash
mysql -u root -p
CREATE DATABASE healthlink_ai;
exit;
```

Run Prisma migrations:

```bash
cd backend
npx prisma migrate dev
npx prisma generate
```

Seed the database with sample data:

```bash
npm run seed
```

This creates test accounts:
- **Admin**: admin@healthlink.ai / admin123
- **Doctor**: doctor@healthlink.ai / doctor123
- **Patient**: patient@healthlink.ai / patient123

### 5. Start Development Servers

#### Option A: Start All Services

From the root directory:

```bash
npm run dev
```

This starts both the web frontend and backend API.

#### Option B: Start Services Individually

**Web Frontend:**
```bash
npm run dev:web
# Runs on http://localhost:5173
```

**Backend API:**
```bash
npm run dev:backend
# Runs on http://localhost:3000
```

**Mobile App:**
```bash
npm run dev:mobile
# Starts Expo development server
# Scan QR code with Expo Go app
```

### 6. Access the Application

- **Web App**: http://localhost:5173
- **API Server**: http://localhost:3000
- **API Health Check**: http://localhost:3000/health

## Project Structure

```
HealthLink-AI/
├── web/           # React web application
├── mobile/        # React Native mobile app
├── backend/       # Node.js API server
├── shared/        # Shared types and utilities
└── docs/          # Documentation
```

## Available Scripts

### Root Level

- `npm run dev` - Start web and backend
- `npm run build` - Build all workspaces
- `npm test` - Run tests in all workspaces
- `npm run format` - Format code with Prettier

### Web Frontend

- `npm run dev --workspace=web` - Start dev server
- `npm run build --workspace=web` - Build for production
- `npm run preview --workspace=web` - Preview production build

### Backend

- `npm run dev --workspace=backend` - Start dev server
- `npm run build --workspace=backend` - Build TypeScript
- `npm run prisma:studio --workspace=backend` - Open Prisma Studio

### Mobile

- `npm run start --workspace=mobile` - Start Expo
- `npm run android --workspace=mobile` - Run on Android
- `npm run ios --workspace=mobile` - Run on iOS

## Troubleshooting

### Database Connection Issues

If you encounter database connection errors:

1. Verify MySQL is running:
   ```bash
   sudo systemctl status mysql
   ```

2. Check your DATABASE_URL in `.env`

3. Ensure the database exists:
   ```bash
   mysql -u root -p -e "SHOW DATABASES;"
   ```

### Port Already in Use

If ports 3000 or 5173 are in use:

1. Find the process:
   ```bash
   lsof -i :3000
   lsof -i :5173
   ```

2. Kill the process or change the port in your configuration

### Prisma Errors

If you encounter Prisma errors:

```bash
cd backend
npx prisma generate
npx prisma migrate reset
npm run seed
```

## Next Steps

- [API Documentation](./API.md)
- [Database Schema](./DATABASE.md)
- [Deployment Guide](./DEPLOYMENT.md)
- [Contributing Guidelines](../CONTRIBUTING.md)

## Getting Help

- Check the [FAQ](./FAQ.md)
- Report issues on [GitHub Issues](https://github.com/yourusername/HealthLink-AI/issues)
- Join our community discussions

---

**Happy Coding! 🚀**
