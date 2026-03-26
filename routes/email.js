const express = require('express');
const router = express.Router();
const nodemailer = require('nodemailer');

// POST route to send email
router.post('/send-email', async (req, res) => {
  const { to, subject, message } = req.body;

  if (!to || !subject || !message) {
    return res.status(400).json({ error: 'Tous les champs sont requis.' });
  }

  try {
    const transporter = nodemailer.createTransport({
      service: 'gmail', // Exemple avec Gmail
      auth: {
        user: process.env.EMAIL_USER, // Configurez votre email dans les variables d'environnement
        pass: process.env.EMAIL_PASS, // Configurez votre mot de passe dans les variables d'environnement
      },
    });

    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to,
      subject,
      text: message,
    });

    res.status(200).json({ message: 'E-mail envoyé avec succès !' });
  } catch (error) {
    console.error('Erreur lors de l\'envoi de l\'e-mail:', error);
    res.status(500).json({ error: 'Erreur lors de l\'envoi de l\'e-mail.' });
  }
});

module.exports = router;