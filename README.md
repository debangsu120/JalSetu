# JalSetu AI - Complete Water Intelligence Platform

A full-stack AI-powered platform for groundwater and water management intelligence, built with React, Node.js, Express, and integrated with Groq AI and IngresDB.

## 🚀 Features

### Frontend (React + Vite + Tailwind)
- **Modern UI**: Glassmorphism design with Framer Motion animations
- **Authentication**: Complete login/signup system with JWT
- **AI Chat Interface**: Real-time chat with JalSetu AI assistant
- **Data Visualization**: Interactive groundwater data charts
- **Search Suggestions**: Clickable water-related topic suggestions
- **Responsive Design**: Mobile-first approach with desktop optimization

### Backend (Node.js + Express + ESM)
- **RESTful API**: Clean API architecture with proper error handling
- **Authentication**: JWT-based auth with bcrypt password hashing
- **AI Integration**: Groq API for intelligent responses
- **Database**: MongoDB for user data, IngresDB for water data
- **Middleware**: CORS, Morgan logging, error handling

## 🛠️ Tech Stack

### Frontend
- React 18 + Vite
- Tailwind CSS
- Framer Motion
- React Router DOM
- Lucide React (icons)

### Backend
- Node.js + Express
- MongoDB + Mongoose
- IngresDB (ODBC)
- Groq AI API
- JWT + bcryptjs
- CORS + Morgan

## 📦 Installation & Setup

### Prerequisites
- Node.js 18+ 
- MongoDB (local or cloud)
- Optional: IngresDB with ODBC driver

### 1. Clone & Install
```bash
git clone <repository-url>
cd JalSetu
npm install
```

### 2. Backend Setup
```bash
cd jalsetu-backend
npm install

# Create .env file
cp .env.example .env
```

**Configure `.env`:**
```env
PORT=5000

# MongoDB
MONGODB_URI=mongodb://localhost:27017/jalsetu

# JWT Secret
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production

# Groq API (Optional - will use mock responses if not set)
GROQ_API_KEY=your_groq_api_key_here
GROQ_MODEL=llama-3.1-70b-versatile

# IngresDB (Optional - will use mock data if not configured)
INGRES_DSN=INGRES
# OR
# INGRES_CONNECTION_STRING=DSN=INGRES;UID=user;PWD=pass;SERVER=localhost;PORT=II7;DATABASE=mydb;
```

### 3. Frontend Setup
```bash
cd jalsetu-ai-frontend
npm install
```

### 4. Run Development Servers

**Option A: Run Both Together (Recommended)**
```bash
# From root directory
npm run dev
```

**Option B: Run Separately**
```bash
# Terminal 1 - Backend
cd jalsetu-backend
npm run dev

# Terminal 2 - Frontend  
cd jalsetu-ai-frontend
npm run dev
```

## 🌐 Access Points

- **Frontend**: http://localhost:5173 (or 5174)
- **Backend API**: http://localhost:5000
- **API Health**: http://localhost:5000/api/health

## 📡 API Endpoints

### Authentication
- `POST /api/auth/signup` - User registration
- `POST /api/auth/login` - User login
- `GET /api/auth/profile` - Get user profile (requires auth)

### Assistant
- `POST /api/assistant/query` - Ask AI questions
- `GET /api/assistant/health` - Assistant service health

### Data
- `GET /api/data/groundwater` - Get groundwater data
- `GET /api/data/groundwater?state=Maharashtra` - Filter by state

## 🎯 Usage

### 1. User Registration/Login
- Visit the app and click "Sign up" or "Login"
- Create an account or sign in with existing credentials
- Authentication is handled automatically

### 2. AI Chat
- Click "TRY JALSETU AI" or navigate to `/chat`
- Ask questions about groundwater, aquifers, water management
- Get AI responses combined with real groundwater data

### 3. Search Suggestions
- On the home page, click any suggestion to auto-fill the search
- Submit questions to get AI-powered answers

### 4. Data Visualization
- Groundwater data is automatically included in AI responses
- View interactive charts and data points
- Filter by state or district

## 🔧 Configuration

### Groq AI Setup
1. Get API key from [Groq Console](https://console.groq.com/)
2. Add to `.env` as `GROQ_API_KEY`
3. Restart backend server

### IngresDB Setup (Optional)
1. Install IngresDB and ODBC driver
2. Configure DSN in Windows ODBC Data Sources
3. Set `INGRES_DSN` in `.env`
4. Or use full connection string with `INGRES_CONNECTION_STRING`

### MongoDB Setup
1. Install MongoDB locally or use MongoDB Atlas
2. Set `MONGODB_URI` in `.env`
3. Database will be created automatically

## 🚀 Production Deployment

### Backend
```bash
cd jalsetu-backend
npm run build
npm start
```

### Frontend
```bash
cd jalsetu-ai-frontend
npm run build
# Deploy dist/ folder to your hosting service
```

## 🐛 Troubleshooting

### Common Issues

1. **"Missing script: dev"**
   - Run `npm install` in both frontend and backend directories

2. **MongoDB connection failed**
   - Ensure MongoDB is running
   - Check `MONGODB_URI` in `.env`

3. **Groq API errors**
   - Verify `GROQ_API_KEY` is set correctly
   - Check API key permissions in Groq console

4. **IngresDB connection issues**
   - App works without IngresDB (uses mock data)
   - Install ODBC driver and configure DSN if needed

### Logs
- Backend logs: Check terminal running `npm run dev`
- Frontend logs: Check browser console
- API logs: Morgan middleware logs all requests

## 📝 Development

### Project Structure
```
JalSetu/
├── jalsetu-ai-frontend/     # React frontend
│   ├── src/
│   │   ├── components/      # Reusable components
│   │   ├── pages/          # Page components
│   │   ├── contexts/       # React contexts
│   │   └── assets/         # Static assets
├── jalsetu-backend/         # Express backend
│   ├── controllers/         # Route controllers
│   ├── models/             # Database models
│   ├── routes/             # API routes
│   ├── services/           # Business logic
│   ├── middleware/         # Express middleware
│   └── db/                 # Database connections
└── package.json            # Root package.json
```

### Adding Features
1. **New API endpoints**: Add to `routes/` and `controllers/`
2. **New UI components**: Add to `src/components/`
3. **New pages**: Add to `src/pages/` and update routing
4. **Database changes**: Update models in `models/`

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🙏 Acknowledgments

- Groq AI for LLM capabilities
- React and Vite teams for the frontend framework
- Express.js for the backend framework
- Tailwind CSS for styling
- Framer Motion for animations
# JalSetu
