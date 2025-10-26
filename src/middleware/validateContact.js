const validateContact = (req, res, next) => {
  const { name, email, subject, message } = req.body;
  if (!name || !email || !subject || !message) {
    return res
      .status(400)
      .json({ ok: false, error: "Missing required fields" });
  }

  // simple email regex
  const emailRegex = /\S+@\S+\.\S+/;
  if (!emailRegex.test(email)) {
    return res.status(400).json({ ok: false, error: "Invalid email" });
  }

  if (message.length > 2000) {
    return res.status(400).json({ ok: false, error: "Message too long" });
  }

  next();
};

module.exports = validateContact;
