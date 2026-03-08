const express = require("express");
const router = express.Router();
const contract = require("../services/blockchain");

router.post("/", async (req, res) => {
  try {
    const { contentId, proof } = req.body;

    // Placeholder ZK verification
    const valid = true;

    if (!valid) {
      return res.status(400).json({ error: "Invalid proof" });
    }

    const tx = await contract.recordEngagement(contentId);

    res.json({ txHash: tx.hash });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;