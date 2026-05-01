'use client';

import { useEffect, useRef } from 'react';
import styles from './StarBackground.module.css';

export default function StarBackground() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    let width = window.innerWidth;
    let height = document.documentElement.scrollHeight || window.innerHeight * 5;
    canvas.width = width;
    canvas.height = height;

    const LEGO_COLORS = ['#E3000B', '#FFD700', '#006DB7', '#F4F4F4', '#A2D729', '#FE8A18'];

    // Stars
    const stars = [];
    const STAR_COUNT = 300;
    for (let i = 0; i < STAR_COUNT; i++) {
      stars.push({
        x: Math.random() * width,
        y: Math.random() * height,
        size: Math.random() * 1.5 + 0.3,
        color: Math.random() > 0.7
          ? LEGO_COLORS[Math.floor(Math.random() * LEGO_COLORS.length)]
          : `rgba(255,255,255,${0.3 + Math.random() * 0.5})`,
        twinkle: Math.random() * Math.PI * 2,
        twinkleSpeed: 0.005 + Math.random() * 0.015,
      });
    }

    // Floating LEGO studs
    const studs = [];
    const STUD_COUNT = 20;
    for (let i = 0; i < STUD_COUNT; i++) {
      studs.push({
        x: Math.random() * width,
        y: Math.random() * height,
        size: 3 + Math.random() * 6,
        color: LEGO_COLORS[Math.floor(Math.random() * LEGO_COLORS.length)],
        speedX: (Math.random() - 0.5) * 0.15,
        speedY: (Math.random() - 0.5) * 0.15,
        opacity: 0.06 + Math.random() * 0.1,
      });
    }

    let animId;
    let frame = 0;

    function animate() {
      ctx.clearRect(0, 0, width, height);
      frame++;

      // Draw stars
      for (const star of stars) {
        star.twinkle += star.twinkleSpeed;
        const opacity = 0.2 + Math.sin(star.twinkle) * 0.3;
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2);
        if (typeof star.color === 'string' && star.color.startsWith('rgba')) {
          ctx.fillStyle = star.color;
          ctx.globalAlpha = opacity;
        } else {
          ctx.fillStyle = star.color;
          ctx.globalAlpha = opacity * 0.7;
        }
        ctx.fill();
      }

      // Draw studs (very subtle)
      for (const stud of studs) {
        ctx.globalAlpha = stud.opacity;
        ctx.beginPath();
        ctx.arc(stud.x, stud.y, stud.size, 0, Math.PI * 2);
        ctx.fillStyle = stud.color;
        ctx.fill();

        // Subtle highlight
        ctx.beginPath();
        ctx.arc(stud.x - stud.size * 0.2, stud.y - stud.size * 0.2, stud.size * 0.4, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(255,255,255,0.15)';
        ctx.fill();

        // Move studs
        stud.x += stud.speedX;
        stud.y += stud.speedY;

        if (stud.x < -20) stud.x = width + 20;
        if (stud.x > width + 20) stud.x = -20;
        if (stud.y < -20) stud.y = height + 20;
        if (stud.y > height + 20) stud.y = -20;
      }

      ctx.globalAlpha = 1;
      animId = requestAnimationFrame(animate);
    }

    animate();

    const handleResize = () => {
      width = window.innerWidth;
      height = document.documentElement.scrollHeight || window.innerHeight * 5;
      canvas.width = width;
      canvas.height = height;
    };

    window.addEventListener('resize', handleResize);
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return <canvas ref={canvasRef} className={styles.canvas} />;
}
