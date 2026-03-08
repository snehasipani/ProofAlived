const express = require("express");
const router = express.Router();

const contract = require("../services/blockchain");

router.post("/", async (req, res) => {

  try {

    const { contentId, amount } = req.body;

    if (!contentId || !amount) {
      return res.status(400).json({
        error: "contentId and amount required"
      });
    }

    const tx = await contract.rescueContent(
      contentId,
      amount
    );

    res.json({
      message: "Content rescued",
      txHash: tx
    });

  } catch (err) {

    console.error(err);

    res.status(500).json({
      error: err.message
    });

  }

});

module.exports = router;