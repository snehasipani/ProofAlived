const express = require("express");
const router = express.Router();

const { snapshotWebsite } = require("../services/websiteService");
const { pinFileToIPFS } = require("../services/pinata");
const contract = require("../services/blockchain");
const Asset = require("../models/Asset");

router.post("/", async (req, res) => {

  try {

    const { url, owner } = req.body;

    if (!url) {
      return res.status(400).json({ error: "URL required" });
    }

    // Take website snapshot
    const filePath = await snapshotWebsite(url);

    // Upload snapshot to IPFS
    const cid = await pinFileToIPFS(filePath, "website.html");

    // Register on blockchain
    const tx = await contract.registerExternalContent(
      owner,
      cid,
      30 * 24 * 60 * 60,
      6
    );

    // Save in MongoDB
    const asset = await Asset.create({
      owner,
      ipfsHash: cid,
      txHash: tx.hash,
      type: "website",
      source: url
    });

    res.json({
      cid,
      txHash: tx.hash,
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