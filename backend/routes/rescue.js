const express = require("express");
const { ethers } = require("ethers");
const { RPC_URL, PRIVATE_KEY, CONTRACT_ADDRESS } = require("../config/env");
const ABI = require("../../frontend/abi/ProofAlive.json");

const router = express.Router();

const provider = new ethers.JsonRpcProvider(RPC_URL);
const wallet = new ethers.Wallet(PRIVATE_KEY, provider);
const contract = new ethers.Contract(CONTRACT_ADDRESS, ABI, wallet);

router.post("/", async (req, res) => {
  try {
    const { contentId, amount } = req.body;

    const tx = await contract.supportContent(contentId, {
      value: ethers.parseEther(amount),
    });

    await tx.wait();

    res.json({ message: "Content rescued" });
  } catch (err) {
    res.status(500).json({ error: "Rescue failed" });
  }
});

module.exports = router;
