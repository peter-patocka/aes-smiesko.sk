import { WIRES } from '../content/site';
import { useScrollProgress } from '../js/motion';

/* The number 30 bent from the five wires of the harness. Radii are concentric,
   so every wire keeps its distance through all curves. */
const GAP = 22;
const INNER = 46;
const radius = (index) => INNER + index * GAP;
const SPAN = radius(0) + radius(4);

const three = (index) => {
  const r = radius(4 - index);
  const s = radius(index);
  const top = 170;
  const bottom = top + SPAN;
  return `M-1400 ${top - r}H330A${r} ${r} 0 0 1 330 ${top + r}H190H330A${s} ${s} 0 0 1 330 ${bottom + s}H110`;
};

const zero = (index) => {
  const r = radius(4 - index);
  const top = 170;
  const bottom = top + SPAN;
  return `M${670 - r} ${bottom}V${top}A${r} ${r} 0 0 1 ${670 + r} ${top}V${bottom}A${r} ${r} 0 0 1 ${670 - r} ${bottom}Z`;
};

const facts = [
  { value: 'rokov', text: 'Viac ako tridsať rokov praxe v automobilovom priemysle.' },
  { value: '€ za hodinu', text: 'Hodinová sadzba za prácu, vopred známa.' },
  { value: 'Boreková', text: 'Číslo domu, na ktorom nás nájdete v Podunajských Biskupiciach.' }
];

const Thirty = () => {
  const ref = useScrollProgress('pin', { doneAt: 0.6 });

  return (
    <section ref={ref} className="thirty" aria-label="Číslo 30" data-live="">
      <div className="thirty-pin">
        <svg className="thirty-art" viewBox="60 10 780 562" aria-hidden="true">
          {WIRES.map((wire, index) => (
            <g key={wire} style={{ '--wire': `var(--${wire})`, '--i': index }}>
              <path className="wire" d={three(index)} pathLength="1"/>
              <path className="wire wire-zero" d={zero(index)} pathLength="1"/>
              <path className="pulse" d={three(index)} pathLength="1"/>
              <path className="pulse" d={zero(index)} pathLength="1"/>
            </g>
          ))}
        </svg>
        <div className="thirty-text">
          <ul className="thirty-facts">
            {facts.map(({ value, text }, index) => (
              <li key={value} style={{ '--i': index }}>
                <strong><span className="visually-hidden">30 </span>{value}</strong>
                <p>{text}</p>
              </li>
            ))}
          </ul>
          <p className="thirty-note">V autoelektrike je svorka 30 trvalé plus. U nás tiež.</p>
        </div>
      </div>
    </section>
  );
};

export default Thirty;
