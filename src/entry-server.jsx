import { renderToString } from 'react-dom/server';

import App from './containers/App';

/** Used only at build time, see scripts/build.js. */
export const render = () => renderToString(<App/>);
