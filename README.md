# 🇮🇳 JANSAHAYAK - Citizen Services Platform

> **Empowering Citizens, Enabling Progress**

A digital platform that helps Indian citizens access government schemes, education opportunities, and services in a simplified and localized way.

![JANSAHAYAK](https://img.shields.io/badge/JANSAHAYAK-Citizen%20Services-orange?style=for-the-badge&logo=india&logoColor=white)

---

## 🌟 Features

### 📋 Government Schemes
- Browse all government schemes in one place
- Plain-language explanations of schemes
- Search and filter by category (Education, Health, Agriculture, etc.)

### ✅ Eligibility Checker
- 4-step wizard to check your eligibility
- Smart matching algorithm
- Personalized scheme recommendations with match scores

### 🌐 Multi-Language Support
- **13 Indian Languages** supported:
  - English, हिन्दी (Hindi), বাংলা (Bengali), తెలుగు (Telugu)
  - मराठी (Marathi), தமிழ் (Tamil), ગુજરાતી (Gujarati)
  - ಕನ್ನಡ (Kannada), മലയാളം (Malayalam), ਪੰਜਾਬੀ (Punjabi)
  - ଓଡ଼ିଆ (Odia), অসমীয়া (Assamese), اردو (Urdu)

### 👤 User Dashboard
- Profile management
- Application tracking with progress
- Document management
- Saved schemes
- Notifications

### 📞 Feedback & Support
- Contact helpdesk
- Submit feedback
- FAQs
- Regional offices

### 📱 Mobile-First Design
- Fully responsive
- Indian tricolor theme
- Smooth scroll animations
- Parallax effects

---

## 🚀 Getting Started on Replit

### Option 1: Run Development Server
```bash
npm install
npm run dev
```
The app will be available at `http://localhost:5173`

### Option 2: Run Production Build
```bash
npm install
npm run build
npx serve dist -l 3000
```
The app will be available at `http://localhost:3000`

### Option 3: Use Start Script
```bash
chmod +x start.sh
./start.sh
```

---

## 📂 Project Structure

```
JANSAHAYAK/
├── src/
│   ├── components/
│   │   ├── Navbar.tsx
│   │   ├── Footer.tsx
│   │   ├── LoginModal.tsx
│   │   ├── ScrollToTop.tsx
│   │   └── ScrollToTopButton.tsx
│   ├── context/
│   │   └── LanguageContext.tsx
│   ├── data/
│   │   ├── schemes.ts
│   │   └── translations.json
│   ├── pages/
│   │   ├── Home.tsx
│   │   ├── Schemes.tsx
│   │   ├── SchemeDetails.tsx
│   │   ├── Eligibility.tsx
│   │   ├── Feedback.tsx
│   │   └── Dashboard.tsx
│   ├── App.tsx
│   └── main.tsx
├── server.js              # Node.js backend for Replit
├── replit.json            # Replit configuration
├── .replit                # Replit run configuration
├── start.sh               # Start script
└── README.md
```

---

## 🔧 Backend Setup (Optional)

For login and feedback functionality, run the Node.js backend:

```bash
npm install express cors @replit/database
node server.js
```

The backend provides:
- `POST /api/login` - User authentication
- `POST /api/feedback` - Save user feedback
- `GET /api/feedback` - Retrieve feedback (admin)

---

## 🛠️ Tech Stack

| Category | Technology |
|----------|------------|
| Frontend | React 19, TypeScript |
| Styling | Tailwind CSS 4 |
| Build Tool | Vite 7 |
| Animations | Framer Motion |
| Routing | React Router DOM |
| Icons | Lucide React |
| Backend | Node.js, Express |
| Database | Replit Database |

---

## 🎨 Design System

### Colors (Indian Tricolor)
- **Saffron**: `#FF9933`
- **White**: `#FFFFFF`
- **Green**: `#138808`
- **Navy Blue**: `#000080`

### Typography
- Primary Font: System fonts (San Francisco, Segoe UI)
- Hindi/Regional: Noto Sans Devanagari

---

## 🤝 Team

This project was created during a **24-hour hackathon** by Team JANSAHAYAK.

---

## 📝 License

This project is for educational and demonstration purposes only. It is **NOT an official government website**.

---

## 🙏 Acknowledgments

- Government of India for scheme information
- Unsplash for images
- The open-source community

---

**Made with ❤️ for Indian Citizens**
