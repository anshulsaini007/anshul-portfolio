const express = require('express');
const router = express.Router();
const { body, validationResult } = require('express-validator');
const Contact = require('../models/Contact');
const nodemailer = require('nodemailer');

// Validation Rules
const contactValidation = [
  body('name')
    .trim()
    .notEmpty().withMessage('Name is required')
    .isLength({ max: 50 }).withMessage('Name too long'),
  body('email')
    .trim()
    .notEmpty().withMessage('Email is required')
    .isEmail().withMessage('Invalid email format'),
  body('subject')
    .trim()
    .notEmpty().withMessage('Subject is required')
    .isLength({ max: 100 }).withMessage('Subject too long'),
  body('message')
    .trim()
    .notEmpty().withMessage('Message is required')
    .isLength({ max: 1000 }).withMessage('Message too long')
];

// POST Contact Form
router.post('/', contactValidation, async (req, res) => {
  // Check validation errors
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      status: 'error',
      errors: errors.array()
    });
  }

  try {
    const { name, email, subject, message } = req.body;

    // Save to MongoDB
    const contact = await Contact.create({ name, email, subject, message });

    // Send Email Notification
    const transporter = nodemailer.createTransport({
      host: 'smtp.gmail.com',
      port: 587,
      secure: false,
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
      },
      tls: {
        rejectUnauthorized: false
      }
    });

    // Email to Anshul
    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: process.env.EMAIL_USER,
      subject: `📩 Portfolio Contact: ${subject}`,
      html: `
        <h2>New Message from Portfolio!</h2>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Subject:</strong> ${subject}</p>
        <p><strong>Message:</strong> ${message}</p>
      `
    });

    // Auto Reply to Visitor
    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: email,
      subject: `Thanks for reaching out, ${name}! 🚀`,
      html: `
        <h2>Hi ${name}! 👋</h2>
        <p>Thank you for contacting me. I have received your message and will get back to you within 24 hours!</p>
        <br/>
        <p>Best Regards,</p>
        <p><strong>Anshul Saini</strong></p>
        <p>Data Analyst & AI/ML Enthusiast</p>
      `
    });

    res.status(201).json({
      status: 'success',
      message: 'Message sent successfully!',
      data: contact
    });

  } catch (err) {
    res.status(500).json({
      status: 'error',
      message: 'Failed to send message. Please try again.'
    });
  }
});

module.exports = router;