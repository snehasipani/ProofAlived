// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "./KnowledgeNFT.sol";
import "./core/ProofAlive.sol";
import "@openzeppelin/contracts/access/Ownable.sol";

contract ProofAliveRegistry is Ownable {

    KnowledgeNFT public knowledgeNFT;
    ProofAlive public proofAlive;

    struct Asset {
        uint256 tokenId;
        uint256 contentId;
        address creator;
        string ipfsHash;
    }

    uint256 public assetCount;

    mapping(uint256 => Asset) public assets;

    event AssetRegistered(
        uint256 indexed assetId,
        uint256 tokenId,
        uint256 contentId,
        address creator
    );

    constructor(address nftAddress, address proofAliveAddress)
        Ownable(msg.sender)
    {
        knowledgeNFT = KnowledgeNFT(nftAddress);
        proofAlive = ProofAlive(proofAliveAddress);
    }

    // --------------------------------------------------
    // REGISTER NEW DIGITAL ASSET
    // --------------------------------------------------

    function registerAsset(
        string memory ipfsHash,
        uint256 duration,
        uint256 threshold,
        uint256 storageBudget
    ) external payable {

        require(bytes(ipfsHash).length > 0, "Invalid hash");

        // Mint NFT
        uint256 tokenId = knowledgeNFT.mintKnowledge(msg.sender, ipfsHash);

        // Register content in ProofAlive
        proofAlive.createContent{value: msg.value}(
            ipfsHash,
            duration,
            threshold,
            storageBudget,
            0,
            false
        );

        uint256 contentId = proofAlive.contentCount();

        assetCount++;

        assets[assetCount] = Asset({
            tokenId: tokenId,
            contentId: contentId,
            creator: msg.sender,
            ipfsHash: ipfsHash
        });

        emit AssetRegistered(assetCount, tokenId, contentId, msg.sender);
    }

    // --------------------------------------------------
    // VIEW ASSET
    // --------------------------------------------------

    function getAsset(uint256 id) external view returns (Asset memory) {
        return assets[id];
    }

}