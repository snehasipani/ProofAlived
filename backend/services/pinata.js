const axios = require("axios");
const fs = require("fs");
const FormData = require("form-data");

async function pinFileToIPFS(filePath) {

  const data = new FormData();

  data.append("file", fs.createReadStream(filePath));

  const res = await axios.post(
    "https://api.pinata.cloud/pinning/pinFileToIPFS",
    data,
    {
      maxBodyLength: Infinity,
      headers: {
        ...data.getHeaders(),
        pinata_api_key: process.env.PINATA_API_KEY,
        pinata_secret_api_key: process.env.PINATA_SECRET
      }
    }
  );

  return res.data.IpfsHash;
}

module.exports = {
  pinFileToIPFS
};