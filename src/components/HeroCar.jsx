import { BODY, DETAIL, FRONT, REAR, WINDOWS } from './car';

/**
 * The company logo brought to life: the front half is a finished car,
 * the rear half dissolves into its own electronics.
 */
const CHIP = { x: 690, y: 184, size: 74 };

// Five harness wires leave the chip and run off the right edge of the screen.
const HARNESS = [
  { wire: 'red', d: 'M764 194H838L866 166H1010L1040 136H1900' },
  { wire: 'amber', d: 'M764 208H880L896 192H1080L1112 160H1900' },
  { wire: 'blue', d: 'M764 221H1130L1158 193H1900' },
  { wire: 'green', d: 'M764 234H960L976 250H1150L1174 226H1900' },
  { wire: 'copper', d: 'M764 248H870L900 278H1190L1218 250H1900' }
];

// Fine circuit traces: path + end node.
const TRACES = [
  ['M700 184V132L724 108H830', 830, 108],
  ['M716 184V146L736 126H900L916 142H962', 962, 142],
  ['M732 184V160L748 144H846', 846, 144],
  ['M748 184V172L760 160H800', 800, 160],
  ['M640 90H760L776 74H816', 816, 74],
  ['M866 124H980L996 108H1066', 1066, 108],
  ['M1000 178H1060', 1060, 178],
  ['M1010 206H1090L1106 206H1128', 1128, 206],
  ['M940 236H1060', 1060, 236],
  ['M1000 264H1100', 1100, 264],
  ['M706 258V286L722 302H800', 800, 302],
  ['M722 258V276L734 288H824', 824, 288],
  ['M1010 300H1090L1106 316H1160', 1160, 316],
  ['M1004 318H1058L1074 334H1112', 1112, 334],
  ['M690 316H790L806 332H826', 826, 332],
  ['M1040 292H1200L1212 304H1262', 1262, 304]
];

export const Wheel = ({ cx, cy, circuit }) => (
  <g className={`wheel ${circuit ? 'wheel-circuit' : ''}`}>
    <circle className="tyre" cx={cx} cy={cy} r="71"/>
    <circle className="rim" cx={cx} cy={cy} r="54"/>
    <circle className="disc" cx={cx} cy={cy} r="37"/>
    <path className="caliper" d={`M${cx - 26} ${cy - 27}A37 37 0 0 1 ${cx + 26} ${cy - 27}`}/>
    <g className="spokes" style={{ transformOrigin: `${cx}px ${cy}px` }}>
      {[0, 72, 144, 216, 288].map((angle) => (
        <path key={angle} d={`M${cx - 6} ${cy - 12}L${cx - 12} ${cy - 52}M${cx + 6} ${cy - 12}L${cx + 12} ${cy - 52}`} transform={`rotate(${angle} ${cx} ${cy})`}/>
      ))}
      <circle className="hub" cx={cx} cy={cy} r="12"/>
    </g>
  </g>
);

const HeroCar = () => (
  <svg className="hero-car" viewBox="0 40 1240 350" role="img" aria-label="Ilustrácia auta, ktorého zadná polovica sa mení na elektronické obvody – motív z loga AES">
    <defs>
      <linearGradient id="solidify" x1="560" x2="850" y1="0" y2="0" gradientUnits="userSpaceOnUse">
        <stop offset="0" stopColor="#fff"/>
        <stop offset="1" stopColor="#000"/>
      </linearGradient>
      <mask id="solid" maskUnits="userSpaceOnUse" x="0" y="0" width="1240" height="420">
        <rect width="1240" height="420" fill="url(#solidify)"/>
      </mask>
      <linearGradient id="dissolve" x1="600" x2="760" y1="0" y2="0" gradientUnits="userSpaceOnUse">
        <stop offset="0" stopColor="#000"/>
        <stop offset="1" stopColor="#fff"/>
      </linearGradient>
      <mask id="open" maskUnits="userSpaceOnUse" x="0" y="0" width="1240" height="420">
        <rect width="1240" height="420" fill="url(#dissolve)"/>
      </mask>
      <linearGradient id="paint" x1="0" x2="0" y1="60" y2="330" gradientUnits="userSpaceOnUse">
        <stop offset="0" stopColor="#4a585c"/>
        <stop offset=".42" stopColor="#263135"/>
        <stop offset="1" stopColor="#11181a"/>
      </linearGradient>
      <linearGradient id="glass" x1="440" x2="700" y1="90" y2="170" gradientUnits="userSpaceOnUse">
        <stop offset="0" stopColor="#c3d0d2"/>
        <stop offset=".45" stopColor="#7d9197"/>
        <stop offset="1" stopColor="#3b4a50"/>
      </linearGradient>
      <radialGradient id="shadow">
        <stop offset="0" stopColor="#1b2427" stopOpacity=".4"/>
        <stop offset="1" stopColor="#1b2427" stopOpacity="0"/>
      </radialGradient>
    </defs>

    <ellipse cx="500" cy="373" rx="560" ry="15" fill="url(#shadow)"/>

    <g className="car-sprung">
      <path className="car-ghost" d={BODY} mask="url(#open)"/>
      <g className="traces">
        {TRACES.map(([d, x, y], index) => (
          <g key={d} style={{ '--i': index }}>
            <path d={d} pathLength="1"/>
            <circle cx={x} cy={y} r="5"/>
          </g>
        ))}
      </g>

      <g mask="url(#solid)">
        <path d={BODY} fill="url(#paint)"/>
        <path d={WINDOWS.front} fill="url(#glass)"/>
        <path d={WINDOWS.rear} fill="url(#glass)"/>
        <g className="car-lines">
          <path d={DETAIL.hood}/>
          <path d={DETAIL.shoulder}/>
          <path d={DETAIL.crease}/>
          <path className="soft" d={DETAIL.doorFront}/>
          <path className="soft" d={DETAIL.doorMid}/>
          <path d="M396 158C452 118 524 82 606 70C660 63 720 64 780 73"/>
        </g>
        <path d={DETAIL.mirror} fill="#1b2427" stroke="#8fa3a8" strokeWidth="2"/>
        <path d="M600 204h40" stroke="#dfe6e4" strokeWidth="5" strokeLinecap="round"/>
        {DETAIL.grille.map((d) => <path key={d} className="grille" d={d}/>)}
        <path className="sill" d={DETAIL.sill}/>
      </g>
      <path className="headlight" d={DETAIL.headlight}/>
      <path className="taillight" d={DETAIL.taillight}/>

      <g className="harness">
        {HARNESS.map(({ wire, d }, index) => (
          <g key={wire} style={{ '--wire': `var(--${wire})`, '--i': index }}>
            <path className="wire" d={d} pathLength="1"/>
            <path className="pulse" d={d} pathLength="1"/>
          </g>
        ))}
      </g>
      <g className="chip">
        <rect x={CHIP.x} y={CHIP.y} width={CHIP.size} height={CHIP.size} rx="8"/>
        <rect className="chip-core" x={CHIP.x + 15} y={CHIP.y + 15} width={CHIP.size - 30} height={CHIP.size - 30} rx="4"/>
      </g>
    </g>
    <Wheel {...FRONT}/>
    <Wheel {...REAR} circuit/>
  </svg>
);

export default HeroCar;
