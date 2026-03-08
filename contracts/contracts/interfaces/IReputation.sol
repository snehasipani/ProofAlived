// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

interface IReputation {

    function increaseRep(address user, uint256 amount) external;

    function decreaseRep(address user, uint256 amount) external;

    function getRep(address user) external view returns (uint256);

}