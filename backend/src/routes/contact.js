import express from 'express'
import { sendContactEmail } from '../services/emailService.js'

const router = express.Router()

router.post('/', async (req, res) => {
  try {
    const { name, email, brief } = req.body

    // Validation
    if (!name || !email || !brief) {
      return res.status(400).json({ error: 'Missing required fields' })
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return res.status(400).json({ error: 'Invalid email format' })
    }

    // Send email
    await sendContactEmail(name, email, brief)

    res.status(200).json({ 
      message: 'Your inquiry has been sent successfully. We will contact you soon!' 
    })
  } catch (error) {
    console.error('Contact route error:', error)
    res.status(500).json({ error: 'Failed to send inquiry' })
  }
})

export default router
