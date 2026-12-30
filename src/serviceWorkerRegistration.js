/** Offline support. A new version takes over once all open tabs of the site are closed. */
export const register = () => {
  if (!import.meta.env.PROD || !('serviceWorker' in navigator)) return;

  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/service-worker.js')
      .catch((error) => console.error('Error during service worker registration:', error));
  });
};
