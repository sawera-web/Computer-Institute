
const mongoose = require("mongoose");

const admissionSchema = new mongoose.Schema(
  {
    fullName: {
      type: String,
      required: true,
      trim: true
    },
    fatherName: {
      type: String,
      required: true,
      trim: true
    },
    email: {
      type: String,
      required: true,
      trim: true,
      lowercase: true
    },
    phone: {
      type: String,
      required: true,
      trim: true
    },
    dateOfBirth: {
      type: Date,
      required: true
    },
    gender: {
      type: String,
      required: true,
      enum: ["Male", "Female"]
    },
    course: {
      type: String,
      required: true,
      enum: [
        "Web Development",
        "Graphic Designing",
        "MS Office",
        "Digital Marketing",
        "Computer Hardware"
      ]
    },
    address: {
      type: String,
      required: true,
      trim: true
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Admission", admissionSchema);
