import { useEffect, useRef, useState } from 'react';

import { contact, navigation } from '../content/site';
import { onScrollFrame } from '../js/motion';

import Icon from './Icon';
import Logo from './Logo';

const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [current, setCurrent] = useState(null);
  const toggleRef = useRef(null);
  const navRef = useRef(null);

  // Compact state + current section, from one shared scroll frame.
  useEffect(() => onScrollFrame(() => {
    setScrolled(window.scrollY > 24);
    const line = window.innerHeight * 0.4;
    const passed = navigation.filter(({ id }) => {
      const node = document.getElementById(id);
      return node && node.getBoundingClientRect().top <= line;
    });
    setCurrent(passed.length ? passed[passed.length - 1].id : null);
  }), []);

  // Mobile menu: lock scrolling, close on Escape, keep focus inside header.
  useEffect(() => {
    if (!open) return;
    const onKey = (event) => {
      if (event.key === 'Escape') {
        setOpen(false);
        toggleRef.current.focus();
      }
      if (event.key === 'Tab') {
        const links = navRef.current.querySelectorAll('a');
        const last = links[links.length - 1];
        if (event.shiftKey && document.activeElement === toggleRef.current) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          toggleRef.current.focus();
        }
      }
    };
    const wide = window.matchMedia('(min-width: 900px)');
    const onWide = () => setOpen(false);
    document.body.classList.add('is-locked');
    document.addEventListener('keydown', onKey);
    wide.addEventListener('change', onWide);
    return () => {
      document.body.classList.remove('is-locked');
      document.removeEventListener('keydown', onKey);
      wide.removeEventListener('change', onWide);
    };
  }, [open]);

  return (
    <header className={`header ${scrolled ? 'is-scrolled' : ''} ${open ? 'is-open' : ''}`} data-testid="header">
      <a href="/" className="header-logo" aria-label="AES – Auto Elektronik Servis Smieško, úvod">
        <Logo/>
      </a>
      <button ref={toggleRef} type="button" className="menu-toggle" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>
        <span className="menu-toggle-bars" aria-hidden="true"><i/><i/></span>
        <span className="visually-hidden">{open ? 'Zavrieť menu' : 'Otvoriť menu'}</span>
      </button>
      <nav ref={navRef} id="menu" className="menu" aria-label="Hlavná navigácia">
        <ul>
          {navigation.map(({ id, label, wire }, index) => (
            <li key={id} style={{ '--wire': `var(--${wire})`, '--i': index }}>
              <a href={`#${id}`} aria-current={current === id ? 'true' : undefined} onClick={() => setOpen(false)}>{label}</a>
            </li>
          ))}
        </ul>
        <p className="menu-extra">Po–Pia 9:00 – 18:00<br/>{contact.street}, {contact.city}</p>
      </nav>
      <a className="header-phone" href={contact.phoneHref} aria-label={`Zavolať ${contact.phone}`}>
        <Icon name="phone" size={20}/>
        <span>{contact.phone}</span>
      </a>
    </header>
  );
};

export default Header;
