const express = require("express");
const router = express.Router();
const multer = require("multer");
const upload = multer({ dest: "temp/" });

const { pinFileToIPFS } = require("../services/pinata");
const contract = require("../services/blockchain");

router.post("/", upload.single("file"), async (req, res) => {
  try {
    const { owner } = req.body;

    const cid = await pinFileToIPFS(req.file.path, req.file.originalname);

    const tx = await contract.registerExternalContent(
      owner,
      cid,
      180 * 24 * 60 * 60,
      2
    );

    res.json({ cid, txHash: tx.hash });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;