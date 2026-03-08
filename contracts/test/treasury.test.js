const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("Treasury", function () {

    let treasury;
    let owner;

    beforeEach(async function () {

        [owner] = await ethers.getSigners();

        const Treasury = await ethers.getContractFactory("Treasury");
        treasury = await Treasury.deploy();

    });

    it("should deposit ETH", async function () {

        await treasury.deposit({
            value: ethers.parseEther("1")
        });

        const balance = await treasury.balances(owner.address);

        expect(balance).to.equal(ethers.parseEther("1"));

    });

});