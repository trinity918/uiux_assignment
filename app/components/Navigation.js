'use client';

import { useState, useEffect } from 'react';
import styles from './Navigation.module.css';

const NAV_ITEMS = [
  { label: 'HOME', href: '#hero', color: '#E3000B' },
  { label: 'ABOUT', href: '#about', color: '#FFD700' },
  { label: 'PROJECTS', href: '#projects', color: '#006DB7' },
  { label: 'SKILLS', href: '#skills', color: '#A2D729' },
  { label: 'EXPERIENCE', href: '#experience', color: '#FE8A18' },
  { label: 'CONTACT', href: '#contact', color: '#F4F4F4' },
];

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);

      const sections = ['hero', 'about', 'projects', 'skills', 'experience', 'contact'];
      for (const section of [...sections].reverse()) {
        const el = document.getElementById(section);
        if (el && el.getBoundingClientRect().top < window.innerHeight / 2) {
          setActiveSection(section);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Lock body scroll when mobile menu open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  const handleNavClick = (e, href) => {
    e.preventDefault();
    setIsOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav className={`${styles.nav} ${scrolled ? styles.scrolled : ''}`}>
      <div className={styles.navInner}>
        {/* Logo */}
        <a href="#hero" className={styles.logo} onClick={(e) => handleNavClick(e, '#hero')}>
          <div className={styles.logoBrick}>
            <div className={styles.logoStuds}>
              <span className={styles.logoStud} />
              <span className={styles.logoStud} />
            </div>
            <span className={styles.logoText}>S</span>
          </div>
        </a>

        {/* Desktop Nav */}
        <ul className={styles.navList}>
          {NAV_ITEMS.map((item) => (
            <li key={item.label}>
              <a
                href={item.href}
                className={`${styles.navLink} ${activeSection === item.href.slice(1) ? styles.active : ''}`}
                style={{ '--nav-color': item.color }}
                onClick={(e) => handleNavClick(e, item.href)}
              >
                <span className={styles.navStud} style={{ background: item.color }} />
                <span>{item.label}</span>
              </a>
            </li>
          ))}
        </ul>

        {/* Mobile Toggle */}
        <button
          className={`${styles.menuToggle} ${isOpen ? styles.open : ''}`}
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle navigation menu"
        >
          <span className={styles.toggleBrick} />
          <span className={styles.toggleBrick} />
          <span className={styles.toggleBrick} />
        </button>
      </div>

      {/* Mobile Overlay */}
      {isOpen && (
        <div
          className={`${styles.mobileOverlay} ${isOpen ? styles.mobileOverlayActive : ''}`}
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Mobile Menu */}
      <div className={`${styles.mobileMenu} ${isOpen ? styles.mobileOpen : ''}`}>
        {NAV_ITEMS.map((item, i) => (
          <a
            key={item.label}
            href={item.href}
            className={styles.mobileLink}
            style={{ '--delay': `${i * 60 + 100}ms` }}
            onClick={(e) => handleNavClick(e, item.href)}
          >
            <div className={styles.mobileBrick} style={{ background: item.color }}>
              <div className={styles.mobileBrickStuds}>
                <span className={styles.mobileStud} />
                <span className={styles.mobileStud} />
              </div>
              {item.label}
            </div>
          </a>
        ))}
      </div>
    </nav>
  );
}
