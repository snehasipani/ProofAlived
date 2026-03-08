// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/access/Ownable.sol";

contract SubscriptionManager is Ownable {

    struct Subscription {
        address sponsor;
        uint256 contentId;
        uint256 amountPerCycle;
        uint256 interval;
        uint256 lastPayment;
        bool active;
    }

    uint256 public subscriptionCount;

    mapping(uint256 => Subscription) public subscriptions;

    event SubscriptionCreated(
        uint256 indexed id,
        address sponsor,
        uint256 contentId,
        uint256 amount
    );

    event SubscriptionCancelled(uint256 indexed id);

    constructor() Ownable(msg.sender) {}

    function createSubscription(
        uint256 contentId,
        uint256 interval
    ) external payable {

        require(msg.value > 0, "No funding");
        require(interval > 0, "Invalid interval");

        subscriptionCount++;

        subscriptions[subscriptionCount] = Subscription({
            sponsor: msg.sender,
            contentId: contentId,
            amountPerCycle: msg.value,
            interval: interval,
            lastPayment: block.timestamp,
            active: true
        });

        emit SubscriptionCreated(
            subscriptionCount,
            msg.sender,
            contentId,
            msg.value
        );
    }

    function cancelSubscription(uint256 id) external {

        Subscription storage sub = subscriptions[id];

        require(sub.sponsor == msg.sender, "Not sponsor");
        require(sub.active, "Already cancelled");

        sub.active = false;

        emit SubscriptionCancelled(id);
    }

}