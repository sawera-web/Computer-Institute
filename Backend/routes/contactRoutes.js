
const express = require("express");
const Contact = require("../models/Contact");

const router = express.Router();

router.post("/", async (req, res) => {
  try {
    const { name, email, phone, message } = req.body;

    if (
      !name?.trim() ||
      !email?.trim() ||
      !phone?.trim() ||
      !message?.trim()
    ) {
      return res.status(400).json({
        success: false,
        message: "Please fill in all contact fields."
      });
    }

    const contact = await Contact.create({
      name,
      email,
      phone,
      message
    });

    return res.status(201).json({
      success: true,
      message: "Your message has been submitted successfully.",
      id: contact._id
    });
  } catch (error) {
    console.error("Contact error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Unable to submit your message."
    });
  }
});

module.exports = router;
