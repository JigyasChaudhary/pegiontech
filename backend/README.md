# Pegiontech Backend

Express.js backend API for Pegiontech digital experience company website.

## Features

- 🚀 Express.js server
- 📧 Email service with Nodemailer
- 🔒 CORS protection
- ✅ Request validation
- 📝 Contact form API endpoint
- 🏥 Health check endpoint

## Project Structure

```
backend/
├── src/
│   ├── server.js              # Main server file
│   ├── routes/
│   │   └── contact.js         # Contact form routes
│   └── services/
│       └── emailService.js    # Email sending service
├── .env.example               # Environment variables template
└── package.json               # Dependencies

```

## Installation

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp .env.example .env
```

4. Edit `.env` with your configuration:
```env
PORT=5000
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_app_password
CONTACT_EMAIL=pegioninfotech@gmail.com
NODE_ENV=development
```

## Running the Server

### Development mode (with auto-reload):
```bash
npm run dev
```

### Production mode:
```bash
npm start
```

The server will be available at `http://localhost:5000`

## API Endpoints

### Health Check
```
GET /health
```
Response:
```json
{
  "status": "Pegiontech API is running"
}
```

### Contact Form
```
POST /contact
```

Request body:
```json
{
  "name": "Client Name",
  "email": "client@email.com",
  "brief": "Project description..."
}
```

Response (success):
```json
{
  "message": "Your inquiry has been sent successfully. We will contact you soon!"
}
```

Response (error):
```json
{
  "error": "Error message"
}
```

## Email Configuration

### Gmail Setup
1. Enable 2-Factor Authentication on your Google Account
2. Generate an App Password: https://myaccount.google.com/apppasswords
3. Use the generated password in `.env` as `EMAIL_PASS`

### Environment Variables
- `EMAIL_USER` - Gmail address
- `EMAIL_PASS` - Gmail app password
- `CONTACT_EMAIL` - Pegiontech email to receive inquiries
- `PORT` - Server port (default: 5000)

## Features

### Contact Form Handler
- Validates required fields
- Validates email format
- Sends confirmation email to client
- Sends notification email to company
- Error handling and logging

## Technologies

- **Express.js** - Web framework
- **Nodemailer** - Email service
- **CORS** - Cross-origin resource sharing
- **dotenv** - Environment configuration

## CORS Configuration

- **Development**: Allows `http://localhost:3000`
- **Production**: Allows your domain (update in server.js)

## Error Handling

- 400 Bad Request - Missing or invalid fields
- 500 Internal Server Error - Server-side issues

All errors are logged to console for debugging.

## Notes

- Contact form sends two emails: one to the client (confirmation) and one to pegioninfotech@gmail.com
- All inquiries are logged and tracked
- CORS is enabled for frontend communication
