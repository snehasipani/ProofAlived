// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

library ImpactScore {

    uint256 constant MAX_SCORE = 1000;

    // --------------------------------------------------
    // BASIC IMPACT SCORE
    // --------------------------------------------------
    function calculateScore(
        uint256 downloads,
        uint256 citations,
        uint256 validations
    ) internal pure returns (uint256) {

        uint256 score =
            (downloads * 2) +
            (citations * 5) +
            (validations * 3);

        if (score > MAX_SCORE) {
            score = MAX_SCORE;
        }

        return score;
    }

    // --------------------------------------------------
    // NORMALIZED SCORE
    // --------------------------------------------------
    function normalizeScore(
        uint256 value,
        uint256 maxValue
    ) internal pure returns (uint256) {

        if (maxValue == 0) {
            return 0;
        }

        return (value * 100) / maxValue;
    }

    // --------------------------------------------------
    // COMBINED IMPACT SCORE
    // --------------------------------------------------
    function combinedScore(
        uint256 reputationWeight,
        uint256 engagementScore,
        uint256 citationScore
    ) internal pure returns (uint256) {

        uint256 total =
            (reputationWeight * 40) +
            (engagementScore * 30) +
            (citationScore * 30);

        return total / 100;
    }

}