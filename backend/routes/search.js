const express = require("express");
const router = express.Router();

const { MeiliSearch } = require("meilisearch");

const client = new MeiliSearch({
  host: process.env.MEILI_HOST
});

router.get("/", async (req, res) => {

  try {

    const query = req.query.q;

    const index = client.index("assets");

    const results = await index.search(query);

    res.json(results.hits);

  } catch (err) {

    res.status(500).json({ error: err.message });

  }

});

module.exports = router;