import About from '../sections/About';
import CallBand from '../sections/CallBand';
import Contact from '../sections/Contact';
import Hero from '../sections/Hero';
import Pricing from '../sections/Pricing';
import Services from '../sections/Services';
import Thirty from '../sections/Thirty';

const MainPage = () => (
  <main id="obsah">
    <Hero/>
    <About/>
    <Thirty/>
    <Services/>
    <Pricing/>
    <CallBand/>
    <Contact/>
  </main>
);

export default MainPage;
