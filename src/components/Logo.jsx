/** Vector redraw of the original AES logotype. */
const Logo = ({ className }) => (
  <svg className={className} viewBox="0 0 725 143" width="725" height="143" aria-hidden="true" focusable="false">
    <path fill="currentColor" d="M0 143 88 8Q93 0 103 0h22q10 0 15 8l87 135h-42L115 36 44 143Z"/>
    <path className="logo-accent" d="M80 115 97 88h41l17 27Z"/>
    <path fill="currentColor" d="M468 0H292q-46 0-46 44v55q0 44 46 44h176v-31H300q-16 0-16-13V86h162l15-30H284V44q0-14 16-14h168Z"/>
    <path className="logo-accent" d="M720 0H540q-47 0-47 42t52 42h126q16 0 16 14t-16 14H495v31h188q42 0 42-44 0-43-45-43H548q-17 0-17-13t17-13h175Z"/>
  </svg>
);

export default Logo;
