import Footer from '../components/Footer';
import Header from '../components/Header';
import ScrollToTop from '../components/ScrollToTop';
import { MotionContext, useMotionState, usePageObservers } from '../js/motion';
import MainPage from '../pages/index';

// The site is a single page: every path renders it, exactly as the former catch-all route did.
const App = () => {
  const motion = useMotionState();
  usePageObservers();

  return (
    <MotionContext.Provider value={motion}>
      <a className="skip-link" href="#obsah">Preskočiť na obsah</a>
      <Header/>
      <MainPage/>
      <ScrollToTop/>
      <Footer/>
    </MotionContext.Provider>
  );
};

export default App;
