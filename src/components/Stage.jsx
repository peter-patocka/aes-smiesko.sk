import { BODY, DETAIL, FRONT, REAR, WINDOWS } from './car';
import { Wheel } from './HeroCar';
import Icon from './Icon';

/** Electronic modules the diagnostics scene walks through: [label, x, y]. */
export const MODULES = [
  ['Motor', 300, 226],
  ['Brzdy', 392, 306],
  ['Airbagy', 520, 176],
  ['Klimatizácia', 470, 236],
  ['Multimédiá', 610, 214],
  ['Zadné senzory', 1040, 276]
];

const distanceLevel = (cm) => {
  if (cm > 110) return 'far';
  return cm > 50 ? 'near' : 'stop';
};

/* ---- in-car displays ---- */

const curve = (side, steer, t) => {
  // Quadratic from the bumper towards the horizon, bent by the steering angle.
  const from = { x: 160 + side * 104, y: 196 };
  const to = { x: 160 + side * 40 + steer * 92, y: 84 };
  const mid = { x: 160 + side * 70 + steer * 14, y: 132 };
  const point = (axis) => (1 - t) ** 2 * from[axis] + 2 * t * (1 - t) * mid[axis] + t * t * to[axis];
  return `${point('x').toFixed(1)} ${point('y').toFixed(1)}`;
};
const zone = (steer, from, to) => {
  const steps = [0, 0.25, 0.5, 0.75, 1].map((step) => from + (to - from) * step);
  return `M${steps.map((t) => curve(-1, steer, t)).join('L')}L${[...steps].reverse().map((t) => curve(1, steer, t)).join('L')}Z`;
};

const CameraDisplay = ({ steer }) => (
  <svg viewBox="0 0 320 200" aria-hidden="true">
    <rect width="320" height="200" fill="#5d6d70"/>
    <rect width="320" height="70" fill="#a9b8b8"/>
    <path d="M0 70h52V34h56v36h40V22h76v48h36V42h60v28Z" fill="#7d8d8f"/>
    <path d="M0 70H320V200H0Z" fill="#434f52"/>
    <path d="M118 70 20 200M202 70 300 200M60 70-120 200M260 70 440 200" stroke="#e8ecea" strokeWidth="4" opacity=".5"/>
    <path className="guide" d={zone(steer, 0, 0.24)} style={{ '--c': 'var(--red)' }}/>
    <path className="guide" d={zone(steer, 0.28, 0.6)} style={{ '--c': 'var(--amber)' }}/>
    <path className="guide" d={zone(steer, 0.64, 1)} style={{ '--c': 'var(--green)' }}/>
  </svg>
);

const BARS = [0.5, 0.8, 0.62, 1, 0.72, 0.9, 0.44, 0.76, 0.95, 0.6, 0.82, 0.5, 0.7, 0.38];
const RadioDisplay = ({ volume }) => (
  <div className="eq" style={{ '--v': volume / 100 }} aria-hidden="true">
    {BARS.map((height, index) => <i key={index} style={{ '--h': height, '--i': index }}/>)}
  </div>
);

const ParkingDisplay = ({ distance }) => (
  <div className={`range is-${distanceLevel(distance)}`} aria-hidden="true">
    <strong>{Math.round(distance)}<small>cm</small></strong>
    <span>{[30, 50, 80, 110, 150].map((limit) => <i key={limit} className={distance <= limit ? 'is-lit' : ''}/>)}</span>
  </div>
);

const DiagnosticsDisplay = ({ step }) => (
  <ul className="scan" aria-hidden="true">
    {MODULES.map(([label], index) => (
      <li key={label} className={index < step ? 'is-done' : index === step ? 'is-busy' : ''}>{label}</li>
    ))}
  </ul>
);

const HARNESS = {
  camera: 'M340 226C400 250 420 318 480 318H800C870 318 850 196 940 196H1086',
  radio: 'M340 226C390 236 410 214 500 214H610C640 214 640 262 600 268',
  alarm: 'M340 226C300 200 240 214 190 220M340 226C420 200 440 128 540 112H800C900 116 960 150 1050 166M340 226C420 260 440 236 640 236',
  parking: 'M340 226C400 262 430 326 490 326H820C880 326 850 250 960 268H1092',
  diagnostics: 'M340 226H470V306H392M470 236H520V176M520 214H610M610 214C700 214 720 276 800 276H1040'
};

/**
 * Dark workshop bay with an x-ray of the car. `scene` picks which wire is live
 * and where the view is focused; `values` come from the controls next to it.
 */
