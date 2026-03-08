const express = require("express");
const router = express.Router();
const multer = require("multer");
const upload = multer({ dest: "temp/" });

const { extractGithubRepos } = require("../services/dependencyService");
const { downloadGithubRepo } = require("../services/githubService");
const { pinFileToIPFS } = require("../services/pinata");
const contract = require("../services/blockchain");

// POST /dependency
router.post("/", upload.single("file"), async (req, res) => {
  try {
    const { owner } = req.body;

    if (!req.file) {
      return res.status(400).json({ error: "No package.json uploaded" });
    }

    // 1️⃣ Extract dependencies
    const repos = extractGithubRepos(req.file.path);

    if (repos.length === 0) {
      return res.json({ message: "No GitHub dependencies found" });
    }

    const results = [];

    // 2️⃣ Snapshot each dependency
    for (let repoUrl of repos) {
      const zipPath = await downloadGithubRepo(repoUrl);

      const cid = await pinFileToIPFS(zipPath, "dependency.zip");

      const tx = await contract.registerExternalContent(
        owner,
        cid,
        365 * 24 * 60 * 60,
        8 // contentType = Dependency
      );

      results.push({
        repo: repoUrl,
        cid,
        txHash: tx.hash
      });
    }

    res.json({
      message: "Dependencies archived",
      archived: results
    });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;