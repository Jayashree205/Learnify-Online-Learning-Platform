const express = require("express");
const router = express.Router();
const auth = require("../middleware/auth");
const axios = require("axios"); // optional if you call progress route internally

// Payment route
router.post("/", auth, async (req, res) => {
  const { courseId, amount, transactionId } = req.body;

  // Here you would integrate with actual payment gateway
  // For now, we just store in Progress collection
  try {
    const Progress = require("../models/Progress");
    let record = await Progress.findOne({ user: req.user.id, course: courseId });

    if (!record) {
      record = new Progress({
        user: req.user.id,
        course: courseId,
        progress: 0,
        payment: { amount, status: "completed", date: new Date(), transactionId }
      });
    } else {
      record.payment = { amount, status: "completed", date: new Date(), transactionId };
    }

    await record.save();
    res.json({ msg: "Payment successful", record });
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Server error" });
  }
});

module.exports = router;
