# Installation Guide

## Prerequisites

Before installing, make sure you have:

1. **Node.js** (version 18 or higher)
   - Download from: https://nodejs.org/
   - Verify installation: `node --version`
   - Should show: `v18.x.x` or higher

2. **npm** (comes with Node.js)
   - Verify installation: `npm --version`
   - Should show: `9.x.x` or higher

## Installation Methods

### Method 1: Quick Install (Recommended)

Open a terminal in the project root directory and run:

```bash
npm run install:all
```

This single command will install all dependencies for:
- Root project
- Backend
- Frontend

### Method 2: Manual Install (Step by Step)

If you prefer to install manually:

#### Step 1: Install Root Dependencies
```bash
npm install
```

#### Step 2: Install Backend Dependencies
```bash
cd backend
npm install
cd ..
```

#### Step 3: Install Frontend Dependencies
```bash
cd frontend
npm install
cd ..
```

## What Gets Installed

### Backend Dependencies
- `express` - Web framework
- `cors` - Cross-origin resource sharing
- `jsonwebtoken` - JWT authentication
- `bcryptjs` - Password hashing
- `dotenv` - Environment variables
- `multer` - File uploads

### Frontend Dependencies
- `react` - UI library
- `react-dom` - React DOM renderer
- `react-router-dom` - Routing
- `axios` - HTTP client
- `recharts` - Charts library
- `tailwindcss` - CSS framework
- `vite` - Build tool

## Verification

After installation, verify everything is installed:

### Check Backend
```bash
cd backend
npm list --depth=0
```

You should see all backend packages listed.

### Check Frontend
```bash
cd frontend
npm list --depth=0
```

You should see all frontend packages listed.

## Common Issues & Solutions

### Issue: "npm: command not found"
**Solution:** Install Node.js from https://nodejs.org/

### Issue: "Permission denied" errors
**Solution (Windows):** Run terminal as Administrator
**Solution (Mac/Linux):** Use `sudo` or fix npm permissions:
```bash
mkdir ~/.npm-global
npm config set prefix '~/.npm-global'
```

### Issue: "EACCES: permission denied"
**Solution:** Don't use sudo with npm. Fix permissions instead:
```bash
sudo chown -R $(whoami) ~/.npm
```

### Issue: Installation takes too long
**Solution:** This is normal. npm needs to download all packages. Be patient.

### Issue: "Cannot find module" errors
**Solution:** Make sure you ran `npm install` in the correct directory:
- Root: `npm install`
- Backend: `cd backend && npm install`
- Frontend: `cd frontend && npm install`

## Post-Installation

After successful installation:

1. **Create environment file** (optional):
   ```bash
   cd backend
   # Create .env file with:
   # PORT=5000
   # JWT_SECRET=your-secret-key
   ```

2. **Start the servers**:
   - Backend: `cd backend && npm run dev`
   - Frontend: `cd frontend && npm run dev`

## File Sizes

After installation:
- `node_modules/` in root: ~50 MB
- `node_modules/` in backend: ~30 MB
- `node_modules/` in frontend: ~200 MB

**Total:** Approximately 280 MB

## Alternative: Using Yarn

If you prefer Yarn instead of npm:

```bash
# Install Yarn globally
npm install -g yarn

# Then use yarn instead of npm
yarn install
cd backend && yarn install
cd ../frontend && yarn install
```

## Next Steps

After installation is complete:

1. ✅ Dependencies installed
2. ⏭️ Start backend: `cd backend && npm run dev`
3. ⏭️ Start frontend: `cd frontend && npm run dev`
4. ⏭️ Open browser: http://localhost:3000

See `QUICKSTART.md` for running instructions.



