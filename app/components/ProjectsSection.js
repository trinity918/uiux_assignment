'use client';

import { useState, useRef } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import styles from './ProjectsSection.module.css';

const PROJECTS = [
  {
    id: 1,
    title: 'INSURELLM',
    subtitle: 'RAG-Based Insurance Assistant',
    color: '#E3000B',
    description: 'An intelligent retrieval-augmented generation system for insurance domain queries. Built a production pipeline that ingests policy documents, chunks and embeds them into a vector store, and serves contextually accurate answers through a fine-tuned LLM interface.',
    tech: ['Python', 'LangChain', 'RAG', 'Vector DB', 'LLM', 'FastAPI'],
    highlights: [
      'Custom chunking strategy for policy documents',
      'Hybrid retrieval (dense + sparse) for accuracy',
      'Deployed with streaming response interface',
    ],
    category: 'ML Systems',
  },
  {
    id: 2,
    title: 'ZK PASSWORD MANAGER',
    subtitle: 'Zero-Knowledge Authentication',
    color: '#006DB7',
    description: 'A cryptographically secure password manager leveraging Schnorr signature-based zero-knowledge proofs for authentication and AES-256 encryption for vault storage. Users prove identity without ever transmitting passwords.',
    tech: ['Schnorr Protocol', 'AES-256', 'ZK Proofs', 'React', 'Node.js', 'Crypto'],
    highlights: [
      'Schnorr-based ZK authentication protocol',
      'Client-side AES encryption before storage',
      'Zero plaintext password transmission',
    ],
    category: 'Security',
  },
  {
    id: 3,
    title: 'SECURE FILE VAULT',
    subtitle: 'Encrypted Cloud Storage',
    color: '#00852B',
    description: 'An end-to-end encrypted file storage system with integrity verification using SHA-256 checksums. Built with a Go backend for performance, containerized with Docker, and a React frontend for seamless UX.',
    tech: ['Go', 'SHA-256', 'Docker', 'React', 'PostgreSQL', 'REST API'],
    highlights: [
      'File integrity verification via SHA-256',
      'Containerized microservice architecture',
      'Chunked upload with progress tracking',
    ],
    category: 'Infrastructure',
  },
  {
    id: 4,
    title: 'AI PRESCRIPTION READER',
    subtitle: 'OCR + ML Medical Assistant',
    color: '#FFD700',
    description: 'An AI-powered system that reads handwritten medical prescriptions using OCR, extracts medication names and dosages through NLP, and provides structured digital records with drug interaction warnings.',
    tech: ['OCR', 'TensorFlow', 'NLP', 'Python', 'Flask', 'OpenCV'],
    highlights: [
      'Custom OCR pipeline for medical handwriting',
      'NER model for medication extraction',
      'Drug interaction database integration',
    ],
    category: 'AI / Healthcare',
  },
];

export default function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState(null);
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-80px' });

  const containerVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.12 } }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 40, scale: 0.95 },
    visible: {
      opacity: 1, y: 0, scale: 1,
      transition: { duration: 0.5, ease: [0.4, 0, 0.2, 1] }
    }
  };

  return (
    <section id="projects" className={styles.section} ref={sectionRef}>
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <div className="section-header">
            <span className="section-label">Projects</span>
            <h2 className="section-title">Built & Deployed</h2>
            <p className={styles.sectionDesc}>
              Each project is a complete system — researched, engineered, and shipped.
            </p>
          </div>
        </motion.div>

        {/* Project Grid */}
        <motion.div
          className={styles.grid}
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
        >
          {PROJECTS.map((project) => (
            <motion.div
              key={project.id}
              className={styles.card}
              variants={cardVariants}
              style={{ '--project-color': project.color }}
              onClick={() => setSelectedProject(project)}
              whileHover={{ y: -8, transition: { duration: 0.2 } }}
            >
              {/* Top studs */}
              <div className={styles.cardStuds}>
                {Array.from({ length: 4 }, (_, i) => (
                  <span key={i} className={styles.cardStud} />
                ))}
              </div>

              {/* Category Badge */}
              <div className={styles.category}>{project.category}</div>

              {/* Content */}
              <h3 className={styles.cardTitle}>{project.title}</h3>
              <p className={styles.cardSubtitle}>{project.subtitle}</p>

              {/* Tech Tags */}
              <div className={styles.techTags}>
                {project.tech.slice(0, 3).map((t) => (
                  <span key={t} className={styles.techTag}>{t}</span>
                ))}
                {project.tech.length > 3 && (
                  <span className={styles.techMore}>+{project.tech.length - 3}</span>
                )}
              </div>

              {/* View prompt */}
              <div className={styles.viewPrompt}>
                <span>View Details</span>
                <span className={styles.arrow}>→</span>
              </div>

              {/* Bottom 3D edge */}
              <div className={styles.cardEdge} />
            </motion.div>
          ))}
        </motion.div>

        {/* Detail Modal */}
        <AnimatePresence>
          {selectedProject && (
            <motion.div
              className={styles.overlay}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProject(null)}
            >
              <motion.div
                className={styles.detail}
                initial={{ opacity: 0, scale: 0.9, y: 30 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 30 }}
                transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
                onClick={(e) => e.stopPropagation()}
              >
                {/* Close */}
                <button className={styles.closeBtn} onClick={() => setSelectedProject(null)}>
                  ✕
                </button>

                {/* Header */}
                <div className={styles.detailHeader} style={{ background: selectedProject.color }}>
                  <div className={styles.detailStuds}>
                    {Array.from({ length: 6 }, (_, i) => (
                      <span key={i} className={styles.detailStud} />
                    ))}
                  </div>
                  <span className={styles.detailCategory}>{selectedProject.category}</span>
                  <h3 className={styles.detailTitle}>{selectedProject.title}</h3>
                  <p className={styles.detailSubtitle}>{selectedProject.subtitle}</p>
                </div>

                {/* Body */}
                <div className={styles.detailBody}>
                  <p className={styles.detailDesc}>{selectedProject.description}</p>

                  {/* Highlights */}
                  <div className={styles.highlights}>
                    <h4 className={styles.highlightsTitle}>Key Highlights</h4>
                    <ul className={styles.highlightsList}>
                      {selectedProject.highlights.map((h, i) => (
                        <li key={i} className={styles.highlight}>
                          <span className={styles.highlightDot} style={{ background: selectedProject.color }} />
                          {h}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Tech Stack */}
                  <div className={styles.detailTech}>
                    <h4 className={styles.highlightsTitle}>Tech Stack</h4>
                    <div className={styles.detailTags}>
                      {selectedProject.tech.map((tag) => (
                        <span
                          key={tag}
                          className={styles.detailTag}
                          style={{ '--tag-color': selectedProject.color }}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
