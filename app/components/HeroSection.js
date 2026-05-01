'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import styles from './HeroSection.module.css';

const NAME_LETTERS = [
  { char: 'S', color: '#E3000B' },
  { char: 'H', color: '#FFD700' },
  { char: 'R', color: '#006DB7' },
  { char: 'E', color: '#A2D729' },
  { char: 'E', color: '#FE8A18' },
  { char: 'S', color: '#E3000B' },
  { char: 'H', color: '#FFD700' },
];

const FLOATING_BRICKS = [
  { x: '8%', y: '20%', size: 40, color: '#E3000B', delay: 0, duration: 8 },
  { x: '85%', y: '15%', size: 30, color: '#FFD700', delay: 1.5, duration: 10 },
  { x: '75%', y: '70%', size: 35, color: '#006DB7', delay: 0.8, duration: 9 },
  { x: '15%', y: '75%', size: 25, color: '#A2D729', delay: 2.2, duration: 7 },
  { x: '92%', y: '45%', size: 20, color: '#FE8A18', delay: 3, duration: 11 },
  { x: '5%', y: '50%', size: 22, color: '#006DB7', delay: 1, duration: 8.5 },
  { x: '60%', y: '85%', size: 28, color: '#E3000B', delay: 0.5, duration: 9.5 },
  { x: '40%', y: '10%', size: 18, color: '#FFD700', delay: 2.8, duration: 7.5 },
];

export default function HeroSection() {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);
  const contentY = useTransform(scrollYProgress, [0, 1], ['0%', '15%']);
  const brickY = useTransform(scrollYProgress, [0, 1], ['0%', '50%']);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="hero" className={styles.hero} ref={heroRef}>
      {/* Background gradient layer (slowest parallax) */}
      <motion.div className={styles.bgLayer} style={{ y: bgY }}>
        <div className={styles.nebula} />
        <div className={styles.stars} />
      </motion.div>

      {/* Floating LEGO bricks (mid parallax) */}
      <motion.div className={styles.bricksLayer} style={{ y: brickY, opacity }}>
        {FLOATING_BRICKS.map((brick, i) => (
          <div
            key={i}
            className={styles.floatingBrick}
            style={{
              left: brick.x,
              top: brick.y,
              '--brick-size': `${brick.size}px`,
              '--brick-color': brick.color,
              '--float-delay': `${brick.delay}s`,
              '--float-duration': `${brick.duration}s`,
            }}
          >
            <div className={styles.brickStuds}>
              <span className={styles.brickStud} />
              <span className={styles.brickStud} />
            </div>
          </div>
        ))}
      </motion.div>

      {/* Main content (foreground) */}
      <motion.div className={styles.content} style={{ y: contentY, opacity }}>
        {/* LEGO Astronaut Character */}
        <motion.div
          className={styles.astronaut}
          initial={{ y: -60, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.34, 1.56, 0.64, 1] }}
        >
          <div className={styles.helmet}>
            <div className={styles.visor} />
          </div>
          <div className={styles.astroBody}>
            <div className={styles.astroChest}>
              <span className={styles.astroLogo}>SP</span>
            </div>
            <div className={styles.astroArm + ' ' + styles.armL} />
            <div className={styles.astroArm + ' ' + styles.armR} />
          </div>
          <div className={styles.astroLegs}>
            <div className={styles.astroLeg} />
            <div className={styles.astroLeg} />
          </div>
          <div className={styles.jetpack}>
            <div className={styles.flame} />
          </div>
        </motion.div>

        {/* Name Assembly */}
        <div className={styles.nameContainer}>
          {NAME_LETTERS.map((letter, i) => (
            <motion.div
              key={i}
              className={styles.letterBrick}
              style={{ '--letter-color': letter.color }}
              initial={{ y: -100, opacity: 0, rotateX: 40 }}
              animate={{ y: 0, opacity: 1, rotateX: 0 }}
              transition={{
                duration: 0.6,
                delay: 0.4 + i * 0.1,
                ease: [0.34, 1.56, 0.64, 1],
              }}
            >
              <div className={styles.letterStuds}>
                <span className={styles.letterStud} />
              </div>
              <span className={styles.letterChar}>{letter.char}</span>
              <div className={styles.letterSide} />
            </motion.div>
          ))}
        </div>

        {/* Surname */}
        <motion.div
          className={styles.surname}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.3 }}
        >
          PATIL
        </motion.div>

        {/* Tagline */}
        <motion.p
          className={styles.tagline}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.6 }}
        >
          Computer Engineering · ML Systems · Security Research
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          className={styles.ctaGroup}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.9 }}
        >
          <button
            className={`lego-btn ${styles.ctaPrimary}`}
            onClick={() => scrollToSection('projects')}
          >
            View Projects
          </button>
          <button
            className={`lego-btn lego-btn--outline ${styles.ctaSecondary}`}
            onClick={() => scrollToSection('contact')}
          >
            Get in Touch
          </button>
        </motion.div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div
        className={styles.scrollIndicator}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.5, duration: 0.8 }}
      >
        <div className={styles.scrollLine} />
        <span className={styles.scrollText}>SCROLL</span>
      </motion.div>
    </section>
  );
}
