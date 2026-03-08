const express = require("express");
const router = express.Router();

router.post("/", async (req, res) => {
  try {
    const { contentId, user, duration } = req.body;

    // In real system store in DB
    res.json({
      message: "Subscription activated",
      contentId,
      user,
      duration
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;