'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import styles from './ExperienceSection.module.css';

const EXPERIENCES = [
  {
    id: 1,
    role: 'ML Research & Engineering',
    org: 'Self-Directed Projects',
    period: '2023 — Present',
    description: 'Designing and deploying production ML pipelines, including RAG-based retrieval systems, NLP models for healthcare, and LLM integration workflows. Focus on bridging the gap between research prototypes and deployable systems.',
    tags: ['RAG', 'LLM', 'NLP', 'Python', 'FastAPI'],
    color: '#E3000B',
  },
  {
    id: 2,
    role: 'Security Systems Developer',
    org: 'Academic & Independent Research',
    period: '2023 — Present',
    description: 'Built cryptographic systems including a zero-knowledge password manager using Schnorr signatures and an encrypted file vault with SHA-256 integrity verification. Focused on practical security protocol implementation.',
    tags: ['ZK Proofs', 'Schnorr', 'AES', 'Go', 'Cryptography'],
    color: '#006DB7',
  },
  {
    id: 3,
    role: 'Full-Stack Developer',
    org: 'Project-Based Learning',
    period: '2022 — Present',
    description: 'End-to-end development of web applications using React, Node.js, and containerized microservices. Emphasis on clean architecture, performance optimization, and CI/CD practices.',
    tags: ['React', 'Node.js', 'Docker', 'PostgreSQL', 'Next.js'],
    color: '#00852B',
  },
  {
    id: 4,
    role: 'B.Tech Computer Engineering',
    org: 'Sardar Patel Institute of Technology, Mumbai',
    period: '2021 — 2025',
    description: 'Pursuing a comprehensive curriculum in computer science fundamentals, with elective focus on machine learning, distributed systems, and information security. Active in hackathons and technical research.',
    tags: ['Algorithms', 'OS', 'Networks', 'ML', 'Research'],
    color: '#FFD700',
  },
];

export default function ExperienceSection() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-80px' });

  return (
    <section id="experience" className={styles.section} ref={sectionRef}>
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <div className="section-header">
            <span className="section-label">Experience</span>
            <h2 className="section-title">Build Timeline</h2>
            <p className={styles.sectionDesc}>
              A chronological journey through code, research, and systems.
            </p>
          </div>
        </motion.div>

        {/* Timeline */}
        <div className={styles.timeline}>
          {/* Center Line */}
          <div className={styles.line} />

          {EXPERIENCES.map((exp, i) => (
            <motion.div
              key={exp.id}
              className={`${styles.entry} ${i % 2 === 0 ? styles.entryLeft : styles.entryRight}`}
              initial={{ opacity: 0, x: i % 2 === 0 ? -40 : 40 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.2 + i * 0.15, ease: [0.4, 0, 0.2, 1] }}
            >
              {/* Connector Dot */}
              <div className={styles.dot} style={{ background: exp.color }}>
                <div className={styles.dotInner} />
              </div>

              {/* Card */}
              <div className={styles.card} style={{ '--exp-color': exp.color }}>
                <div className={styles.cardTop}>
                  <span className={styles.period}>{exp.period}</span>
                  <div className={styles.cardStuds}>
                    <span className={styles.cardStud} />
                    <span className={styles.cardStud} />
                  </div>
                </div>

                <h3 className={styles.role}>{exp.role}</h3>
                <p className={styles.org}>{exp.org}</p>
                <p className={styles.desc}>{exp.description}</p>

                <div className={styles.tags}>
                  {exp.tags.map((tag) => (
                    <span key={tag} className={styles.tag}>{tag}</span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
