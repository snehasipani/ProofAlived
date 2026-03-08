const dns = require("dns").promises;
const axios = require("axios");
const tls = require("tls");

/**
 * Check DNS resolution
 */
async function checkDNS(domain) {

    try {

        const records = await dns.lookup(domain);

        return {
            dnsResolved: true,
            address: records.address
        };

    } catch (error) {

        return {
            dnsResolved: false,
            address: null
        };

    }

}

/**
 * Check website availability
 */
async function checkWebsite(domain) {

    try {

        const response = await axios.get(`https://${domain}`, {
            timeout: 5000
        });

        return {
            alive: true,
            status: response.status
        };

    } catch (error) {

        return {
            alive: false,
            status: