# Getting Started with Pegiontech

Welcome to Pegiontech! This guide will help you get up and running quickly.

## 📋 Prerequisites

- **Node.js** v16+ (Download from https://nodejs.org/)
- **npm** (comes with Node.js)
- **Code Editor** (VS Code recommended)
- **Gmail Account** (for email functionality)

## 🚀 Quick Start (5 minutes)

### 1. Open the Project
```bash
cd c:\Users\Jigyas\OneDrive\Desktop\pegiontech
code .
```

### 2. Install Dependencies
```bash
npm run install:all
```

### 3. Configure Backend Email
1. Open `backend/.env` (or create from `.env.example`)
2. Get Gmail App Password:
   - Go to https://myaccount.google.com/apppasswords
   - Select "Mail" and "Windows Computer"
   - Copy the 16-character password
3. Update `.env`:
```env
PORT=5000
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_16_character_password_here
CONTACT_EMAIL=pegioninfotech@gmail.com
NODE_ENV=development
```

### 4. Start Both Servers

**Open Terminal 1 (Backend):**
```bash
cd backend
npm run dev
```
You should see: `Pegiontech API running on port 5000`

**Open Terminal 2 (Frontend):**
```bash
cd frontend
npm run dev
```
You should see: `Local: http://localhost:3000`

### 5. Open in Browser
Visit: http://localhost:3000

## 📁 Project Structure

```
pegiontech/
├── frontend/                 # React app (port 3000)
│   ├── src/
│   │   ├── components/      # Reusable UI components
│   │   ├── pages/          # Page components
│   │   ├── App.jsx         # Main component
│   │   └── main.jsx        # Entry point
│   ├── public/             # Static files + logo
│   └── package.json
│
├── backend/                  # Express server (port 5000)
│   ├── src/
│   │   ├── server.js       # Main server
│   │   ├── routes/         # API endpoints
│   │   └── services/       # Business logic
│   ├── .env                # Configuration (create from .env.example)
│   └── package.json
│
├── README.md               # Project overview
├── SETUP.md               # Detailed setup & deployment
└── package.json           # Root scripts
```

## 🎨 Website Sections

1. **Header** - Logo and navigation
2. **Hero** - Main landing section
3. **Tech Stack** - 16+ technologies showcased
4. **Services** - 6 service offerings
5. **About** - Company information
6. **Testimonials** - Client feedback
7. **Contact** - Contact form with email
8. **Footer** - Links and copyright

## ✅ Key Features

✨ No portfolio section (removed as requested)
✨ No "Get a Quote" section (removed as requested)
✨ All "approot" replaced with "pegiontech"
✨ pegioninfotech@gmail.com on contact page
✨ Custom pegiontech logo (tech-themed bird design)
✨ Fully responsive design
✨ Working email contact form
✨ Smooth navigation

## 🧪 Testing the Contact Form

1. Click "Start Your Project" or scroll to contact section
2. Fill in:
   - Name: (any name)
   - Email: (your email)
   - Project Brief: (any text)
3. Click "Send"
4. You should see success message
5. Check your email for confirmation
6. Check pegioninfotech@gmail.com inbox

## 📱 Testing Responsiveness

The site looks great on:
- Desktop (1920px+)
- Tablet (768px - 1024px)
- Mobile (320px - 767px)

Test with browser DevTools: F12 or Ctrl+Shift+I

## 🛠️ Development

### Frontend Changes
- Edit files in `frontend/src/`
- Changes auto-reload at http://localhost:3000
- Modify components in `frontend/src/components/`
- Edit styles with Tailwind CSS classes

### Backend Changes
- Edit files in `backend/src/`
- Server auto-restarts with `npm run dev`
- API endpoint: POST /contact

### Colors
- **Primary**: #0f172a (dark navy)
- **Secondary**: #f59e0b (amber)
- **Accent**: #3b82f6 (blue)

## 🚨 Troubleshooting

### Port 3000 Already in Use
```bash
# Kill process
netstat -ano | findstr :3000
taskkill /PID <PID> /F
```

### Port 5000 Already in Use
```bash
netstat -ano | findstr :5000
taskkill /PID <PID> /F
```

### Email Not Sending
- Verify Gmail App Password (16 characters)
- Check .env file has correct values
- Check spam folder
- Verify CONTACT_EMAIL is spelled correctly

### npm install fails
```bash
# Clear cache
npm cache clean --force
# Try again
npm install
```

## 📚 Important Files to Know

| File | Purpose |
|------|---------|
| `frontend/src/App.jsx` | Main React component |
| `frontend/src/pages/Home.jsx` | Homepage |
| `frontend/src/components/Contact.jsx` | Contact form |
| `backend/src/server.js` | Express server setup |
| `backend/src/routes/contact.js` | Contact API |
| `backend/src/services/emailService.js` | Email sending |
| `backend/.env` | Configuration (CREATE THIS!) |

## 🌐 Live Deployment

When ready to deploy:

### Frontend
- Build: `cd frontend && npm run build`
- Deploy `dist/` folder to Vercel, Netlify, or AWS

### Backend
- Deploy to Heroku, Railway, AWS, or DigitalOcean
- Set environment variables on hosting platform
- Update API URL in frontend

See `SETUP.md` for detailed deployment instructions.

## 📞 Support

Need help?
- Check `SETUP.md` for detailed instructions
- Check README.md files in each folder
- Email: pegioninfotech@gmail.com

## 🎉 Next Steps

1. ✅ Install dependencies
2. ✅ Configure .env file
3. ✅ Start both servers
4. ✅ Test the website
5. ✅ Customize as needed
6. ✅ Deploy to production

---

**Happy coding! Build something amazing! 🚀**
