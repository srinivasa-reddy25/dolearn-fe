# Custom Path AI - Setup Guide

A futuristic learning platform built with Next.js 14, Tailwind CSS, Framer Motion, and Firebase Auth.

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ installed
- Firebase account (for authentication)

### Installation

1. **Install dependencies** (already done):
```bash
npm install
```

2. **Set up Firebase**:
   - Go to [Firebase Console](https://console.firebase.google.com/)
   - Create a new project
   - Enable Authentication > Sign-in methods > Email/Password and Google
   - Go to Project Settings > General > Your apps
   - Copy your Firebase configuration

3. **Create `.env.local`** file in the root directory:
```env
NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key_here
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_auth_domain_here
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id_here
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_storage_bucket_here
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_messaging_sender_id_here
NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id_here
```

4. **Run the development server**:
```bash
npm run dev
```

5. **Open your browser** and visit:
```
http://localhost:3000
```

## 📁 Project Structure

```
dolearn_front/
├── app/
│   ├── signin/          # Sign-in page with Firebase Auth
│   ├── requirements/    # Multi-tab requirements form
│   ├── roadmap/        # Personalized learning roadmap
│   ├── layout.tsx      # Root layout with Orbitron font
│   ├── page.tsx        # Landing page (redirects to signin)
│   └── globals.css     # Global styles with Tailwind
├── lib/
│   └── firebase.ts     # Firebase configuration
└── public/             # Static assets
```

## 🎨 Design System

### Colors
- Background: `#c4c4c4` (gray)
- Foreground: `#000000` (black)
- Hover states: Inverted colors for interactive elements

### Typography
- Font: **Orbitron** (Google Fonts)
- Weights: 400, 500, 600, 700, 800, 900

### Components
- **Border radius**: `rounded-xl` (12px)
- **Borders**: 2px solid black
- **Animations**: Framer Motion for smooth transitions

## 🔥 Firebase Setup Details

### Authentication Methods to Enable:
1. **Email/Password**
   - Go to Authentication > Sign-in method
   - Enable "Email/Password"

2. **Google Sign-In**
   - Go to Authentication > Sign-in method
   - Enable "Google"
   - Add your app domain to authorized domains

### Authorized Domains (for production):
- Add your production domain to Firebase Console > Authentication > Settings > Authorized domains

## 📄 Pages Overview

### 1. Sign-In Page (`/signin`)
- Email/Password authentication
- Google Sign-In integration
- Clean, minimalist card design
- Fade-in animations
- Auto-redirect to `/requirements` on success

### 2. Requirements Form (`/requirements`)
- **4 Tabs**: General Info, Schedule, Learning Style, Constraints
- Form validation with visual feedback
- Tab navigation with progress indicator
- Animated transitions between tabs
- Submit to generate personalized roadmap

### 3. Roadmap Page (`/roadmap`)
- Timeline-based learning path
- Expandable week cards
- Resource breakdown per week
- Action buttons (Download, Email, Modify)
- Sample data (replace with AI-generated content)

## 🛠️ Technology Stack

- **Framework**: Next.js 15.5.4 (App Router)
- **React**: 19.1.0
- **Styling**: Tailwind CSS 4
- **Animations**: Framer Motion
- **Auth**: Firebase Auth
- **TypeScript**: Full type safety

## 📱 Responsive Design

The application is fully responsive:
- Mobile-first approach
- Breakpoints: sm (640px), md (768px), lg (1024px)
- Adaptive layouts for all screen sizes

## 🔧 Development Commands

```bash
# Start development server with Turbopack
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

## 🎯 Next Steps

1. **Set up Firebase** (create `.env.local` with your credentials)
2. **Test authentication** on `/signin` page
3. **Customize form fields** in `/requirements` as needed
4. **Integrate AI backend** to generate roadmaps
5. **Deploy to Vercel** or your preferred hosting

## 🚨 Important Notes

- Make sure to add `.env.local` to `.gitignore` (already configured)
- Never commit Firebase credentials to version control
- For production, set up proper environment variables in your hosting platform
- The roadmap page currently shows sample data - integrate with your AI backend

## 📧 Support

For issues or questions, please refer to the documentation or create an issue in the repository.

---

Built with ❤️ using Next.js, Tailwind CSS, and Framer Motion

