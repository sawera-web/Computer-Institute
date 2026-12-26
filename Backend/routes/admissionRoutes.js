
const express = require("express");
const Admission = require("../models/Admission");

const router = express.Router();

router.post("/", async (req, res) => {
  try {
    const {
      fullName,
      fatherName,
      email,
      phone,
      dateOfBirth,
      gender,
      course,
      address
    } = req.body;

    if (
      !fullName?.trim() ||
      !fatherName?.trim() ||
      !email?.trim() ||
      !phone?.trim() ||
      !dateOfBirth ||
      !gender ||
      !course ||
      !address?.trim()
    ) {
      return res.status(400).json({
        success: false,
        message: "Please fill in all admission fields."
      });
    }

    const admission = await Admission.create({
      fullName,
      fatherName,
      email,
      phone,
      dateOfBirth,
      gender,
      course,
      address
    });

    return res.status(201).json({
      success: true,
      message: "Your admission application has been submitted successfully.",
      id: admission._id
    });
  } catch (error) {
    console.error("Admission error:", error.message);

    if (error.name === "ValidationError" || error.name === "CastError") {
      return res.status(400).json({
        success: false,
        message: "Please check your admission details."
      });
    }

    return res.status(500).json({
      success: false,
      message: "Unable to submit your admission application."
    });
  }
});

module.exports = router;
