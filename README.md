# Pegiontech - Full Stack Application

A modern, responsive web application for Pegiontech, a digital experience company specializing in web development, mobile apps, AI/ML solutions, and content creation.

## Project Overview

This is a full-stack application built with:
- **Frontend**: React.js + Vite + Tailwind CSS
- **Backend**: Node.js + Express.js + Nodemailer

## Quick Start

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Setup

1. **Clone or extract the project**

2. **Install Frontend Dependencies**
   ```bash
   cd frontend
   npm install
   cd ..
   ```

3. **Install Backend Dependencies**
   ```bash
   cd backend
   npm install
   cd ..
   ```

4. **Configure Backend**
   - Copy `.env.example` to `.env` in the backend folder
   - Update Gmail credentials and contact email

5. **Run the Application**

   **Terminal 1 - Backend:**
   ```bash
   cd backend
   npm run dev
   ```

   **Terminal 2 - Frontend:**
   ```bash
   cd frontend
   npm run dev
   ```

6. **Access the Application**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:5000

## Features

✅ **Homepage with Hero Section** - Eye-catching landing page
✅ **Services Section** - Six core service offerings
✅ **Tech Stack** - Showcase of 16+ technologies
✅ **About Section** - Company information and team details
✅ **Testimonials** - Client reviews and feedback
✅ **Contact Form** - Fully functional contact form with email integration
✅ **Responsive Design** - Mobile-first, works on all devices
✅ **Smooth Navigation** - Single-page application with smooth scrolling
✅ **Professional Branding** - Pegiontech logo and color scheme

## Key Modifications from Approot

✅ Removed Portfolio section
✅ Removed "Get a Quote" section
✅ Replaced all "approot" references with "pegiontech"
✅ Added direct email: pegioninfotech@gmail.com
✅ Custom logo matching tech company name
✅ Updated services and testimonials
✅ React + Node.js stack

## File Structure

```
pegiontech/
├── frontend/
│   ├── src/
│   │   ├── components/       # React components
│   │   ├── pages/           # Page components
│   │   ├── assets/          # Static files
│   │   ├── config/          # Configuration
│   │   └── App.jsx
│   ├── public/              # Public assets
│   ├── vite.config.js       # Vite configuration
│   ├── tailwind.config.js   # Tailwind configuration
│   └── package.json
│
├── backend/
│   ├── src/
│   │   ├── routes/          # API routes
│   │   ├── services/        # Business logic
│   │   └── server.js        # Main server
│   ├── .env.example         # Environment template
│   └── package.json
│
└── README.md               # This file
```

## Configuration

### Frontend (.env - optional, uses defaults)
- API proxy automatically routes to localhost:5000

### Backend (.env - REQUIRED)
```env
PORT=5000
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_app_password
CONTACT_EMAIL=pegioninfotech@gmail.com
NODE_ENV=development
```

**To set up Gmail:**
1. Enable 2FA on Google Account
2. Generate App Password: https://myaccount.google.com/apppasswords
3. Use generated password as EMAIL_PASS

## Components

### Frontend
- **Header** - Navigation with logo and menu
- **Hero** - Landing section with CTA
- **TechStack** - Technology showcase
- **Services** - Service offerings
- **About** - Company information
- **Testimonials** - Client feedback
- **Contact** - Contact form
- **Footer** - Links and copyright

### Backend
- **Contact API** - Handles form submissions
- **Email Service** - Sends confirmation and notification emails
- **Health Check** - API status endpoint

## Deployment

### Frontend (Vercel, Netlify, etc.)
```bash
npm run build
# Deploy the dist folder
```

### Backend (Heroku, Railway, etc.)
```bash
npm start
# Deploy with .env configuration
```

Update API endpoint in frontend when deploying to production.

## Support & Maintenance

For inquiries or issues:
📧 Email: pegioninfotech@gmail.com

## License

© 2026 Pegiontech. All rights reserved.

## Technologies Used

- React 18
- Vite
- Tailwind CSS
- React Router
- Node.js
- Express.js
- Nodemailer
- Axios
- Cors

---

**Ready to build something great?** Start your project today! 🚀
