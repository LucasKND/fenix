import { useEffect, useRef, useState } from 'react';
import './Hero.css';
import DashboardMockup from '../DashboardMockup/DashboardMockup';
import Grainient from '../Grainient/Grainient';

// Animated counter component
const AnimatedCounter = ({ target, duration = 2000 }) => {
  const [count, setCount] = useState(0);
  const [hasAnimated, setHasAnimated] = useState(false);
  const elementRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !hasAnimated) {
          setHasAnimated(true);
        }
      },
      { threshold: 0.1 }
    );

    if (elementRef.current) {
      observer.observe(elementRef.current);
    }

    return () => {
      if (elementRef.current) observer.unobserve(elementRef.current);
    };
  }, [hasAnimated]);

  useEffect(() => {
    if (!hasAnimated) return;

    let startTime = null;
    const animate = (currentTime) => {
      if (!startTime) startTime = currentTime;
      const progress = Math.min((currentTime - startTime) / duration, 1);
      
      // easeOutExpo for a fast start and slow finish
      const easeProgress = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
      
      setCount(Math.floor(easeProgress * target));

      if (progress < 1) {
        requestAnimationFrame(animate);
      } else {
        setCount(target);
      }
    };

    requestAnimationFrame(animate);
  }, [hasAnimated, target, duration]);

  // Format number with dots (e.g. 1000 -> 1.000)
  return <span ref={elementRef}>{count.toLocaleString('pt-BR')}</span>;
};

const Hero = () => {
  const mockupRef = useRef(null);
  const [mockupRevealed, setMockupRevealed] = useState(false);

  useEffect(() => {
    const el = mockupRef.current;
    if (!el) return;

    const handleScroll = () => {
      const rect = el.getBoundingClientRect();
      const windowH = window.innerHeight;

      const start = windowH;
      const end = windowH * 0.35;
      const current = rect.top;

      let progress = 1 - (current - end) / (start - end);
      progress = Math.max(0, Math.min(1, progress));

      const eased = 1 - Math.pow(1 - progress, 3);

      const rotateX = 14 * (1 - eased);
      const scale = 0.88 + 0.12 * eased;
      const translateY = 60 * (1 - eased);

      el.style.transform = `perspective(1200px) rotateX(${rotateX}deg) scale(${scale}) translateY(${translateY}px)`;
      el.style.opacity = eased;

      // Trigger the reveal class once progress passes 0.6
      if (eased > 0.5 && !mockupRevealed) {
        setMockupRevealed(true);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, [mockupRevealed]);

  return (
    <main className="hero-section">
      {/* Grainient animated background */}
      <div className="hero-bg">
        <Grainient
          color1="#FF6A00"
          color2="#1A0A00"
          color3="#331500"
          timeSpeed={0.15}
          colorBalance={0.2}
          warpStrength={1.2}
          warpFrequency={4}
          warpSpeed={1.5}
          warpAmplitude={60}
          blendAngle={15}
          blendSoftness={0.08}
          rotationAmount={400}
          noiseScale={2.5}
          grainAmount={0.06}
          grainScale={2}
          grainAnimated={false}
          contrast={1.8}
          gamma={0.9}
          saturation={1.2}
          centerX={0}
          centerY={0}
          zoom={0.85}
        />
      </div>

      <div className="hero-content">
        <div className="hero-badge anim-fade-up" style={{ animationDelay: '0.1s' }}>
          <span className="badge-dot"></span>
          +10.000 questões no banco  ·  Mentoria individual
        </div>

        <h1 className="hero-title anim-fade-up" style={{ animationDelay: '0.25s' }}>
          Sua aprovação militar <br/> na primeira tentativa
        </h1>
        <p className="hero-subtitle anim-fade-up" style={{ animationDelay: '0.45s' }}>
          O método que já aprovou milhares do zero em AFA, EsPCEx, EEAR, ESA, 
          APMBB e CFO CBMERJ. Estratégia cirúrgica, banco com +10 mil questões 
          comentadas e mentoria que te guia até a vaga.
        </p>
        
        <div className="hero-buttons anim-fade-up" style={{ animationDelay: '0.6s' }}>
          <button className="btn-primary">Começar agora — é grátis</button>
          <a href="#turmas" className="btn-link">
            Ver planos e turmas
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14M12 5l7 7-7 7"/>
            </svg>
          </a>
        </div>
      </div>

      <div className="hero-social-proof anim-fade-up" style={{ animationDelay: '0.75s' }}>
        <div className="proof-item">
          <span className="proof-number">+<AnimatedCounter target={1000} /></span>
          <span className="proof-label">aprovados EEAR</span>
        </div>
        <div className="proof-divider"></div>
        <div className="proof-item">
          <span className="proof-number">+<AnimatedCounter target={500} /></span>
          <span className="proof-label">aprovados EsPCEx</span>
        </div>
        <div className="proof-divider"></div>
        <div className="proof-item">
          <span className="proof-number">+<AnimatedCounter target={300} /></span>
          <span className="proof-label">aprovados AFA</span>
        </div>
      </div>

      <div 
        className={`hero-mockup-wrapper ${mockupRevealed ? 'mockup-revealed' : ''}`} 
        ref={mockupRef}
      >
        <div className="hero-mockup">
          {/* Light sweep overlay — inside the card so it clips */}
          <div className="mockup-light-sweep"></div>
          <div className="mockup-body">
            <DashboardMockup />
          </div>
        </div>
      </div>
    </main>
  );
};

export default Hero;
