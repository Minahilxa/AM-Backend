const express = require("express");
const router = express.Router();
const Contact = require("../models/Contact");
const validateContact = require("../middleware/validateContact");

// POST /api/contact
router.post("/", validateContact, async (req, res) => {
  try {
    const { name, email, phone, subject, message } = req.body;

    const contact = new Contact({
      name,
      email,
      phone,
      subject,
      message,
    });

    await contact.save();

    return res.status(201).json({
      ok: true,
      message: "Message received",
      data: { id: contact._id },
    });
  } catch (err) {
    console.error("Error saving contact:", err);
    return res.status(500).json({ ok: false, error: "Server error" });
  }
});

module.exports = router;
