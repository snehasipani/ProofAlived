require("dotenv").config();

const express = require("express");
const cors = require("cors");

const connectDB = require("./database/mongo");

const uploadRoute = require("./routes/upload");
const githubRoute = require("./routes/github");
const websiteRoute = require("./routes/website");
const researchRoute = require("./routes/research");
const datasetRoute = require("./routes/dataset");
const dependencyRoute = require("./routes/dependency");

const app = express();

app.use(cors());
app.use(express.json());

connectDB();

app.use("/api/upload", uploadRoute);
app.use("/api/github", githubRoute);
app.use("/api/website", websiteRoute);
app.use("/api/research", researchRoute);
app.use("/api/dataset", datasetRoute);
app.use("/api/dependency", dependencyRoute);

app.get("/", (req, res) => {

    res.json({
        message: "ProofAlive backend running"
    });

});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {

    console.log(`Server running on port ${PORT}`);

});