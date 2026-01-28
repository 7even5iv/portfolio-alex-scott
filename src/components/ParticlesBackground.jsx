import React, { useEffect, useRef } from 'react';

const ParticlesBackground = ({
  particleCountFactor = 18000,      // plus élevé = plus de particules (moins sur mobile)
  maxDistance = 140,                // distance max pour les connexions
  lineOpacityBase = 0.08,           // opacité de base des lignes
  particleColor = '59, 130, 246',   // RGB bleu indigo (ton thème)
  particleOpacityMin = 0.08,
  particleOpacityMax = 0.35,
  speed = 0.35,                     // vitesse douce et élégante
  trailFade = 0.06,                 // intensité du fade (plus bas = traînée plus longue)
  className = '',
}) => {
  const canvasRef = useRef(null);
  const animationFrameId = useRef(null);
  const particlesRef = useRef([]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let resizeTimeout;

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;

      // Réduction automatique sur mobile pour la performance
      const isMobile = window.innerWidth < 768;
      const adjustedFactor = isMobile ? particleCountFactor * 0.6 : particleCountFactor;

      const count = Math.floor((canvas.width * canvas.height) / adjustedFactor);
      particlesRef.current = Array.from({ length: count }, () => ({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        size: Math.random() * 1.8 + 0.6, // tailles plus variées et fines
        vx: (Math.random() - 0.5) * speed,
        vy: (Math.random() - 0.5) * speed,
        opacity: Math.random() * (particleOpacityMax - particleOpacityMin) + particleOpacityMin,
      }));
    };

    const updateParticles = () => {
      const w = canvas.width;
      const h = canvas.height;
      particlesRef.current.forEach(p => {
        p.x += p.vx;
        p.y += p.vy;

        // Wrap-around (rebond infini)
        if (p.x > w) p.x = 0;
        if (p.x < 0) p.x = w;
        if (p.y > h) p.y = 0;
        if (p.y < 0) p.y = h;
      });
    };

    const drawParticles = () => {
      particlesRef.current.forEach(p => {
        ctx.fillStyle = `rgba(${particleColor}, ${p.opacity})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      });
    };

    const drawConnections = () => {
      for (let i = 0; i < particlesRef.current.length; i++) {
        for (let j = i + 1; j < particlesRef.current.length; j++) {
          const p1 = particlesRef.current[i];
          const p2 = particlesRef.current[j];
          const dist = Math.hypot(p1.x - p2.x, p1.y - p2.y);

          if (dist < maxDistance) {
            const opacity = lineOpacityBase * (1 - dist / maxDistance);
            ctx.strokeStyle = `rgba(${particleColor}, ${opacity})`;
            ctx.lineWidth = 0.5 + (1 - dist / maxDistance) * 0.5; // lignes plus fines
            ctx.beginPath();
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.stroke();
          }
        }
      }
    };

    const animate = () => {
      // Traînée élégante (fade bleu-noir)
      ctx.fillStyle = `rgba(15, 23, 42, ${trailFade})`;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      updateParticles();
      drawParticles();
      drawConnections();

      animationFrameId.current = requestAnimationFrame(animate);
    };

    const handleResize = () => {
      clearTimeout(resizeTimeout);
      resizeTimeout = setTimeout(resizeCanvas, 200); // debounce pour éviter trop d'appels
    };

    resizeCanvas();
    animate();

    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animationFrameId.current);
      window.removeEventListener('resize', handleResize);
    };
  }, [
    particleCountFactor,
    maxDistance,
    lineOpacityBase,
    particleColor,
    particleOpacityMin,
    particleOpacityMax,
    speed,
    trailFade,
  ]);

  return (
    <canvas
      ref={canvasRef}
      className={`fixed inset-0 z-[-1] pointer-events-none ${className}`}
    />
  );
};

export default ParticlesBackground;