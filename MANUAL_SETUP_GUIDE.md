# 🔧 Manual Setup Guide - Step by Step

## Complete guide to manually create folder structure and run the project

---

## 📋 Prerequisites

Before starting, make sure you have:
- ✅ Node.js (version 18 or higher) - [Download](https://nodejs.org/)
- ✅ npm (comes with Node.js)
- ✅ A code editor (VS Code recommended)
- ✅ Terminal/Command Prompt
- ✅ Downloaded project files from Figma Make

---

## 🗂️ Step 1: Create Base Folder Structure

### 1.1 Create Main Project Folder

```bash
# Create project folder
mkdir mahavitaran-pole-management
cd mahavitaran-pole-management
```

### 1.2 Create All Required Folders

```bash
# Create main directories
mkdir src
mkdir public
mkdir styles
mkdir guidelines

# Create src subdirectories
mkdir src/components
mkdir src/components/ui
mkdir src/components/figma
  mkdir src/components/__tests__
mkdir src/lib
mkdir src/types

# Or on Windows, use these commands:
md src
md public
md styles
md guidelines
md src\components
md src\components\ui
md src\components\figma
md src\components\__tests__
md src\lib
md src\types
```

---

## 📁 Step 2: Organize Your Files

### 2.1 Root Level Files

Move these files to the **ROOT** of your project folder:

```
mahavitaran-pole-management/
├── package.json
├── package-lock.json
├── vite.config.ts
├── vitest.config.ts
├── vitest.setup.ts
├── tsconfig.json
├── tsconfig.app.json
├── tsconfig.node.json
├── index.html
├── .gitignore
├── Dockerfile
├── Dockerfile.dev
├── docker-compose.yml
├── docker-compose.prod.yml
├── .dockerignore
├── nginx.conf
├── Makefile
└── All .md files (README.md, DOCKER_GUIDE.md, etc.)
```

### 2.2 Move Files to /src/

Move these files into the **`/src/`** folder:

```
src/
├── main.tsx          ← Entry point
└── App.tsx           ← Main app component
```

### 2.3 Move Component Files

Move these files into **`/src/components/`**:

```
src/components/
├── LoginPage.tsx
├── ForgotPasswordPage.tsx
├── AdminDashboard.tsx
├── PageLayout.tsx
├── LeafletMap.tsx
├── ManageModule.tsx
├── DataEntryModule.tsx
├── PolesDashboardModule.tsx
├── ConnectPolesModule.tsx
├── ViewPolesModule.tsx
├── ReportsModule.tsx
└── ApprovalModule.tsx
```

### 2.4 Move UI Components

Move all UI component files into **`/src/components/ui/`**:

```
src/components/ui/
├── accordion.tsx
├── alert-dialog.tsx
├── alert.tsx
├── avatar.tsx
├── badge.tsx
├── button.tsx
├── calendar.tsx
├── card.tsx
├── checkbox.tsx
├── dialog.tsx
├── dropdown-menu.tsx
├── form.tsx
├── input.tsx
├── label.tsx
├── popover.tsx
├── select.tsx
├── separator.tsx
├── sheet.tsx
├── table.tsx
├── tabs.tsx
├── textarea.tsx
├── tooltip.tsx
└── ... (all other UI components)
```

### 2.5 Move Test Files

Move test files into **`/src/components/__tests__/`**:

```
src/components/__tests__/
├── AdminDashboard.test.tsx
├── LeafletMap.test.tsx
├── LoginPage.test.tsx
├── ManageModule.test.tsx
├── PageLayout.test.tsx
├── PolesDashboardModule.test.tsx
└── ReportsModule.test.tsx
```

### 2.6 Move Library Files

Move library files into **`/src/lib/`**:

```
src/lib/
├── auth.ts
├── mockData.ts
└── utils.ts
```

### 2.7 Move Type Files

Move type files into **`/src/types/`**:

```
src/types/
└── index.ts
```

### 2.8 Move Figma Components

Move Figma components into **`/src/components/figma/`**:

```
src/components/figma/
└── ImageWithFallback.tsx
```

### 2.9 Move Styles

Move CSS files into **`/styles/`** (root level, not src):

```
styles/
└── globals.css
```

### 2.10 Move Guidelines

Move guidelines into **`/guidelines/`** (root level, not src):

```
guidelines/
└── Guidelines.md
```

### 2.11 CI/CD Folders

Create CI/CD folders (optional, for GitHub):

```bash
mkdir -p .github/workflows

# Or on Windows:
md .github
md .github\workflows
```

Then move:
```
.github/workflows/
└── ci-cd.yml
```

---

## 📝 Step 3: Verify Your Folder Structure

Your final structure should look like this:

```
mahavitaran-pole-management/
│
├── .github/
│   └── workflows/
│       └── ci-cd.yml
│
├── src/
│   ├── components/
│   │   ├── ui/
│   │   │   ├── accordion.tsx
│   │   │   ├── button.tsx
│   │   │   ├── card.tsx
│   │   │   └── ... (all UI components)
│   │   ├── figma/
│   │   │   └── ImageWithFallback.tsx
│   │   ├── __tests__/
│   │   │   ├── AdminDashboard.test.tsx
│   │   │   └── ... (all test files)
│   │   ├── LoginPage.tsx
│   │   ├── AdminDashboard.tsx
│   │   ├── PageLayout.tsx
│   │   └── ... (all main components)
│   │
│   ├── lib/
│   │   ├── auth.ts
│   │   ├── mockData.ts
│   │   └── utils.ts
│   │
│   ├── types/
│   │   └── index.ts
│   │
│   ├── main.tsx
│   └── App.tsx
│
├── styles/
│   └── globals.css
│
├── guidelines/
│   └── Guidelines.md
│
├── public/
│   └── (any public assets)
│
├── index.html
├── package.json
├── package-lock.json
├── vite.config.ts
├── vitest.config.ts
├── vitest.setup.ts
├── tsconfig.json
├── tsconfig.app.json
├── tsconfig.node.json
├── Dockerfile
├── Dockerfile.dev
├── docker-compose.yml
├── docker-compose.prod.yml
├── .dockerignore
├── nginx.conf
├── Makefile
├── .gitignore
├── .gitlab-ci.yml
├── README.md
├── DOCKER_GUIDE.md
├── COMPLETE_SETUP_GUIDE.md
└── ... (all other .md files)
```

---

## ✅ Step 4: Verify File Contents

### 4.1 Check `/src/main.tsx`

Make sure it looks like this:

```tsx
import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.tsx";
import "../styles/globals.css";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
```

**Key points:**
- ✅ CSS import: `"../styles/globals.css"`
- ✅ App import: `"./App.tsx"`

### 4.2 Check `/src/App.tsx`

Make sure it looks like this:

```tsx
import { useState, useEffect } from "react";
import LoginPage from "./components/LoginPage";
import AdminDashboard from "./components/AdminDashboard";
import { Toaster } from "sonner@2.0.3";
// ... rest of imports

export default function App() {
  // ... component code
}
```

**Key points:**
- ✅ All imports use `"./components/..."` (relative paths)
- ✅ Default export at the bottom

### 4.3 Check `tsconfig.json`

Make sure it includes:

```json
{
  "files": [],
  "references": [
    { "path": "./tsconfig.app.json" },
    { "path": "./tsconfig.node.json" }
  ]
}
```

### 4.4 Check `tsconfig.app.json`

Make sure the `include` section lists all directories:

```json
{
  "compilerOptions": {
    // ... other options
  },
  "include": [
    "src",
    "components",
    "lib",
    "types",
    "styles"
  ]
}
```

---

## 🚀 Step 5: Install Dependencies

### 5.1 Open Terminal in Project Folder

```bash
cd mahavitaran-pole-management
```

### 5.2 Install All Dependencies

```bash
npm install
```

This will:
- Read `package.json`
- Download all required packages
- Create `node_modules` folder
- Create/update `package-lock.json`

**Wait time:** 2-5 minutes depending on internet speed

### 5.3 Verify Installation

Check if `node_modules` folder was created:

```bash
ls node_modules
# or on Windows:
dir node_modules
```

You should see hundreds of folders (React, TypeScript, etc.)

---

## ▶️ Step 6: Run the Project

### Option 1: Traditional Development Server

```bash
npm run dev
```

**You should see:**
```
  VITE v5.0.8  ready in 234 ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: use --host to expose
  ➜  press h to show help
```

**Open your browser to:** `http://localhost:5173`

### Option 2: Build for Production

```bash
npm run build
```

This creates a `dist/` folder with optimized files.

### Option 3: Preview Production Build

```bash
npm run preview
```

Opens the built version at `http://localhost:4173`

---

## 🐳 Step 7: Run with Docker (Optional)

### 7.1 Install Docker

If you haven't already:
- **Windows/Mac:** [Docker Desktop](https://www.docker.com/products/docker-desktop/)
- **Linux:** `curl -fsSL https://get.docker.com | sh`

### 7.2 Verify Docker Installation

```bash
docker --version
docker-compose --version
```

### 7.3 Run Development Server with Docker

```bash
docker-compose up dev
```

**Access at:** `http://localhost:5173`

### 7.4 Run Production Server with Docker

```bash
docker-compose up prod
```

**Access at:** `http://localhost:8080`

### 7.5 Using Makefile (Easiest!)

```bash
# Show all available commands
make help

# Quick start with Docker
make docker-quick-start

# Start production in background
make docker-prod-bg

# View logs
make docker-logs

# Stop containers
make docker-stop
```

---

## 🧪 Step 8: Run Tests

### 8.1 Run All Tests

```bash
npm test
```

This starts Vitest in watch mode.

### 8.2 Run Tests Once (CI Mode)

```bash
npm run test:run
```

### 8.3 Run Tests with Coverage

```bash
npm run test:coverage
```

This creates a `coverage/` folder with reports.

### 8.4 Run Tests with UI

```bash
npm run test:ui
```

Opens a browser UI at `http://localhost:51204`

---

## 🔍 Step 9: Verify Everything Works

### 9.1 Check Dev Server

1. ✅ Run `npm run dev`
2. ✅ Open `http://localhost:5173`
3. ✅ You should see the login page
4. ✅ Try logging in:
   - Email: `admin@mahavitaran.com`
   - Password: `admin123`

### 9.2 Check Build

1. ✅ Run `npm run build`
2. ✅ Check that `dist/` folder was created
3. ✅ No TypeScript errors in terminal

### 9.3 Check Tests

1. ✅ Run `npm run test:run`
2. ✅ All 175+ tests should pass
3. ✅ No failures

### 9.4 Check Type Checking

```bash
npm run lint
```

Should complete with no errors.

---

## 🐛 Troubleshooting

### Issue 1: "Could not resolve build entry"

**Cause:** Files not in `/src/` folder

**Fix:**
1. Move `main.tsx` and `App.tsx` to `/src/`
2. Update imports in `main.tsx`:
   ```tsx
   import App from "./App.tsx";
   import "../styles/globals.css";
   ```

### Issue 2: "Cannot find module"

**Cause:** Incorrect import paths

**Fix:**
- Use relative paths: `"./components/LoginPage"`
- Not absolute paths: `"/components/LoginPage"`

### Issue 3: Module not found errors

**Cause:** Dependencies not installed

**Fix:**
```bash
rm -rf node_modules package-lock.json
npm install
```

### Issue 4: TypeScript errors

**Cause:** `tsconfig.json` not configured correctly

**Fix:**
- Make sure `tsconfig.app.json` includes all directories
- Check that files are in correct folders

### Issue 5: CSS not loading

**Cause:** Wrong CSS import path

**Fix:** In `main.tsx`:
```tsx
import "../styles/globals.css";  // ✅ Correct
// NOT: import "./styles/globals.css"  // ❌ Wrong
```

### Issue 6: Port already in use

**Cause:** Another app using port 5173

**Fix:**
```bash
# Kill process on port 5173
# Mac/Linux:
lsof -ti:5173 | xargs kill -9

# Windows:
netstat -ano | findstr :5173
taskkill /PID <PID> /F
```

### Issue 7: Docker won't start

**Cause:** Docker not running

**Fix:**
- Open Docker Desktop
- Wait for it to fully start
- Try command again

### Issue 8: Makefile commands not working

**Cause 1:** Makefile uses tabs, not spaces

**Fix:** If you edited Makefile, make sure indentation uses TABS

**Cause 2:** Windows doesn't support `make` by default

**Fix:** 
- Install [Chocolatey](https://chocolatey.org/install)
- Then: `choco install make`
- Or use Docker commands directly

---

## 📝 Quick Command Reference

### Development Commands

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Run tests
npm test

# Run tests once
npm run test:run

# Generate coverage
npm run test:coverage

# Type check
npm run lint
```

### Docker Commands

```bash
# Development
docker-compose up dev

# Production
docker-compose up prod

# Background mode
docker-compose up -d dev

# View logs
docker-compose logs -f

# Stop containers
docker-compose down

# Clean everything
docker-compose down -v
docker system prune -a
```

### Makefile Commands

```bash
# Show all commands
make help

# Quick start
make quick-start

# Docker quick start
make docker-quick-start

# Run tests
make test

# Verify everything
make verify

# Docker prod (background)
make docker-prod-bg

# View logs
make docker-logs

# Clean Docker
make docker-clean
```

---

## ✅ Success Checklist

Before you're done, verify:

- [ ] All folders created
- [ ] All files in correct locations
- [ ] `npm install` completed successfully
- [ ] `npm run dev` starts without errors
- [ ] Can access `http://localhost:5173`
- [ ] Can login with demo credentials
- [ ] `npm run build` completes successfully
- [ ] `npm run test:run` passes all tests
- [ ] `npm run lint` shows no errors

**If all checked ✅, you're ready to go! 🎉**

---

## 📚 Next Steps

Now that your project is set up:

1. **Explore the app**
   - Login as admin: `admin@mahavitaran.com` / `admin123`
   - Try all 7 modules
   - View the interactive map
   - Check the dashboard analytics

2. **Read the documentation**
   - `README.md` - Feature overview
   - `DOCKER_GUIDE.md` - Docker & CI/CD
   - `TESTING_GUIDE.md` - How to write tests

3. **Try Docker** (if installed)
   ```bash
   make docker-quick-start
   ```

4. **Set up CI/CD** (optional)
   - Push to GitHub
   - Add secrets
   - Pipeline runs automatically

5. **Deploy** (when ready)
   - See `DOCKER_GUIDE.md` for deployment options
   - Choose from 10+ platforms
   - One-command deploy: `make deploy-docker`

---

## 🎓 Learning Resources

### Understanding the Project

- **File Structure:** `PROJECT_STRUCTURE_FIXED.md`
- **Testing:** `TESTING_GUIDE.md`
- **Development:** `guidelines/Guidelines.md`

### External Resources

- **React:** https://react.dev/learn
- **TypeScript:** https://www.typescriptlang.org/docs/
- **Tailwind CSS:** https://tailwindcss.com/docs
- **Vite:** https://vitejs.dev/guide/
- **Vitest:** https://vitest.dev/guide/
- **Docker:** https://docs.docker.com/get-started/

---

## 💬 Need Help?

### Common Questions

**Q: Which method should I use?**
A: Start with traditional (`npm run dev`). Try Docker later.

**Q: Do I need Docker?**
A: No, it's optional. Docker is for deployment and consistency.

**Q: Can I skip tests?**
A: Tests are optional for development but recommended.

**Q: How do I add new features?**
A: See `guidelines/Guidelines.md` for development guidelines.

**Q: Where do I make changes?**
A: All source code is in `/src/` folder.

---

## 🎉 Congratulations!

You've successfully set up the Mahavitaran Pole Management System manually!

**What you've accomplished:**
- ✅ Created proper folder structure
- ✅ Organized all files correctly
- ✅ Installed dependencies
- ✅ Got the app running
- ✅ Verified everything works

**Now you can:**
- 🎨 Customize the UI
- 🔧 Add new features
- 🧪 Write more tests
- 🚀 Deploy to production
- 📦 Share with your team

**Happy coding! 💻**

---

*Last Updated: February 9, 2026*
*Manual Setup Guide v1.0*
