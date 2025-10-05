import React from 'react';
import styles from './Footer.module.css';
import extra from './FooterExtra.module.css';
import FooterLinks from './FooterLinks';
import { useTopics } from '../../hooks/useTopics';

const Footer = () => {
  const { topics } = useTopics();
  return (
    <footer className={`${styles.footer} ${extra.footer}`}>
      <FooterLinks topics={topics} />
      <p id="textFooter">&copy; {new Date().getFullYear()}, Katie Bellamy LLC, All rights reserved.</p>
      <p id="dev">
        <br /> Website designed and managed by{' '}
        <a href="https://leandro-crixi.netlify.app/" target="_blank" rel="noopener noreferrer">Leo Crixi</a>
      </p>
    </footer>
  );
};

export default Footer;
