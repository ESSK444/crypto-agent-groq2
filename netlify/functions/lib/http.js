/**
 * API LAYER — HTTP Utilities
 * Shared helpers for all Netlify functions: CORS headers, response builders,
 * request parsing, and method guards.
 */

const CORS_HEADERS = {
  "Access-Control-Allow-Origin":  "*",
  "Access-Control-Allow-Headers": "Content-Type, Authorization",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
  "Content-Type":                 "application/json",
};

/** Respond to a CORS preflight OPTIONS request. */
function handleOptions() {
  return { statusCode: 200, headers: CORS_HEADERS, body: "" };
}

/** Return a successful JSON response. */
function ok(data) {
  return {
    statusCode: 200,
    headers: CORS_HEADERS,
    body: JSON.stringify({ success: true, ...data }),
  };
}

/** Return an error JSON response. */
function error(message, statusCode = 500) {
  return {
    statusCode,
    headers: CORS_HEADERS,
    body: JSON.stringify({ success: false, error: message }),
  };
}

/** Guard against unexpected HTTP methods. Returns a response or null if allowed. */
function requireMethod(event, allowed) {
  if (event.httpMethod === "OPTIONS") return handleOptions();
  if (!allowed.includes(event.httpMethod)) {
    return error(`Method ${event.httpMethod} not allowed`, 405);
  }
  return null; // allowed — proceed
}

/** Safely parse a JSON request body. Returns {} on failure. */
function parseBody(event) {
  try {
    return event.body ? JSON.parse(event.body) : {};
  } catch {
    return {};
  }
}

module.exports = { ok, error, requireMethod, parseBody, CORS_HEADERS };
