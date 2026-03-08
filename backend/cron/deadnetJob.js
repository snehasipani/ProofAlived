const cron = require("node-cron");

const Asset = require("../models/Asset");

const { checkGithubRepo } = require("../services/oracle/githubMonitor");
const { checkWebsite } = require("../services/oracle/websiteMonitor");

const logger = require("../monitoring/logger");
const { increment } = require("../monitoring/metrics");


async function runDeadnetOracle(){

  logger.info("DeadNet oracle started");

  increment("oracleRuns");

  const assets = await Asset.find({ status: "active" });

  for(const asset of assets){

    increment("assetsChecked");

    try{

      let alive = true;

      if(asset.contentType === "github"){

        const result = await checkGithubRepo(asset.sourceUrl);
        alive = result.alive;

      }

      if(asset.contentType === "website"){

        const result = await checkWebsite(asset.sourceUrl);
        alive = result.alive;

      }

      if(!alive){

        asset.status = "atRisk";
        await asset.save();

        increment("assetsAtRisk");

        logger.warn(`Asset ${asset._id} marked at risk`);

      }

    }catch(err){

      logger.error(`Oracle error for asset ${asset._id}: ${err.message}`);

    }

  }

  logger.info("DeadNet oracle finished");
}

function startDeadnetJob(){

  cron.schedule("*/30 * * * *", async () => {

    await runDeadnetOracle();

  });

}

module.exports = startDeadnetJob;