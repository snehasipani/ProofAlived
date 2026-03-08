const express = require("express");
const router = express.Router();

const lineageService = require("../services/lineageService");
const LineageEdge = require("../models/LineageEdge");

/*
Create dependency edge
POST /lineage
*/

router.post("/", async (req, res) => {

  try {

    const { parentId, childId } = req.body;

    if (!parentId || !childId) {

      return res.status(400).json({
        error: "parentId and childId required"
      });

    }

    const edge = await lineageService.addDependency(
      parentId,
      childId
    );

    res.json({
      message: "Dependency created",
      edge
    });

  } catch (err) {

    console.error(err);

    res.status(500).json({
      error: "Failed to create lineage edge"
    });

  }

});

/*
Get dependencies of a node
GET /lineage/:id
*/

router.get("/:id", async (req, res) => {

  try {

    const edges = await LineageEdge.find({
      $or: [
        { parentId: req.params.id },
        { childId: req.params.id }
      ]
    });

    res.json(edges);

  } catch (err) {

    res.status(500).json({
      error: "Failed to fetch lineage"
    });

  }

});

module.exports = router;