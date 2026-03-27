import nodemailer from 'nodemailer'
import dotenv from 'dotenv'

dotenv.config()

// Create transporter
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS
  }
})

export const sendContactEmail = async (name, email, brief) => {
  try {
    // Email to the company
    const companyMailOptions = {
      from: process.env.EMAIL_USER,
      to: process.env.CONTACT_EMAIL,
      subject: `New Project Inquiry from ${name}`,
      html: `
        <h2>New Project Inquiry</h2>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Project Brief:</strong></p>
        <p>${brief.replace(/\n/g, '<br>')}</p>
      `
    }

    // Confirmation email to client
    const clientMailOptions = {
      from: process.env.EMAIL_USER,
      to: email,
      subject: 'We received your project inquiry - Pegiontech',
      html: `
        <h2>Thank you for reaching out!</h2>
        <p>Dear ${name},</p>
        <p>We received your project inquiry and we're excited to learn more about your goals. Our team will review your brief and get back to you within 1-2 business days.</p>
        <p>In the meantime, if you have any questions, feel free to reach out directly at pegioninfotech@gmail.com</p>
        <br>
        <p>Best regards,<br>Pegiontech Team</p>
      `
    }

    // Send both emails
    await transporter.sendMail(companyMailOptions)
    await transporter.sendMail(clientMailOptions)

    return { success: true }
  } catch (error) {
    console.error('Email error:', error)
    throw error
  }
}
