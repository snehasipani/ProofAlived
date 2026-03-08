const { ethers } = require("ethers")

const ABI = require("../abis/ProofAlive.json").abi

console.log("RPC URL:", process.env.RPC_URL)
console.log("Contract Address:", process.env.PROOFALIVE_ADDRESS)

const provider = new ethers.JsonRpcProvider(process.env.RPC_URL)

const wallet = new ethers.Wallet(
  process.env.PRIVATE_KEY,
  provider
)

console.log("Wallet address:", wallet.address)

const contract = new ethers.Contract(
  process.env.PROOFALIVE_ADDRESS,
  ABI,
  wallet
)

module.exports = {

  /* ------------------------------------------------ */
  /* CREATE CONTENT */
  /* ------------------------------------------------ */

  async createContent(hash, duration, threshold, budget, bountyId, permanent) {

    try {

      console.log("Calling createContent...")
      console.log("CID:", hash)

      const tx = await contract.createContent(
        hash,
        duration,
        threshold,
        budget,
        bountyId,
        permanent,
        { value: ethers.parseEther("0.01") }
      )

      console.log("Transaction sent:", tx.hash)

      await tx.wait()

      console.log("Transaction confirmed")

      return tx.hash

    } catch (err) {

      console.error("createContent error:", err)

      throw err

    }

  },

  /* ------------------------------------------------ */
  /* SUPPORT CONTENT */
  /* ------------------------------------------------ */

  async supportContent(id, amount) {

    try {

      const tx = await contract.supportContent(
        id,
        { value: ethers.parseEther(amount.toString()) }
      )

      await tx.wait()

      return tx.hash

    } catch (err) {

      console.error("supportContent error:", err)

      throw err

    }

  },

  /* ------------------------------------------------ */
  /* RESCUE CONTENT */
  /* ------------------------------------------------ */

  async rescueContent(id, amount) {

    try {

      const tx = await contract.rescueContent(
        id,
        { value: ethers.parseEther(amount.toString()) }
      )

      await tx.wait()

      return tx.hash

    } catch (err) {

      console.error("rescueContent error:", err)

      throw err

    }

  },

  /* ------------------------------------------------ */
  /* VERIFY CONTENT */
  /* ------------------------------------------------ */

  async verifyContent(id, level) {

    try {

      const tx = await contract.verifyContent(id, level)

      await tx.wait()

      return tx.hash

    } catch (err) {

      console.error("verifyContent error:", err)

      throw err

    }

  },

  /* ------------------------------------------------ */
  /* VIEW FUNCTIONS */
  /* ------------------------------------------------ */

  async getContent(id) {
    return await contract.getContent(id)
  },

  async getContentCount() {
    return await contract.getContentCount()
  }

}