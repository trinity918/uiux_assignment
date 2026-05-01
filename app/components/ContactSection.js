'use client';

import { useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import styles from './ContactSection.module.css';

export default function ContactSection() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-80px' });
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('idle'); // idle | sending | success | error
  const [errorMsg, setErrorMsg] = useState('');

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const validate = () => {
    if (!formData.name.trim()) return 'Please enter your name.';
    if (!formData.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email))
      return 'Please enter a valid email address.';
    if (!formData.message.trim() || formData.message.trim().length < 10)
      return 'Message must be at least 10 characters.';
    return null;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationError = validate();
    if (validationError) {
      setErrorMsg(validationError);
      setStatus('error');
      return;
    }

    setStatus('sending');
    setErrorMsg('');

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (res.ok) {
        setStatus('success');
        setFormData({ name: '', email: '', message: '' });
      } else {
        setErrorMsg(data.error || 'Something went wrong. Please try again.');
        setStatus('error');
      }
    } catch {
      setErrorMsg('Network error. Please check your connection.');
      setStatus('error');
    }
  };

  const containerVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.1 } },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 25 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.4, 0, 0.2, 1] } },
  };

  return (
    <section id="contact" className={styles.section} ref={sectionRef}>
      {/* Decorative floating bricks */}
      <div className={styles.decorBricks}>
        <div className={styles.decorBrick} style={{ '--d-color': '#E3000B', '--d-x': '10%', '--d-y': '20%', '--d-dur': '9s' }} />
        <div className={styles.decorBrick} style={{ '--d-color': '#FFD700', '--d-x': '85%', '--d-y': '30%', '--d-dur': '7s' }} />
        <div className={styles.decorBrick} style={{ '--d-color': '#006DB7', '--d-x': '90%', '--d-y': '75%', '--d-dur': '11s' }} />
        <div className={styles.decorBrick} style={{ '--d-color': '#A2D729', '--d-x': '5%', '--d-y': '80%', '--d-dur': '8s' }} />
      </div>

      <div className="container">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
        >
          <motion.div className="section-header" variants={itemVariants}>
            <span className="section-label">Contact</span>
            <h2 className="section-title">Let&apos;s Build Together</h2>
            <p className={styles.sectionDesc}>
              Have a project idea or research collaboration in mind? Send a message.
            </p>
          </motion.div>

          <motion.div className={styles.formWrapper} variants={itemVariants}>
            <div className={styles.formCard}>
              {/* Studs */}
              <div className={styles.formStuds}>
                {Array.from({ length: 6 }, (_, i) => (
                  <span key={i} className={styles.formStud} />
                ))}
              </div>

              {status === 'success' ? (
                <div className={styles.successState}>
                  <div className={styles.successIcon}>✓</div>
                  <h3 className={styles.successTitle}>Message Sent!</h3>
                  <p className={styles.successText}>
                    Thanks for reaching out. I&apos;ll get back to you soon.
                  </p>
                  <button
                    className="lego-btn lego-btn--blue"
                    onClick={() => setStatus('idle')}
                  >
                    Send Another
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className={styles.form}>
                  <div className={styles.formGroup}>
                    <label htmlFor="contact-name" className={styles.label}>Name</label>
                    <input
                      id="contact-name"
                      type="text"
                      name="name"
                      className="lego-input"
                      placeholder="Your name"
                      value={formData.name}
                      onChange={handleChange}
                      disabled={status === 'sending'}
                    />
                  </div>

                  <div className={styles.formGroup}>
                    <label htmlFor="contact-email" className={styles.label}>Email</label>
                    <input
                      id="contact-email"
                      type="email"
                      name="email"
                      className="lego-input"
                      placeholder="you@example.com"
                      value={formData.email}
                      onChange={handleChange}
                      disabled={status === 'sending'}
                    />
                  </div>

                  <div className={styles.formGroup}>
                    <label htmlFor="contact-message" className={styles.label}>Message</label>
                    <textarea
                      id="contact-message"
                      name="message"
                      className="lego-input"
                      placeholder="Tell me about your project or idea..."
                      value={formData.message}
                      onChange={handleChange}
                      rows={5}
                      disabled={status === 'sending'}
                    />
                  </div>

                  {/* Error */}
                  {status === 'error' && (
                    <div className={styles.errorMsg}>
                      <span className={styles.errorIcon}>!</span>
                      {errorMsg}
                    </div>
                  )}

                  <button
                    type="submit"
                    className={`lego-btn ${styles.submitBtn}`}
                    disabled={status === 'sending'}
                  >
                    {status === 'sending' ? (
                      <>
                        <span className={styles.spinner} />
                        Sending...
                      </>
                    ) : (
                      'Send Message'
                    )}
                  </button>
                </form>
              )}
            </div>

            {/* Social Links */}
            <div className={styles.socials}>
              <a
                href="mailto:shreeshpatil.10a.31@gmail.com"
                className={styles.socialLink}
                style={{ '--s-color': '#E3000B' }}
              >
                <span className={styles.socialIcon}>✉</span>
                <span>Email</span>
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.socialLink}
                style={{ '--s-color': '#006DB7' }}
              >
                <span className={styles.socialIcon}>in</span>
                <span>LinkedIn</span>
              </a>
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.socialLink}
                style={{ '--s-color': '#F4F4F4' }}
              >
                <span className={styles.socialIcon}>⌘</span>
                <span>GitHub</span>
              </a>
            </div>
          </motion.div>
        </motion.div>

        {/* Footer */}
        <div className={styles.footer}>
          <p>Built brick by brick with ❤️ by Shreesh Patil · © {new Date().getFullYear()}</p>
        </div>
      </div>
    </section>
  );
}
