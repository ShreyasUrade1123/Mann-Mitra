
# Mann-Mitra - Mental Health Support Platform


[![Node.js](https://img.shields.io/badge/Node.js-18.x-green.svg)](https://nodejs.org/)
[![React](https://img.shields.io/badge/React-19.x-blue.svg)](https://reactjs.org/)
[![MongoDB](https://img.shields.io/badge/MongoDB-Atlas-green.svg)](https://www.mongodb.com/)
[![Express.js](https://img.shields.io/badge/Express.js-5.x-orange.svg)](https://expressjs.com/)

A comprehensive mental health support platform built for Smart India Hackathon 2025, providing students with AI-powered mental health assistance, professional counselling services, community support, and mental health assessments.

## 📑 Table of Contents

- [Features](#-features)
- [Architecture](#-architecture)
- [Prerequisites](#-prerequisites)
- [Installation](#-installation)
- [Quick Start](#-quick-start)
- [Usage](#-usage)
- [Configuration](#-configuration)
- [API Documentation](#-api-documentation)
- [Project Structure](#-project-structure)
- [Testing](#-testing)
- [Troubleshooting](#-troubleshooting)
- [Deployment](#-deployment)
- [Contributing](#-contributing)
- [License](#-license)
- [Team](#-team)
- [Support](#-support)

## 🌟 Features

### 👥 **Multi-Role System**
- **Students**: Book appointments, access counselling services, track sessions
- **Counsellors**: Manage availability, conduct sessions, access student information securely
- **Admins**: Oversee platform operations, manage users and appointments
- **Moderators**: Content moderation and support assistance

### 📅 **Mental Health Services**
- **AI-Powered Chat**: 24/7 mental health first-aid assistance
- **Mental Health Screening**: PHQ-9 based depression assessment
- **Professional Booking**: Schedule appointments with licensed counsellors
- **Community Forum**: Peer support and shared experiences
- **Crisis Management**: Immediate support resources and helplines
- **Offline Support**: Cached helpline directory for emergency access

### 🔐 **Security & Privacy**
- JWT-based authentication with role-based access control
- AES encryption for private notes and sensitive data
- Secure password hashing with bcrypt
- Environment-based configuration management

### 📱 **Progressive Web App (PWA)**
- Offline caching for enhanced performance
- Installable web application
- Service worker implementation
- Responsive design for all devices

### 🌐 **Multi-language Support**
- Internationalization (i18n) with react-i18next
- Support for English and Hindi languages
- Language switcher component
- Localized content for all major features

## 🏗️ Architecture

Mann-Mitra follows a modern microservices architecture with three main components:

```
┌─────────────────────────────────────────────────────────────┐
│                        Client Layer                          │
│              (React 19 + Vite + TailwindCSS)                │
└───────────────────────┬─────────────────────────────────────┘
                        │
                        │ REST API
                        │
┌───────────────────────▼─────────────────────────────────────┐
│                      Server Layer                            │
│              (Node.js + Express + MongoDB)                   │
└───────────────────────┬─────────────────────────────────────┘
                        │
                        │ HTTP/WebSocket
                        │
┌───────────────────────▼─────────────────────────────────────┐
│                    AI Assistant Layer                        │
│              (Python + OpenRouter API)                       │
└─────────────────────────────────────────────────────────────┘
```

### Component Details

**Frontend (React)**
- Vite for fast build and HMR
- React Router for navigation
- Context API for state management
- TailwindCSS for styling
- PWA capabilities with service workers

**Backend (Node.js)**
- RESTful API architecture
- JWT authentication middleware
- MongoDB with Mongoose ODM
- Role-based access control (RBAC)
- Data encryption for sensitive information

**AI Assistant (Python)**
- Integration with OpenRouter API
- Context-aware mental health support
- Real-time chat capabilities
- Multi-language support

## 📋 Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v18.x or higher) - [Download](https://nodejs.org/)
- **npm** (v9.x or higher) or **yarn** (v1.22.x or higher)
- **Python** (v3.9 or higher) - [Download](https://www.python.org/)
- **MongoDB Atlas** account - [Sign Up](https://www.mongodb.com/cloud/atlas) or local MongoDB instance
- **Git** - [Download](https://git-scm.com/)
- **OpenRouter API Key** - [Get API Key](https://openrouter.ai/)

### System Requirements

- **RAM**: Minimum 4GB (8GB recommended)
- **Storage**: At least 500MB free space
- **OS**: Windows 10/11, macOS 10.15+, or Linux

## ⚙️ Installation

### 1. Clone the Repository

```bash
git clone https://github.com/Choudhary4/SIH-25092.git
cd SIH-25092
```

### 2. Backend Setup

```bash
cd server
npm install
```

**Create `.env` file in `server/` directory:**

```env
NODE_ENV=development
PORT=5000
MONGO_URI=your_mongodb_connection_string
CLIENT_URL=http://localhost:5173
JWT_SECRET=your_jwt_secret_key_min_32_characters
JWT_EXPIRES_IN=7d
ENCRYPTION_KEY=your_256_bit_encryption_key_64_hex_chars
```

### 3. Frontend Setup

```bash
cd ../client/client
npm install
```

**Create `.env` file in `client/client/` directory:**

```env
VITE_API_URL=http://localhost:5000
VITE_BUDDY_URL=http://localhost:8000
```

### 4. AI Assistant Setup

```bash
cd ../../buddy
pip install -r requirements.txt
```

**Create `.env` file in `buddy/` directory:**

```env
OPENROUTER_API_KEY=your_openrouter_api_key
MODEL_NAME=tngtech/deepseek-r1t-chimera:free
PORT=8000
```

## 🚀 Quick Start

### Option 1: Manual Start (Recommended for Development)

**Terminal 1 - Backend:**
```bash
cd server
npm run dev
```
Server runs on: `http://localhost:5000`

**Terminal 2 - Frontend:**
```bash
cd client/client
npm run dev
```
Client runs on: `http://localhost:5173`

**Terminal 3 - AI Assistant:**
```bash
cd buddy
python main.py
```
AI service runs on: `http://localhost:8000`

### Option 2: Using Batch Script (Windows)

```bash
# From project root
.\start-services.bat
```

This will start all three services concurrently.

### First Time Setup

1. Navigate to `http://localhost:5173`
2. Click "Create Account" to register
3. Fill in student details (your identity remains anonymous)
4. Verify your email (if email service is configured)
5. Start exploring the platform!

## 💡 Usage

### For Students

1. **Mental Health Screening**
   - Navigate to "Screening" from the main menu
   - Complete the PHQ-9 questionnaire
   - Receive instant assessment results
   - Get personalized recommendations

2. **AI Chat Support**
   - Click on "Buddy" to access the AI counselor
   - Chat 24/7 about mental health concerns
   - Receive empathetic, context-aware responses
   - Get crisis resources when needed

3. **Book Counselling Sessions**
   - Go to "Counsellor Talk"
   - Browse available counsellors
   - Select date and time slot
   - Choose online or in-person session
   - Receive confirmation email

4. **Community Forum**
   - Visit "Peer Talk" to connect with others
   - Share experiences anonymously
   - Receive support from peers
   - Participate in moderated discussions

5. **Resource Hub**
   - Access mental health articles
   - Watch educational videos
   - Download self-help guides
   - Find crisis helplines

### For Counsellors

1. **Manage Availability**
   - Set your working hours
   - Define session duration
   - Block unavailable time slots

2. **Handle Appointments**
   - View upcoming sessions
   - Access student information (secure)
   - Add private session notes (encrypted)
   - Update appointment status

3. **Dashboard**
   - Track total sessions
   - View student feedback
   - Monitor appointment trends

### For Admins

1. **User Management**
   - Verify student registrations
   - Manage counsellor profiles
   - Handle user roles and permissions

2. **Platform Analytics**
   - View platform usage statistics
   - Monitor mental health trends
   - Generate reports

3. **Content Moderation**
   - Review forum posts
   - Manage reported content
   - Ensure community guidelines

## ⚙️ Configuration

### Environment Variables

#### Backend (`server/.env`)

| Variable | Description | Default | Required |
|----------|-------------|---------|----------|
| `NODE_ENV` | Environment mode | `development` | No |
| `PORT` | Server port | `5000` | No |
| `MONGO_URI` | MongoDB connection string | - | Yes |
| `CLIENT_URL` | Frontend URL | `http://localhost:5173` | Yes |
| `JWT_SECRET` | Secret for JWT signing | - | Yes |
| `JWT_EXPIRES_IN` | JWT expiration time | `7d` | No |
| `ENCRYPTION_KEY` | 256-bit key for AES encryption | - | Yes |

#### Frontend (`client/client/.env`)

| Variable | Description | Default | Required |
|----------|-------------|---------|----------|
| `VITE_API_URL` | Backend API URL | `http://localhost:5000` | Yes |
| `VITE_BUDDY_URL` | AI Assistant URL | `http://localhost:8000` | Yes |

#### AI Assistant (`buddy/.env`)

| Variable | Description | Default | Required |
|----------|-------------|---------|----------|
| `OPENROUTER_API_KEY` | OpenRouter API key | - | Yes |
| `MODEL_NAME` | AI model to use | `tngtech/deepseek-r1t-chimera:free` | No |
| `PORT` | Service port | `8000` | No |

### Database Configuration

**MongoDB Atlas:**
1. Create a cluster
2. Configure network access (IP whitelist)
3. Create database user
4. Copy connection string to `MONGO_URI`

**Indexes (Auto-created):**
- User email (unique)
- Appointment date
- Forum post timestamps

## 📚 API Documentation

### Authentication Endpoints

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| POST | `/api/v1/auth/register` | Register new user | No |
| POST | `/api/v1/auth/login` | User login | No |
| POST | `/api/v1/auth/logout` | User logout | Yes |
| GET | `/api/v1/auth/me` | Get current user | Yes |
| PUT | `/api/v1/auth/me` | Update user profile | Yes |
| POST | `/api/v1/auth/refresh` | Refresh access token | Yes |

### Appointment Endpoints

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| POST | `/api/v1/appointments` | Create appointment | Yes (Student) |
| GET | `/api/v1/appointments` | Get user appointments | Yes |
| GET | `/api/v1/appointments/:id` | Get appointment details | Yes |
| PUT | `/api/v1/appointments/:id` | Update appointment | Yes |
| DELETE | `/api/v1/appointments/:id` | Cancel appointment | Yes |
| PATCH | `/api/v1/appointments/:id/status` | Update appointment status | Yes (Counsellor) |

### Counsellor Endpoints

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| GET | `/api/v1/counsellors` | Get all counsellors | No |
| GET | `/api/v1/counsellors/:id` | Get counsellor details | No |
| GET | `/api/v1/counsellors/:id/slots` | Get available slots | Yes |
| PUT | `/api/v1/counsellors/availability` | Update availability | Yes (Counsellor) |

### Screening Endpoints

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| POST | `/api/v1/screening` | Submit PHQ-9 screening | Yes (Student) |
| GET | `/api/v1/screening/history` | Get screening history | Yes (Student) |

### Forum Endpoints

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| GET | `/api/v1/forum/posts` | Get all posts | Yes |
| POST | `/api/v1/forum/posts` | Create new post | Yes (Student) |
| GET | `/api/v1/forum/posts/:id` | Get post details | Yes |
| POST | `/api/v1/forum/posts/:id/comments` | Add comment | Yes |
| DELETE | `/api/v1/forum/posts/:id` | Delete post | Yes (Moderator/Admin) |

### AI Chat Endpoints

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| POST | `/chat` | Send chat message | No |
| POST | `/chat/reset` | Reset conversation | No |

## 🗂️ Project Structure

```
SIH-25092/
├── client/
│   └── client/                     # React Frontend
│       ├── public/                 # Static assets
│       │   ├── icons/
│       │   └── manifest.json       # PWA manifest
│       ├── src/
│       │   ├── components/         # Reusable UI components
│       │   │   ├── Header.jsx
│       │   │   ├── Footer.jsx
│       │   │   ├── LanguageSwitcher.jsx
│       │   │   └── ProtectedRoute.jsx
│       │   ├── pages/              # Page components
│       │   │   ├── Home.jsx
│       │   │   ├── Login.jsx
│       │   │   ├── Register.jsx
│       │   │   ├── Booking.jsx
│       │   │   ├── Chat.jsx
│       │   │   ├── Forum.jsx
│       │   │   └── Screening.jsx
│       │   ├── hooks/              # Custom React hooks
│       │   │   └── useAuth.js
│       │   ├── contexts/           # Context providers
│       │   │   └── AuthContext.jsx
│       │   ├── utils/              # Utility functions
│       │   │   ├── api.js
│       │   │   └── formatters.js
│       │   ├── i18n/               # Internationalization
│       │   │   ├── config.js
│       │   │   └── locales/
│       │   │       ├── en.json
│       │   │       └── hi.json
│       │   ├── data/               # Static data
│       │   ├── assets/             # Images, fonts
│       │   ├── App.jsx             # Root component
│       │   ├── main.jsx            # Entry point
│       │   └── index.css           # Global styles
│       ├── .env                    # Environment variables
│       ├── vite.config.js          # Vite configuration
│       ├── tailwind.config.js      # Tailwind configuration
│       └── package.json
├── server/                         # Node.js Backend
│   ├── src/
│   │   ├── controllers/            # Route controllers
│   │   │   ├── authController.js
│   │   │   ├── appointmentController.js
│   │   │   ├── counsellorController.js
│   │   │   ├── forumController.js
│   │   │   └── screeningController.js
│   │   ├── models/                 # MongoDB models
│   │   │   ├── User.js
│   │   │   ├── Appointment.js
│   │   │   ├── Forum.js
│   │   │   └── Screening.js
│   │   ├── routes/                 # API routes
│   │   │   ├── authRoutes.js
│   │   │   ├── appointmentRoutes.js
│   │   │   ├── counsellorRoutes.js
│   │   │   ├── forumRoutes.js
│   │   │   └── screeningRoutes.js
│   │   ├── middlewares/            # Express middleware
│   │   │   ├── auth.js
│   │   │   ├── errorHandler.js
│   │   │   └── validateRequest.js
│   │   ├── services/               # Business logic
│   │   │   ├── emailService.js
│   │   │   └── encryptionService.js
│   │   ├── utils/                  # Utility functions
│   │   │   └── validators.js
│   │   ├── config/                 # Configuration files
│   │   │   └── database.js
│   │   └── app.js                  # Express app setup
│   ├── scripts/                    # Database/utility scripts
│   ├── .env                        # Environment variables
│   ├── server.js                   # Entry point
│   └── package.json
├── buddy/                          # AI Assistant
│   ├── agents/                     # AI agent modules
│   │   ├── llm_handler.py          # OpenRouter integration
│   │   └── prompt_templates.py     # Prompt engineering
│   ├── main.py                     # Flask server
│   ├── .env                        # Environment variables
│   ├── requirements.txt            # Python dependencies
│   └── README.md
├── .gitignore
├── start-services.bat              # Windows startup script
├── LICENSE
└── README.md
```

## 🧪 Testing

### Backend Tests

```bash
cd server
npm test
```

**Test Coverage:**
- Unit tests for controllers
- Integration tests for API endpoints
- Database model validation tests
- Authentication middleware tests

### Frontend Tests

```bash
cd client/client
npm test
```

**Test Coverage:**
- Component unit tests
- React hook tests
- Context provider tests
- Integration tests for key user flows

### Running Specific Tests

```bash
# Run single test file
npm test -- authController.test.js

# Run tests in watch mode
npm test -- --watch

# Generate coverage report
npm test -- --coverage
```

## 🐛 Troubleshooting

### Common Issues

**1. MongoDB Connection Error**
```
Error: connect ECONNREFUSED
```
**Solution:**
- Verify `MONGO_URI` in `.env`
- Check network access in MongoDB Atlas
- Ensure IP is whitelisted
- Verify database user credentials

**2. Port Already in Use**
```
Error: listen EADDRINUSE :::5000
```
**Solution:**
```bash
# Windows
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# Linux/Mac
lsof -ti:5000 | xargs kill -9
```

**3. AI Chat Not Responding**
```
Error: 500 Internal Server Error
```
**Solution:**
- Verify `OPENROUTER_API_KEY` is valid
- Check buddy service is running on port 8000
- Verify `VITE_BUDDY_URL` in frontend `.env`
- Check OpenRouter API quota

**4. JWT Authentication Fails**
```
Error: jwt malformed
```
**Solution:**
- Clear browser localStorage
- Verify `JWT_SECRET` is set in backend `.env`
- Re-login to get fresh token

**5. Build Errors**
```
Error: Cannot find module
```
**Solution:**
```bash
# Delete node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

**6. CORS Errors**
```
Access to fetch blocked by CORS policy
```
**Solution:**
- Verify `CLIENT_URL` in backend `.env`
- Check frontend is running on correct port
- Restart backend server

### Debug Mode

**Enable Backend Debugging:**
```env
# In server/.env
NODE_ENV=development
DEBUG=express:*
```

**Enable Frontend Debugging:**
```javascript
// In browser console
localStorage.setItem('debug', 'app:*')
```

### Logs Location

- **Backend Logs**: `server/logs/` (if configured)
- **Frontend Console**: Browser DevTools
- **AI Service Logs**: Terminal running `python main.py`

## 🚢 Deployment

### Backend Deployment

#### Option 1: Railway

1. **Create Railway Account**: [railway.app](https://railway.app)

2. **Deploy from GitHub:**
   ```bash
   # Install Railway CLI
   npm install -g @railway/cli
   
   # Login
   railway login
   
   # Deploy
   cd server
   railway up
   ```

3. **Set Environment Variables:**
   - Go to Railway dashboard
   - Add all variables from `.env`
   - Set `NODE_ENV=production`

#### Option 2: Render

1. Create new Web Service
2. Connect GitHub repository
3. **Build Command:** `cd server && npm install`
4. **Start Command:** `cd server && npm start`
5. Add environment variables

#### Option 3: Vercel

```bash
cd server
vercel --prod
```

Add environment variables in Vercel dashboard.

### Frontend Deployment

#### Option 1: Netlify

```bash
cd client/client
npm run build

# Deploy using Netlify CLI
netlify deploy --prod --dir=dist
```

**Important:** Add `_redirects` file in `public/`:
```
/*    /index.html   200
```

#### Option 2: Vercel

```bash
cd client/client
vercel --prod
```

**Configure Build Settings:**
- Build Command: `npm run build`
- Output Directory: `dist`
- Framework Preset: Vite

#### Option 3: GitHub Pages

Not recommended for this SPA architecture (requires backend).

### AI Assistant Deployment

#### Using PythonAnywhere

1. Create account at [pythonanywhere.com](https://www.pythonanywhere.com)
2. Upload `buddy/` folder
3. Install dependencies: `pip install -r requirements.txt`
4. Configure web app to run `main.py`
5. Set environment variables in .env

#### Using Railway

```bash
cd buddy
railway up
```

### Database Deployment

**MongoDB Atlas (Recommended):**
1. Already cloud-hosted
2. Configure IP whitelist for production
3. Enable backup automation
4. Set up monitoring alerts

### Post-Deployment Checklist

- [ ] All environment variables configured
- [ ] Database indexes created
- [ ] HTTPS enabled
- [ ] CORS configured correctly
- [ ] API rate limiting enabled
- [ ] Error monitoring setup (e.g., Sentry)
- [ ] Backup strategy implemented
- [ ] CDN configured for static assets
- [ ] Performance monitoring enabled

### Continuous Deployment

**GitHub Actions Workflow** (`.github/workflows/deploy.yml`):

```yaml
name: Deploy
on:
  push:
    branches: [main]

jobs:
  deploy-frontend:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - name: Deploy to Netlify
        run: |
          cd client/client
          npm ci
          npm run build
          npx netlify-cli deploy --prod

  deploy-backend:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - name: Deploy to Railway
        run: |
          cd server
          railway up
```

## 🤝 Contributing

We welcome contributions from the community! Here's how you can help:

### Getting Started

1. **Fork the Repository**
   ```bash
   # Click 'Fork' on GitHub
   git clone https://github.com/YOUR_USERNAME/SIH-25092.git
   cd SIH-25092
   ```

2. **Create a Branch**
   ```bash
   git checkout -b feature/your-feature-name
   ```

3. **Make Your Changes**
   - Write clear, readable code
   - Follow existing code style
   - Add comments where necessary
   - Update documentation if needed

4. **Test Your Changes**
   ```bash
   npm test
   ```

5. **Commit Your Changes**
   ```bash
   git add .
   git commit -m "Add: Brief description of changes"
   ```

6. **Push to Your Fork**
   ```bash
   git push origin feature/your-feature-name
   ```

7. **Open a Pull Request**
   - Go to the original repository
   - Click "New Pull Request"
   - Select your branch
   - Describe your changes

### Code Style Guidelines

**JavaScript/React:**
- Use ES6+ syntax
- Follow Airbnb style guide
- Use functional components with hooks
- Destructure props
- Use meaningful variable names

**Python:**
- Follow PEP 8
- Use type hints
- Write docstrings for functions

**CSS:**
- Use TailwindCSS utility classes
- Avoid inline styles
- Follow mobile-first approach

**Commit Messages:**
```
Type: Brief description

Types: Add, Update, Fix, Remove, Refactor, Test, Docs
Example: Add: User authentication middleware
```

### Reporting Bugs

**Use the issue template:**
- Description of the bug
- Steps to reproduce
- Expected vs actual behavior
- Screenshots (if applicable)
- Environment details

### Suggesting Features

**Include:**
- Clear description
- Use case/benefit
- Proposed implementation (optional)
- Alternative solutions considered

### Code Review Process

1. At least one maintainer must approve
2. All tests must pass
3. No merge conflicts
4. Documentation updated
5. Code follows style guidelines

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

```
MIT License

Copyright (c) 2025 Mann-Mitra Team

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction...
```

## 👥 Team

### Core Contributors

- **Project Lead**: [Shreyas Urade]
- **Frontend Developer**: [Team Member]
- **Backend Developer**: [Team Member]
- **AI/ML Engineer**: [Team Member]
- **UI/UX Designer**: [Team Member]

### Special Thanks

We'd like to thank all contributors who have helped shape Mann-Mitra into what it is today.

## 🙏 Acknowledgments

- **Smart India Hackathon 2025** for the opportunity
- **OpenRouter** for AI API access
- **MongoDB Atlas** for database hosting
- Open source community for amazing tools and libraries
- Mental health professionals for guidance
- All beta testers and early users

## 📞 Support

### Getting Help

**Documentation:**
- Check this README
- Review API documentation above
- See troubleshooting section

**Community:**
- GitHub Discussions
- Issue Tracker

**Contact:**
- Create an issue: [GitHub Issues](https://github.com/Choudhary4/SIH-25092/issues)
- Email: support@mann-mitra.edu (if configured)

### Reporting Security Issues

**Please DO NOT create public issues for security vulnerabilities.**

Contact the team privately:
- Email: security@mann-mitra.edu
- Provide detailed description
- Include steps to reproduce
- We'll respond within 48 hours

---

**Built with ❤️ for Smart India Hackathon 2025**

*Making mental health support accessible, anonymous, and always available.*
