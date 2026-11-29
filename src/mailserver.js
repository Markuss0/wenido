// server.js or api.js
const nodemailer = require('nodemailer');
const express = require('express');
const app = express();

app.use(express.json());

app.post('/api/sendVerificationEmail', async (req, res) => {
  const  email = req.body;

  // 1. Simulate user registration logic
  // You can use a database to save the user, e.g., MongoDB, Firebase, etc.

  // 2. Send verification email after registration
  try {
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_,
      },
    });

    const mailOptions = {
      from: process.env.SMTP_USER,
      to: email,
      subject: 'Email Verification',
      text: 'Please verify your email by clicking the following link: https://yourapp.com/verify-email',
    };

    // Send email
    await transporter.sendMail(mailOptions);

    res.status(200).json({ message: 'User registered, verification email sent' });
  } catch (error) {
    res.status(500).json({ message: 'Error sending verification email' });
  }
});

app.listen(3001, () => {
  console.log('Server running on port 3001');
});
