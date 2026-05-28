# 🔄 Project Structure Migration Guide

## Problem
The build error occurs because your files are in the **root directory**, but Vite expects them in the **`/src/` directory**.

---

## ✅ AUTOMATED SOLUTION (Recommended)

### For macOS/Linux:

Create a file called `migrate.sh` and paste this:

```bash
#!/bin/bash

echo "🚀 Migrating Mahavitaran project structure..."

# Create src directory structure
echo "📁 Creating /src/ directory structure..."
mkdir -p src/components/ui
mkdir -p src/components/figma
mkdir -p src/components/__tests__
mkdir -p src/lib
mkdir -p src/types
mkdir -p src/styles

# Move main source files
echo "📦 Moving App.tsx to /src/..."
if [ -f "App.tsx" ]; then
  mv App.tsx src/ 2>/dev/null || cp App.tsx src/
fi

# Move directories
echo "📦 Moving components/ to /src/..."
if [ -d "components" ]; then
  cp -r components/* src/components/ 2>/dev/null
fi

echo "📦 Moving lib/ to /src/..."
if [ -d "lib" ]; then
  cp -r lib/* src/lib/ 2>/dev/null
fi

echo "📦 Moving types/ to /src/..."
if [ -d "types" ]; then
  cp -r types/* src/types/ 2>/dev/null
fi

echo "📦 Moving styles/ to /src/..."
if [ -d "styles" ]; then
  cp -r styles/* src/styles/ 2>/dev/null
fi

echo "✅ Migration complete!"
echo ""
echo "Next steps:"
echo "1. Run: npm install"
echo "2. Run: npm run dev"
echo "3. Open: http://localhost:5173"
```

**Run it:**
```bash
chmod +x migrate.sh
./migrate.sh
npm install
npm run dev
```

### For Windows (PowerShell):

Create a file called `migrate.ps1` and paste this:

```powershell
Write-Host "🚀 Migrating Mahavitaran project structure..." -ForegroundColor Green

# Create src directory structure
Write-Host "📁 Creating /src/ directory structure..." -ForegroundColor Yellow
New-Item -ItemType Directory -Force -Path "src\components\ui" | Out-Null
New-Item -ItemType Directory -Force -Path "src\components\figma" | Out-Null
New-Item -ItemType Directory -Force -Path "src\components\__tests__" | Out-Null
New-Item -ItemType Directory -Force -Path "src\lib" | Out-Null
New-Item -ItemType Directory -Force -Path "src\types" | Out-Null
New-Item -ItemType Directory -Force -Path "src\styles" | Out-Null

# Move main source files
Write-Host "📦 Moving App.tsx to /src/..." -ForegroundColor Yellow
if (Test-Path "App.tsx") {
    Copy-Item "App.tsx" "src\" -Force
}

# Move directories
Write-Host "📦 Moving components/ to /src/..." -ForegroundColor Yellow
if (Test-Path "components") {
    Copy-Item "components\*" "src\components\" -Recurse -Force
}

Write-Host "📦 Moving lib/ to /src/..." -ForegroundColor Yellow
if (Test-Path "lib") {
    Copy-Item "lib\*" "src\lib\" -Recurse -Force
}

Write-Host "📦 Moving types/ to /src/..." -ForegroundColor Yellow
if (Test-Path "types") {
    Copy-Item "types\*" "src\types\" -Recurse -Force
}

Write-Host "📦 Moving styles/ to /src/..." -ForegroundColor Yellow
if (Test-Path "styles") {
    Copy-Item "styles\*" "src\styles\" -Recurse -Force
}

Write-Host "✅ Migration complete!" -ForegroundColor Green
Write-Host ""
Write-Host "Next steps:" -ForegroundColor Cyan
Write-Host "1. Run: npm install"
Write-Host "2. Run: npm run dev"
Write-Host "3. Open: http://localhost:5173"
```

**Run it:**
```powershell
.\migrate.ps1
npm install
npm run dev
```

---

## 🔧 MANUAL SOLUTION

If scripts don't work, follow these steps:

### Step 1: Create Directory Structure

```bash
mkdir -p src/components/ui
mkdir -p src/components/figma
mkdir -p src/components/__tests__
mkdir -p src/lib
mkdir -p src/types
mkdir -p src/styles
```

### Step 2: Move Files to /src/

**From Root → To src/:**
```bash
# Move App.tsx
mv App.tsx src/App.tsx

# Or copy if mv doesn't work:
cp App.tsx src/App.tsx
```

