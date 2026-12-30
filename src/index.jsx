import { createRoot, hydrateRoot } from 'react-dom/client';
import ReactGA from 'react-ga4';

import App from './containers/App';
import * as serviceWorkerRegistration from './serviceWorkerRegistration';

import './styles/index.scss';

const container = document.getElementById('root');

// Production HTML is prerendered (scripts/prerender.js); the dev server starts empty.
if (container.hasChildNodes()) {
  hydrateRoot(container, <App/>);
} else {
  createRoot(container).render(<App/>);
}

serviceWorkerRegistration.register();

// Analytics must never compete with the first render.
const startAnalytics = () => {
  ReactGA.initialize('G-X5992Z40J2');
  ReactGA.send('pageview');
};
if ('requestIdleCallback' in window) {
  window.requestIdleCallback(startAnalytics, { timeout: 3000 });
} else {
  window.setTimeout(startAnalytics, 1500);
}
