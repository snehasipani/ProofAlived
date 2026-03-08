require("dotenv").config();

const express = require("express");
const cors = require("cors");

const connectDB = require("./database/mongo");
const createIndex = require("./services/search/searchIndex");

/* Routes */

const uploadRoutes = require("./routes/upload");
const githubRoutes = require("./routes/github");
const websiteRoutes = require("./routes/website");
const researchRoutes = require("./routes/research");
const datasetRoutes = require("./routes/dataset");
const dependencyRoutes = require("./routes/dependency");
const collectionsRoutes = require("./routes/collections");
const aiVerifyRoutes = require("./routes/aiVerify");
const lineageRoutes = require("./routes/lineage");
const zkEngagementRoutes = require("./routes/zkEngagement");
const sponsorRoutes = require("./routes/sponsor");
const subscriptionRoutes = require("./routes/subscription");

const app = express();

app.use(cors());
app.use(express.json());

/* Register Routes */

app.use("/upload", uploadRoutes);
app.use("/github", githubRoutes);
app.use("/website", websiteRoutes);
app.use("/research", researchRoutes);
app.use("/dataset", datasetRoutes);
app.use("/dependency", dependencyRoutes);
app.use("/collections", collectionsRoutes);
app.use("/aiVerify", aiVerifyRoutes);
app.use("/lineage", lineageRoutes);
app.use("/zk", zkEngagementRoutes);
app.use("/sponsor", sponsorRoutes);
app.use("/subscription", subscriptionRoutes);

/* Health Check */

app.get("/", (req, res) => {
  res.json({
    service: "ProofAlive Backend",
    status: "running"
  });
});

/* Start Server */

const PORT = process.env.PORT || 5000;

async function startServer() {

  try {

    await connectDB();

    await createIndex();

    app.listen(PORT, () => {
      console.log(`Server running on http://localhost:${PORT}`);
    });

  } catch (err) {

    console.error("Server startup error:", err);

  }

}

startServer();