**Move Directories:**
```bash
# Components
cp -r components/* src/components/

# Libraries
cp -r lib/* src/lib/

# Types
cp -r types/* src/types/

# Styles
cp -r styles/* src/styles/
```

### Step 3: Create Entry Point

Create `/src/main.tsx`:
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

### Step 4: Verify Structure

Your project should now look like:
```
mahavitaran-pole-management/
├── index.html
├── vite.config.ts
├── tsconfig.json
├── package.json
│
├── src/                          ← All source files here
│   ├── main.tsx                  ← Entry point
│   ├── App.tsx                   ← Main app
│   ├── components/
│   │   ├── LoginPage.tsx
│   │   ├── AdminDashboard.tsx
│   │   ├── ... (other components)
│   │   ├── ui/
│   │   │   └── ... (30+ UI components)
│   │   └── __tests__/
│   │       └── ... (test files)
│   ├── lib/
│   │   ├── auth.ts
│   │   └── mockData.ts
│   ├── types/
│   │   └── index.ts
│   └── styles/
│       └── globals.css
│
└── (old files can stay in root - they won't interfere)
```

### Step 5: Install & Run

```bash
npm install
npm run dev
```

---

## 🎯 Verification Checklist

After migration, verify:

- [ ] `/src/main.tsx` exists
- [ ] `/src/App.tsx` exists
- [ ] `/src/components/` directory exists with all components
- [ ] `/src/lib/auth.ts` exists
- [ ] `/src/lib/mockData.ts` exists
- [ ] `/src/types/index.ts` exists
- [ ] `/src/styles/globals.css` exists
- [ ] `/index.html` exists in root
- [ ] `/vite.config.ts` exists in root
- [ ] `/package.json` exists in root

---

## 🐛 Troubleshooting

### "Cannot find module './App'"
✅ Make sure `/src/App.tsx` exists with default export:
```typescript
export default function App() { ... }
```

### "Cannot find module './components/..."
✅ Make sure all components are in `/src/components/`

### "Cannot find module './styles/globals.css'"
✅ Make sure `/src/styles/globals.css` exists

### Still getting build errors?
✅ Delete and reinstall:
```bash
rm -rf node_modules package-lock.json
npm install
npm run dev
```

---

## 📋 Quick Reference: Required Files

### Root Directory Files:
```
/index.html                  ✅ Created
/vite.config.ts             ✅ Created
/tsconfig.json              ✅ Created
/tsconfig.node.json         ✅ Created
/package.json               ✅ Exists
```

### Source Directory Files (/src/):
```
/src/main.tsx               ✅ Created
/src/App.tsx                ⚠️  MUST MOVE HERE
/src/components/            ⚠️  MUST MOVE HERE
/src/lib/                   ⚠️  MUST MOVE HERE
/src/types/                 ⚠️  MUST MOVE HERE
/src/styles/                ⚠️  MUST MOVE HERE
```

---

## 💡 Pro Tips

1. **Don't Delete Old Files Yet** - Keep them as backup until you verify everything works

2. **Use Copy Instead of Move** - Safer to copy first:
   ```bash
   cp -r components src/
   ```

3. **Check File Permissions** - Make sure you have write access:
   ```bash
   chmod -R 755 src/
   ```

4. **Clear Cache** if issues persist:
   ```bash
   rm -rf node_modules .vite
   npm install
   ```

---

## ✅ Success Indicators

You'll know it worked when:

1. ✅ `npm run dev` starts without errors
2. ✅ Browser opens to `http://localhost:5173`
3. ✅ Login page displays correctly
4. ✅ No "Could not resolve build entry" error
5. ✅ No module resolution errors

---

## 🎉 After Successful Migration

Once everything works:

1. **Test the application:**
   - Log in with: `admin@mahavitaran.com` / `admin123`
   - Navigate through all modules
   - Check that maps load correctly

2. **Run tests:**
   ```bash
   npm test
   ```

3. **Build for production:**
   ```bash
   npm run build
   ```

4. **(Optional) Clean up old files:**
   ```bash
   # Only after verifying everything works!
   rm -rf App.tsx components lib types styles
   ```

---

**Need more help?** Check:
- `/BUILD_ERROR_FIX.md` - Quick fix guide
- `/DOWNLOAD_GUIDE.md` - Complete download guide
- `/README.md` - Full documentation

**The migration is simple - just move your files from root to `/src/`! 🚀**
