import { useMotion } from '../js/motion';

/** The page's pause control, dressed as an ignition switch. */
const Ignition = () => {
  const { on, toggle } = useMotion();

  return (
    <button type="button" className="ignition" role="switch" aria-checked={on} onClick={toggle}>
      <span className="ignition-lock" aria-hidden="true"><i/></span>
      <span>
        Animácie
        <b>{on ? 'zapnuté' : 'vypnuté'}</b>
      </span>
    </button>
  );
};

export default Ignition;
