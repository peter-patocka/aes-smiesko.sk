import { fireEvent, render, screen } from '@testing-library/react';

import { contact, services } from '../content/site';
import { bratislavaNow, describeHours } from '../sections/Contact';

import App from './App';

test('keeps every public anchor of the previous site', () => {
  const { container } = render(<App/>);
  const anchors = ['o-mne', 'ponukane-sluzby', 'cennik', 'kontakt', 'opensource-projects', ...services.map(({ id }) => id)];

  expect(screen.getByTestId('header')).toBeInTheDocument();
  anchors.forEach((id) => expect(container.querySelector(`[id="${id}"]`)).toBeInTheDocument());
});

test('has one h1 and dialable phone links', () => {
  render(<App/>);

  expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1);
  screen.getAllByRole('link', { name: new RegExp(contact.phone.replace('+', '\\+')) })
    .forEach((link) => expect(link).toHaveAttribute('href', 'tel:+421905627526'));
});

test('multiplies hours by the hourly rate', () => {
  render(<App/>);
  const slider = screen.getByRole('slider', { name: /Koľko trvá práca/ });

  fireEvent.change(slider, { target: { value: '4.5' } });
  expect(slider).toHaveAttribute('aria-valuetext', '4,5 hodiny, práca 135 eur');
});

test('mobile menu closes on Escape', () => {
  window.matchMedia = () => ({ matches: false, addEventListener: () => {}, removeEventListener: () => {} });
  render(<App/>);
  const toggle = screen.getByRole('button', { name: 'Otvoriť menu' });

  fireEvent.click(toggle);
  expect(toggle).toHaveAttribute('aria-expanded', 'true');
  fireEvent.keyDown(document, { key: 'Escape' });
  expect(toggle).toHaveAttribute('aria-expanded', 'false');
});

describe('opening hours', () => {
  test('are computed in Bratislava time, summer and winter', () => {
    expect(bratislavaNow(new Date('2026-07-15T07:30:00Z'))).toEqual({ day: 2, hour: 9.5 });
    expect(bratislavaNow(new Date('2026-12-30T07:30:00Z'))).toEqual({ day: 2, hour: 8.5 });
  });

  test.each([
    [{ day: 0, hour: 8.5 }, 'Dnes otvárame o 9:00.'],
    [{ day: 0, hour: 9 }, 'Dnes podľa otváracích hodín do 18:00.'],
    [{ day: 0, hour: 18 }, 'Otvárame zajtra o 9:00.'],
    [{ day: 4, hour: 18 }, 'Otvárame v pondelok o 9:00.'],
    [{ day: 6, hour: 12 }, 'Otvárame zajtra o 9:00.']
  ])('%o → %s', (now, text) => {
    expect(describeHours(now)).toBe(text);
  });
});
