const axios = require("axios");

async function checkGithub(repoUrl) {

    try {

        const api = repoUrl
            .replace("https://github.com/", "https://api.github.com/repos/");

        const res = await axios.get(api);

        const pushed = new Date(res.data.pushed_at);

        const now = new Date();

        const diff = (now - pushed) / (1000 * 60 * 60 * 24);

        if (diff > 365) {

            console.log("Repo inactive:", repoUrl);
            return false;

        }

        return true;

    } catch (err) {

        console.log("GitHub check failed:", repoUrl);
        return false;

    }

}

module.exports = checkGithub;