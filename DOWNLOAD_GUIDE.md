# 📥 Download & Setup Guide

If you're experiencing issues downloading the code via API, follow this manual setup guide.

---

## 🚨 Quick Fix for Build Error

The error "could not resolve build entry" occurs because essential configuration files are missing. I've now created all necessary files:

✅ `/index.html` - HTML entry point
✅ `/vite.config.ts` - Vite configuration
✅ `/tsconfig.json` - TypeScript configuration
✅ `/tsconfig.node.json` - TypeScript node configuration
✅ `/src/main.tsx` - React entry point

---

## 📂 Required Project Structure

Your project should have this structure:

```
mahavitaran-pole-management/
├── index.html                          # ← HTML entry point (REQUIRED)
├── vite.config.ts                      # ← Vite config (REQUIRED)
├── tsconfig.json                       # ← TypeScript config (REQUIRED)
├── tsconfig.node.json                  # ← TypeScript node config (REQUIRED)
├── package.json                        # ← Dependencies (REQUIRED)
├── vitest.config.ts                    # ← Test configuration
├── vitest.setup.ts                     # ← Test setup
│
├── src/                                # ← Source directory (REQUIRED)
│   ├── main.tsx                        # ← React entry point (REQUIRED)
│   ├── App.tsx                         # ← Main app component (REQUIRED)
│   │
│   ├── components/
│   │   ├── LoginPage.tsx
│   │   ├── ForgotPasswordPage.tsx
│   │   ├── AdminDashboard.tsx
│   │   ├── PageLayout.tsx
│   │   ├── LeafletMap.tsx
│   │   ├── ManageModule.tsx
│   │   ├── DataEntryModule.tsx
│   │   ├── PolesDashboardModule.tsx
│   │   ├── ConnectPolesModule.tsx
│   │   ├── ViewPolesModule.tsx
│   │   ├── ReportsModule.tsx
│   │   ├── ApprovalModule.tsx
│   │   │
│   │   ├── ui/                         # shadcn/ui components (30+ files)
│   │   │   ├── button.tsx
│   │   │   ├── card.tsx
│   │   │   ├── input.tsx
│   │   │   ├── ... (and more)
│   │   │   └── utils.ts
│   │   │
│   │   ├── figma/
│   │   │   └── ImageWithFallback.tsx
│   │   │
│   │   └── __tests__/                  # Test files
│   │       ├── AdminDashboard.test.tsx
│   │       ├── LeafletMap.test.tsx
│   │       └── ... (7 test files)
│   │
│   ├── lib/
│   │   ├── auth.ts
│   │   └── mockData.ts
│   │
│   ├── types/
│   │   └── index.ts
│   │
│   └── styles/
│       └── globals.css
│
├── guidelines/
│   └── Guidelines.md
│
├── README.md
├── TESTING_GUIDE.md
├── TEST_DOCUMENTATION.md
├── FILE_STRUCTURE.md
└── Attributions.md
```

---

## 🔧 Method 1: Manual File Creation

### Step 1: Create Project Directory
```bash
mkdir mahavitaran-pole-management
cd mahavitaran-pole-management
```

### Step 2: Initialize npm Project
```bash
npm init -y
```

### Step 3: Copy package.json Content
Replace the generated `package.json` with the complete version from this project.

### Step 4: Install Dependencies
```bash
npm install
```

### Step 5: Create Directory Structure
```bash
mkdir -p src/components/ui
mkdir -p src/components/figma
mkdir -p src/components/__tests__
mkdir -p src/lib
mkdir -p src/types
mkdir -p src/styles
mkdir -p guidelines
```

### Step 6: Copy All Files
Manually copy each file from Figma Make to your local directory following the structure above.

**Critical Files to Copy First:**
1. `index.html` (root)
2. `vite.config.ts` (root)
3. `tsconfig.json` (root)
4. `tsconfig.node.json` (root)
5. `src/main.tsx` (entry point)
6. `src/App.tsx` (main component)
7. `src/styles/globals.css` (styles)

### Step 7: Run the Application
```bash
npm run dev
```

---

## 🔧 Method 2: Download as ZIP (Recommended)

If Figma Make provides a "Download ZIP" option:

1. Click **Download ZIP** button in Figma Make
2. Extract the ZIP file
3. Open terminal in the extracted directory
4. Run: `npm install`
5. Run: `npm run dev`

---

## 🔧 Method 3: Export Individual Files

### Using Figma Make Interface:

1. **Select All Files** in the file explorer
2. **Right-click** → Copy or Download
3. **Paste** into your local project directory
4. Ensure the directory structure matches the layout above

### Critical Configuration Files:

#### `/index.html`
```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <link rel="icon" type="image/svg+xml" href="/vite.svg" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css" />
    <title>Mahavitaran Pole Management System</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>
```

#### `/src/main.tsx`
```typescript
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './styles/globals.css';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
```

#### `/vite.config.ts`
```typescript
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  server: {
    port: 5173,
    host: true,
    open: true,
  },
  build: {
    outDir: 'dist',
    sourcemap: true,
  },
});
```

---

## ✅ Verify Installation

