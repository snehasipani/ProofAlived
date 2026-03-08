// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

contract Reputation {

    // --------------------------------------------------
    // OWNER
    // --------------------------------------------------

    address public owner;
    address public pendingOwner;

    modifier onlyOwner() {
        require(msg.sender == owner, "Not authorized");
        _;
    }

    // --------------------------------------------------
    // CONSTANTS
    // --------------------------------------------------

    uint256 public constant MAX_REPUTATION = 100;
    uint256 public constant DEFAULT_REPUTATION = 1;

    // --------------------------------------------------
    // STORAGE
    // --------------------------------------------------

    mapping(address => uint256) public reputation;

    // --------------------------------------------------
    // EVENTS
    // --------------------------------------------------

    event ReputationIncreased(address indexed user, uint256 amount);
    event ReputationDecreased(address indexed user, uint256 amount);
    event ReputationReset(address indexed user);

    event OwnershipTransferStarted(address indexed newOwner);
    event OwnershipTransferred(address indexed newOwner);

    // --------------------------------------------------
    // CONSTRUCTOR
    // --------------------------------------------------

    constructor() {
        owner = msg.sender;
    }

    // --------------------------------------------------
    // OWNERSHIP
    // --------------------------------------------------

    function transferOwnership(address newOwner) external onlyOwner {

        require(newOwner != address(0), "Invalid address");

        pendingOwner = newOwner;

        emit OwnershipTransferStarted(newOwner);
    }

    function acceptOwnership() external {

        require(msg.sender == pendingOwner, "Not pending owner");

        owner = pendingOwner;
        pendingOwner = address(0);

        emit OwnershipTransferred(owner);
    }

    // --------------------------------------------------
    // REPUTATION INCREASE
    // --------------------------------------------------

    function increaseRep(address user, uint256 amount) external onlyOwner {

        uint256 newRep = reputation[user] + amount;

        if (newRep > MAX_REPUTATION) {
            newRep = MAX_REPUTATION;
        }

        reputation[user] = newRep;

        emit ReputationIncreased(user, amount);
    }

    // --------------------------------------------------
    // REPUTATION DECREASE
    // --------------------------------------------------

    function decreaseRep(address user, uint256 amount) external onlyOwner {

        uint256 current = reputation[user];

        if (current > amount) {
            reputation[user] = current - amount;
        } 
        else {
            reputation[user] = 0;
        }

        emit ReputationDecreased(user, amount);
    }

    // --------------------------------------------------
    // RESET REPUTATION
    // --------------------------------------------------

    function resetRep(address user) external onlyOwner {

        reputation[user] = 0;

        emit ReputationReset(user);
    }

    // --------------------------------------------------
    // BATCH INCREASE
    // --------------------------------------------------

    function batchIncreaseRep(address[] calldata users, uint256 amount) external onlyOwner {

        uint256 length = users.length;

        for (uint256 i = 0; i < length; i++) {

            uint256 newRep = reputation[users[i]] + amount;

            if (newRep > MAX_REPUTATION) {
                newRep = MAX_REPUTATION;
            }

            reputation[users[i]] = newRep;

            emit ReputationIncreased(users[i], amount);
        }
    }

    // --------------------------------------------------
    // BATCH DECREASE
    // --------------------------------------------------

    function batchDecreaseRep(address[] calldata users, uint256 amount) external onlyOwner {

        uint256 length = users.length;

        for (uint256 i = 0; i < length; i++) {

            uint256 current = reputation[users[i]];

            if (current > amount) {
                reputation[users[i]] = current - amount;
            } 
            else {
                reputation[users[i]] = 0;
            }

            emit ReputationDecreased(users[i], amount);
        }
    }

    // --------------------------------------------------
    // VIEW FUNCTIONS
    // --------------------------------------------------

    function getRep(address user) external view returns (uint256) {

        uint256 rep = reputation[user];

        if (rep == 0) {
            return DEFAULT_REPUTATION;
        }

        return rep;
    }

}