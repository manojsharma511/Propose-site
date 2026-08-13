import React, { useEffect, useRef } from 'react';
import { useExperience } from '../context/ExperienceContext';

export const AnimatedBackground = () => {
  const { currentChapter } = useExperience();
  const canvasRef = useRef(null);

  // Determine visual mood based on chapter
  const getVisualMood = () => {
    if (currentChapter === 15) return 'celebration';
    if (currentChapter >= 13 && currentChapter <= 14) return 'emotional';
    if (currentChapter >= 4 && currentChapter <= 6) return 'funny';
    if (currentChapter >= 11 && currentChapter <= 11) return 'funny';
    return 'romantic';
  };

  const mood = getVisualMood();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId;

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    const particleCount = mood === 'celebration' ? 65 : 40;
    const particles = [];

    class Particle {
      constructor() {
        this.reset();
      }

      reset() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 2.5 + 1;
        this.speedY = -(Math.random() * 0.4 + 0.1);
        this.speedX = (Math.random() - 0.5) * 0.3;
        this.opacity = Math.random() * 0.5 + 0.2;
        this.fadeSpeed = Math.random() * 0.005 + 0.002;
        this.type = Math.random() > 0.4 ? 'star' : 'heart';
      }

      update() {
        this.y += this.speedY;
        this.x += this.speedX;
        this.opacity -= this.fadeSpeed;

        if (this.opacity <= 0 || this.y < -20 || this.x < -20 || this.x > canvas.width + 20) {
          this.reset();
          this.y = canvas.height + 10;
        }
      }

      draw() {
        ctx.save();
        ctx.globalAlpha = this.opacity;
        ctx.fillStyle = mood === 'celebration' ? '#FFD700' : mood === 'funny' ? '#FF8FA8' : '#FF4F81';

        if (this.type === 'heart') {
          ctx.translate(this.x, this.y);
          ctx.scale(this.size * 0.7, this.size * 0.7);
          ctx.beginPath();
          ctx.moveTo(0, 0);
          ctx.bezierCurveTo(-5, -5, -10, 0, 0, 10);
          ctx.bezierCurveTo(10, 0, 5, -5, 0, 0);
          ctx.fill();
        } else {
          ctx.beginPath();
          ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }
    }

    for (let i = 0; i < particleCount; i++) {
      particles.push(new Particle());
    }

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach((particle) => {
        particle.update();
        particle.draw();
      });
      animationFrameId = requestAnimationFrame(animate);
    };

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!reducedMotion) {
      animate();
    } else {
      particles.forEach(p => p.draw());
    }

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      cancelAnimationFrame(animationFrameId);
    };
  }, [mood]);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden transition-colors duration-1000">
      {/* Background Mood Gradients */}
      <div
        className={`absolute inset-0 transition-opacity duration-1000 ${
          mood === 'emotional'
            ? 'bg-[#08020a]'
            : mood === 'funny'
            ? 'bg-[#120516]'
            : mood === 'celebration'
            ? 'bg-[#18051c]'
            : 'bg-[#0d0510]'
        }`}
      />

      <div className="absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw] rounded-full bg-pink-950/20 blur-[130px]" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[50vw] h-[50vw] rounded-full bg-purple-950/20 blur-[130px]" />

      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />
    </div>
  );
};
