import { useEffect, useRef } from 'react';

export default function ParticleBackground() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animationFrameId;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    // Particle pool for golden embers and ethereal blue dragon flames
    const particleCount = Math.min(Math.floor(width / 18), 75);
    const particles = [];

    class Particle {
      constructor() {
        this.reset(true);
      }

      reset(init = false) {
        this.x = Math.random() * width;
        this.y = init ? Math.random() * height : height + 10 + Math.random() * 20;
        this.size = Math.random() * 2.8 + 0.8;
        this.speedY = -(Math.random() * 0.9 + 0.35);
        this.speedX = (Math.random() - 0.5) * 0.6;
        this.opacity = Math.random() * 0.7 + 0.2;
        this.fadeSpeed = Math.random() * 0.003 + 0.001;
        // 65% golden embers, 35% cyan/blue dragon flame
        this.isGold = Math.random() > 0.35;
        this.hue = this.isGold
          ? Math.floor(Math.random() * 20 + 38) // Gold/Orange 38-58
          : Math.floor(Math.random() * 30 + 185); // Azure/Blue 185-215
        this.pulse = Math.random() * Math.PI;
      }

      update() {
        this.y += this.speedY;
        this.x += this.speedX + Math.sin(this.pulse) * 0.3;
        this.pulse += 0.02;
        this.opacity -= this.fadeSpeed;

        if (this.y < -20 || this.opacity <= 0 || this.x < -20 || this.x > width + 20) {
          this.reset();
        }
      }

      draw() {
        ctx.save();
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        
        if (this.isGold) {
          ctx.fillStyle = `hsla(${this.hue}, 95%, 65%, ${this.opacity})`;
          ctx.shadowColor = `rgba(255, 215, 0, ${this.opacity * 0.8})`;
          ctx.shadowBlur = this.size * 5;
        } else {
          ctx.fillStyle = `hsla(${this.hue}, 95%, 60%, ${this.opacity})`;
          ctx.shadowColor = `rgba(0, 212, 255, ${this.opacity * 0.8})`;
          ctx.shadowBlur = this.size * 6;
        }
        
        ctx.fill();
        ctx.restore();
      }
    }

    for (let i = 0; i < particleCount; i++) {
      particles.push(new Particle());
    }

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      particles.forEach((p) => {
        p.update();
        p.draw();
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0 opacity-80"
      aria-hidden="true"
    />
  );
}
