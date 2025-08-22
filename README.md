# MERN Stack Admin Agent Management System

A comprehensive full-stack application built with the MERN stack for managing agents and distributing CSV-based task lists.

## 🎯 Features

- **Admin Authentication**: Secure login with JWT tokens
- **Agent Management**: Create, edit, delete, and manage agents
- **CSV Upload & Distribution**: Upload CSV files and automatically distribute tasks among agents
- **Dashboard Analytics**: View system overview and task distribution metrics
- **Responsive Design**: Modern, mobile-friendly interface

## 🛠 Tech Stack

**Frontend:**
- React 18 with TypeScript
- React Router for navigation
- Tailwind CSS for styling
- Lucide React for icons
- Papa Parse for CSV processing

**Backend (Production Setup):**
- Node.js with Express.js
- MongoDB with Mongoose
- JWT for authentication
- Multer for file uploads
- Bcrypt for password hashing

## 📋 Prerequisites

For full MERN stack deployment, you'll need:
- Node.js (v16 or higher)
- MongoDB (local or cloud instance)
- npm or yarn package manager

## 🚀 Current Demo Setup

This demo runs entirely in the browser with:
- Mock authentication service
- Local storage for data persistence
- Simulated API calls with realistic delays
- Full UI/UX demonstration of all features

### Demo Credentials
- **Email**: admin@example.com
- **Password**: admin123

## 💾 Local Development Setup

To run the current frontend demo:

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

## 🏗 Full MERN Stack Setup

To implement the complete MERN stack:

### 1. Backend Setup

Create a new directory for the backend:

```bash
mkdir mern-admin-backend
cd mern-admin-backend
npm init -y
```

Install backend dependencies:

```bash
npm install express mongoose bcryptjs jsonwebtoken cors dotenv multer helmet express-rate-limit
npm install -D nodemon @types/node typescript ts-node
```

### 2. Environment Configuration

Create a `.env` file in the backend directory:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/admin-agent-system
JWT_SECRET=your-super-secret-jwt-key-here
JWT_EXPIRE=7d
NODE_ENV=development
```

### 3. Backend Structure

```
backend/
├── src/
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── agentController.js
│   │   └── taskController.js
│   ├── models/
│   │   ├── User.js
│   │   ├── Agent.js
│   │   └── Task.js
│   ├── middleware/
│   │   ├── auth.js
│   │   └── upload.js
│   ├── routes/
│   │   ├── auth.js
│   │   ├── agents.js
│   │   └── tasks.js
│   ├── utils/
│   │   └── csvParser.js
│   └── server.js
├── uploads/
└── .env
```

### 4. MongoDB Models

**User Model** (models/User.js):
```javascript
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema({
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: { type: String, enum: ['admin'], default: 'admin' }
}, { timestamps: true });

userSchema.pre('save', async function(next) {
  if (!this.isModified('password')) return next();
  this.password = await bcrypt.hash(this.password, 12);
  next();
});

module.exports = mongoose.model('User', userSchema);
```

**Agent Model** (models/Agent.js):
```javascript
const mongoose = require('mongoose');

const agentSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  mobileNumber: { type: String, required: true },
  countryCode: { type: String, required: true },
  password: { type: String, required: true }
}, { timestamps: true });

module.exports = mongoose.model('Agent', agentSchema);
```

**Task Model** (models/Task.js):
```javascript
const mongoose = require('mongoose');

const taskSchema = new mongoose.Schema({
  firstName: { type: String, required: true },
  phone: { type: String, required: true },
  notes: { type: String, default: '' },
  assignedTo: { type: mongoose.Schema.Types.ObjectId, ref: 'Agent', required: true }
}, { timestamps: true });

module.exports = mongoose.model('Task', taskSchema);
```

### 5. Frontend Configuration

Update your frontend environment variables:

```env
VITE_API_URL=http://localhost:5000/api
```

Replace mock services with real API calls:

```javascript
// src/services/api.js
const API_BASE_URL = import.meta.env.VITE_API_URL;

export const api = {
  async request(endpoint, options = {}) {
    const token = localStorage.getItem('authToken');
    const config = {
      headers: {
        'Content-Type': 'application/json',
        ...(token && { Authorization: `Bearer ${token}` }),
        ...options.headers,
      },
      ...options,
    };

    const response = await fetch(`${API_BASE_URL}${endpoint}`, config);
    return response.json();
  }
};
```

## 📊 CSV Format

The system expects CSV files with the following columns:

| Column | Type | Required | Description |
|--------|------|----------|-------------|
| firstName | Text | Yes | Contact's first name |
| phone | Text | Yes | Contact's phone number |
| notes | Text | No | Additional notes |

**Example CSV:**
```csv
firstName,phone,notes
John,+1234567890,Important client
Jane,+1987654321,Follow up needed
Mike,+1555000111,New lead
```

## 🔧 Distribution Algorithm

- Tasks are distributed equally among the first 5 agents
- If tasks don't divide evenly, remaining tasks are assigned sequentially
- Example: 23 tasks among 5 agents = 4 tasks each + 3 remaining tasks assigned to first 3 agents

## 🔒 Security Features

- JWT-based authentication
- Password hashing with bcrypt
- Input validation and sanitization
- File type validation for uploads
- Protected API routes
- Rate limiting on authentication endpoints

## 📱 Responsive Design

The application is fully responsive with breakpoints for:
- Mobile: < 768px
- Tablet: 768px - 1024px
- Desktop: > 1024px

## 🚢 Deployment

### Frontend (Vercel/Netlify)
```bash
npm run build
# Deploy dist/ folder to your preferred platform
```

### Backend (Heroku/Railway)
```bash
# Add MongoDB Atlas connection string to environment variables
# Deploy using platform-specific methods
```

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License.

## 📞 Support

For support and questions, please open an issue in the GitHub repository.

---

**Note**: This current implementation is a frontend demonstration. Follow the "Full MERN Stack Setup" section to implement the complete backend functionality with real database integration.