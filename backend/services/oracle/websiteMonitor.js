const axios = require("axios");

async function checkWebsite(url) {

    try {

        const res = await axios.get(url, {
            timeout: 5000
        });

        if (res.status === 200) {
            return true;
        }

        return false;

    } catch (err) {

        console.log("Website down:", url);
        return false;

    }

}

module.exports = checkWebsite;