const hre = require("hardhat");

async function main() {

    const address = process.env.CONTRACT_ADDRESS;

    await hre.run("verify:verify", {
        address: address,
        constructorArguments: [],
    });

}

main().catch((error) => {
    console.error(error);
    process.exitCode = 1;
});