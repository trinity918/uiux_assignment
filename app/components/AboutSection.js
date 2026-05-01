'use client';

import { useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import styles from './AboutSection.module.css';

export default function AboutSection() {
  const [expression, setExpression] = useState('neutral');
  const [waving, setWaving] = useState(false);
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' });

  const handleMinifigClick = () => {
    setWaving(true);
    setExpression(prev => {
      const expressions = ['happy', 'wink', 'surprised', 'cool', 'neutral'];
      const current = expressions.indexOf(prev);
      return expressions[(current + 1) % expressions.length];
    });
    setTimeout(() => setWaving(false), 1000);
  };

  const getEyes = () => {
    switch (expression) {
      case 'happy': return { left: '◠', right: '◠' };
      case 'wink': return { left: '◠', right: '•' };
      case 'surprised': return { left: '○', right: '○' };
      case 'cool': return { left: '▬', right: '▬' };
      default: return { left: '•', right: '•' };
    }
  };

  const getMouth = () => {
    switch (expression) {
      case 'happy': return '‿';
      case 'wink': return '‿';
      case 'surprised': return 'O';
      case 'cool': return '—';
      default: return '‿';
    }
  };

  const eyes = getEyes();

  const containerVariants = {
    hidden: {},
    visible: {
      transition: { staggerChildren: 0.15 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.4, 0, 0.2, 1] } }
  };

  return (
    <section id="about" className={styles.section} ref={sectionRef}>
      <div className="container">
        <motion.div
          className={styles.content}
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
        >
          {/* Section Header */}
          <motion.div className="section-header" variants={itemVariants}>
            <span className="section-label">About Me</span>
            <h2 className="section-title">The Builder Behind the Bricks</h2>
          </motion.div>

          <div className={styles.grid}>
            {/* Minifigure */}
            <motion.div
              className={styles.figureCol}
              variants={itemVariants}
            >
              <div className={styles.minifigContainer} onClick={handleMinifigClick}>
                <div className={styles.clickHint}>Click me!</div>

                {/* Hair */}
                <div className={styles.hair} />

                {/* Head */}
                <div className={styles.head}>
                  <div className={styles.face}>
                    <span className={styles.eye}>{eyes.left}</span>
                    <span className={styles.eye}>{eyes.right}</span>
                  </div>
                  <div className={styles.mouth}>{getMouth()}</div>
                  {expression === 'cool' && <div className={styles.sunglasses} />}
                </div>

                {/* Torso */}
                <div className={styles.torso}>
                  <div className={styles.torsoDesign}>
                    <div className={styles.badge}>CS</div>
                  </div>
                  <div className={`${styles.arm} ${styles.armLeft} ${waving ? styles.wave : ''}`}>
                    <div className={styles.hand} />
                  </div>
                  <div className={`${styles.arm} ${styles.armRight}`}>
                    <div className={styles.hand} />
                  </div>
                </div>

                {/* Legs */}
                <div className={styles.legs}>
                  <div className={styles.leg} />
                  <div className={styles.leg} />
                </div>

                {/* Speech Bubble */}
                <div className={`${styles.speechBubble} ${waving ? styles.speechVisible : ''}`}>
                  <p>{expression === 'cool' ? 'Ship it! 🚀' :
                       expression === 'surprised' ? 'Whoa, ML! 🤖' :
                       expression === 'wink' ? 'Let\'s build! 🔧' :
                       expression === 'happy' ? 'Hello! 👋' :
                       'Click me!'}</p>
                </div>
              </div>
            </motion.div>

            {/* Bio Content */}
            <motion.div className={styles.bioCol} variants={itemVariants}>
              <div className={styles.bioCard}>
                <h3 className={styles.bioName}>Shreesh Patil</h3>
                <div className={styles.bioRole}>
                  B.Tech Computer Engineering · SPIT Mumbai
                </div>

                <div className={styles.bioText}>
                  <p>
                    I&apos;m driven by a deep curiosity for how intelligent systems work at scale.
                    My journey in computer science began with a fascination for algorithms and
                    quickly evolved into a passion for building real-world ML systems, secure
                    infrastructure, and production-grade applications.
                  </p>
                  <p>
                    From designing RAG-based retrieval pipelines to implementing zero-knowledge
                    cryptographic protocols, I gravitate toward problems that sit at the intersection
                    of research and engineering — where theoretical elegance meets deployment reality.
                  </p>
                  <p>
                    I believe the best systems are built like LEGO — modular, reliable, and
                    designed to connect with everything around them.
                  </p>
                </div>

                {/* Stats */}
                <div className={styles.statsRow}>
                  <div className={styles.statBrick} style={{ '--stat-color': '#E3000B' }}>
                    <span className={styles.statNumber}>4+</span>
                    <span className={styles.statLabel}>Projects Deployed</span>
                  </div>
                  <div className={styles.statBrick} style={{ '--stat-color': '#006DB7' }}>
                    <span className={styles.statNumber}>3</span>
                    <span className={styles.statLabel}>Research Areas</span>
                  </div>
                  <div className={styles.statBrick} style={{ '--stat-color': '#A2D729' }}>
                    <span className={styles.statNumber}>∞</span>
                    <span className={styles.statLabel}>Bricks Placed</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
