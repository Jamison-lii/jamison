
import React, { useEffect, useRef } from 'react';

interface ParticleCanvasProps {
  id: string;
  mousePos: React.MutableRefObject<{ x: number; y: number }>;
}

const ParticleCanvas: React.FC<ParticleCanvasProps> = ({ id, mousePos }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width: number, height: number;
    let particles: any[] = [];

    const resize = () => {
      width = canvas.width = canvas.parentElement?.offsetWidth || window.innerWidth;
      height = canvas.height = canvas.parentElement?.offsetHeight || window.innerHeight;
      initParticles();
    };

    const initParticles = () => {
      particles = [];
      const count = window.innerWidth < 768 ? 20 : 50;
      for (let i = 0; i < count; i++) {
        particles.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.3,
          vy: (Math.random() - 0.5) * 0.3,
          size: Math.random() * 2 + 0.5
        });
      }
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      const isLight = document.body.classList.contains('light-mode');
      ctx.fillStyle = isLight ? '#18181b' : '#fff';
      ctx.strokeStyle = isLight ? 'rgba(0,0,0,0.1)' : 'rgba(255,255,255,0.05)';

      particles.forEach(p => {
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();

        const rect = canvas.getBoundingClientRect();
        const dx = (mousePos.current.x - rect.left) - p.x;
        const dy = (mousePos.current.y - rect.top) - p.y;
        if (Math.sqrt(dx * dx + dy * dy) < 150) {
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(mousePos.current.x - rect.left, mousePos.current.y - rect.top);
          ctx.stroke();
        }
      });
      requestAnimationFrame(draw);
    };

    window.addEventListener('resize', resize);
    resize();
    draw();

    return () => window.removeEventListener('resize', resize);
  }, [mousePos]);

  return <canvas ref={canvasRef} id={id} className="particle-canvas" />;
};

export default ParticleCanvas;
