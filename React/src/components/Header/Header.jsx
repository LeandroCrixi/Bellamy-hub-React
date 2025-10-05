import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import styles from './Header.module.css';

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleBurgerClick = () => setMenuOpen((open) => !open);
  const closeMenu = () => setMenuOpen(false);

  return (
    <header className={styles.header}>
      <Link to="/" className={styles.logo} onClick={closeMenu}>
        <img src="/assets/logo.png" alt="Logo" height={40} style={{ marginRight: 12 }} />
        <span>Katie Bellamy LLC</span>
      </Link>
      <nav>
        <div className={styles.burger} onClick={handleBurgerClick} aria-label="Open menu" tabIndex={0} role="button">
          <span />
          <span />
          <span />
        </div>
        <ul className={`${styles.menu} ${menuOpen ? styles.open : ''}`}>
          <li><Link to="/" onClick={closeMenu}>Home</Link></li>
          <li><Link to="/aboutUs" onClick={closeMenu}>About Us</Link></li>
          <li className={styles.dropdown}>
            <span tabIndex={0}>Topics ▾</span>
            <ul className={styles.dropdownMenu}>
              <li><Link to="/topics/anti-fat_bias" onClick={closeMenu}>Anti-Fat Bias</Link></li>
              <li><Link to="/topics/black_educators_&_orgs" onClick={closeMenu}>Black Educators & Orgs</Link></li>
              <li><Link to="/topics/climate_change" onClick={closeMenu}>Climate Change</Link></li>
              <li><Link to="/topics/couples_&_relationship" onClick={closeMenu}>Couples & Relationship</Link></li>
              <li><Link to="/topics/disability_justice" onClick={closeMenu}>Disability Justice</Link></li>
              <li><Link to="/topics/intersectionality" onClick={closeMenu}>Intersectionality</Link></li>
              <li><Link to="/topics/mental_health" onClick={closeMenu}>Mental Health</Link></li>
              <li><Link to="/topics/mindfulness" onClick={closeMenu}>Mindfulness</Link></li>
              <li><Link to="/topics/queer_inclusion" onClick={closeMenu}>Queer Inclusion</Link></li>
              <li><Link to="/topics/recovery_resources" onClick={closeMenu}>Recovery Resources</Link></li>
              <li><Link to="/topics/somatic_healing" onClick={closeMenu}>Somatic Healing</Link></li>
            </ul>
          </li>
          <li><Link to="/submit" onClick={closeMenu}>Submit</Link></li>
          <li><Link to="/contactUs" onClick={closeMenu}>Contact Us</Link></li>
        </ul>
      </nav>
    </header>
  );
};

export default Header;
