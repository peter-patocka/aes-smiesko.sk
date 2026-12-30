import { contact, navigation, services } from '../content/site';

import Icon from './Icon';
import Ignition from './Ignition';
import Logo from './Logo';

const Footer = () => (
  <footer className="footer">
    <div className="footer-brand">
      <Logo/>
      <p>Auto Elektronik Servis – Ing. Jozef Smieško</p>
    </div>
    <ul className="footer-services">
      {services.map(({ id, title, wire }) => (
        <li key={id} style={{ '--wire': `var(--${wire})` }}><a href={`#${id}`}>{title}</a></li>
      ))}
    </ul>
    <ul className="footer-nav">
      {navigation.map(({ id, label }) => <li key={id}><a href={`#${id}`}>{label}</a></li>)}
    </ul>
    <div className="footer-end">
      <Ignition/>
      <p suppressHydrationWarning>
        © aes-smiesko.sk {new Date().getFullYear()}
      </p>
      <a className="footer-github" href={contact.github} target="_blank" rel="noopener noreferrer" aria-label="Zdrojový kód stránky na GitHube">
        <Icon name="github"/>
      </a>
    </div>
  </footer>
);

export default Footer;
