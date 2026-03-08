// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/utils/ReentrancyGuard.sol";
import "@openzeppelin/contracts/access/Ownable.sol";
import "../libraries/ImpactScore.sol";
interface IReputation {
    function increaseRep(address user, uint256 amount) external;
    function decreaseRep(address user, uint256 amount) external;
    function getRep(address user) external view returns (uint256);
}

contract ProofAlive is ReentrancyGuard, Ownable {

    // --------------------------------------------------
    // CONSTANTS
    // --------------------------------------------------

    uint256 public constant cycleCost = 1;
    uint256 public constant MAX_REPUTATION_WEIGHT = 10;
    uint256 public constant MIN_SUPPORT = 0.001 ether;
    uint256 public constant PERMANENT_DEPOSIT = 1 ether;

    // --------------------------------------------------
    // EXECUTOR (Backend Cron)
    // --------------------------------------------------

    address public executor;

    modifier onlyExecutor() {
        require(msg.sender == executor, "Not executor");
        _;
    }

    event ExecutorUpdated(address executor);

    function setExecutor(address _executor) external onlyOwner {
        executor = _executor;
        emit ExecutorUpdated(_executor);
    }

    // --------------------------------------------------
    // PAUSE SYSTEM
    // --------------------------------------------------

    bool public paused;

    modifier notPaused() {
        require(!paused, "Protocol paused");
        _;
    }

    function pause() external onlyOwner {
        paused = true;
    }

    function unpause() external onlyOwner {
        paused = false;
    }

    // --------------------------------------------------
    // CONTENT STRUCT
    // --------------------------------------------------

    struct Content {
        string ipfsHash;
        address creator;
        uint256 expiry;
        uint256 duration;
        uint256 totalEffectiveStake;
        uint256 totalRawStake;
        uint256 rewardPool;
        uint256 threshold;
        uint256 storageBudget;
        uint256 impactScore;
        bool active;
        bool archived;
        uint8 verificationLevel;
        bool permanent;
    }

    uint256 public contentCount;

    mapping(uint256 => Content) public contents;
    mapping(uint256 => mapping(address => uint256)) public userStake;

    IReputation public reputation;

    // --------------------------------------------------
    // BOUNTIES
    // --------------------------------------------------

    struct Bounty {
        uint256 id;
        address sponsor;
        string title;
        uint256 reward;
        uint256 deadline;
        uint256 winningContentId;
        bool active;
    }

    uint256 public bountyCount;

    mapping(uint256 => Bounty) public bounties;
    mapping(uint256 => uint256[]) public bountySubmissions;

    // --------------------------------------------------
    // SUBSCRIPTIONS
    // --------------------------------------------------

    struct Subscription {
        address sponsor;
        uint256 amountPerCycle;
        uint256 interval;
        uint256 lastFunded;
        bool active;
    }

    mapping(uint256 => Subscription) public subscriptions;

    // --------------------------------------------------
    // EVENTS
    // --------------------------------------------------

    event ContentCreated(uint256 indexed id, string ipfsHash);
    event Supported(uint256 indexed id, address indexed user, uint256 amount);
    event Extended(uint256 indexed id);
    event Archived(uint256 indexed id);
    event StakeWithdrawn(uint256 indexed id, address indexed user, uint256 amount);

    event BountyCreated(uint256 indexed bountyId, address indexed sponsor, uint256 reward);
    event BountyFinalized(uint256 indexed bountyId, uint256 winnerId);

    event ContentRescued(uint256 indexed contentId, uint256 amount);
    event SubscriptionCreated(uint256 indexed contentId, address sponsor, uint256 amount);
    event ContentVerified(uint256 indexed id, uint8 level);

    // --------------------------------------------------
    // CONSTRUCTOR
    // --------------------------------------------------

   constructor(address reputationAddress) Ownable(msg.sender) {
    require(reputationAddress != address(0), "Invalid reputation");
    reputation = IReputation(reputationAddress);
}
    // --------------------------------------------------
    // CREATE CONTENT
    // --------------------------------------------------

    function createContent(
        string memory _ipfsHash,
        uint256 _duration,
        uint256 _threshold,
        uint256 _storageBudget,
        uint256 bountyId,
        bool _permanent
    ) external payable notPaused {

        require(bytes(_ipfsHash).length > 0, "Invalid hash");
        require(_duration > 0, "Invalid duration");
        require(_threshold > 0, "Invalid threshold");
        require(msg.value > 0, "Reward required");

        uint256 budget = _storageBudget;
        bool permanent = _permanent;

        if (permanent) {
            require(msg.value >= PERMANENT_DEPOSIT, "Permanent requires deposit");
            budget = type(uint256).max;
        }

        contentCount++;

      contents[contentCount] = Content({
    ipfsHash: _ipfsHash,
    creator: msg.sender,
    expiry: block.timestamp + _duration,
    duration: _duration,
    totalEffectiveStake: 0,
    totalRawStake: 0,
    rewardPool: msg.value,
    threshold: _threshold,
    storageBudget: budget,
    impactScore: 0,
    active: true,
    archived: false,
    verificationLevel: 0,
    permanent: permanent
});

        if (bountyId > 0) {
            require(bountyId <= bountyCount, "Invalid bounty");
            require(bounties[bountyId].active, "Inactive bounty");
            bountySubmissions[bountyId].push(contentCount);
        }

        emit ContentCreated(contentCount, _ipfsHash);
    }

    // --------------------------------------------------
    // SUPPORT CONTENT
    // --------------------------------------------------

    function supportContent(uint256 id) external payable notPaused {

        require(id > 0 && id <= contentCount, "Invalid content");

        Content storage c = contents[id];

       require(c.active && !c.archived, "Inactive");
        require(block.timestamp < c.expiry, "Expired");
        require(msg.value >= MIN_SUPPORT, "Support too small");

        userStake[id][msg.sender] += msg.value;
        c.totalRawStake += msg.value;

        uint256 rep = reputation.getRep(msg.sender);

        uint256 weight = rep + 1;

        if (weight > MAX_REPUTATION_WEIGHT) {
            weight = MAX_REPUTATION_WEIGHT;
        }

        c.totalEffectiveStake += msg.value * weight;

        emit Supported(id, msg.sender, msg.value);
    }

    // --------------------------------------------------
    // EXPIRY CHECK
    // --------------------------------------------------

    function checkExpiry(uint256 id) external onlyExecutor {

        require(id > 0 && id <= contentCount, "Invalid content");

        Content storage c = contents[id];

        if (c.permanent) {
            return;
        }

        require(c.active, "Inactive");
        require(block.timestamp >= c.expiry, "Not expired");

        Subscription storage sub = subscriptions[id];

        if (sub.active && block.timestamp >= sub.lastFunded + sub.interval) {
            c.rewardPool += sub.amountPerCycle;
            sub.lastFunded = block.timestamp;
        }

       if (
    c.totalEffectiveStake + c.impactScore >= c.threshold &&
    c.storageBudget >= cycleCost
) {
            c.expiry = block.timestamp + c.duration;
            c.storageBudget -= cycleCost;

            _distributeRewards(id);

            emit Extended(id);
        } 
        else {

            c.active = false;
            c.archived = true;

            emit Archived(id);
        }

        c.totalEffectiveStake = 0;
        c.totalRawStake = 0;
    }

    // --------------------------------------------------
    // WITHDRAW STAKE
    // --------------------------------------------------

    function withdrawStake(uint256 id) external nonReentrant {

        require(id > 0 && id <= contentCount, "Invalid content");

        Content storage c = contents[id];

        require(!c.active, "Still active");

        uint256 amount = userStake[id][msg.sender];

        require(amount > 0, "No stake");

        userStake[id][msg.sender] = 0;

        (bool success, ) = msg.sender.call{value: amount}("");

        require(success, "Transfer failed");

        emit StakeWithdrawn(id, msg.sender, amount);
    }

    // --------------------------------------------------
    // RESCUE CONTENT
    // --------------------------------------------------

    function rescueContent(uint256 id) external payable nonReentrant {

        require(id > 0 && id <= contentCount, "Invalid content");

        Content storage c = contents[id];

        require(c.archived, "Not archived");
        require(msg.value > 0, "Funding required");

        c.archived = false;
        c.active = true;
        c.rewardPool += msg.value;
        c.expiry = block.timestamp + c.duration;

        emit ContentRescued(id, msg.value);
    }

    // --------------------------------------------------
    // VERIFY CONTENT
    // --------------------------------------------------

    function verifyContent(uint256 id, uint8 level) external {

        require(id > 0 && id <= contentCount, "Invalid content");
        require(level <= 2, "Invalid level");

        uint256 rep = reputation.getRep(msg.sender);

        require(rep >= 5, "Reputation too low");

        require(contents[id].verificationLevel < level, "Already verified");

        contents[id].verificationLevel = level;

        emit ContentVerified(id, level);
    }

    // --------------------------------------------------
    // INTERNAL REWARD LOGIC
    // --------------------------------------------------

    function _distributeRewards(uint256 id) internal {

        Content storage c = contents[id];

        if (c.rewardPool == 0) return;

        uint256 creatorReward = c.rewardPool / 10;
        if(creatorReward == 0) return;

        (bool success, ) = c.creator.call{value: creatorReward}("");

        require(success, "Creator reward failed");

        reputation.increaseRep(c.creator, 1);

        c.rewardPool -= creatorReward;
    }

    // --------------------------------------------------
    // VIEW
    // --------------------------------------------------

    function getContent(uint256 id) external view returns (Content memory) {
        return contents[id];
    }

    function getUserStake(uint256 id, address user) external view returns (uint256) {
        return userStake[id][user];
    }

    function isActive(uint256 id) external view returns(bool) {
        return contents[id].active && !contents[id].archived;
    }
    function getContentCount() external view returns(uint256) {
    return contentCount;
}
function createBounty(string memory title, uint256 duration)
    external
    payable
{
    require(msg.value > 0, "Reward required");
    require(duration > 0, "Invalid duration");

    bountyCount++;

    bounties[bountyCount] = Bounty({
        id: bountyCount,
        sponsor: msg.sender,
        title: title,
        reward: msg.value,
        deadline: block.timestamp + duration,
        winningContentId: 0,
        active: true
    });

    emit BountyCreated(bountyCount, msg.sender, msg.value);
}
function finalizeBounty(uint256 bountyId, uint256 winnerContentId)
    external
    nonReentrant
{
    Bounty storage b = bounties[bountyId];

    require(b.active, "Already finalized");
    require(msg.sender == b.sponsor, "Only sponsor");
    require(block.timestamp >= b.deadline, "Not ended");

    b.active = false;
    b.winningContentId = winnerContentId;

    address creator = contents[winnerContentId].creator;
    uint256 reward = b.reward;
    b.reward = 0;

    (bool success, ) = creator.call{value: reward}("");
    require(success, "Transfer failed");

    emit BountyFinalized(bountyId, winnerContentId);
}
function updateImpactScore(
    uint256 id,
    uint256 downloads,
    uint256 citations,
    uint256 validations
) external onlyExecutor {

    require(id > 0 && id <= contentCount, "Invalid content");

    uint256 score = ImpactScore.calculateScore(
        downloads,
        citations,
        validations
    );

    contents[id].impactScore = score;
}

}