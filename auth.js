
/* =========================================
   LSB CCS LINK HUB
   Authentication Module
   ========================================= */

const AUTH_CONFIG = {
  ENABLED: false,
  GOOGLE_CLIENT_ID: ""
};

/**
 * Check whether authentication is configured.
 */
function isAuthenticationEnabled() {
  return (
    AUTH_CONFIG.ENABLED &&
    AUTH_CONFIG.GOOGLE_CLIENT_ID !== ""
  );
}

/**
 * Display the current authentication status.
 */
function updateAuthenticationStatus(message, type = "warning") {
  const statusElement = document.getElementById("authStatus");

  if (!statusElement) {
    return;
  }

  statusElement.textContent = message;
  statusElement.dataset.status = type;
}

/**
 * Handle the initial Google sign-in button.
 *
 * Actual Google Identity Services integration
 * will be added after OAuth configuration.
 */
function initializeAuthentication() {
  const signInButton = document.getElementById("googleSignInButton");

  if (!signInButton) {
    return;
  }

  if (!isAuthenticationEnabled()) {
    signInButton.disabled = true;
    signInButton.textContent = "Google Sign-In — Coming Soon";

    updateAuthenticationStatus(
      "Google authentication has not been configured yet."
    );

    return;
  }

  updateAuthenticationStatus(
    "Authentication configuration is available.",
    "info"
  );
}

/**
 * Placeholder for checking the current session.
 */
async function getCurrentSession() {
  return {
    authenticated: false,
    message: "No active administrator session."
  };
}

/**
 * Sign out placeholder.
 */
async function signOut() {
  updateAuthenticationStatus(
    "There is no active session to sign out from."
  );
}

/**
 * Initialize the authentication module.
 */
document.addEventListener("DOMContentLoaded", () => {
  initializeAuthentication();
});
