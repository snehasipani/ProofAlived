const { MeiliSearch } = require("meilisearch");

const client = new MeiliSearch({
    host: process.env.MEILI_HOST
});

async function searchAssets(query) {

    const index = client.index("assets");

    const results = await index.search(query);

    return results.hits;

}

module.exports = searchAssets;