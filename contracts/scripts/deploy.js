
const { ethers } = require("hardhat");

async function main() {

    console.log("Deploying ProofAlive Protocol...\n");

    const [deployer] = await ethers.getSigners();
    console.log("Deployer:", deployer.address);

    // ------------------------------------------------
    // Reputation
    // ------------------------------------------------
    const Reputation = await ethers.getContractFactory("Reputation");
    const reputation = await Reputation.deploy();
    await reputation.deployed();

    console.log("Reputation:", reputation.address);

    // ------------------------------------------------
    // Treasury
    // ------------------------------------------------
    const Treasury = await ethers.getContractFactory("Treasury");
    const treasury = await Treasury.deploy();
    await treasury.deployed();

    console.log("Treasury:", treasury.address);

    // ------------------------------------------------
    // SubscriptionManager
    // ------------------------------------------------
    const SubscriptionManager = await ethers.getContractFactory("SubscriptionManager");
    const subscriptionManager = await SubscriptionManager.deploy();
    await subscriptionManager.deployed();

    console.log("SubscriptionManager:", subscriptionManager.address);

    // ------------------------------------------------
    // DependencyRegistry
    // ------------------------------------------------
    const DependencyRegistry = await ethers.getContractFactory("DependencyRegistry");
    const dependencyRegistry = await DependencyRegistry.deploy();
    await dependencyRegistry.deployed();

    console.log("DependencyRegistry:", dependencyRegistry.address);

    // ------------------------------------------------
    // ZkAdRegistry
    // ------------------------------------------------
    const ZkAdRegistry = await ethers.getContractFactory("ZkAdRegistry");
    const zkAdRegistry = await ZkAdRegistry.deploy();
    await zkAdRegistry.deployed();

    console.log("ZkAdRegistry:", zkAdRegistry.address);

    // ------------------------------------------------
    // Main Protocol: ProofAlive
    // ------------------------------------------------
    const ProofAlive = await ethers.getContractFactory("ProofAlive");
    const proofAlive = await ProofAlive.deploy(reputation.address);
    await proofAlive.deployed();

    console.log("ProofAlive:", proofAlive.address);

    // ------------------------------------------------
    // Permissions
    // ------------------------------------------------
    await reputation.transferOwnership(proofAlive.address);
    console.log("Reputation ownership transferred to ProofAlive");

    console.log("\nDeployment complete!");
}

main()
.then(() => process.exit(0))
.catch((error) => {
    console.error(error);
    process.exit(1);
});

