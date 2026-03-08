// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/token/ERC721/ERC721.sol";
import "@openzeppelin/contracts/access/Ownable.sol";

contract KnowledgeNFT is ERC721, Ownable {

    uint256 public tokenCount;

    mapping(uint256 => string) private tokenURIs;

    event KnowledgeMinted(uint256 indexed tokenId, address indexed creator, string uri);

    constructor() ERC721("ProofAliveKnowledge", "PAK") Ownable(msg.sender) {}

    // --------------------------------------------------
    // MINT KNOWLEDGE NFT
    // --------------------------------------------------

    function mintKnowledge(address creator, string memory metadataURI)
        external
        onlyOwner
        returns (uint256)
    {
        require(bytes(metadataURI).length > 0, "Invalid metadata");

        tokenCount++;

        uint256 tokenId = tokenCount;

        _safeMint(creator, tokenId);

        tokenURIs[tokenId] = metadataURI;

        emit KnowledgeMinted(tokenId, creator, metadataURI);

        return tokenId;
    }

    // --------------------------------------------------
    // VIEW TOKEN URI
    // --------------------------------------------------

    function tokenURI(uint256 tokenId) public view override returns (string memory) {
        require(_ownerOf(tokenId) != address(0), "Nonexistent token");

        return tokenURIs[tokenId];
    }

}