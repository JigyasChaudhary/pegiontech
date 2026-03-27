# Environment Setup Instructions

## 🔑 Gmail App Password Setup (Required)

Your contact form needs Gmail to send emails. Here's how to set it up:

### Step 1: Enable 2-Factor Authentication (if not already done)

1. Go to https://myaccount.google.com
2. Click "Security" in the left menu
3. Scroll to "How you sign in to Google"
4. Click on "2-Step Verification"
5. Follow the prompts to enable it

### Step 2: Generate App Password

1. Go to https://myaccount.google.com/apppasswords
2. Select:
   - App: **Mail**
   - Device: **Windows Computer** (or your OS)
3. Click "Generate"
4. Google will show you a 16-character password (with spaces)
5. **Copy this password** (without spaces)

### Step 3: Configure Backend

1. Open `backend/` folder in VS Code
2. Create a new file called `.env` (if not already exists)
3. Add the following content:

```env
PORT=5000
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_16_character_password_here
CONTACT_EMAIL=pegioninfotech@gmail.com
NODE_ENV=development
```

**Example:**
```env
PORT=5000
EMAIL_USER=john.doe@gmail.com
EMAIL_PASS=abcd efgh ijkl mnop
CONTACT_EMAIL=pegioninfotech@gmail.com
NODE_ENV=development
```

### Step 4: Test the Configuration

1. Start the backend: `cd backend && npm run dev`
2. See message: `Pegiontech API running on port 5000`
3. Start the frontend: `cd frontend && npm run dev`
4. Go to http://localhost:3000
5. Scroll to Contact section
6. Fill and submit the form
7. Check your email for confirmation

---

## 🌍 Environment Variables Explained

### Backend `.env` Variables

| Variable | Purpose | Example |
|----------|---------|---------|
| `PORT` | Server port | `5000` |
| `EMAIL_USER` | Gmail address to send from | `your_email@gmail.com` |
| `EMAIL_PASS` | Gmail app password (16 chars) | `abcd efgh ijkl mnop` |
| `CONTACT_EMAIL` | Where to send inquiries | `pegioninfotech@gmail.com` |
| `NODE_ENV` | Environment (dev/prod) | `development` |

### Frontend Configuration

The frontend automatically configures itself:
- API URL: `http://localhost:5000` (dev mode)
- Can be changed in `vite.config.js` if needed

---

## 🔄 Environment Variables by Environment

### Development (Local)
```env
PORT=5000
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_16_char_password
CONTACT_EMAIL=pegioninfotech@gmail.com
NODE_ENV=development
```

### Production (Heroku/Railway/AWS)
```env
PORT=5000
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_16_char_password
CONTACT_EMAIL=pegioninfotech@gmail.com
NODE_ENV=production
```

---

## ✅ Verification Checklist

After setup, verify:

- [ ] `backend/.env` file exists
- [ ] `.env` file contains 5 variables
- [ ] Email address is correct (with @gmail.com)
- [ ] App password is 16 characters (without spaces)
- [ ] Backend starts without errors
- [ ] Frontend connects to backend
- [ ] Contact form works
- [ ] Emails are received

---

## 🆘 Troubleshooting

### Email Not Sending

**Problem**: Form submits but no email received

**Solutions:**
1. Check `.env` file has correct values
2. Verify Gmail app password (16 characters)
3. Check spam folder
4. Check backend console for errors
5. Try a different test email address

### PORT Already in Use

**Problem**: "Port 5000 is already in use"

**Solution:**
```bash
# Windows
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# Mac/Linux
lsof -i :5000
kill -9 <PID>
```

### .env Not Loading

**Problem**: Backend doesn't use `.env` values

**Solutions:**
1. Restart backend server
2. Check `.env` is in `backend/` folder (not frontend/)
3. Check file is named exactly `.env` (not `.env.txt`)
4. Check format: `KEY=value` (no spaces around `=`)

### Gmail Says "Less Secure"

**Problem**: Gmail rejects login

**Solution:**
- Use App Password (16 chars) instead of regular password
- Make sure you completed 2FA setup
- Check EMAIL_PASS is not your Google password

---

## 🔒 Security Best Practices

1. **Never commit `.env` to GitHub**
   - `.gitignore` already includes `.env`
   - Always use `.env.example` for templates

2. **Use App Passwords, not your Google password**
   - Generate specific app password for this project
   - Different password for each app
   - Can revoke any time

3. **Keep email credentials private**
   - Don't share `.env` file
   - Don't paste email/password in messages
   - Use different email for production

4. **Update for production**
   - Generate new app password for production
   - Set `NODE_ENV=production`
   - Update CORS origin in code
   - Use stronger security practices

---

## 📝 .env File Format

Correct Format:
```env
PORT=5000
EMAIL_USER=email@gmail.com
EMAIL_PASS=abcd efgh ijkl mnop
CONTACT_EMAIL=pegioninfotech@gmail.com
NODE_ENV=development
```

Incorrect Formats (DON'T USE):
```env
PORT = 5000          # ❌ Spaces around =
EMAIL_USER=email     # ❌ Missing @gmail.com
EMAIL_PASS=password  # ❌ Not app password
CONTACT_EMAIL=""     # ❌ Empty quotes
# NODE_ENV=dev       # ❌ Comments break it
```

---

## 🎯 Quick Setup Summary

1. Get 16-char app password from https://myaccount.google.com/apppasswords
2. Create `backend/.env` with 5 variables
3. Replace placeholders with your actual values
4. Start servers
5. Test contact form
6. Check emails

---

## 📞 Need Help?

- Check QUICK_START.md for setup issues
- Check SETUP.md for deployment issues
- Email: pegioninfotech@gmail.com

---

**Happy coding! 🚀**
