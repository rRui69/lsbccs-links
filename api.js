
/**
 * LSB CCS LINK HUB
 * Backend API communication
 */

const API_CONFIG = {
  BASE_URL: 'https://script.google.com/macros/s/AKfycbyxJKgD4_l74eQTXplQIuADuOZ8eggv015SL44KvSVfEK-YDaLLstzLyQR4F3ZCc1KjGw/exec',
  ENABLED: true
};


/**
 * Sends a request to the Apps Script backend.
 */

async function apiRequest(action, data = {}) {
  if (!API_CONFIG.ENABLED || !API_CONFIG.BASE_URL) {
    throw new Error('Backend API is not configured.');
  }

  const response = await fetch(API_CONFIG.BASE_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'text/plain;charset=UTF-8'
    },
    body: JSON.stringify({
      action: action,
      ...data
    })
  });

  if (!response.ok) {
    throw new Error('Backend communication failed.');
  }

  const result = await response.json();

  return result;
}


/**
 * Checks backend availability.
 */

async function getApiStatus() {
  try {
    const response = await fetch(API_CONFIG.BASE_URL);
    const result = await response.json();

    return {
      success: response.ok && result.success === true,
      message: result.message || 'Backend status unavailable.'
    };

  } catch (error) {
    return {
      success: false,
      message: error.message
    };
  }
}
