
/**
 * LSB CCS LINK HUB
 * Google Identity Services Authentication
 */

const AUTH_CONFIG = {
  ENABLED: true,
  GOOGLE_CLIENT_ID: '932658023351-02ng4rol7ke8490e0e2c8bms3sa7hniv.apps.googleusercontent.com'
};

let currentAdministrator = null;
let currentGoogleIdToken = null;


/**
 * Display authentication messages.
 */

function updateAuthenticationStatus(message, type = 'warning') {
  const status = document.getElementById('authStatus');

  if (!status) return;

  status.textContent = message;
  status.dataset.status = type;
}


/**
 * Handle the Google sign-in response.
 */

async function handleGoogleCredential(response) {
  updateAuthenticationStatus(
    'Verifying your Google account...',
    'info'
  );

  try {
    const result = await apiRequest('authenticate', {
      idToken: response.credential
    });

    if (!result.success) {
      currentAdministrator = null;
      currentGoogleIdToken = null;

      updateAuthenticationStatus(
        result.message || 'Administrator access denied.',
        'error'
      );

      return;
    }

    currentAdministrator = result.user;
    currentGoogleIdToken = response.credential;

    updateAuthenticationStatus(
      'Welcome, ' + result.user.fullName +
      '! Your role is ' + result.user.role + '.',
      'success'
    );

    console.log('[PASS] Google identity verified by backend.');
    console.log('[PASS] Administrator access approved.');

  } catch (error) {
    currentAdministrator = null;
    currentGoogleIdToken = null;

    updateAuthenticationStatus(
      'Authentication failed: ' + error.message,
      'error'
    );
  }
}


/**
 * Initialize Google Identity Services.
 */

function initializeAuthentication() {
  const buttonContainer =
    document.getElementById('googleSignInButton');

  if (!buttonContainer) return;

  if (
    !AUTH_CONFIG.ENABLED ||
    !AUTH_CONFIG.GOOGLE_CLIENT_ID ||
    AUTH_CONFIG.GOOGLE_CLIENT_ID ===
      'PASTE_YOUR_GOOGLE_CLIENT_ID_HERE'
  ) {
    updateAuthenticationStatus(
      'Google Client ID has not been configured.'
    );

    return;
  }

  if (!window.google || !google.accounts || !google.accounts.id) {
    updateAuthenticationStatus(
      'Google Sign-In library is not available.'
    );

    return;
  }

  google.accounts.id.initialize({
    client_id: AUTH_CONFIG.GOOGLE_CLIENT_ID,
    callback: handleGoogleCredential,
    auto_select: false,
    cancel_on_tap_outside: true
  });

  buttonContainer.innerHTML = '';

  google.accounts.id.renderButton(
    buttonContainer,
    {
      theme: 'outline',
      size: 'large',
      shape: 'rectangular',
      text: 'signin_with',
      width: 280
    }
  );

  updateAuthenticationStatus(
    'Sign in using your authorized Google account.',
    'info'
  );
}


/**
 * Get the current in-memory administrator session.
 */

async function getCurrentSession() {
  return {
    authenticated: !!currentAdministrator,
    user: currentAdministrator
  };
}


/**
 * Sign out and clear in-memory authentication data.
 */

async function signOut() {
  currentAdministrator = null;
  currentGoogleIdToken = null;

  if (window.google && google.accounts && google.accounts.id) {
    google.accounts.id.disableAutoSelect();
  }

  updateAuthenticationStatus(
    'You have signed out.',
    'info'
  );
}


/**
 * Return the ID token for future protected API requests.
 * Never display or log this value.
 */

function getGoogleIdToken_() {
  return currentGoogleIdToken;
}
