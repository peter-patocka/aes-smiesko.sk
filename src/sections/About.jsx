import knob480a from '../assets/images/knob-480.avif';
import knob480w from '../assets/images/knob-480.webp';
import knob960a from '../assets/images/knob-960.avif';
import knob960w from '../assets/images/knob-960.webp';
import SectionTitle from '../components/SectionTitle';
import { useScrollProgress } from '../js/motion';

const statement = 'Volám sa Ing. Jozef Smieško a v oblasti automobilového priemyslu pôsobím už viac ako tridsať rokov.'.split(' ');

const credentials = [
  { wire: 'blue', text: <>Mám <b>inžiniersky titul</b> z Technickej univerzity v Košiciach.</> },
  { wire: 'red', text: <>Som držiteľom <b>certifikácie pre montáž vozidlových zabezpečovacích systémov (Meta System)</b> a licencie na prevádzkovanie technickej služby.</> },
  { wire: 'copper', text: <>Moja dlhoročná prax a odborné znalosti mi umožnili nadobudnúť komplexné skúsenosti v oblasti automechaniky a elektroniky, vďaka ktorým si dokážem poradiť aj s <b>komplexnými problémami</b>.</> }
];

const About = () => {
  const statementRef = useScrollProgress('enter');
  const loomRef = useScrollProgress('enter');
  const knobRef = useScrollProgress('pass');

  return (
    <section id="o-mne" className="about">
      <SectionTitle wire="copper">O mne</SectionTitle>
      <p ref={statementRef} className="about-statement" style={{ '--n': statement.length }}>
        {statement.map((word, index) => <span key={index} style={{ '--i': index }}>{word}{' '}</span>)}
      </p>
      <div ref={knobRef} className="about-photo">
        <picture>
          <source type="image/avif" srcSet={`${knob480a} 480w, ${knob960a} 960w`} sizes="(min-width: 900px) 38vw, 70vw"/>
          <img src={knob960w} srcSet={`${knob480w} 480w, ${knob960w} 960w`} sizes="(min-width: 900px) 38vw, 70vw" width="960" height="960" loading="lazy" decoding="async" alt="Detail hlavice radiacej páky"/>
        </picture>
      </div>
      <ol ref={loomRef} className="loom">
        {credentials.map(({ wire, text }, index) => (
          <li key={wire} data-reveal="" style={{ '--wire': `var(--${wire})`, '--i': index }}>
            <span className="loom-wire" aria-hidden="true"/>
            <p>{text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
};

export default About;
