const { MeiliSearch } = require("meilisearch");

const client = new MeiliSearch({
    host: process.env.MEILI_HOST
});

async function createIndex() {

    const index = client.index("assets");

    await index.updateSearchableAttributes([
        "title",
        "description",
        "tags"
    ]);

    console.log("Search index ready");

}

module.exports = createIndex;