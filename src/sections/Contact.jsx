import { useEffect, useState } from 'react';

import Icon from '../components/Icon';
import SectionTitle from '../components/SectionTitle';
import { contact, hours } from '../content/site';

const days = [
  ['Po', 'Pondelok'], ['Ut', 'Utorok'], ['St', 'Streda'], ['Št', 'Štvrtok'], ['Pi', 'Piatok'], ['So', 'Sobota'], ['Ne', 'Nedeľa']
];

/** Weekday (0 = Monday) and hour in Bratislava, wherever the visitor is. */
export const bratislavaNow = (date = new Date()) => {
  const parts = Object.fromEntries(new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Europe/Bratislava', weekday: 'short', hour: 'numeric', minute: 'numeric', hourCycle: 'h23'
  }).formatToParts(date).map(({ type, value }) => [type, value]));

  return {
    day: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].indexOf(parts.weekday),
    hour: Number(parts.hour) + Number(parts.minute) / 60
  };
};

export const describeHours = ({ day, hour }) => {
  const weekday = day < 5;
  if (weekday && hour < hours.open) return `Dnes otvárame o ${hours.open}:00.`;
  if (weekday && hour < hours.close) return `Dnes podľa otváracích hodín do ${hours.close}:00.`;
  return day === 4 || day === 5 ? 'Otvárame v pondelok o 9:00.' : 'Otvárame zajtra o 9:00.';
};

const Contact = () => {
  const [now, setNow] = useState(null);

  useEffect(() => {
    const update = () => setNow(bratislavaNow());
    update();
    const id = window.setInterval(update, 60000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <section id="kontakt" className="contact">
      <SectionTitle wire="green">Kontakt</SectionTitle>

      <address className="contact-lines">
        <a className="contact-phone" href={contact.phoneHref}>{contact.phone}</a>
        <p>{contact.street}, {contact.city}<br/>{contact.district}</p>
        <div className="contact-links">
          <a href={contact.directions} target="_blank" rel="noopener noreferrer"><Icon name="pin"/>Navigovať do servisu</a>
          <a href={contact.facebook} target="_blank" rel="noopener noreferrer"><Icon name="facebook"/>Facebook</a>
        </div>
      </address>

      <div className="fusebox" data-reveal="">
        <h3>Otváracie hodiny</h3>
        <ul>
          {days.map(([short, long], index) => (
            <li key={short} className={`fuse ${index > 4 ? 'is-empty' : ''} ${now?.day === index ? 'is-today' : ''}`} style={{ '--i': index }}>
              <span className="fuse-body" aria-hidden="true"/>
              <b aria-hidden="true">{short}</b>
              <span className="fuse-hours" aria-hidden="true">{index > 4 ? '–' : '9–18'}</span>
              <span className="visually-hidden">{long}: {index > 4 ? 'zatvorené' : '9:00 – 18:00'}</span>
            </li>
          ))}
        </ul>
        <p className="fusebox-status">{now ? describeHours(now) : 'Po–Pia 9:00 – 18:00'}</p>
      </div>

      <div className="contact-map">
        <iframe
          src={contact.mapEmbed}
          loading="lazy"
          allowFullScreen
          referrerPolicy="no-referrer-when-downgrade"
          title="Mapa: Autoelektronický servis, Ing. Jozef Smieško, Boreková 30, 821 06 Bratislava"
        />
      </div>
    </section>
  );
};

export default Contact;
