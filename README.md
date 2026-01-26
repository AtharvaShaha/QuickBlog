# QuickBlog ✍️

A modern full-stack blogging platform with AI-powered content generation, rich text editing, and Google OAuth authentication.

![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![React](https://img.shields.io/badge/React-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-47A248?style=for-the-badge&logo=mongodb&logoColor=white)
![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)

🔗 **Live Demo:** [QuickBlog](https://quick-blog-server-three-eta.vercel.app)

---

## ✨ Features

- 📝 **Create, Read, Update & Delete** blog posts with rich text editor
- 🤖 **AI-Powered Content** generation using Google Gemini 2.0
- 🔐 **Secure Authentication** with JWT & Google OAuth
- 🖼️ **Image Uploads** via ImageKit CDN
- 💬 **Comment System** with admin approval workflow
- 📊 **Admin Dashboard** with analytics and blog management
- 🎨 **Responsive Design** built with Tailwind CSS
- 🔍 **Search Functionality** to find blogs quickly

---

## 🚀 Quick Start

### Prerequisites

- Node.js v14+
- MongoDB database
- ImageKit account
- Google Cloud Console project (for OAuth & Gemini API)

### Installation

```bash
# Clone the repository
git clone https://github.com/AtharvaShaha/QuickBlog.git
cd QuickBlog

# Install server dependencies
cd server
npm install

# Install client dependencies
cd ../client
npm install
```

### Running the Application

```bash
# Terminal 1 - Start the server
cd server
npm start

# Terminal 2 - Start the client
cd client
npm run dev
```

---

## 📁 Folder Structure

```
QuickBlog/
├── client/                     # Frontend (React + Vite)
│   ├── src/
│   │   ├── assets/            # Images & static files
│   │   ├── components/        # Reusable UI components
│   │   │   └── admin/         # Admin panel components
│   │   ├── context/           # React Context (App state)
│   │   └── pages/             # Page components
│   │       └── admin/         # Admin pages
│   ├── .env                   # Client environment variables
│   └── package.json
│
├── server/                     # Backend (Express + MongoDB)
│   ├── configs/               # Database, ImageKit, Gemini configs
│   ├── controllers/           # Route handlers
│   ├── middleware/            # Auth middleware
│   ├── models/                # Mongoose schemas
│   ├── routes/                # API routes
│   ├── .env                   # Server environment variables
│   └── package.json
│
└── README.md
```

---

## 🔧 Environment Variables

Create `.env` files in both `server` and `client` directories:

### `server/.env`

```env
# Server
PORT=3000

# MongoDB
MONGODB_URI=mongodb+srv://<username>:<password>@cluster.mongodb.net

# Authentication
JWT_SECRET=your_super_secret_jwt_key
ADMIN_EMAIL=admin@example.com
ADMIN_PASSWORD=your_secure_password

# ImageKit
IMAGEKIT_PUBLIC_KEY=your_public_key
IMAGEKIT_PRIVATE_KEY=your_private_key
IMAGEKIT_URL_ENDPOINT=https://ik.imagekit.io/your_id

# Google Gemini AI
GEMINI_API_KEY=your_gemini_api_key
```

### `client/.env`

```env
# API Base URL
VITE_BASE_URL=http://localhost:3000

# Google OAuth
VITE_GOOGLE_CLIENT_ID=your_google_client_id.apps.googleusercontent.com
```

---

## 🛠️ Tech Stack

| Layer | Technologies |
|-------|-------------|
| **Frontend** | React 19, Vite, Tailwind CSS, React Router, Axios, Quill Editor |
| **Backend** | Node.js, Express 5, JWT, Multer |
| **Database** | MongoDB, Mongoose |
| **AI** | Google Gemini 2.0 Flash |
| **Storage** | ImageKit CDN |
| **Auth** | JWT, Google OAuth 2.0 |

---

## 👤 Author

**AtharvaShaha**

[![GitHub](https://img.shields.io/badge/GitHub-100000?style=for-the-badge&logo=github&logoColor=white)](https://github.com/AtharvaShaha)

---

⭐ **Star this repo if you find it helpful!**