const Stage = ({ scene, values }) => {
  const { steer, volume, locked, distance, step } = values;
  // 20–200 cm map to the gap between bumper and pillar in drawing units.
  const gap = 24 + (distance - 20) * 1.55;

  return (
    <div className={`stage scene-${scene}`} data-live="">
      <svg className="stage-art" viewBox="97 0 806 720" aria-hidden="true">
        <defs>
          <linearGradient id="cone" x1="1100" x2="1480" y1="0" y2="0" gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="var(--blue-light)" stopOpacity=".7"/>
            <stop offset="1" stopColor="var(--blue-light)" stopOpacity="0"/>
          </linearGradient>
        </defs>
        <g className="stage-view">
          <path className="stage-floor" d="M-900 374H2600"/>

          <g className="only only-camera">
            <path d="M1098 196 1500 40V372H1150Z" fill="url(#cone)"/>
          </g>
          <g className="only only-alarm">
            {[0, 1, 2].map((ring) => <ellipse key={ring} className={`shield ${locked ? 'is-armed' : ''}`} style={{ '--i': ring }} cx="580" cy="240" rx={590 + ring * 34} ry={226 + ring * 34}/>)}
          </g>
          <g className={`only only-parking is-${distanceLevel(distance)}`}>
            {[40, 90, 140, 190, 240].map((r) => (
              <path key={r} className={`echo ${r < gap ? 'is-lit' : ''}`} d={`M${1104 + r * 0.72} ${276 - r * 0.7}A${r} ${r} 0 0 1 ${1104 + r * 0.72} ${276 + r * 0.38}`}/>
            ))}
            <g transform={`translate(${1106 + gap} 0)`}>
              <rect className="pillar" x="0" y="150" width="54" height="222" rx="5"/>
              <path className="pillar-stripes" d="M0 190 54 160V190L0 220ZM0 250 54 220V250L0 280ZM0 310 54 280V310L0 340Z"/>
            </g>
          </g>

          <path className="xray-body" d={BODY}/>
          <path className="xray-glass" d={WINDOWS.front}/>
          <path className="xray-glass" d={WINDOWS.rear}/>
          <g className="xray-lines">
            <path d={DETAIL.hood}/><path d={DETAIL.shoulder}/><path d={DETAIL.crease}/>
            <path d={DETAIL.doorFront}/><path d={DETAIL.doorMid}/><path d={DETAIL.doorRear}/>
            <path d={DETAIL.mirror}/>
            <path d="M560 306C556 270 590 236 640 240L664 160M790 306C786 274 812 240 850 238"/>
          </g>
          <path className={`xray-lamp ${scene === 'alarm' ? (locked ? 'blink-lock' : 'blink-unlock') : ''}`} d={DETAIL.headlight}/>
          <path className={`xray-lamp ${scene === 'alarm' ? (locked ? 'blink-lock' : 'blink-unlock') : ''}`} d={DETAIL.taillight}/>
          <Wheel {...FRONT}/>
          <Wheel {...REAR}/>

          {Object.entries(HARNESS).map(([key, d]) => (
            <g key={key} className={`loom-line line-${key}`}>
              <path className="wire" d={d} pathLength="1"/>
              <path className="pulse" d={d} pathLength="1"/>
            </g>
          ))}
          <rect className="ecu" x="296" y="206" width="48" height="40" rx="6"/>

          <g className="only only-camera"><circle className="node" cx="1094" cy="196" r="9"/></g>
          <g className="only only-radio">
            <circle className="node" cx="600" cy="268" r="15"/>
            {[0, 1, 2, 3].map((ring) => <circle key={ring} className="sound" cx="600" cy="268" r="26" style={{ '--i': ring, '--v': volume / 100 }}/>)}
          </g>
          <g className="only only-parking"><circle className="node" cx="1098" cy="276" r="9"/></g>
          <g className="only only-diagnostics">
            {MODULES.map(([label, x, y], index) => (
              <circle key={label} className={`node module ${index < step ? 'is-done' : index === step ? 'is-busy' : ''}`} cx={x} cy={y} r="12"/>
            ))}
          </g>
        </g>
      </svg>

      <div className="stage-display" key={scene}>
        {scene === 'camera' && <CameraDisplay steer={steer}/>}
        {scene === 'radio' && <RadioDisplay volume={volume}/>}
        {scene === 'alarm' && (
          <div className={`lock ${locked ? 'is-locked' : ''}`}><Icon name={locked ? 'locked' : 'unlocked'} size={44}/>{locked ? 'Zamknuté' : 'Odomknuté'}</div>
        )}
        {scene === 'parking' && <ParkingDisplay distance={distance}/>}
        {scene === 'diagnostics' && <DiagnosticsDisplay step={step}/>}
      </div>
      <p className="stage-caption">Ilustračná ukážka</p>
    </div>
  );
};

export default Stage;
