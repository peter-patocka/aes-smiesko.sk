/** Single source of truth for contact details and service copy. */
export const contact = {
  phone: '+421 905 627 526',
  phoneHref: 'tel:+421905627526',
  street: 'Boreková 30',
  city: '821 06 Bratislava',
  district: 'Podunajské Biskupice',
  facebook: 'https://www.facebook.com/autoalarmy/',
  github: 'https://github.com/peter-patocka/aes-smiesko.sk',
  directions: 'https://www.google.com/maps/dir/?api=1&destination=Autoelektronick%C3%BD+servis+Ing.+Jozef+Smie%C5%A1ko+Borekov%C3%A1+30+Bratislava',
  mapEmbed: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2662.7355930112085!2d17.19434652537323!3d48.13462220136829!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x476c88a42bc660c5%3A0xc75bc0547f8fc7a8!2sAutoelektronick%C3%BD%20servis%2C%20Ing.%20Jozef%20Smie%C5%A1ko!5e0!3m2!1sen!2ssk!4v1735309953870!5m2!1sen!2ssk'
};

/** Opening hours, Monday to Friday (local Bratislava time). */
export const hours = { open: 9, close: 18 };

export const hourlyRate = 30;

export const navigation = [
  { id: 'o-mne', label: 'O mne', wire: 'copper' },
  { id: 'ponukane-sluzby', label: 'Ponúkané služby', wire: 'blue' },
  { id: 'cennik', label: 'Cenník', wire: 'amber' },
  { id: 'kontakt', label: 'Kontakt', wire: 'green' }
];

/** Every service owns one wire of the harness; the colour follows it across the whole page. */
export const services = [
  {
    key: 'camera',
    id: 'montaze-a-opravy-kamier',
    wire: 'blue',
    title: 'Montáže a opravy kamier',
    text: 'Zabezpečíme inštaláciu aj opravu predných a zadných kamier pre bezpečnú jazdu a parkovanie.'
  },
  {
    key: 'radio',
    id: 'servis-radii-a-multimedialnych-systemov',
    legacyId: 'opensource-projects',
    wire: 'amber',
    title: 'Servis rádií a multimediálnych systémov',
    text: 'Vylepšíme zvuk, opravíme poruchy a zaistíme, aby ste si jazdu užili naplno.'
  },
  {
    key: 'alarm',
    id: 'alarmy-a-zabezpecovacie-systemy',
    wire: 'red',
    title: 'Alarmy a zabezpečovacie systémy',
    text: 'Zvýšte bezpečnosť svojho auta s kvalitnými alarmami a imobilizérmi.'
  },
  {
    key: 'parking',
    id: 'parkovaci-asistenti',
    wire: 'green',
    title: 'Parkovací asistenti',
    text: 'Montáž a servis parkovacích senzorov a kamier pre pohodlné a bezpečné parkovanie.'
  },
  {
    key: 'diagnostics',
    id: 'autodiagnostika',
    wire: 'copper',
    title: 'Autodiagnostika',
    text: 'Komplexná diagnostika elektronických systémov Vášho auta pre presné zistenie a efektívne riešenie prípadných problémov.'
  }
];

export const WIRES = ['red', 'amber', 'blue', 'green', 'copper'];
