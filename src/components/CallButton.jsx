import { contact } from '../content/site';
import { useMagnetic } from '../js/motion';

import Icon from './Icon';

const CallButton = ({ label = 'Zavolať' }) => {
  const ref = useMagnetic();

  return (
    <a ref={ref} className="call-button" href={contact.phoneHref}>
      <span className="call-button-icon"><Icon name="phone"/></span>
      <span>
        <small>{label}</small>
        <strong>{contact.phone}</strong>
      </span>
    </a>
  );
};

export default CallButton;
