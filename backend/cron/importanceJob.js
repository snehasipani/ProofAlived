const cron = require("node-cron");

const Asset = require("../models/Asset");
const Sponsorship = require("../models/Sponsorship");

const logger = require("../monitoring/logger");
const { increment } = require("../monitoring/metrics");

function calculateScore(asset, sponsorships){

  const sponsorScore = sponsorships.length * 5;

  const engagementScore = asset.engagementScore * 2;

  return sponsorScore + engagementScore;
}

async function runImportanceJob(){

  logger.info("Importance scoring job started");

  increment("importanceRuns");

  const assets = await Asset.find();

  for(const asset of assets){

    const sponsorships = await Sponsorship.find({
      asset: asset._id
    });

    const score = calculateScore(asset, sponsorships);

    asset.importanceScore = score;

    await asset.save();

  }

  logger.info("Importance scoring finished");

}

function startImportanceJob(){

  cron.schedule("0 * * * *", async () => {

    await runImportanceJob();

  });

}

module.exports = startImportanceJob;