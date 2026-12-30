import CallButton from '../components/CallButton';
import HeroCar from '../components/HeroCar';
import Ignition from '../components/Ignition';
import { contact, services } from '../content/site';

const Hero = () => (
  <section className="hero" data-live="">
    <h1>
      <span>Autoelektronický</span>{' '}
      <span>servis Bratislava</span>
    </h1>
    <div className="hero-intro">
      <p>U nás sa postaráme o elektroniku Vášho vozidla s profesionálnou starostlivosťou a prístupom.</p>
      <div className="hero-actions">
        <CallButton/>
        <p className="hero-facts">Po–Pia 9:00 – 18:00<br/><a href="#kontakt">{contact.street}, Bratislava</a></p>
      </div>
      <Ignition/>
    </div>
    <div className="hero-stage"><HeroCar/></div>
    <ul className="hero-services" aria-label="Ponúkané služby">
      {services.map(({ id, title, wire }) => (
        <li key={id} style={{ '--wire': `var(--${wire})` }}><a href={`#${id}`}>{title}</a></li>
      ))}
    </ul>
  </section>
);

export default Hero;
