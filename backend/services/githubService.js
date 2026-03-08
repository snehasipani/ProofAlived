const axios = require("axios");
const fs = require("fs");
const path = require("path");

async function downloadGithubRepo(repoUrl) {

  // try main branch first
  let zipUrl = repoUrl + "/archive/refs/heads/main.zip";

  const filePath = path.join(__dirname, "../temp/repo.zip");

  try {

    const response = await axios({
      url: zipUrl,
      method: "GET",
      responseType: "stream"
    });

    const writer = fs.createWriteStream(filePath);

    response.data.pipe(writer);

    return new Promise((resolve, reject) => {

      writer.on("finish", () => resolve(filePath));
      writer.on("error", reject);

    });

  } catch (err) {

    // fallback if repo uses master branch
    zipUrl = repoUrl + "/archive/refs/heads/master.zip";

    const response = await axios({
      url: zipUrl,
      method: "GET",
      responseType: "stream"
    });

    const writer = fs.createWriteStream(filePath);

    response.data.pipe(writer);

    return new Promise((resolve, reject) => {

      writer.on("finish", () => resolve(filePath));
      writer.on("error", reject);

    });

  }

}

module.exports = {
  downloadGithubRepo
};