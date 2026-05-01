'use client';

import { useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import styles from './SkillsSection.module.css';

const SKILL_CATEGORIES = [
  {
    name: 'Languages',
    color: '#E3000B',
    skills: [
      { name: 'Python', level: 92 },
      { name: 'JavaScript', level: 88 },
      { name: 'Go', level: 75 },
      { name: 'C++', level: 72 },
    ],
  },
  {
    name: 'ML / AI',
    color: '#FFD700',
    skills: [
      { name: 'PyTorch', level: 82 },
      { name: 'RAG Systems', level: 88 },
      { name: 'NLP', level: 78 },
      { name: 'TensorFlow', level: 75 },
    ],
  },
  {
    name: 'Security',
    color: '#006DB7',
    skills: [
      { name: 'Cryptography', level: 85 },
      { name: 'ZK Proofs', level: 78 },
      { name: 'SHA / AES', level: 82 },
      { name: 'Auth Systems', level: 80 },
    ],
  },
  {
    name: 'Web / Infra',
    color: '#00852B',
    skills: [
      { name: 'React / Next.js', level: 90 },
      { name: 'Node.js', level: 85 },
      { name: 'Docker', level: 78 },
      { name: 'PostgreSQL', level: 76 },
    ],
  },
];

export default function SkillsSection() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-80px' });

  const containerVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.1 } },
  };

  const categoryVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.4, 0, 0.2, 1] } },
  };

  return (
    <section id="skills" className={styles.section} ref={sectionRef}>
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <div className="section-header">
            <span className="section-label">Skills</span>
            <h2 className="section-title">Tech Stack Towers</h2>
            <p className={styles.sectionDesc}>
              Building expertise brick by brick across the full stack.
            </p>
          </div>
        </motion.div>

        <motion.div
          className={styles.grid}
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
        >
          {SKILL_CATEGORIES.map((category) => (
            <motion.div
              key={category.name}
              className={styles.categoryCard}
              style={{ '--cat-color': category.color }}
              variants={categoryVariants}
            >
              {/* Category Header */}
              <div className={styles.catHeader}>
                <div className={styles.catStuds}>
                  <span className={styles.catStud} />
                  <span className={styles.catStud} />
                  <span className={styles.catStud} />
                </div>
                <h3 className={styles.catName}>{category.name}</h3>
              </div>

              {/* Skills */}
              <div className={styles.skillsList}>
                {category.skills.map((skill, i) => (
                  <SkillBar
                    key={skill.name}
                    skill={skill}
                    color={category.color}
                    delay={i * 0.1}
                    animate={isInView}
                  />
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function SkillBar({ skill, color, delay, animate }) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      className={styles.skillRow}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div className={styles.skillInfo}>
        <span className={styles.skillName}>{skill.name}</span>
        <span className={styles.skillLevel} style={{ color }}>
          {skill.level}%
        </span>
      </div>
      <div className={styles.barTrack}>
        <motion.div
          className={styles.barFill}
          style={{ background: color }}
          initial={{ width: 0 }}
          animate={animate ? { width: `${skill.level}%` } : { width: 0 }}
          transition={{ duration: 0.8, delay: delay + 0.3, ease: [0.4, 0, 0.2, 1] }}
        >
          {/* Brick studs pattern on the bar */}
          <div className={styles.barStuds}>
            {Array.from({ length: Math.floor(skill.level / 12) }, (_, i) => (
              <span key={i} className={styles.barStud} />
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
