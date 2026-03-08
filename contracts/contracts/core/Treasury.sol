// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/access/Ownable.sol";

contract Treasury is Ownable {

    mapping(address => uint256) public balances;

    event Deposit(address indexed user, uint256 amount);
    event Withdrawal(address indexed user, uint256 amount);

    constructor() Ownable(msg.sender) {}

    // deposit funds
    function deposit() external payable {
        require(msg.value > 0, "No ETH sent");

        balances[msg.sender] += msg.value;

        emit Deposit(msg.sender, msg.value);
    }

    // withdraw funds
    function withdraw(uint256 amount) external {

        require(balances[msg.sender] >= amount, "Insufficient balance");

        balances[msg.sender] -= amount;

        (bool success, ) = msg.sender.call{value: amount}("");
        require(success, "Transfer failed");

        emit Withdrawal(msg.sender, amount);
    }

    // protocol funding
    function fundProtocol() external payable onlyOwner {
        require(msg.value > 0, "No ETH");
    }

}