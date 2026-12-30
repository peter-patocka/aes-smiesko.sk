/** One hand-drawn 24px line set, so every icon shares weight and corners. */
const paths = {
  phone: <path d="M6.5 3.5h3l1.5 4-2 1.5a11 11 0 0 0 6 6l1.500-2 4 1.500v3a2 2 0 0 1-2.200 2A16.500 16.500 0 0 1 4.500 5.700a2 2 0 0 1 2-2.200Z"/>,
  arrow: <path d="M4 12h15m-6-6 6 6-6 6"/>,
  up: <path d="M12 20V5m-6 6 6-6 6 6"/>,
  pin: <><path d="M12 21s-6.500-6-6.500-11a6.500 6.500 0 0 1 13 0c0 5-6.500 11-6.500 11Z"/><circle cx="12" cy="10" r="2.300"/></>,
  facebook: <path d="M14.500 21v-7.500h3l.5-3.500h-3.500V8c0-1.200.5-2 2-2H18V3h-2.500C12.500 3 11 4.800 11 7.500V10H8v3.500h3V21"/>,
  github: <path d="M9 19.500c-4 1.200-4-2-5.500-2.500M15 21.500v-3.300c0-1-.3-1.700-.8-2.100 3-.4 5.300-1.500 5.300-5.600 0-1.200-.4-2.200-1.200-3 .2-.8.200-1.900-.2-3 0 0-1.200-.2-3.100 1.200a11 11 0 0 0-6 0C7.100 4.300 5.900 4.500 5.900 4.500c-.4 1.100-.4 2.200-.2 3-.8.8-1.200 1.800-1.200 3 0 4.100 2.300 5.200 5.300 5.600-.5.400-.8 1-.8 2v3.400"/>,
  locked: <><rect x="5" y="10.500" width="14" height="9.500" rx="2"/><path d="M8 10.500V8a4 4 0 0 1 8 0v2.500M12 14v2.500"/></>,
  unlocked: <><rect x="5" y="10.500" width="14" height="9.500" rx="2"/><path d="M8 10.500V7a4 4 0 0 1 7.700-1.500M12 14v2.500"/></>
};

const Icon = ({ name, size = 24 }) => (
  <svg className="icon" viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="1.800" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
    {paths[name]}
  </svg>
);

export default Icon;
