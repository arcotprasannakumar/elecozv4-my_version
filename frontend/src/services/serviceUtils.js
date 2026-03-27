export const MOCK_API_DELAY_MS = 180;

export const ensureArray = (value) => (Array.isArray(value) ? value : []);

export const simulateAsync = (value, delay = MOCK_API_DELAY_MS) =>
  new Promise((resolve) => {
    setTimeout(() => resolve(value), delay);
  });