After setup, verify everything works:

### 1. Check Dependencies
```bash
npm list --depth=0
```

### 2. Type Check
```bash
npm run lint
```

### 3. Run Tests
```bash
npm test
```

### 4. Start Dev Server
```bash
npm run dev
```

You should see:
```
  VITE v5.0.8  ready in 500 ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: use --host to expose
  ➜  press h to show help
```

### 5. Open in Browser
Navigate to `http://localhost:5173`

You should see the **Login Page** with Mahavitaran branding.

---

## 🐛 Troubleshooting

### Error: "Cannot find module 'vite'"
**Solution:**
```bash
npm install
```

### Error: "Could not resolve build entry"
**Solution:** Ensure these files exist:
- `/index.html`
- `/src/main.tsx`
- `/vite.config.ts`

### Error: "Cannot find module './App'"
**Solution:** Make sure `/src/App.tsx` exists and has a default export:
```typescript
export default function App() { ... }
```

### Error: "Failed to resolve import './components/..."
**Solution:** Check that all component files are in `/src/components/`

### Error: Tailwind styles not loading
**Solution:** Ensure `/src/styles/globals.css` is imported in `main.tsx`

### Error: Leaflet map not displaying
**Solution:** Check that Leaflet CSS is included in `index.html`:
```html
<link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css" />
```

### Error: Module not found errors for @radix-ui packages
**Solution:**
```bash
npm install --save-exact @radix-ui/react-accordion@1.2.3
npm install --save-exact @radix-ui/react-alert-dialog@1.1.6
# ... repeat for other @radix-ui packages
```

Or install all at once:
```bash
npm install
```

---

## 📋 File Checklist

Before running the app, ensure you have:

### Root Files
- [ ] `index.html`
- [ ] `package.json`
- [ ] `vite.config.ts`
- [ ] `tsconfig.json`
- [ ] `tsconfig.node.json`
- [ ] `vitest.config.ts`
- [ ] `vitest.setup.ts`

### Source Files (src/)
- [ ] `src/main.tsx`
- [ ] `src/App.tsx`
- [ ] `src/styles/globals.css`
- [ ] `src/types/index.ts`
- [ ] `src/lib/auth.ts`
- [ ] `src/lib/mockData.ts`

### Components (src/components/)
- [ ] All 12 main component files (.tsx)
- [ ] All 30+ UI component files (src/components/ui/)
- [ ] Test files (src/components/__tests__/)
- [ ] ImageWithFallback.tsx (src/components/figma/)

### Documentation
- [ ] `README.md`
- [ ] `TESTING_GUIDE.md`
- [ ] `TEST_DOCUMENTATION.md`
- [ ] `FILE_STRUCTURE.md`

---

## 🚀 Alternative: Clone from Git Repository

If you've pushed this to a Git repository:

```bash
git clone <repository-url>
cd mahavitaran-pole-management
npm install
npm run dev
```

---

## 💡 Tips for Success

1. **Use the Correct Node Version:** Ensure Node.js >= 18.0.0
   ```bash
   node --version
   ```

2. **Clear npm Cache** if you encounter issues:
   ```bash
   npm cache clean --force
   ```

3. **Delete node_modules and reinstall**:
   ```bash
   rm -rf node_modules package-lock.json
   npm install
   ```

4. **Check Port 5173** is available:
   ```bash
   # On macOS/Linux
   lsof -i :5173
   
   # On Windows
   netstat -ano | findstr :5173
   ```

5. **Use Latest npm**:
   ```bash
   npm install -g npm@latest
   ```

---

## 📞 Still Having Issues?

If you're still experiencing problems:

1. **Verify all files exist** using the checklist above
2. **Check error logs** carefully - they usually indicate the missing file
3. **Ensure correct directory structure** - Files must be in `/src/` not root
4. **Review package.json** - Make sure all dependencies are listed
5. **Clear browser cache** and try again

---

## 📦 Quick Start Script

Create a `setup.sh` file with this content:

```bash
#!/bin/bash

echo "🚀 Setting up Mahavitaran Pole Management System..."

# Create directories
mkdir -p src/components/ui
mkdir -p src/components/figma
mkdir -p src/components/__tests__
mkdir -p src/lib
mkdir -p src/types
mkdir -p src/styles
mkdir -p guidelines

echo "✅ Directories created"

# Install dependencies
npm install

echo "✅ Dependencies installed"

# Start dev server
npm run dev

echo "✅ Development server started"
```

Run it:
```bash
chmod +x setup.sh
./setup.sh
```

---

## 🎯 Final Checklist

Before considering the setup complete:

- [ ] All dependencies installed (`node_modules` exists)
- [ ] Development server starts without errors
- [ ] Login page loads in browser
- [ ] Can log in with demo credentials
- [ ] Dashboard displays after login
- [ ] All modules are accessible
- [ ] Maps display correctly (Leaflet loads)
- [ ] No console errors in browser
- [ ] Tests run successfully (`npm test`)
- [ ] Build completes (`npm run build`)

---

**If everything is checked, you're ready to develop! 🎉**

For any questions, refer to the main `README.md` file or the testing guides.
