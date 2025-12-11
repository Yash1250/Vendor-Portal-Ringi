// export const BASE_URL = "http://localhost:8000";

// export const API_PATHS = {
//     AUTH: {
//         LOGIN: "/api/v1/auth/login",
//         REGISTER: "/api/v1/auth/register",
//         GET_USER_INFO: "/api/v1/auth/getUser",
//     },

//     DASHBOARD: {
//         STATS: "/api/v1/dashboard/stats",
//     },

//     VENDORS: {
//         LIST: "/api/v1/vendors/list",
//         REGISTER: "/api/v1/vendors/register",
//         GET_BY_ID: (id) => `/api/v1/vendors/${id}`,
//         DELETE: (id) => `/api/v1/vendors/${id}`
//     },

//     REQUESTS: {
//         CREATE: "/api/v1/requests/create",
//         LIST: "/api/v1/requests/list",
//         DETAILS: (id) => `/api/v1/requests/${id}`,
//         APPROVE: (id) => `/api/v1/requests/${id}/approve`,
//         REJECT: (id) => `/api/v1/requests/${id}/reject`,
//         QUERY: (id) => `/api/v1/requests/${id}/query`,
//         RESPOND: (id) => `/api/v1/requests/${id}/respond-query`,
//     },
//     AUDIT: {
//         LIST: "/api/v1/audit-log/list"
//     },
//     PO: {
//         GENERATE: (id) => `/api/v1/po/generate/${id}`,
//         SIGN: (poId) => `/api/v1/po/${poId}/sign`,
//         GET_BY_REQUEST: (reqId) => `/api/v1/po/request/${reqId}`,
//         // DOWNLOAD: (poId) => `/api/v1/po/${poId}/download`,
//         DOWNLOAD: (poId) => `${BASE_URL}/api/v1/po/${poId}/download`,

//     },

// };


// src/utils/apiPaths.js
export const BASE_URL = "http://localhost:8000";

export const API_PATHS = {
    AUTH: {
        LOGIN: "/api/v1/auth/login",
        REGISTER: "/api/v1/auth/register",
        GET_USER_INFO: "/api/v1/auth/getUser",
    },

    DASHBOARD: {
        STATS: "/api/v1/dashboard/stats",
    },

    VENDORS: {
        LIST: "/api/v1/vendors/list",
        REGISTER: "/api/v1/vendors/register",
        GET_BY_ID: (id) => `/api/v1/vendors/${id}`,
        DELETE: (id) => `/api/v1/vendors/${id}`
    },

    REQUESTS: {
        CREATE: "api/v1/requests/create",
        LIST: "/api/v1/requests/list",
        DETAILS: (id) => `/api/v1/requests/${id}`,
        UPDATE: (id) => `/api/v1/requests/${id}`,           // <-- update route (PUT)
        APPROVE: (id) => `/api/v1/requests/${id}/approve`,
        REJECT: (id) => `/api/v1/requests/${id}/reject`,
        QUERY: (id) => `/api/v1/requests/${id}/query`,
        RESPOND: (id) => `/api/v1/requests/${id}/respond-query`,
    },
    AUDIT: {
        LIST: "/api/v1/audit-log/list"
    },
    PO: {
        GENERATE: (id) => `/api/v1/po/generate/${id}`,
        SIGN: (poId) => `/api/v1/po/${poId}/sign`,
        GET_BY_REQUEST: (reqId) => `/api/v1/po/request/${reqId}`,
        DOWNLOAD: (poId) => `${BASE_URL}/api/v1/po/${poId}/download`,
    },
};
