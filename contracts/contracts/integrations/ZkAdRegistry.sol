// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/access/Ownable.sol";

contract ZkAdRegistry is Ownable {

    struct Ad {
        uint256 id;
        address advertiser;
        string metadataURI;
        uint256 engagementScore;
        bool active;
    }

    uint256 public adCount;

    mapping(uint256 => Ad) public ads;

    event AdCreated(uint256 indexed id, address advertiser, string metadataURI);
    event EngagementRecorded(uint256 indexed adId, uint256 score);
    event AdDisabled(uint256 indexed adId);

    constructor() Ownable(msg.sender) {}

    // --------------------------------------------------
    // CREATE AD
    // --------------------------------------------------

    function createAd(string memory metadataURI) external {

        require(bytes(metadataURI).length > 0, "Invalid metadata");

        adCount++;

        ads[adCount] = Ad({
            id: adCount,
            advertiser: msg.sender,
            metadataURI: metadataURI,
            engagementScore: 0,
            active: true
        });

        emit AdCreated(adCount, msg.sender, metadataURI);
    }

    // --------------------------------------------------
    // RECORD ENGAGEMENT
    // --------------------------------------------------

    function recordEngagement(uint256 adId, uint256 score) external onlyOwner {

        require(adId > 0 && adId <= adCount, "Invalid ad");

        Ad storage ad = ads[adId];

        require(ad.active, "Ad inactive");

        ad.engagementScore += score;

        emit EngagementRecorded(adId, score);
    }

    // --------------------------------------------------
    // DISABLE AD
    // --------------------------------------------------

    function disableAd(uint256 adId) external onlyOwner {

        require(adId > 0 && adId <= adCount, "Invalid ad");

        ads[adId].active = false;

        emit AdDisabled(adId);
    }

    // --------------------------------------------------
    // VIEW
    // --------------------------------------------------

    function getAd(uint256 adId) external view returns (Ad memory) {

        require(adId > 0 && adId <= adCount, "Invalid ad");

        return ads[adId];
    }

}