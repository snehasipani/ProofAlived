const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("Reputation", function () {

    let reputation;
    let owner;

    beforeEach(async function () {

        [owner] = await ethers.getSigners();

        const Reputation = await ethers.getContractFactory("Reputation");
        reputation = await Reputation.deploy();

    });

    it("should increase reputation", async function () {

        await reputation.increaseRep(owner.address, 5);

        const rep = await reputation.getRep(owner.address);

        expect(rep).to.equal(5);

    });

});