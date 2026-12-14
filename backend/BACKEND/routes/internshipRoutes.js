const express = require("express");
const router = express.Router();
const InternshipModel = require("../models/InternshipModel");
const verifyAdminCookie = require("../middleware/verifyAdminCookie");

const normalizeDuration = (raw) => {
  const val = String(raw || "").trim().toLowerCase();
  if (val === "15" || val === "15 days") return "15 Days";
  if (val === "30" || val === "30 days") return "30 Days";
  if (val === "2-3 months" || val === "2-3 month") return "2-3 Months";
  return null;
};

/**
 * @route   POST /api/internship/apply
 * @desc    Submit an internship inquiry from the public website
 * @access  Public
 */
router.post("/apply", async (req, res) => {
  try {
    const name = String(req.body.name || "").trim();
    const number = String(req.body.number || req.body.phone || "").trim();
    const days = normalizeDuration(req.body.days);

    if (!name) {
      return res.status(400).json({ success: false, message: "Name is required" });
    }
    if (!number || !/^\d{10,15}$/.test(number.replace(/[\s+-]/g, ""))) {
      return res.status(400).json({ success: false, message: "Please enter a valid phone number" });
    }
    if (!days) {
      return res.status(400).json({
        success: false,
        message: "Internship duration must be 15 Days, 30 Days, or 2-3 Months",
      });
    }

    const inquiry = await InternshipModel.create({
      name,
      number,
      days,
    });

    res.status(201).json({
      success: true,
      message: "Internship application submitted successfully!",
      data: inquiry,
    });
  } catch (error) {
    console.error("Error submitting internship application:", error);
    res.status(500).json({ success: false, message: "Failed to submit internship application" });
  }
});

/**
 * @route   GET /api/internship/queries
 * @desc    Get submitted internship inquiries with server-side pagination (30 per page)
 * @access  Private (Admin Only)
 */
router.get("/queries", verifyAdminCookie, async (req, res) => {
  try {
    const page = Math.max(1, parseInt(req.query.page, 10) || 1);
    const limit = Math.min(100, Math.max(1, parseInt(req.query.limit, 10) || 30));
    const search = String(req.query.search || "").trim();
    const daysRaw = String(req.query.days || "").trim();

    const filter = {};
    if (search) {
      const escaped = search.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      filter.$or = [
        { name: { $regex: escaped, $options: "i" } },
        { number: { $regex: escaped, $options: "i" } },
      ];
    }
    if (daysRaw) {
      const normalized = normalizeDuration(daysRaw);
      if (normalized === "15 Days") {
        filter.days = { $in: ["15 Days", 15, "15"] };
      } else if (normalized === "30 Days") {
        filter.days = { $in: ["30 Days", 30, "30"] };
      } else if (normalized === "2-3 Months") {
        filter.days = { $in: ["2-3 Months", "2-3 months"] };
      }
    }

    const total = await InternshipModel.countDocuments(filter);
    const totalPages = Math.max(1, Math.ceil(total / limit));
    const safePage = Math.min(page, totalPages);
    const skip = (safePage - 1) * limit;

    const data = await InternshipModel.find(filter)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit)
      .lean();

    res.status(200).json({
      success: true,
      data,
      pagination: {
        total,
        page: safePage,
        limit,
        totalPages,
        hasNextPage: safePage < totalPages,
        hasPrevPage: safePage > 1,
      },
    });
  } catch (error) {
    console.error("Error fetching internship queries:", error);
    res.status(500).json({ success: false, message: "Failed to fetch internship queries" });
  }
});

/**
 * @route   PATCH /api/internship/queries/:id/status
 * @desc    Update status of an internship inquiry
 * @access  Private (Admin Only)
 */
router.patch("/queries/:id/status", verifyAdminCookie, async (req, res) => {
  try {
    const { status } = req.body;
    const allowed = ["Pending", "Contacted", "Enrolled", "Not Interested"];
    if (!allowed.includes(status)) {
      return res.status(400).json({ success: false, message: "Invalid status value" });
    }

    const updated = await InternshipModel.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );
    if (!updated) {
      return res.status(404).json({ success: false, message: "Internship inquiry not found" });
    }
    res.status(200).json({ success: true, data: updated });
  } catch (error) {
    console.error("Error updating internship inquiry status:", error);
    res.status(500).json({ success: false, message: "Failed to update status" });
  }
});

/**
 * @route   DELETE /api/internship/queries/:id
 * @desc    Delete an internship inquiry
 * @access  Private (Admin Only)
 */
router.delete("/queries/:id", verifyAdminCookie, async (req, res) => {
  try {
    const deleted = await InternshipModel.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ success: false, message: "Internship inquiry not found" });
    }
    res.status(200).json({ success: true, message: "Deleted successfully" });
  } catch (error) {
    console.error("Error deleting internship inquiry:", error);
    res.status(500).json({ success: false, message: "Failed to delete inquiry" });
  }
});

module.exports = router;
