# Pegiontech Frontend

Modern React.js frontend for Pegiontech digital experience company website.

## Features

- ⚡ React 18 with Vite
- 🎨 Tailwind CSS for styling
- 📱 Fully responsive design
- 🔗 Client-side routing with React Router
- 📝 Contact form with email integration
- 🎯 Smooth scrolling navigation
- 📊 Tech stack showcase
- 💬 Testimonials section

## Project Structure

```
frontend/
├── src/
│   ├── components/        # Reusable React components
│   │   ├── Header.jsx
│   │   ├── Footer.jsx
│   │   ├── Hero.jsx
│   │   ├── Services.jsx
│   │   ├── TechStack.jsx
│   │   ├── About.jsx
│   │   ├── Testimonials.jsx
│   │   └── Contact.jsx
│   ├── pages/            # Page components
│   │   └── Home.jsx
│   ├── assets/           # Images and icons
│   ├── config/           # Configuration files
│   ├── App.jsx           # Main App component
│   ├── main.jsx          # Entry point
│   └── styles.css        # Global styles
├── public/               # Static assets
│   └── pegion-logo.svg   # Company logo
├── vite.config.js        # Vite configuration
├── tailwind.config.js    # Tailwind CSS config
└── package.json          # Dependencies

```

## Installation

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start development server:
```bash
npm run dev
```

The application will be available at `http://localhost:3000`

## Build

To build for production:
```bash
npm run build
```

## Environment

The frontend automatically proxies API calls to the backend:
- Frontend: `http://localhost:3000`
- Backend: `http://localhost:5000`
- API proxy: `/api` routes to backend

## Components

### Header
Navigation bar with logo and menu items (responsive mobile menu)

### Hero
Main landing section with company tagline and call-to-action buttons

### TechStack
Showcase of technologies and tools used (16+ technologies)

### Services
Six core services offered by Pegiontech

### About
Company information and team details

### Testimonials
Client testimonials and reviews

### Contact
Contact form with email validation

### Footer
Footer with links and company information

## Technologies

- **React 18** - UI framework
- **Vite** - Build tool
- **Tailwind CSS** - Styling
- **React Router** - Client-side routing
- **Axios** - HTTP client

## Notes

- Portfolio section has been removed as per requirements
- "Get a Quote" section has been removed
- All "approot" references have been replaced with "pegiontech"
- Email contact: pegioninfotech@gmail.com
