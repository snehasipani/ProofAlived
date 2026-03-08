const express = require("express");
const router = express.Router();

let collections = [];

router.post("/", (req, res) => {
  const { name, contentIds } = req.body;

  const collection = {
    id: collections.length,
    name,
    contentIds
  };

  collections.push(collection);

  res.json(collection);
});

router.get("/", (req, res) => {
  res.json(collections);
});

module.exports = router;