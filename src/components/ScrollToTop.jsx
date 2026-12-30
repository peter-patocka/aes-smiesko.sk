import { useEffect, useState } from 'react';

import { onScrollFrame, useMotion } from '../js/motion';

import Icon from './Icon';

/** Back-to-top button; its ring fills up as the page is read. */
const ScrollToTop = () => {
  const [progress, setProgress] = useState(0);
  const { on } = useMotion();

  useEffect(() => onScrollFrame(() => {
    const range = document.documentElement.scrollHeight - window.innerHeight;
    setProgress(window.scrollY > window.innerHeight * 0.6 ? Math.round(window.scrollY / range * 100) / 100 : 0);
  }), []);

  return (
    <button
      type="button"
      className={`to-top ${progress ? 'is-visible' : ''}`}
      tabIndex={progress ? 0 : -1}
      aria-label="Späť hore"
      aria-hidden={progress ? undefined : true}
      onClick={() => window.scrollTo({ top: 0, behavior: on ? 'smooth' : 'auto' })}
    >
      <svg className="to-top-ring" viewBox="0 0 52 52" aria-hidden="true">
        <circle cx="26" cy="26" r="24" pathLength="1" style={{ strokeDashoffset: 1 - progress }}/>
      </svg>
      <Icon name="up" size={20}/>
    </button>
  );
};

export default ScrollToTop;
