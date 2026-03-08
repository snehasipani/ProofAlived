// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/access/Ownable.sol";

contract DependencyRegistry is Ownable {

    struct Dependency {
        uint256 parentId;
        uint256 childId;
        uint256 createdAt;
    }

    uint256 public dependencyCount;

    mapping(uint256 => Dependency) public dependencies;

    mapping(uint256 => uint256[]) public children;
    mapping(uint256 => uint256[]) public parents;

    event DependencyAdded(uint256 indexed parentId, uint256 indexed childId);

    constructor() Ownable(msg.sender) {}

    // --------------------------------------------------
    // ADD DEPENDENCY
    // --------------------------------------------------

    function addDependency(uint256 parentId, uint256 childId) external onlyOwner {

        require(parentId != childId, "Invalid dependency");

        dependencyCount++;

        dependencies[dependencyCount] = Dependency({
            parentId: parentId,
            childId: childId,
            createdAt: block.timestamp
        });

        children[parentId].push(childId);
        parents[childId].push(parentId);

        emit DependencyAdded(parentId, childId);
    }

    // --------------------------------------------------
    // VIEW CHILDREN
    // --------------------------------------------------

    function getChildren(uint256 parentId) external view returns (uint256[] memory) {

        return children[parentId];
    }

    // --------------------------------------------------
    // VIEW PARENTS
    // --------------------------------------------------

    function getParents(uint256 childId) external view returns (uint256[] memory) {

        return parents[childId];
    }

}