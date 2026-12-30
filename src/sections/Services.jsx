import { useEffect, useRef, useState } from 'react';

import SectionTitle from '../components/SectionTitle';
import Stage, { MODULES } from '../components/Stage';
import { services } from '../content/site';
import { useDrift, useMotion } from '../js/motion';

const Range = ({ id, label, ends, value, ...props }) => (
  <div className="control">
    <label htmlFor={id}>{label}</label>
    <input id={id} type="range" value={value} {...props}/>
    <div className="control-ends" aria-hidden="true"><span>{ends[0]}</span><span>{ends[1]}</span></div>
  </div>
);

const Services = () => {
  const { on } = useMotion();
  const [scene, setScene] = useState(services[0].key);
  const [visible, setVisible] = useState(false);
  const chaptersRef = useRef(null);

  const running = (key) => visible && scene === key;
  const [steer, takeSteer] = useDrift((t) => Math.sin(t * 0.9), 0.5, running('camera'));
  const [volume, takeVolume] = useDrift((t) => 58 + Math.sin(t * 0.7) * 26, 60, running('radio'));
  const [distance, takeDistance] = useDrift((t) => 105 + Math.cos(t * 0.6) * 80, 90, running('parking'));
  const [locked, setLocked] = useState(true);
  const [step, setStep] = useState(MODULES.length);

  // The chapter crossing the reading line decides what the stage shows.
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return;
    const narrow = window.matchMedia('(max-width: 899px)');
    let chapterObserver;
    const connect = () => {
      chapterObserver?.disconnect();
      chapterObserver = new IntersectionObserver((entries) => {
        entries.forEach(({ isIntersecting, target }) => isIntersecting && setScene(target.dataset.scene));
      }, { rootMargin: narrow.matches ? '-68% 0px -31% 0px' : '-50% 0px -49% 0px' });
      chaptersRef.current.querySelectorAll('[data-scene]').forEach((node) => chapterObserver.observe(node));
    };
    connect();
    narrow.addEventListener('change', connect);

    const visibility = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    visibility.observe(chaptersRef.current);

    return () => {
      chapterObserver.disconnect();
      visibility.disconnect();
      narrow.removeEventListener('change', connect);
    };
  }, []);

  // Diagnostics run: one module after another.
  useEffect(() => {
    if (step >= MODULES.length) return;
    const id = window.setTimeout(() => setStep(step + 1), on ? 620 : 0);
    return () => window.clearTimeout(id);
  }, [step, on]);

  useEffect(() => {
    if (scene === 'diagnostics' && visible && on) setStep(0);
  }, [scene]);

  const scanning = step < MODULES.length;
  const controls = {
    camera: (
      <Range id="steer" label="Otočte volantom a sledujte vodiace čiary" ends={['Doľava', 'Doprava']} min="-1" max="1" step="0.02" value={steer} aria-valuetext={`${Math.round(Math.abs(steer) * 100)} % ${steer < 0 ? 'doľava' : 'doprava'}`} onChange={(event) => takeSteer(Number(event.target.value))}/>
    ),
    radio: (
      <Range id="volume" label="Hlasitosť" ends={['Ticho', 'Naplno']} min="0" max="100" step="1" value={volume} aria-valuetext={`${Math.round(volume)} %`} onChange={(event) => takeVolume(Number(event.target.value))}/>
    ),
    alarm: (
      <button type="button" className="control-button" onClick={() => setLocked(!locked)}>{locked ? 'Odomknúť auto' : 'Zamknúť auto'}</button>
    ),
    parking: (
      <Range id="distance" label="Cúvajte k stĺpu" ends={['Ďaleko', 'Blízko']} min="-200" max="-20" step="1" value={-distance} aria-valuetext={`${Math.round(distance)} centimetrov`} onChange={(event) => takeDistance(-Number(event.target.value))}/>
    ),
    diagnostics: (
      <button type="button" className="control-button" aria-disabled={scanning} onClick={() => !scanning && setStep(0)}>{scanning ? 'Načítavam jednotky…' : 'Spustiť kontrolu znova'}</button>
    )
  };

  return (
    <section id="ponukane-sluzby" className="services">
      <div className="services-head">
        <SectionTitle wire="blue">Ponúkané služby</SectionTitle>
        <p>Päť okruhov, na ktoré sa u nás môžete spoľahnúť. Posúvajte stránku a vyskúšajte si, čo každý z nich v aute robí.</p>
      </div>
      <div className="services-body">
        <div className="services-stage">
          <Stage scene={scene} values={{ steer, volume, locked, distance, step }}/>
        </div>
        <div ref={chaptersRef} className="chapters">
          {services.map(({ key, id, legacyId, wire, title, text }) => (
            <article key={key} id={id} data-scene={key} className={`chapter ${scene === key ? 'is-current' : ''}`} style={{ '--wire': `var(--${wire})` }}>
              {legacyId && <span id={legacyId}/>}
              <h3>{title}</h3>
              <p>{text}</p>
              {controls[key]}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
