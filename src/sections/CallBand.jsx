import tail900a from '../assets/images/tail-900.avif';
import tail900w from '../assets/images/tail-900.webp';
import tail1800a from '../assets/images/tail-1800.avif';
import tail1800w from '../assets/images/tail-1800.webp';
import CallButton from '../components/CallButton';
import { useScrollProgress } from '../js/motion';

/** Photograph whose tail lights come on as it scrolls into view. */
const CallBand = () => {
  const ref = useScrollProgress('pass');

  return (
    <section ref={ref} className="call-band" data-live="">
      <div className="call-band-photo">
        <picture>
          <source type="image/avif" srcSet={`${tail900a} 900w, ${tail1800a} 1800w`} sizes="100vw"/>
          <img src={tail1800w} srcSet={`${tail900w} 900w, ${tail1800w} 1800w`} sizes="100vw" width="1800" height="1200" loading="lazy" decoding="async" alt=""/>
        </picture>
        <i className="lamp lamp-left"/>
        <i className="lamp lamp-right"/>
      </div>
      <div className="call-band-text">
        <h2>Niečo v aute nefunguje, ako má?</h2>
        <CallButton label="Zavolajte nám"/>
      </div>
    </section>
  );
};

export default CallBand;
