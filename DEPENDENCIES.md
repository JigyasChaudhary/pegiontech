# 📦 Dependencies & Installation Guide

This guide explains all dependencies used in the Pegiontech project.

---

## 🚀 Quick Install

### Install All At Once
```bash
npm run install:all
```

Or manually:
```bash
cd frontend && npm install
cd ../backend && npm install
cd ..
```

---

## 📋 Frontend Dependencies

### package.json Location
`frontend/package.json`

### Production Dependencies (5)

#### React 18.2.0
```bash
npm install react@^18.2.0
```
- UI library for building components
- Fast rendering with virtual DOM
- Latest stable version

#### React DOM 18.2.0
```bash
npm install react-dom@^18.2.0
```
- React rendering for web browsers
- Required with React for web apps

#### React Router DOM 6.20.0
```bash
npm install react-router-dom@^6.20.0
```
- Client-side routing
- Navigation between pages
- URL management

#### Axios 1.6.0
```bash
npm install axios@^1.6.0
```
- HTTP client for API calls
- Promise-based
- Better error handling

### Development Dependencies (5)

#### Vite 5.0.0
```bash
npm install -D vite@^5.0.0
```
- Ultra-fast build tool
- Development server
- Hot module replacement
- Lightning-fast HMR

#### @vitejs/plugin-react 4.2.0
```bash
npm install -D @vitejs/plugin-react@^4.2.0
```
- React support for Vite
- JSX transformation
- Fast refresh

#### Tailwind CSS 3.3.0
```bash
npm install -D tailwindcss@^3.3.0
```
- Utility-first CSS framework
- Responsive design
- Dark mode support

#### PostCSS 8.4.32
```bash
npm install -D postcss@^8.4.32
```
- CSS preprocessing
- Plugins support
- Autoprefixer integration

#### Autoprefixer 10.4.16
```bash
npm install -D autoprefixer@^10.4.16
```
- Adds vendor prefixes
- Cross-browser compatibility
- Works with PostCSS

### Scripts

```json
{
  "dev": "vite",                    // Start dev server
  "build": "vite build",            // Build for production
  "preview": "vite preview",        // Preview build locally
  "lint": "eslint src"              // Lint code (optional)
}
```

---

## ⚙️ Backend Dependencies

### package.json Location
`backend/package.json`

### Production Dependencies (4)

#### Express 4.18.2
```bash
npm install express@^4.18.2
```
- Web application framework
- Routing
- Middleware support
- Lightweight

#### CORS 2.8.5
```bash
npm install cors@^2.8.5
```
- Cross-origin resource sharing
- Allows frontend to access backend
- Security headers

#### Nodemailer 6.9.7
```bash
npm install nodemailer@^6.9.7
```
- Email sending library
- Gmail support
- SMTP configuration
- HTML templates

#### dotenv 16.3.1
```bash
npm install dotenv@^16.3.1
```
- Environment variables
- Loads .env file
- Secure configuration
- Production ready

### Scripts

```json
{
  "start": "node src/server.js",    // Start production server
  "dev": "node --watch src/server.js" // Start with auto-reload
}
```

---

## 📦 Version Information

### Frontend Versions
| Package | Version | Reason |
|---------|---------|--------|
| React | 18.2.0 | Latest stable |
| React DOM | 18.2.0 | Matches React |
| React Router | 6.20.0 | Latest v6 |
| Axios | 1.6.0 | Latest stable |
| Vite | 5.0.0 | Latest stable |
| Tailwind | 3.3.0 | Latest v3 |

### Backend Versions
| Package | Version | Reason |
|---------|---------|--------|
| Express | 4.18.2 | Latest v4 |
| CORS | 2.8.5 | Latest stable |
| Nodemailer | 6.9.7 | Latest v6 |
| dotenv | 16.3.1 | Latest v16 |

---

## ✅ Dependency Compatibility

### Frontend
- **Node.js**: 16.0.0+
- **npm**: 7.0.0+
- **React 18**: All modern browsers
- **Vite 5**: ES2020+ browsers

### Backend
- **Node.js**: 16.0.0+
- **npm**: 7.0.0+
- **Express**: Works on all platforms

---

## 🔄 Installation Options

### Option 1: Quick Install (Recommended)
```bash
npm run install:all
```

### Option 2: Manual Frontend
```bash
cd frontend
npm install
cd ..
```

### Option 3: Manual Backend
```bash
cd backend
npm install
cd ..
```

### Option 4: Individual Packages (Advanced)

Frontend:
```bash
cd frontend
npm install react@^18.2.0 react-dom@^18.2.0 react-router-dom@^6.20.0 axios@^1.6.0
npm install -D vite@^5.0.0 @vitejs/plugin-react@^4.2.0 tailwindcss@^3.3.0 postcss@^8.4.32 autoprefixer@^10.4.16
```

Backend:
```bash
cd backend
npm install express@^4.18.2 cors@^2.8.5 nodemailer@^6.9.7 dotenv@^16.3.1
```

---

## 🛠️ Installation Troubleshooting

### npm install fails

**Solution 1: Clear cache**
```bash
npm cache clean --force
npm install
```

**Solution 2: Delete and reinstall**
```bash
rm -r node_modules package-lock.json
npm install
```

**Solution 3: Use npm ci (exact versions)**
```bash
npm ci
```

### Node version too old

**Check version:**
```bash
node --version
npm --version
```

**Update Node.js:**
- Download from https://nodejs.org/
- Choose LTS version 16+
- Reinstall npm if needed

### Permission denied

**On Mac/Linux:**
```bash
sudo npm install -g npm
```

**On Windows:**
- Run Command Prompt as Administrator
- Then run npm install

---

## 📊 Size Information

### Frontend Bundle
- Initial: ~150KB (gzipped)
- React + Router + Axios: ~120KB
- Tailwind CSS: ~30KB
- Optimized for production

### Backend
- Express: ~7MB
- Nodemailer: ~3MB
- Total: ~12MB (node_modules)

---

## 🚀 Optimization Tips

### Reduce Bundle Size
```bash
# Production build
npm run build

# Check size
npm install -D webpack-bundle-analyzer
```

### Update Dependencies
```bash
# Check outdated
npm outdated

# Update all
npm update

# Interactive update
npm install -g npm-check-updates
ncu -i
```

---

## 🔒 Security Updates

### Check for Vulnerabilities
```bash
npm audit
```

### Fix Automatically
```bash
npm audit fix
```

### Force Update
```bash
npm audit fix --force
```

---

## 📚 Important Notes

### Frontend
- Vite requires no build step for development
- Tailwind is compiled only when used
- React Router v6 is latest major version
- Axios is lightweight HTTP client

### Backend
- Node --watch requires Node 18.11+
- Use npm start for production
- Nodemailer needs .env configuration
- CORS must match frontend origin

---

## 🎯 Next Steps

1. **Install**: `npm run install:all`
2. **Configure**: Follow [ENV_SETUP.md](ENV_SETUP.md)
3. **Start**: Follow [QUICK_START.md](QUICK_START.md)
4. **Test**: Try the contact form

---

## 💡 Tips & Tricks

### Development
- Frontend auto-reloads on changes
- Backend reloads with --watch flag
- Use browser DevTools (F12)
- Check network tab for API calls

### Production
- Always run `npm run build` first
- Check .env variables
- Monitor error logs
- Test thoroughly before launch

---

## 📞 Dependency Help

### Official Documentation
- [React](https://react.dev)
- [Vite](https://vitejs.dev)
- [Tailwind CSS](https://tailwindcss.com)
- [Express.js](https://expressjs.com)
- [Nodemailer](https://nodemailer.com)

### npm Commands
```bash
npm list                    # List installed packages
npm outdated               # Check for updates
npm audit                  # Check security
npm install <package>      # Install package
npm uninstall <package>    # Remove package
npm update                 # Update all packages
```

---

## ✅ Verification

After installation, verify:

```bash
# Check frontend
cd frontend
npm run dev
# Should start on http://localhost:3000

# In another terminal, check backend
cd backend
npm run dev
# Should start on http://localhost:5000

# Test connection
curl http://localhost:5000/health
# Should return: {"status":"Pegiontech API is running"}
```

---

**All dependencies installed and configured! Ready to build! 🚀**
