import { useState } from 'react';

import SectionTitle from '../components/SectionTitle';
import { hourlyRate } from '../content/site';

const MIN = 1;
const MAX = 8;
const angle = (value) => -130 + (value - MIN) / (MAX - MIN) * 260;

// Segments a–g of a seven-segment digit, 44 × 80 units.
const SEGMENTS = {
  a: 'M8 3h28l-6 7H14Z', b: 'M41 6v31l-7-5V13Z', c: 'M41 43v31l-7-7V48Z', d: 'M8 77h28l-6-7H14Z',
  e: 'M3 43v31l7-7V48Z', f: 'M3 6v31l7-5V13Z', g: 'M10 36.5h24l4 3.500-4 3.500H10L6 40Z'
};
const DIGITS = ['abcdef', 'bc', 'abged', 'abgcd', 'fgbc', 'afgcd', 'afgedc', 'abc', 'abcdefg', 'abcdfg'];

const Digit = ({ value, x }) => (
  <g transform={`translate(${x} 0)`}>
    {Object.entries(SEGMENTS).map(([name, d]) => (
      <path key={name} d={d} className={value !== ' ' && DIGITS[value].includes(name) ? 'seg is-lit' : 'seg'}/>
    ))}
  </g>
);

const formatHours = (value) => {
  const text = String(value).replace('.', ',');
  if (!Number.isInteger(value)) return `${text} hodiny`;
  if (value === 1) return '1 hodina';
  return value < 5 ? `${text} hodiny` : `${text} hodín`;
};

const Pricing = () => {
  const [value, setValue] = useState(2);
  const price = value * hourlyRate;

  return (
    <section id="cennik" className="pricing" data-live="">
      <div className="pricing-copy">
        <SectionTitle wire="ink">Cenník</SectionTitle>
        <p className="pricing-lead">Cena v našom servise sa skladá z ceny práce a ceny jednotlivých menených dielov.</p>
        <dl className="pricing-terms" data-reveal="">
          <div>
            <dt>Práca</dt>
            <dd>Hodinová sadzba za prácu je <strong>30 eur</strong> a je vopred známa, zatiaľ čo cena menených dielov je zákazníkovi oznamovaná pred samotným začiatkom práce na vozidle.</dd>
          </div>
          <div>
            <dt>Diagnostika</dt>
            <dd>Súčasťou nášho autoelektro servisu je aj diagnostika, ktorá je takisto spoplatnená. Zákazník súhlasí s jej vykonaním pri odovzdávaní vozidla a je si vedomý, že ide o platenú službu.</dd>
          </div>
          <div>
            <dt>Čas</dt>
            <dd>Je dôležité poznamenať, že odhadnúť presný čas práce je pri danom type služieb náročné. Naším cieľom je však zabezpečiť transparentnosť a spokojnosť našich zákazníkov.</dd>
          </div>
        </dl>
      </div>

      <div className="meter">
        <svg className="meter-leads" viewBox="0 0 400 300" aria-hidden="true">
          <path className="lead-black" d="M150 0C150 120 40 90 60 190S-60 300-400 260"/>
          <path className="lead-red" d="M250 0C250 140 340 90 330 190S460 290 1200 240"/>
        </svg>
        <div className="meter-body">
          <div className="meter-screen">
            <svg viewBox="0 0 270 104" aria-hidden="true">
              <g transform="translate(14 12) skewX(-5)">
                {String(price).padStart(3, ' ').split('').map((digit, index) => <Digit key={index} value={digit} x={14 + index * 58}/>)}
              </g>
              <text x="200" y="88">€</text>
            </svg>
            <span aria-hidden="true">práca <i>+ diely</i></span>
          </div>
          <div className="meter-dial" aria-hidden="true">
            {[1, 2, 3, 4, 5, 6, 7, 8].map((hour) => (
              <span key={hour} className={hour <= value ? 'is-on' : ''} style={{ '--a': `${angle(hour)}deg` }}><i>{hour}</i></span>
            ))}
            <div className="meter-knob" style={{ transform: `rotate(${angle(value)}deg)` }}/>
          </div>
          <label htmlFor="hours">Koľko trvá práca? <output htmlFor="hours">{formatHours(value)}</output></label>
          <input id="hours" type="range" min={MIN} max={MAX} step="0.5" value={value} aria-valuetext={`${formatHours(value)}, práca ${price} eur`} onChange={(event) => setValue(Number(event.target.value))}/>
          <p>Orientačný výpočet ceny práce pri sadzbe 30 € za hodinu, bez dielov a diagnostiky.</p>
        </div>
      </div>
    </section>
  );
};

export default Pricing;
