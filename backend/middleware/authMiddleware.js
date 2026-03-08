const { ethers } = require("ethers");

function authMiddleware(req, res, next) {

    try {

        const signature = req.headers["x-signature"];
        const message = req.headers["x-message"];
        const address = req.headers["x-address"];

        if (!signature || !message || !address) {

            return res.status(401).json({
                error: "Missing authentication headers"
            });

        }

        const recovered = ethers.verifyMessage(message, signature);

        if (recovered.toLowerCase() !== address.toLowerCase()) {

            return res.status(401).json({
                error: "Invalid signature"
            });

        }

        req.user = {
            wallet: address
        };

        next();

    } catch (err) {

        return res.status(401).json({
            error: "Authentication failed"
        });

    }

}

module.exports = authMiddleware;