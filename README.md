# 🏥 HealthLink AI – Smart Healthcare & Telemedicine System

<div align="center">

![HealthLink AI Logo](https://img.shields.io/badge/HealthLink-AI-1A73E8?style=for-the-badge&logo=healthcare&logoColor=white)

[![React](https://img.shields.io/badge/React-18.x-61DAFB?style=flat&logo=react&logoColor=white)](https://reactjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.3-3178C6?style=flat&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Node.js](https://img.shields.io/badge/Node.js-18.x-339933?style=flat&logo=node.js&logoColor=white)](https://nodejs.org/)
[![MySQL](https://img.shields.io/badge/MySQL-8.x-4479A1?style=flat&logo=mysql&logoColor=white)](https://www.mysql.com/)
[![Prisma](https://img.shields.io/badge/Prisma-5.x-2D3748?style=flat&logo=prisma&logoColor=white)](https://www.prisma.io/)
[![React Native](https://img.shields.io/badge/React_Native-0.73-61DAFB?style=flat&logo=react&logoColor=white)](https://reactnative.dev/)

**A comprehensive healthcare management platform with AI-powered health insights, telemedicine, and smart patient care.**

[Features](#-main-features) • [Tech Stack](#-tech-stack) • [Getting Started](#-getting-started) • [Documentation](#-documentation) • [Contributing](#-contributing)

</div>

---

## 📝 Overview

HealthLink AI is a full-stack healthcare management system that bridges the gap between patients and healthcare providers through:

- 🎥 **Real-time Video Consultations** - Secure telemedicine sessions with doctors
- 🤖 **AI Health Assistant** - Google Gemini-powered medical insights and recommendations
- 📱 **Cross-Platform Apps** - Web and mobile applications for seamless access
- 📊 **Electronic Health Records** - Comprehensive patient data management
- 💊 **Integrated Pharmacy** - Online medicine ordering and delivery tracking
- 🧪 **Lab Management** - Book tests, view results, and share with doctors
- 📍 **Emergency Services** - Hospital locator and ambulance request system

---

## 🎯 Main Features

### 👥 Multi-Role Support
- **Patients** - Book appointments, attend video consultations, manage health records
- **Doctors** - Manage schedules, conduct consultations, prescribe medicines
- **Admins** - System oversight, analytics, and user management
- **Pharmacy Staff** - Process prescriptions and manage medicine inventory
- **Lab Technicians** - Manage test bookings and upload results

### 📅 Appointment Management
- Search doctors by specialization
- Real-time availability checking
- Automated reminders and notifications
- Easy rescheduling and cancellation

### 🎥 Video Consultation
- WebRTC-based secure video calls
- In-call chat functionality
- Screen sharing capabilities
- Post-consultation prescription upload

### 🧬 AI Health Assistant (Google Gemini)
- Symptom analysis and general health advice
- Medical terminology explanations
- Report summarization
- Lifestyle and nutrition recommendations
- Medicine interaction checker
- **Note:** Provides general guidance, not medical diagnosis

### 🩺 Electronic Health Records (EHR)
- Upload lab reports, scans, and prescriptions
- Medical history tracking
- Doctor notes and diagnosis records
- Follow-up reminders

### 🔔 Real-Time Notifications
- Appointment reminders
- Video call alerts
- Prescription updates
- AI health insights
- Emergency alerts

### 💳 Payment Integration
- Stripe, PayPal, and PayHere support
- Secure payment processing
- Appointment and consultation fees
- Medicine and lab test payments

### 📊 Health Analytics
- Patient health tracking (vitals, BMI, sleep, etc.)
- Progress visualization with charts
- Doctor/admin analytics dashboards
- Revenue and appointment statistics

---

## 🧱 Tech Stack

### Frontend (Web)
- **Framework:** React 18 with Vite
- **Styling:** Tailwind CSS
- **Language:** TypeScript
- **State Management:** Redux Toolkit / Zustand
- **Routing:** React Router v6
- **UI Components:** Material-UI / shadcn/ui
- **Charts:** Recharts / Chart.js
- **Video:** WebRTC / Twilio

### Mobile
- **Framework:** React Native 0.73
- **Navigation:** React Navigation
- **State:** Redux Toolkit
- **UI:** React Native Paper
- **Push Notifications:** Firebase Cloud Messaging

### Backend
- **Runtime:** Node.js 18+
- **Framework:** Express.js
- **Language:** TypeScript
- **API:** RESTful + WebSocket (Socket.io)
- **Authentication:** JWT + bcrypt
- **Validation:** Zod / Joi

### Database
- **Primary:** MySQL 8
- **ORM:** Prisma
- **Caching:** Redis
- **Session Store:** Redis

### AI & External Services
- **AI:** Google Gemini API
- **Video:** Twilio / Agora / ZegoCloud
- **Storage:** Firebase Storage / AWS S3 / Cloudinary
- **Email:** SendGrid / Nodemailer
- **SMS:** Twilio
- **Maps:** Google Maps API
- **Payments:** Stripe, PayPal, PayHere

### DevOps
- **Containerization:** Docker
- **CI/CD:** GitHub Actions
- **Deployment:** AWS / Vercel / Railway
- **Monitoring:** Sentry

---

## 🚀 Getting Started

### Prerequisites
```bash
Node.js >= 18.0.0
npm >= 9.0.0
MySQL >= 8.0
Redis (optional, for caching)
```

### Installation

1. **Clone the repository**
```bash
git clone https://github.com/yourusername/HealthLink-AI-Smart-Healthcare-Telemedicine-System.git
cd HealthLink-AI-Smart-Healthcare-Telemedicine-System
```

2. **Install dependencies**
```bash
npm install
```

3. **Set up environment variables**
```bash
cp .env.example .env
# Edit .env with your configuration
```

4. **Set up the database**
```bash
cd backend
npx prisma migrate dev
npx prisma db seed
```

5. **Start development servers**
```bash
# Run both web and backend
npm run dev

# Or run individually
npm run dev:web      # Web app on http://localhost:5173
npm run dev:backend  # API server on http://localhost:3000
npm run dev:mobile   # Mobile app (requires Expo Go app)
```

### Building for Production
```bash
npm run build
```

---

## 📁 Project Structure

```
HealthLink-AI/
├── web/                    # React web application
│   ├── src/
│   │   ├── components/     # Reusable UI components
│   │   ├── pages/          # Page components
│   │   ├── features/       # Feature-based modules
│   │   ├── hooks/          # Custom React hooks
│   │   ├── services/       # API services
│   │   ├── store/          # Redux store
│   │   ├── utils/          # Utility functions
│   │   └── types/          # TypeScript types
│   └── package.json
│
├── mobile/                 # React Native mobile app
│   ├── src/
│   │   ├── screens/        # Screen components
│   │   ├── components/     # Reusable components
│   │   ├── navigation/     # Navigation config
│   │   ├── services/       # API services
│   │   └── store/          # Redux store
│   └── package.json
│
├── backend/                # Node.js API server
│   ├── src/
│   │   ├── controllers/    # Route controllers
│   │   ├── services/       # Business logic
│   │   ├── models/         # Database models
│   │   ├── middleware/     # Express middleware
│   │   ├── routes/         # API routes
│   │   ├── utils/          # Utility functions
│   │   ├── config/         # Configuration files
│   │   └── types/          # TypeScript types
│   ├── prisma/
│   │   └── schema.prisma   # Database schema
│   └── package.json
│
├── shared/                 # Shared code between apps
│   ├── types/              # Shared TypeScript types
│   ├── constants/          # Shared constants
│   └── utils/              # Shared utilities
│
├── docs/                   # Documentation
├── .github/                # GitHub Actions workflows
└── package.json            # Root package.json
```

---

## 🎨 UI Design

### Design System
- **Font:** Roboto (400, 500, 700)
- **Design Language:** Material You / Google Material Design 3
- **Color Palette:**
  - Primary Blue: `#1A73E8`
  - Teal Accent: `#00897B`
  - Background: `#F5F8FA`
  - Surface: `#FFFFFF`
  - Error/Alert: `#E53935`

### Key Screens
- Patient & Doctor Dashboards
- Appointment Booking Flow
- Video Consultation Interface
- AI Health Assistant Chat
- Electronic Health Records
- User Profile & Settings
- Mobile-optimized views

---

## 📖 Documentation

- [API Documentation](./docs/API.md)
- [Database Schema](./docs/DATABASE.md)
- [Deployment Guide](./docs/DEPLOYMENT.md)
- [Contributing Guidelines](./CONTRIBUTING.md)
- [Security Policy](./SECURITY.md)

---

## 🧪 Testing

```bash
# Run all tests
npm test

# Run tests in specific workspace
npm test --workspace=web
npm test --workspace=backend

# Run e2e tests
npm run test:e2e
```

---

## 🔒 Security

- JWT-based authentication with refresh tokens
- Optional 2FA (Two-Factor Authentication)
- Rate limiting on API endpoints
- SQL injection prevention via Prisma ORM
- XSS protection with Content Security Policy
- HTTPS enforcement in production
- Secure file upload validation
- HIPAA-compliant data handling practices

---

## 🌍 Deployment

### Web & Backend
- **Vercel** (Frontend)
- **Railway** / **Render** (Backend)
- **AWS EC2** (Custom deployment)

### Database
- **PlanetScale** (MySQL)
- **AWS RDS**
- **DigitalOcean Managed MySQL**

### Mobile
- **Expo EAS** (React Native)
- **App Store** (iOS)
- **Google Play Store** (Android)

See [Deployment Guide](./docs/DEPLOYMENT.md) for detailed instructions.

---

## 🤝 Contributing

We welcome contributions! Please see our [Contributing Guidelines](./CONTRIBUTING.md) for details.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](./LICENSE) file for details.

---

## 👨‍💻 Team

Built with ❤️ by the HealthLink AI Team

---

## 📞 Support

- 📧 Email: support@healthlink-ai.com
- 🐛 Issues: [GitHub Issues](https://github.com/yourusername/HealthLink-AI/issues)
- 💬 Discussions: [GitHub Discussions](https://github.com/yourusername/HealthLink-AI/discussions)

---

## 🙏 Acknowledgments

- [Google Gemini AI](https://deepmind.google/technologies/gemini/) for AI capabilities
- [Twilio](https://www.twilio.com/) for video communication
- [Stripe](https://stripe.com/) for payment processing
- All open-source contributors

---

<div align="center">

**⭐ Star this repo if you find it useful! ⭐**

Made with ❤️ for better healthcare accessibility

</div>
