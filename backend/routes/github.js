const express = require("express");
const router = express.Router();

const { downloadGithubRepo } = require("../services/githubService");
const { pinFileToIPFS } = require("../services/pinata");

const blockchain = require("../services/blockchain");   // ✅ FIX

const Asset = require("../models/Asset");

router.post("/archive", async (req, res) => {

  try {

    const { repoUrl, owner } = req.body;

    if (!repoUrl) {
      return res.status(400).json({ error: "repoUrl required" });
    }

    console.log("Downloading GitHub repo...");

    const filePath = await downloadGithubRepo(repoUrl);

    console.log("Uploading to IPFS...");

    const cid = await pinFileToIPFS(filePath);

    console.log("Registering on blockchain...");

    const txHash = await blockchain.createContent(
      cid,
      60 * 24 * 60 * 60,
      3,
      0,
      0,
      false
    );

  const asset = await Asset.create({
  ipfsHash: cid,
  creator: owner || "demo-user",   // ⭐ FIX HERE
  title: repoUrl,
  description: "GitHub repository archive",
  tags: ["github","code"]
});

    res.json({
      success: true,
      cid,
      txHash,
      asset
    });

  } catch (err) {

    console.error(err);

    res.status(500).json({
      error: err.message
    });

  }

});

module.exports = router;