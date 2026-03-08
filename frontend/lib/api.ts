const API_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

/* -------------------------------- */
/* Generic Fetch Wrapper */
/* -------------------------------- */

async function request(endpoint: string, options: RequestInit = {}) {
  try {
    const res = await fetch(`${API_URL}${endpoint}`, {
      ...options,
      headers: {
        "Content-Type": "application/json",
        ...(options.headers || {}),
      },
    });

    if (!res.ok) {
      const text = await res.text();
      throw new Error(text || "API Error");
    }

    return await res.json();
  } catch (err: any) {
    console.error("API error:", err);
    throw err;
  }
}

/* -------------------------------- */
/* Upload APIs */
/* -------------------------------- */

export const uploadApi = {
  uploadFile: (data: any) =>
    request("/upload", {
      method: "POST",
      body: JSON.stringify(data),
    }),
};

/* -------------------------------- */
/* GitHub Archive */
/* -------------------------------- */

/* -------------------------------- */
/* GitHub Archive */
/* -------------------------------- */

export const githubApi = {

  /* Fetch repository metadata */
  fetchMetadata: (repoUrl: string) =>
    request("/github/metadata", {
      method: "POST",
      body: JSON.stringify({ repoUrl }),
    }),

  /* Archive repository to IPFS + blockchain */
  archiveRepo: (repoUrl: string, owner?: string) =>
    request("/github/archive", {
      method: "POST",
      body: JSON.stringify({
        repoUrl,
        owner: owner || "demo-user",
      }),
    }),
};

/* -------------------------------- */
/* Website Archive */
/* -------------------------------- */

export const websiteApi = {

  /* Preview website metadata */
  previewWebsite: (url: string) =>
    request("/website/preview", {
      method: "POST",
      body: JSON.stringify({ url }),
    }),

  /* Archive website to IPFS + blockchain */
  archiveWebsite: (url: string, owner?: string) =>
    request("/website", {
      method: "POST",
      body: JSON.stringify({
        url,
        owner: owner || "demo-user",
      }),
    }),

};

/* -------------------------------- */
/* Research Upload */
/* -------------------------------- */

export const researchApi = {
  uploadResearch: (data: any) =>
    request("/research", {
      method: "POST",
      body: JSON.stringify(data),
    }),
};

/* -------------------------------- */
/* Dataset Upload */
/* -------------------------------- */

export const datasetApi = {
  uploadDataset: (data: any) =>
    request("/dataset", {
      method: "POST",
      body: JSON.stringify(data),
    }),
};

/* -------------------------------- */
/* Dependency Graph */
/* -------------------------------- */

export const dependencyApi = {
  getDependencies: (assetId: string) =>
    request(`/dependency/${assetId}`),
};

/* -------------------------------- */
/* Collections */
/* -------------------------------- */

export const collectionApi = {
  getCollections: () => request("/collections"),

  createCollection: (data: any) =>
    request("/collections", {
      method: "POST",
      body: JSON.stringify(data),
    }),
};

/* -------------------------------- */
/* AI Verification */
/* -------------------------------- */

export const aiVerifyApi = {
  verify: (data: any) =>
    request("/aiVerify", {
      method: "POST",
      body: JSON.stringify(data),
    }),
};

/* -------------------------------- */
/* Lineage Graph */
/* -------------------------------- */

export const lineageApi = {
  getLineage: (assetId: string) =>
    request(`/lineage/${assetId}`),
};

/* -------------------------------- */
/* ZK Engagement */
/* -------------------------------- */

export const zkApi = {
  getStats: () => request("/zk"),

  submitProof: (data: any) =>
    request("/zk", {
      method: "POST",
      body: JSON.stringify(data),
    }),
};

/* -------------------------------- */
/* Sponsorship */
/* -------------------------------- */

export const sponsorApi = {
  sponsor: (data: any) =>
    request("/sponsor", {
      method: "POST",
      body: JSON.stringify(data),
    }),

  getSponsors: (assetId: string) =>
    request(`/sponsor/${assetId}`),
};

/* -------------------------------- */
/* Subscriptions */
/* -------------------------------- */

export const subscriptionApi = {
  subscribe: (data: any) =>
    request("/subscription", {
      method: "POST",
      body: JSON.stringify(data),
    }),

  getSubscriptions: () =>
    request("/subscription"),
};