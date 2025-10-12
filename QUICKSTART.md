# ⚡ Quick Start Checklist

## ✅ Setup Status

### Already Completed ✓
- [x] Next.js 15 project initialized
- [x] Tailwind CSS 4 configured
- [x] Orbitron font integrated
- [x] Framer Motion installed
- [x] Firebase SDK installed
- [x] All pages created
- [x] Animations implemented
- [x] TypeScript configured
- [x] Development server ready

---

## 🔥 Firebase Setup Required

### Step 1: Create Firebase Project
1. Go to https://console.firebase.google.com/
2. Click "Add project"
3. Name it (e.g., "custom-path-ai")
4. Disable Google Analytics (optional)
5. Click "Create project"

### Step 2: Enable Authentication
1. In Firebase Console, go to **Authentication**
2. Click "Get started"
3. Go to **Sign-in method** tab
4. Enable **Email/Password**
   - Toggle the switch
   - Click "Save"
5. Enable **Google**
   - Toggle the switch
   - Add support email
   - Click "Save"

### Step 3: Get Firebase Config
1. Go to **Project Settings** (gear icon)
2. Scroll to "Your apps"
3. Click the web icon `</>`
4. Register your app (name: "Custom Path AI Web")
5. **Copy the firebaseConfig object**

### Step 4: Create .env.local File

Create a file named `.env.local` in the root directory:

```bash
# Navigate to project root
cd /home/sonika/dolearn_front

# Create the file
touch .env.local
```

Add your Firebase credentials:

```env
NEXT_PUBLIC_FIREBASE_API_KEY=AIzaSyXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your-project-id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your-project.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=123456789012
NEXT_PUBLIC_FIREBASE_APP_ID=1:123456789012:web:abcdef123456
```

**⚠️ Important**: Replace the values with your actual Firebase config!

---

## 🚀 Run the Application

The dev server should already be running. If not:

```bash
npm run dev
```

Open your browser and visit:
```
http://localhost:3000
```

---

## 🧪 Testing the Application

### Test Flow:
1. **Landing Page** (`/`)
   - You'll see an animated splash screen
   - Auto-redirects to sign-in after 2 seconds

2. **Sign In Page** (`/signin`)
   - Try signing up with email/password
   - Or use Google Sign-In
   - **Note**: You need to set up Firebase first!

3. **Requirements Form** (`/requirements`)
   - Fill out the 4-tab form
   - Each tab has validation
   - Click through tabs or use Previous/Next buttons
   - Submit to generate roadmap

4. **Roadmap Page** (`/roadmap`)
   - View your personalized learning path
   - Click on week cards to expand/collapse
   - See sample roadmap data

---

## 📋 Project Structure

```
dolearn_front/
├── app/
│   ├── page.tsx              # Landing page (redirects to signin)
│   ├── signin/page.tsx       # Authentication page
│   ├── requirements/page.tsx # Multi-tab form
│   ├── roadmap/page.tsx      # Learning roadmap display
│   ├── layout.tsx            # Root layout
│   └── globals.css           # Global styles
├── lib/
│   └── firebase.ts           # Firebase configuration
├── .env.local                # ⚠️ YOU NEED TO CREATE THIS
├── SETUP.md                  # Detailed setup guide
├── COMPONENTS.md             # Component reference
└── package.json              # Dependencies
```

---

## 🎨 Design Preview

### Color Scheme
- **Background**: Gray (#c4c4c4)
- **Text & Borders**: Black (#000000)
- **Hover**: Inverted colors

### Typography
- **Font**: Orbitron (futuristic, modern)
- **Weights**: 400-900

### Animations
- Framer Motion for smooth transitions
- Hover effects on all interactive elements
- Page transitions with fade/slide
- Loading states

---

## 🐛 Troubleshooting

### Issue: Firebase errors on signin
**Solution**: Make sure you created `.env.local` with your Firebase credentials

### Issue: "Module not found" errors
**Solution**: Run `npm install` again

### Issue: Port 3000 already in use
**Solution**: 
```bash
# Kill the process
lsof -ti:3000 | xargs kill -9

# Or use a different port
npm run dev -- -p 3001
```

### Issue: Tailwind styles not applying
**Solution**: Restart the dev server (Ctrl+C, then `npm run dev`)

---

## 📝 Next Steps

1. ✅ Set up Firebase (see above)
2. ✅ Create `.env.local` file
3. ✅ Test authentication flow
4. 🔲 Customize form fields as needed
5. 🔲 Integrate AI backend for roadmap generation
6. 🔲 Add your own branding/logo
7. 🔲 Deploy to Vercel/Netlify

---

## 🌐 Deployment (Optional)

### Deploy to Vercel:
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Add environment variables in Vercel dashboard
```

### Deploy to Netlify:
```bash
# Build the app
npm run build

# Deploy the .next folder
```

**Remember**: Add all environment variables to your hosting platform!

---

## 📚 Documentation

- **SETUP.md**: Detailed setup instructions
- **COMPONENTS.md**: Component reference and design specs
- **QUICKSTART.md**: This file (quick reference)

---

## 🎯 URLs

Once running, your app will have these routes:

- `/` - Landing page (auto-redirects)
- `/signin` - Authentication
- `/requirements` - Form to build roadmap
- `/roadmap` - Display generated roadmap

---

## 💡 Tips

1. **Test Firebase first**: Make sure authentication works before customizing
2. **Check console**: Open browser DevTools to see any errors
3. **Hot reload**: Changes auto-refresh in dev mode
4. **Mobile testing**: Use responsive mode in DevTools
5. **Form validation**: Try submitting empty forms to see validation

---

## ✨ Features Implemented

✅ **Authentication**
- Email/Password sign-in
- Google Sign-In
- Error handling
- Loading states

✅ **Requirements Form**
- 4-tab interface
- Form validation
- Smooth animations
- Progress indicator

✅ **Roadmap Display**
- Timeline view
- Expandable cards
- Resource breakdown
- Action buttons

✅ **Design System**
- Orbitron font
- Futuristic gray/black theme
- Consistent spacing
- Hover effects

---

## 🚨 Before You Code

Make sure:
- [ ] Firebase project is created
- [ ] Authentication methods are enabled
- [ ] `.env.local` file exists with correct credentials
- [ ] Dev server is running
- [ ] You can access http://localhost:3000

---

**Need Help?** Check SETUP.md for detailed instructions or COMPONENTS.md for design specs.

🚀 Happy coding!

