# Pegiontech API Documentation

## Base URL

- **Development**: `http://localhost:5000`
- **Production**: Update in `.env` and frontend config

## Authentication

No authentication required for contact endpoint (open API).

## Endpoints

### 1. Health Check

**GET** `/health`

Check if API is running.

**Response:**
```json
{
  "status": "Pegiontech API is running"
}
```

**Example:**
```bash
curl http://localhost:5000/health
```

---

### 2. Contact Form Submission

**POST** `/contact`

Submit a contact form inquiry.

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "brief": "I need a website for my business..."
}
```

**Request Headers:**
```
Content-Type: application/json
```

**Query Parameters:**
None

**Path Parameters:**
None

---

## Request Fields

| Field | Type | Required | Validation |
|-------|------|----------|-----------|
| name | string | Yes | Min 1 char, max 100 chars |
| email | string | Yes | Valid email format |
| brief | string | Yes | Min 10 chars, max 5000 chars |

---

## Responses

### Success (200)

When inquiry is submitted successfully:

```json
{
  "message": "Your inquiry has been sent successfully. We will contact you soon!"
}
```

**What happens:**
1. Email sent to client (confirmation)
2. Email sent to pegioninfotech@gmail.com (notification)
3. Response sent to frontend

---

### Error Responses

#### Missing Required Field (400)
```json
{
  "error": "Missing required fields"
}
```

#### Invalid Email Format (400)
```json
{
  "error": "Invalid email format"
}
```

#### Server Error (500)
```json
{
  "error": "Failed to send inquiry"
}
```

---

## Email Templates

### Client Confirmation Email
**Subject:** `We received your project inquiry - Pegiontech`

```
Thank you for reaching out!

Dear [Name],

We received your project inquiry and we're excited to learn more about your goals. 
Our team will review your brief and get back to you within 1-2 business days.

In the meantime, if you have any questions, feel free to reach out directly at 
pegioninfotech@gmail.com

Best regards,
Pegiontech Team
```

### Company Notification Email
**Subject:** `New Project Inquiry from [Name]`

```
New Project Inquiry

Name: [Name]
Email: [Email]
Project Brief:
[Brief text]
```

**Sent to:** pegioninfotech@gmail.com

---

## Code Examples

### Using Fetch (JavaScript)

```javascript
const submitForm = async (name, email, brief) => {
  try {
    const response = await fetch('http://localhost:5000/contact', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        name,
        email,
        brief
      })
    });

    if (response.ok) {
      const data = await response.json();
      console.log(data.message);
      return true;
    } else {
      const error = await response.json();
      console.error(error.error);
      return false;
    }
  } catch (error) {
    console.error('Error:', error);
    return false;
  }
};
```

### Using Axios (React)

```javascript
import axios from 'axios';

const submitForm = async (name, email, brief) => {
  try {
    const response = await axios.post('/api/contact', {
      name,
      email,
      brief
    });
    console.log(response.data.message);
    return true;
  } catch (error) {
    console.error(error.response.data.error);
    return false;
  }
};
```

### Using cURL

```bash
curl -X POST http://localhost:5000/contact \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "brief": "I need help with my web project"
  }'
```

### Using Postman

1. Set method to POST
2. URL: `http://localhost:5000/contact`
3. Headers tab:
   - Key: `Content-Type`
   - Value: `application/json`
4. Body tab (raw, JSON):
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "brief": "I need help with my web project"
}
```
5. Click Send

---

## Rate Limiting

Currently: No rate limiting (add for production)

**Recommended for production:**
- 5 requests per IP per 15 minutes
- Implement using express-rate-limit

---

## CORS Configuration

**Allowed Origins:**
- Development: `http://localhost:3000`
- Production: Update in `backend/src/server.js`

**Allowed Methods:**
- GET
- POST
- OPTIONS

**Allowed Headers:**
- Content-Type

---

## Error Handling

All errors include:
- HTTP status code
- Error message
- Logged to console on server

**Error Codes:**
- `400` - Bad Request (validation error)
- `500` - Internal Server Error

---

## Environment Variables

Required in `backend/.env`:

```env
PORT=5000
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_app_password
CONTACT_EMAIL=pegioninfotech@gmail.com
NODE_ENV=development
```

---

## Testing

### Manual Testing Checklist

- [ ] API is running (`npm run dev`)
- [ ] Health endpoint returns success
- [ ] Contact form submits with valid data
- [ ] Error on missing fields
- [ ] Error on invalid email
- [ ] Confirmation email received
- [ ] Notification email at pegioninfotech@gmail.com

### Test Data

```json
{
  "name": "Test User",
  "email": "test@example.com",
  "brief": "This is a test project inquiry for the Pegiontech website. Please confirm receipt of this message."
}
```

---

## Performance

- Average response time: < 200ms
- Timeout: 30 seconds
- Max payload size: 1MB

---

## Versioning

Current version: v1.0

**Changelog:**
- v1.0 (Initial Release)
  - Contact form endpoint
  - Email integration
  - CORS enabled

---

## Future Enhancements

- [ ] Add rate limiting
- [ ] Add request validation with Joi
- [ ] Add request logging
- [ ] Add API versioning
- [ ] Add webhook support
- [ ] Add CMS integration
- [ ] Add database storage
- [ ] Add authentication

---

## Support

For API issues:
📧 Email: pegioninfotech@gmail.com

---

**API is ready to use! Happy integrating! 🚀**
