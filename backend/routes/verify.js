router.post("/verify", async (req, res) => {
  const { contentId, level } = req.body;

  const tx = await contract.verifyContent(contentId, level);
  await tx.wait();

  res.json({ success: true });
});
