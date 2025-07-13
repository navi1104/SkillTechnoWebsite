import React from 'react';
import styles from './WhatsAppBubble.module.scss';
import { FaWhatsapp } from 'react-icons/fa';

const WhatsAppBubble = () => {
  const phone = '919840531349'; // your number with country code, no + or spaces
  const message = encodeURIComponent('Hi, I would like to know more about your services.');

  const handleClick = () => {
    window.open(`https://wa.me/${phone}?text=${message}`, '_blank');
  };

  return (
    <div className={styles.whatsappBubble} onClick={handleClick} title="Chat with us on WhatsApp">
      <FaWhatsapp size={28} />
    </div>
  );
};

export default WhatsAppBubble;
