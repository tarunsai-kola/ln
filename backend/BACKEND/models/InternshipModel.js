const mongoose = require("mongoose");

const internshipSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Name is required"],
      trim: true,
    },
    number: {
      type: String,
      required: [true, "Phone number is required"],
      trim: true,
    },
    days: {
      type: String,
      required: [true, "Internship duration is required"],
      enum: ["15 Days", "30 Days", "2-3 Months"],
    },
    status: {
      type: String,
      default: "Pending",
      enum: ["Pending", "Contacted", "Enrolled", "Not Interested"],
    },
  },
  { timestamps: true }
);

const InternshipModel = mongoose.model("InternshipModel", internshipSchema);

module.exports = InternshipModel;
