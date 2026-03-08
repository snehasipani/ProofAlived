const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("ProofAlive Lifecycle", function () {

    let proofAlive;
    let reputation;
    let owner;

    beforeEach(async function () {

        [owner] = await ethers.getSigners();

        const Reputation = await ethers.getContractFactory("Reputation");
        reputation = await Reputation.deploy();

        const ProofAlive = await ethers.getContractFactory("ProofAlive");
        proofAlive = await ProofAlive.deploy(await reputation.getAddress());

    });

    it("should create content", async function () {

        await proofAlive.createContent(
            "ipfs://test",
            1000,
            10,
            100,
            0,
            false,
            { value: ethers.parseEther("0.1") }
        );

        const content = await proofAlive.getContent(1);

        expect(content.creator).to.equal(owner.address);

    });

});