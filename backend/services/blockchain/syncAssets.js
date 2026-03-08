const { ethers } = require("ethers");
const Asset = require("../../models/Asset");

const ABI = require("../../abis/ProofAlive.json").abi;

async function syncAssets() {

    const provider = new ethers.JsonRpcProvider(process.env.RPC_URL);

    const contract = new ethers.Contract(
        process.env.PROOFALIVE_ADDRESS,
        ABI,
        provider
    );

    console.log("Syncing blockchain assets...");

    const events = await contract.queryFilter("ContentCreated");

    for (let e of events) {

        const id = Number(e.args.id);
        const ipfsHash = e.args.ipfsHash;

        const exists = await Asset.findOne({ contentId: id });

        if (!exists) {

            await Asset.create({
                contentId: id,
                ipfsHash: ipfsHash,
                creator: e.args.creator || "unknown"
            });

        }

    }

    console.log("Sync complete");

}

module.exports = syncAssets;