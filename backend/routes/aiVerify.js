const express = require("express");
const router = express.Router();

const aiService = require("../services/aiService");
const Asset = require("../models/Asset");

/*
AI credibility verification
POST /aiVerify
*/

router.post("/", async (req, res) => {

  try {

    const { contentId } = req.body;

    if (!contentId) {
      return res.status(400).json({ error: "contentId required" });
    }

    const asset = await Asset.findById(contentId);

    if (!asset) {
      return res.status(404).json({ error: "Content not found" });
    }

    const result = await aiService.verifyContent(asset);

    asset.aiScore = result.score;
    asset.aiSummary = result.summary;

    await asset.save();

    res.json({
      message: "AI verification complete",
      score: result.score,
      summary: result.summary
    });

  } catch (err) {

    console.error(err);

    res.status(500).json({ error: "AI verification failed" });

  }

});

module.exports = router;