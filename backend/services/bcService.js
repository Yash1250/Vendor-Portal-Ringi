// services/bcService.js
const axios = require("axios");
const fs = require("fs");
const path = require("path");

// const TENANT_ID = process.env.BC_TENANT_ID;
// const CLIENT_ID = process.env.BC_CLIENT_ID;
// const CLIENT_SECRET = process.env.BC_CLIENT_SECRET;
// const ENV = process.env.BC_ENV;
// const COMPANY_ID = process.env.BC_COMPANY_ID;

const TOKEN_URL = `https://login.microsoftonline.com/${TENANT_ID}/oauth2/v2.0/token`;
const BASE_URL = `https://api.businesscentral.dynamics.com/v2.0/${TENANT_ID}/${ENV}/api/v2.0/companies(${COMPANY_ID})`;

//  Get Access Token

async function getAccessToken() {
  try {
    const body = new URLSearchParams({
      grant_type: "client_credentials",
      client_id: CLIENT_ID,
      client_secret: CLIENT_SECRET,
      scope: "https://api.businesscentral.dynamics.com/.default",
    });

    const res = await axios.post(TOKEN_URL, body.toString(), {
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
    });

    return res.data.access_token;
  } catch (err) {
    console.error(
      "❌ Error fetching BC token:",
      err.response?.data || err.message
    );
    throw err;
  }
}

//  Create Vendor in BC

async function createVendorInBC(token, vendorPayload) {
  const url = `${BASE_URL}/vendors`;
  const res = await axios.post(url, vendorPayload, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return res.data;
}

//  Create empty attachment record

async function createDocumentAttachmentRecord(
  token,
  fileName,
  parentId,
  parentType = "Vendor"
) {
  const url = `${BASE_URL}/documentAttachments`;
  const body = { fileName, parentId, parentType, lineNumber: 0 };

  const res = await axios.post(url, body, {
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
  });

  return res.data;
}

//  Upload binary content

async function uploadAttachmentContent(token, attachmentId, filePath, etag) {
  const url = `${BASE_URL}/documentAttachments(${attachmentId})/attachmentContent`;
  const fileBuffer = fs.readFileSync(filePath);

  const res = await axios.patch(url, fileBuffer, {
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/octet-stream",
      "If-Match": etag,
    },
    maxContentLength: Infinity,
    maxBodyLength: Infinity,
  });

  return res.status;
}

module.exports = {
  getAccessToken,
  createVendorInBC,
  createDocumentAttachmentRecord,
  uploadAttachmentContent,
};
