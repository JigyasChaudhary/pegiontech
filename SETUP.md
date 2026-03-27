# Pegiontech Setup & Deployment Guide

## Local Development Setup

### Step 1: Initial Setup

1. **Open Project in VS Code**
   ```bash
   code pegiontech
   ```

2. **Install All Dependencies**
   ```bash
   npm run install:all
   ```
   Or manually:
   ```bash
   cd frontend && npm install && cd ../backend && npm install && cd ..
   ```

### Step 2: Configure Backend

1. **Create .env file in backend folder**
   ```bash
   cp backend/.env.example backend/.env
   ```

2. **Edit `backend/.env`** with your Gmail credentials:
   ```env
   PORT=5000
   EMAIL_USER=your_email@gmail.com
   EMAIL_PASS=your_16_character_app_password
   CONTACT_EMAIL=pegioninfotech@gmail.com
   NODE_ENV=development
   ```

3. **Gmail App Password Setup:**
   - Go to https://myaccount.google.com/apppasswords
   - Select "Mail" and "Windows Computer"
   - Copy the 16-character password
   - Paste into `.env` as `EMAIL_PASS`

### Step 3: Run Development Servers

**Option A: Separate Terminals**

Terminal 1 - Start Backend:
```bash
cd backend
npm run dev
# Server runs on http://localhost:5000
```

Terminal 2 - Start Frontend:
```bash
cd frontend
npm run dev
# App runs on http://localhost:3000
```

**Option B: Using VS Code Tasks**
- Open Command Palette (Ctrl+Shift+P)
- Run "Tasks: Run Task"
- Select "dev:backend" and "dev:frontend"

### Step 4: Test the Application

1. Open http://localhost:3000 in your browser
2. Test all sections:
   - Navigation (Header)
   - Hero section with CTA buttons
   - Tech stack showcase
   - Services section
   - About section
   - Testimonials
   - Contact form (test email sending)
   - Footer links

3. Test Contact Form:
   - Fill in name, email, and project brief
   - Click "Send"
   - Check both emails received:
     - Confirmation to client email
     - Notification to pegioninfotech@gmail.com

## Build for Production

### Frontend Build
```bash
cd frontend
npm run build
# Output: frontend/dist/
```

### Backend Production
```bash
cd backend
npm start
```

## Deployment Options

### Frontend Deployment

**Vercel (Recommended)**
1. Push code to GitHub
2. Connect repo to Vercel
3. Set environment variable for API URL
4. Deploy

**Netlify**
1. Connect GitHub repo
2. Build command: `npm run build` (in frontend)
3. Publish directory: `dist`
4. Deploy

**Other Options**
- AWS S3 + CloudFront
- Google Cloud Storage
- GitHub Pages (requires changes)

### Backend Deployment

**Heroku**
```bash
# Install Heroku CLI
heroku login
heroku create pegiontech-api
heroku config:set EMAIL_USER=xxx EMAIL_PASS=xxx CONTACT_EMAIL=xxx
git push heroku main
```

**Railway.app**
1. Connect GitHub repo
2. Add service
3. Set environment variables
4. Deploy

**AWS EC2**
1. Launch Node.js instance
2. Clone repo
3. Install dependencies
4. Use PM2 for process management
5. Set up nginx as reverse proxy

**DigitalOcean**
1. Create Droplet
2. SSH into droplet
3. Install Node.js
4. Clone and setup project
5. Configure PM2 and nginx

## Environment Variables Checklist

### Frontend (.env.local - optional)
```env
VITE_API_URL=https://your-backend-domain.com
```

### Backend (.env - REQUIRED)
```env
PORT=5000
EMAIL_USER=your_gmail@gmail.com
EMAIL_PASS=your_app_password
CONTACT_EMAIL=pegioninfotech@gmail.com
NODE_ENV=production
CORS_ORIGIN=https://your-domain.com
```

## Troubleshooting

### Port Already in Use
```bash
# Windows
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# Mac/Linux
lsof -i :5000
kill -9 <PID>
```

### Email Not Sending
1. Verify Gmail App Password (16 characters)
2. Enable "Less secure app access" if 2FA not set up
3. Check `.env` variables exactly match
4. Verify CONTACT_EMAIL is valid
5. Check spam folder

### CORS Errors
1. Verify backend CORS_ORIGIN matches frontend URL
2. Check proxy configuration in vite.config.js
3. Ensure backend is running on correct port

### Dependencies Issues
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
```

## Performance Optimization

### Frontend
- Run `npm run build` to create optimized bundle
- Enable gzip compression
- Implement lazy loading for images
- Cache busting with Vite

### Backend
- Use clustering with Node.js cluster module
- Implement rate limiting
- Cache email templates
- Use PM2 for process management

## Security Checklist

- [ ] Environment variables not committed to git
- [ ] HTTPS enabled in production
- [ ] CORS properly configured
- [ ] Input validation on backend
- [ ] Rate limiting on contact endpoint
- [ ] Email password not exposed
- [ ] Update dependencies regularly
- [ ] Enable CSURF if needed

## Monitoring & Logging

### Frontend
- Use Sentry for error tracking
- Google Analytics for user tracking
- Monitor performance with Lighthouse

### Backend
- Winston or Pino for logging
- PM2 for process monitoring
- New Relic or DataDog for APM

## Maintenance Tasks

1. **Weekly**
   - Check error logs
   - Review email delivery
   - Test contact form

2. **Monthly**
   - Update dependencies: `npm update`
   - Review analytics
   - Backup database (if applicable)

3. **Quarterly**
   - Security audit
   - Performance testing
   - Dependency major updates

## Support

For deployment help:
📧 Email: pegioninfotech@gmail.com

---

**Ready to deploy?** Follow the steps above for a smooth production launch! 🚀
