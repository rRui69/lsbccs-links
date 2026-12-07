
/* =========================================
   LSB CCS LINK HUB
   Backend API Communication
   ========================================= */

const API_CONFIG = {
  // Apps Script Web App URL will be added
  // after the backend deployment is prepared.
  BASE_URL: "",

  // Keep the API disabled until authentication
  // and backend communication are tested.
  ENABLED: false
};

/**
 * Check whether backend communication is enabled.
 */
function isApiEnabled() {
  return API_CONFIG.ENABLED && API_CONFIG.BASE_URL !== "";
}

/**
 * Send a request to the backend.
 *
 * This is intentionally disabled until we
 * establish and test a secure communication method.
 */
async function apiRequest(action, data = {}) {
  if (!isApiEnabled()) {
    return {
      success: false,
      message: "Backend connection is not configured yet."
    };
  }

  if (!action || typeof action !== "string") {
    throw new Error("A valid API action is required.");
  }

  // Backend communication will be implemented
  // after the authentication proof-of-concept.
  throw new Error("API communication is not implemented yet.");
}

/**
 * Check the current backend configuration.
 */
function getApiStatus() {
  if (!isApiEnabled()) {
    return {
      configured: false,
      message: "Waiting for backend configuration."
    };
  }

  return {
    configured: true,
    message: "Backend configuration is available."
  };
}
