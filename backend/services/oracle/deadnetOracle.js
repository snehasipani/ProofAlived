const Asset = require("../../models/Asset");
const checkGithub = require("./githubMonitor");
const checkWebsite = require("./websiteMonitor");
const checkDomain = require("./domainMonitor");

const { ethers } = require("ethers");
const ABI = require("../../abis/ProofAlive.json").abi;

async function runOracle() {

    const provider = new ethers.JsonRpcProvider(process.env.RPC_URL);

    const wallet = new ethers.Wallet(
        process.env.ORACLE_PRIVATE_KEY,
        provider
    );

    const contract = new ethers.Contract(
        process.env.PROOFALIVE_ADDRESS,
        ABI,
        wallet
    );

    console.log("Running DeadNet Oracle...");

    const assets = await Asset.find();

    for (let asset of assets) {

        let alive = true;

        if (asset.githubUrl) {
            alive = await checkGithub(asset.githubUrl);
        }

        if (asset.websiteUrl) {
            alive = await checkWebsite(asset.websiteUrl);
        }

        if (asset.domain) {
            alive = await checkDomain(asset.domain);
        }

        try {

            await contract.checkExpiry(asset.contentId);

        } catch (err) {

            console.error("Oracle tx failed:", err.message);

        }

    }

}

module.exports = runOracle;