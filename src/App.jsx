import { useState, useEffect, useRef, useCallback } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { TreePine, Leaf, Heart, Calendar, ArrowRight, ChevronRight, Sparkles, Shield, Users, Sun, Moon, Wind } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

/* ═══════════════════════════════════════════════
   MAGNETIC BUTTON COMPONENT
   ═══════════════════════════════════════════════ */
function MagneticButton({ children, className = '', accent = false, onClick, href }) {
  const Tag = href ? 'a' : 'button';
  return (
    <Tag
      href={href}
      onClick={onClick}
      className={`btn-magnetic inline-flex items-center gap-2 px-7 py-3.5 font-heading font-semibold text-sm tracking-wide rounded-full cursor-pointer relative z-10 ${
        accent
          ? 'bg-clay text-cream'
          : 'bg-moss text-cream'
      } ${className}`}
    >
      <span className={`btn-bg ${accent ? 'bg-charcoal' : 'bg-clay'} rounded-full`} />
      <span className="relative z-10 flex items-center gap-2">{children}</span>
    </Tag>
  );
}

/* ═══════════════════════════════════════════════
   NAVBAR — "The Floating Island"
   ═══════════════════════════════════════════════ */
function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const navRef = useRef(null);

  useEffect(() => {
    const hero = document.getElementById('hero');
    if (!hero) return;
    const observer = new IntersectionObserver(
      ([entry]) => setScrolled(!entry.isIntersecting),
      { threshold: 0.1 }
    );
    observer.observe(hero);
    return () => observer.disconnect();
  }, []);

  const links = [
    { label: '서비스', href: 'features' },
    { label: '철학', href: 'philosophy' },
    { label: '프로토콜', href: 'protocol' },
    { label: '멤버십', href: 'pricing' },
  ];

  return (
    <nav
      ref={navRef}
      className={`fixed top-4 left-1/2 -translate-x-1/2 z-[100] transition-all duration-700 ease-out px-3 py-2.5 flex items-center gap-6 rounded-full ${
        scrolled
          ? 'bg-cream/60 backdrop-blur-xl border border-moss/10 shadow-lg shadow-moss/5'
          : 'bg-transparent'
      }`}
    >
      <a href="#hero" className={`font-heading font-bold text-lg tracking-tight transition-colors duration-500 ${scrolled ? 'text-moss' : 'text-cream'}`}>
        Joytree
      </a>

      {/* Desktop Links */}
      <div className="hidden md:flex items-center gap-5">
        {links.map(link => (
          <a
            key={link.href}
            href={`#${link.href}`}
            className={`lift-hover font-heading text-sm font-medium tracking-wide transition-colors duration-500 ${
              scrolled ? 'text-charcoal/70 hover:text-moss' : 'text-cream/70 hover:text-cream'
            }`}
          >
            {link.label}
          </a>
        ))}
      </div>

      <MagneticButton accent className="hidden md:inline-flex text-xs px-5 py-2.5">
        상담하기
      </MagneticButton>

      {/* Mobile Toggle */}
      <button
        onClick={() => setMobileOpen(!mobileOpen)}
        className={`md:hidden w-8 h-8 flex flex-col items-center justify-center gap-1.5 transition-colors ${scrolled ? 'text-moss' : 'text-cream'}`}
      >
        <span className={`block w-5 h-0.5 rounded-full transition-all duration-300 ${scrolled ? 'bg-moss' : 'bg-cream'} ${mobileOpen ? 'rotate-45 translate-y-1' : ''}`} />
        <span className={`block w-5 h-0.5 rounded-full transition-all duration-300 ${scrolled ? 'bg-moss' : 'bg-cream'} ${mobileOpen ? '-rotate-45 -translate-y-1' : ''}`} />
      </button>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-cream/90 backdrop-blur-xl rounded-[2rem] border border-moss/10 p-6 flex flex-col gap-4 md:hidden shadow-xl">
          {links.map(link => (
            <a
              key={link.href}
              href={`#${link.href}`}
              onClick={() => setMobileOpen(false)}
              className="font-heading text-sm font-medium text-charcoal/80 hover:text-moss transition-colors"
            >
              {link.label}
            </a>
          ))}
          <MagneticButton accent className="text-xs w-full justify-center">상담하기</MagneticButton>
        </div>
      )}
    </nav>
  );
}

/* ═══════════════════════════════════════════════
   HERO SECTION — "The Opening Shot"
   ═══════════════════════════════════════════════ */
function Hero() {
  const heroRef = useRef(null);
  const contentRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
      tl.from('.hero-line-1', { y: 60, opacity: 0, duration: 1.2, delay: 0.3 })
        .from('.hero-line-2', { y: 60, opacity: 0, duration: 1.2 }, '-=0.8')
        .from('.hero-subtitle', { y: 30, opacity: 0, duration: 0.9 }, '-=0.6')
        .from('.hero-cta', { y: 30, opacity: 0, duration: 0.9 }, '-=0.5');
    }, heroRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      id="hero"
      ref={heroRef}
      className="relative h-[100dvh] w-full overflow-hidden"
    >
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
                    backgroundImage: `url('https://images.unsplash.com/photo-1448375240586-882707db888b?w=1920&q=80')`,
        }}
      />
      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/70 to-moss/30" />

      {/* Content */}
      <div
        ref={contentRef}
        className="relative z-10 h-full flex flex-col justify-end pb-16 md:pb-24 px-6 md:px-16 lg:px-24 max-w-7xl"
      >
        <p className="hero-line-1 font-heading font-bold text-cream text-3xl md:text-5xl lg:text-6xl tracking-tight leading-[1.1]">
          자연이 곧
        </p>
        <p className="hero-line-2 font-drama italic text-clay text-6xl md:text-[8rem] lg:text-[11rem] leading-[0.85] -mt-1 md:-mt-4">
          치유입니다.
        </p>
        <p className="hero-subtitle font-heading text-cream/60 text-base md:text-lg max-w-lg mt-6 md:mt-8 tracking-wide leading-relaxed">
          조이트리는 지구에서 가장 오래된 치유법으로 여러분을 다시 연결합니다. 숲으로 걸어 들어가 나무를 안고, 당신의 생체 리듬이 리셋되는 것을 느껴보세요.
        </p>
        <div className="hero-cta mt-8 md:mt-10">
          <MagneticButton accent>
            상담하기 <ArrowRight size={16} />
          </MagneticButton>
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════
   FEATURE CARD 1 — "Diagnostic Shuffler"
   ═══════════════════════════════════════════════ */
function DiagnosticShuffler() {
  const [cards, setCards] = useState([
    { id: 1, label: '코르티솔 감소 프로토콜', icon: <Shield size={18} /> },
    { id: 2, label: '피톤치드 흡수 지도', icon: <Wind size={18} /> },
    { id: 3, label: '신경 안정 지수', icon: <Sparkles size={18} /> },
  ]);

  useEffect(() => {
    const interval = setInterval(() => {
      setCards(prev => {
        const next = [...prev];
        next.unshift(next.pop());
        return next;
      });
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="bg-cream border border-charcoal/10 rounded-[2rem] p-8 shadow-sm hover:shadow-md transition-shadow duration-500 flex flex-col h-full">
      <div className="flex items-center gap-2 mb-2">
        <TreePine size={18} className="text-charcoal" />
        <h3 className="font-heading font-bold text-charcoal text-lg tracking-tight">산림 몰입 테라피</h3>
      </div>
      <p className="font-heading text-charcoal/50 text-sm mb-8 leading-relaxed">
        고대 숲과의 직접적인 접촉을 통해 스트레스 반응을 재조정하는 가이드 세션입니다.
      </p>

      <div className="relative h-48 flex-1">
        {cards.map((card, i) => (
          <div
            key={card.id}
            className="absolute left-0 right-0 rounded-2xl border border-charcoal/10 bg-white px-5 py-4 flex items-center gap-3 transition-all duration-700"
            style={{
              top: `${i * 28}px`,
              zIndex: 3 - i,
              opacity: 1 - i * 0.2,
              transform: `scale(${1 - i * 0.04})`,
              transitionTimingFunction: 'cubic-bezier(0.34, 1.56, 0.64, 1)',
            }}
          >
            <span className="w-9 h-9 rounded-xl bg-moss/10 flex items-center justify-center text-moss">{card.icon}</span>
            <span className="font-heading text-sm font-medium text-charcoal">{card.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════
   FEATURE CARD 2 — "Telemetry Typewriter"
   ═══════════════════════════════════════════════ */
function TelemetryTypewriter() {
  const messages = [
    '↳ 심박 변이도: 40분 수관 산책 후 +23%',
    '↳ 코르티솔 수치: 산림 몰입 후 -31%',
    '↳ 부교감 신경 활성화: 12분 경과 시 작동',
    '↳ 알파파 뇌파 일관성: 최적 범위 감지',
    '↳ 피톤치드 농도: 도시 기준치 대비 2.4배',
    '↳ 접지 전압: 나무껍질 접촉으로 −200mV 달성',
  ];
  const [lines, setLines] = useState([]);
  const [currentMsg, setCurrentMsg] = useState(0);
  const [currentChar, setCurrentChar] = useState(0);
  const [typing, setTyping] = useState(true);
  const feedRef = useRef(null);

  useEffect(() => {
    if (!typing) return;
    const msg = messages[currentMsg % messages.length];
    if (currentChar < msg.length) {
      const timeout = setTimeout(() => setCurrentChar(c => c + 1), 25 + Math.random() * 30);
      return () => clearTimeout(timeout);
    } else {
      const timeout = setTimeout(() => {
        setLines(prev => [...prev.slice(-4), msg]);
        setCurrentMsg(m => m + 1);
        setCurrentChar(0);
      }, 800);
      return () => clearTimeout(timeout);
    }
  }, [currentChar, currentMsg, typing]);

  useEffect(() => {
    if (feedRef.current) {
      feedRef.current.scrollTop = feedRef.current.scrollHeight;
    }
  }, [lines, currentChar]);

  const currentText = messages[currentMsg % messages.length]?.slice(0, currentChar) || '';

  return (
    <div className="bg-cream border border-moss/10 rounded-[2rem] p-8 shadow-sm hover:shadow-md transition-shadow duration-500 flex flex-col h-full">
      <div className="flex items-center gap-2 mb-2">
        <Leaf size={18} className="text-moss" />
        <h3 className="font-heading font-bold text-charcoal text-lg tracking-tight">생체 자연 동기화</h3>
      </div>
      <p className="font-heading text-charcoal/50 text-sm mb-6 leading-relaxed">
        산림 환경에 대한 신체 반응을 실시간으로 추적합니다.
      </p>

      <div className="flex items-center gap-2 mb-4">
        <span className="w-2 h-2 rounded-full bg-clay pulse-dot" />
        <span className="font-mono text-xs text-clay tracking-widest">실시간 피드</span>
      </div>

      <div
        ref={feedRef}
        className="bg-charcoal rounded-xl p-4 flex-1 overflow-hidden font-mono text-xs leading-relaxed"
      >
        {lines.map((line, i) => (
          <div key={i} className="text-cream/50 mb-1">{line}</div>
        ))}
        <div className="text-cream">
          {currentText}
          <span className="inline-block w-1.5 h-4 bg-clay ml-0.5 -mb-0.5 cursor-blink" />
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════
   FEATURE CARD 3 — "Cursor Protocol Scheduler"
   ═══════════════════════════════════════════════ */
function CursorScheduler() {
  const days = ['일', '월', '화', '수', '목', '금', '토'];
  const [activeDays, setActiveDays] = useState([1, 3, 5]);
  const [cursorPos, setCursorPos] = useState({ x: 0, y: 0 });
  const [cursorVisible, setCursorVisible] = useState(false);
  const [pressing, setPressing] = useState(-1);
  const [showSaved, setShowSaved] = useState(false);
  const gridRef = useRef(null);

  useEffect(() => {
    let cancelled = false;
    const sequence = [2, 4, 6];
    let step = 0;

    const runAnimation = async () => {
      while (!cancelled) {
        await sleep(2000);
        if (cancelled) break;
        setCursorVisible(true);
        setCursorPos({ x: -20, y: -20 });
        await sleep(300);

        const dayIndex = sequence[step % sequence.length];
        const targetX = dayIndex * 44 + 22;
        const targetY = 22;

        // Move to target
        setCursorPos({ x: targetX, y: targetY });
        await sleep(600);

        // Press
        setPressing(dayIndex);
        await sleep(200);
        setActiveDays(prev =>
          prev.includes(dayIndex) ? prev.filter(d => d !== dayIndex) : [...prev, dayIndex]
        );
        await sleep(150);
        setPressing(-1);
        await sleep(400);

        // Move to save
        setCursorPos({ x: 140, y: 70 });
        await sleep(500);
        setShowSaved(true);
        await sleep(1200);
        setShowSaved(false);
        setCursorVisible(false);
        step++;
        await sleep(1500);
      }
    };

    runAnimation();
    return () => { cancelled = true; };
  }, []);

  return (
    <div className="bg-cream border border-moss/10 rounded-[2rem] p-8 shadow-sm hover:shadow-md transition-shadow duration-500 flex flex-col h-full">
      <div className="flex items-center gap-2 mb-2">
        <Heart size={18} className="text-moss" />
        <h3 className="font-heading font-bold text-charcoal text-lg tracking-tight">커뮤니티 뿌리 네트워크</h3>
      </div>
      <p className="font-heading text-charcoal/50 text-sm mb-6 leading-relaxed">
        전 세계 나무 수호자 커뮤니티와 함께 주간 산림 세션을 예약하세요.
      </p>

      <div className="relative bg-white rounded-xl border border-moss/10 p-5 flex-1">
        <p className="font-mono text-[10px] text-charcoal/40 tracking-widest mb-3">주간 스케줄</p>
        <div ref={gridRef} className="relative flex gap-2 mb-5">
          {days.map((day, i) => (
            <button
              key={i}
              className={`w-10 h-10 rounded-xl font-heading text-xs font-semibold transition-all duration-300 ${
                activeDays.includes(i)
                  ? 'bg-clay text-cream shadow-sm shadow-clay/30'
                  : 'bg-moss/5 text-moss/50'
              } ${pressing === i ? 'scale-95' : ''}`}
            >
              {day}
            </button>
          ))}
        </div>

        <div className="flex items-center justify-between">
          <span className="font-mono text-[10px] text-charcoal/40">
            주 {activeDays.length}회 세션
          </span>
          <span
            className={`font-heading text-xs font-semibold px-4 py-1.5 rounded-full transition-all duration-300 ${
              showSaved ? 'bg-moss text-cream scale-105' : 'bg-moss/10 text-moss'
            }`}
          >
            {showSaved ? '✓ 저장됨' : '저장'}
          </span>
        </div>

        {/* Animated Cursor */}
        {cursorVisible && (
          <svg
            className="absolute pointer-events-none transition-all duration-500 ease-out"
            style={{ left: cursorPos.x - 6, top: cursorPos.y + 28, zIndex: 50 }}
            width="20"
            height="24"
            viewBox="0 0 20 24"
            fill="none"
          >
            <path
              d="M4 0L4 17L8.5 13L14 21L17 19.5L11.5 11.5L17 10L4 0Z"
              fill="#1A1A1A"
              stroke="#F2F0E9"
              strokeWidth="1.5"
            />
          </svg>
        )}
      </div>
    </div>
  );
}

function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

/* ═══════════════════════════════════════════════
   FEATURES SECTION
   ═══════════════════════════════════════════════ */
function Features() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.feature-card', {
        y: 80,
        opacity: 0,
        duration: 1,
        stagger: 0.15,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 75%',
        },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section id="features" ref={sectionRef} className="relative py-24 md:py-36 px-6 md:px-16 lg:px-24 max-w-7xl mx-auto">
      <div className="mb-16">
        <p className="font-mono text-xs text-clay tracking-widest mb-3">제공 서비스</p>
        <h2 className="font-heading font-bold text-charcoal text-3xl md:text-5xl tracking-tight leading-tight">
          깊은 재연결을 위한<br />
          <span className="font-drama italic text-moss">기능적 도구들.</span>
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="feature-card"><DiagnosticShuffler /></div>
        <div className="feature-card"><TelemetryTypewriter /></div>
        <div className="feature-card"><CursorScheduler /></div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════
   PHILOSOPHY — "The Manifesto"
   ═══════════════════════════════════════════════ */
function Philosophy() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const words = sectionRef.current.querySelectorAll('.phil-word');
      gsap.from(words, {
        y: 40,
        opacity: 0,
        duration: 0.8,
        stagger: 0.08,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 60%',
        },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  const splitIntoWords = (text, className = '') =>
    text.split(' ').map((word, i) => (
      <span key={i} className={`phil-word inline-block mr-[0.3em] ${className}`}>
        {word}
      </span>
    ));

  return (
    <section
      id="philosophy"
      ref={sectionRef}
      className="relative py-32 md:py-48 px-6 md:px-16 lg:px-24 bg-charcoal overflow-hidden"
    >
      {/* Background Texture */}
      <div
        className="absolute inset-0 opacity-[0.07] bg-cover bg-center"
        style={{
                    backgroundImage: `url('https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?w=1920&q=80')`,
        }}
      />

      <div className="relative z-10 max-w-5xl mx-auto">
        <p className="font-mono text-xs text-clay tracking-widest mb-12">우리의 철학</p>

        <div className="mb-12">
          <p className="font-heading text-cream/40 text-xl md:text-2xl leading-relaxed mb-8">
            {splitIntoWords('대부분의 웰니스 브랜드는 합성 보충제, 스크린 기반 명상 앱, 실내 바이오해킹에 집중합니다.')}
          </p>
        </div>

        <div>
          <p className="font-heading text-cream text-2xl md:text-4xl leading-relaxed mb-2">
            {splitIntoWords('우리는 집중합니다:')}
          </p>
          <p className="font-drama italic text-4xl md:text-7xl lg:text-8xl leading-[0.95] text-cream">
            {splitIntoWords('지구에서 가장', 'text-cream/80')}
            <span className="phil-word inline-block mr-[0.3em] text-clay">오래된</span>
            {splitIntoWords('치유법 —')}
          </p>
          <p className="font-drama italic text-4xl md:text-7xl lg:text-8xl leading-[0.95] text-cream mt-2">
            {splitIntoWords('살아있는')}
            <span className="phil-word inline-block mr-[0.3em] text-clay">나무를</span>
            {splitIntoWords('만지는 것.')}
          </p>
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════
   PROTOCOL — "Sticky Stacking Archive"
   ═══════════════════════════════════════════════ */
function RotatingMotif() {
  const svgRef = useRef(null);
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to(svgRef.current, { rotation: 360, duration: 30, repeat: -1, ease: 'none' });
    });
    return () => ctx.revert();
  }, []);

  return (
    <svg ref={svgRef} width="160" height="160" viewBox="0 0 160 160" className="opacity-20">
      {[0, 30, 60, 90, 120, 150].map(angle => (
        <ellipse
          key={angle}
          cx="80" cy="80" rx="70" ry="25"
          fill="none"
          stroke="#CC5833"
          strokeWidth="0.7"
          transform={`rotate(${angle} 80 80)`}
        />
      ))}
    </svg>
  );
}

function ScannerGrid() {
  const lineRef = useRef(null);
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to(lineRef.current, {
        attr: { y1: 160, y2: 160 },
        duration: 3,
        repeat: -1,
        ease: 'power1.inOut',
        yoyo: true,
      });
    });
    return () => ctx.revert();
  }, []);

  const dots = [];
  for (let row = 0; row < 8; row++) {
    for (let col = 0; col < 12; col++) {
      dots.push(
        <circle key={`${row}-${col}`} cx={col * 14 + 7} cy={row * 20 + 10} r="2" fill="#1A1A1A" opacity="0.15" />
      );
    }
  }

  return (
    <svg width="168" height="160" viewBox="0 0 168 160" className="opacity-40">
      {dots}
      <line ref={lineRef} x1="0" y1="0" x2="168" y2="0" stroke="#CC5833" strokeWidth="2" opacity="0.6" />
    </svg>
  );
}

function PulsingWaveform() {
  const pathRef = useRef(null);
  useEffect(() => {
    if (!pathRef.current) return;
    const length = pathRef.current.getTotalLength();
    gsap.set(pathRef.current, { strokeDasharray: length, strokeDashoffset: length });
    const ctx = gsap.context(() => {
      gsap.to(pathRef.current, {
        strokeDashoffset: 0,
        duration: 3,
        repeat: -1,
        ease: 'power1.inOut',
      });
    });
    return () => ctx.revert();
  }, []);

  return (
    <svg width="200" height="80" viewBox="0 0 200 80" className="opacity-30">
      <path
        ref={pathRef}
        d="M0,40 Q10,40 15,40 L20,40 L25,10 L30,70 L35,20 L40,60 L45,40 Q50,40 60,40 Q70,40 75,40 L80,40 L85,5 L90,75 L95,15 L100,65 L105,40 Q110,40 120,40 Q130,40 135,40 L140,40 L145,10 L150,70 L155,20 L160,60 L165,40 Q170,40 200,40"
        fill="none"
        stroke="#CC5833"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

function Protocol() {
  const sectionRef = useRef(null);
  const cardsRef = useRef([]);

  const steps = [
    {
      num: '01',
      title: '진단',
      desc: '자연 결핍도를 평가하고 스트레스 바이오마커를 매핑하며, 생체 리셋에 최적화된 산림 환경을 식별합니다.',
      Visual: RotatingMotif,
    },
    {
      num: '02',
      title: '몰입',
      desc: '엄선된 고대 숲에서의 가이드 산림 테라피 세션. 나무껍질 접촉, 수관 산책, 피톤치드 흡수 프로토콜을 진행합니다.',
      Visual: ScannerGrid,
    },
    {
      num: '03',
      title: '통합',
      desc: '일상 속에 자연 프로토콜을 녹여냅니다. 소량의 산림 시간이 축적되어 지속적인 생체 변화로 이어집니다.',
      Visual: PulsingWaveform,
    },
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {
      cardsRef.current.forEach((card, i) => {
        if (i === 0 || !card) return;
        ScrollTrigger.create({
          trigger: card,
          start: 'top 20%',
          end: 'bottom 20%',
          onEnter: () => {
            const prev = cardsRef.current[i - 1];
            if (prev) {
              gsap.to(prev, {
                scale: 0.92,
                filter: 'blur(12px)',
                opacity: 0.4,
                duration: 0.6,
                ease: 'power2.inOut',
              });
            }
          },
          onLeaveBack: () => {
            const prev = cardsRef.current[i - 1];
            if (prev) {
              gsap.to(prev, {
                scale: 1,
                filter: 'blur(0px)',
                opacity: 1,
                duration: 0.6,
                ease: 'power2.inOut',
              });
            }
          },
        });
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section id="protocol" ref={sectionRef} className="relative py-24 md:py-36 px-6 md:px-16 lg:px-24">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16 md:mb-24">
          <p className="font-mono text-xs text-clay tracking-widest mb-3">프로토콜</p>
          <h2 className="font-heading font-bold text-charcoal text-3xl md:text-5xl tracking-tight">
            생체 복원을 위한<br />
            <span className="font-drama italic text-moss">세 단계의 여정.</span>
          </h2>
        </div>

        <div className="space-y-8">
          {steps.map((step, i) => (
            <div
              key={step.num}
              ref={el => (cardsRef.current[i] = el)}
              className="sticky top-24 bg-cream border border-moss/10 rounded-[2rem] p-8 md:p-12 shadow-sm"
              style={{ zIndex: 10 + i }}
            >
              <div className="flex flex-col md:flex-row md:items-center gap-8 md:gap-16">
                <div className="flex-1">
                  <span className="font-mono text-sm text-clay/60 mb-3 block">{step.num}</span>
                  <h3 className="font-heading font-bold text-2xl md:text-4xl text-charcoal tracking-tight mb-4">
                    {step.title}
                  </h3>
                  <p className="font-heading text-charcoal/50 text-sm md:text-base leading-relaxed max-w-md">
                    {step.desc}
                  </p>
                </div>
                <div className="flex items-center justify-center w-full md:w-auto">
                  <step.Visual />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════
   PRICING / MEMBERSHIP
   ═══════════════════════════════════════════════ */
function Pricing() {
  const sectionRef = useRef(null);

  const tiers = [
    {
      name: '새싹',
      price: '49',
      period: '/월',
      desc: '자연과의 재연결을 시작하는 호기심 많은 탐험가를 위한 플랜.',
      features: ['월 2회 가이드 산림 세션', '생체 기준선 평가', '커뮤니티 접근', '디지털 자연 프로토콜'],
      accent: false,
    },
    {
      name: '숲',
      price: '129',
      period: '/월',
      desc: '깊은 생체 복원을 추구하는 헌신적인 실천가를 위한 플랜.',
      features: ['월 8회 가이드 세션', '주간 생체 데이터 추적', '우선 숲 예약', '1:1 산림 테라피 가이드', '고급 수관 산책'],
      accent: true,
    },
    {
      name: '캐노피',
      price: '349',
      period: '/월',
      desc: '완전한 몰입과 기업 수준의 자연 통합을 원하는 분을 위한 플랜.',
      features: ['무제한 세션', '실시간 생체 대시보드', '비공개 고대 숲 접근', '전담 테라피 팀', '기업 리트릿 기획', '가족 멤버십 포함'],
      accent: false,
    },
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.pricing-card', {
        y: 60,
        opacity: 0,
        duration: 0.9,
        stagger: 0.15,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 70%',
        },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section id="pricing" ref={sectionRef} className="relative py-24 md:py-36 px-6 md:px-16 lg:px-24 bg-charcoal/[0.03]">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16 text-center">
          <p className="font-mono text-xs text-clay tracking-widest mb-3">멤버십</p>
          <h2 className="font-heading font-bold text-charcoal text-3xl md:text-5xl tracking-tight">
            나만의 <span className="font-drama italic text-moss">캐노피를 선택하세요.</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {tiers.map(tier => (
            <div
              key={tier.name}
              className={`pricing-card rounded-[2rem] p-8 md:p-10 flex flex-col transition-all duration-500 ${
                tier.accent
                  ? 'bg-moss text-cream ring-2 ring-clay/30 shadow-xl shadow-moss/20 scale-[1.02]'
                  : 'bg-cream border border-moss/10 text-charcoal'
              }`}
            >
              <p className={`font-mono text-xs tracking-widest uppercase mb-4 ${tier.accent ? 'text-clay' : 'text-clay/60'}`}>
                {tier.name}
              </p>
              <div className="flex items-baseline gap-1 mb-3">
                <span className={`font-heading font-bold text-5xl tracking-tight ${tier.accent ? 'text-cream' : 'text-charcoal'}`}>
                  ${tier.price}
                </span>
                <span className={`font-heading text-sm ${tier.accent ? 'text-cream/50' : 'text-charcoal/40'}`}>
                  {tier.period}
                </span>
              </div>
              <p className={`font-heading text-sm mb-8 leading-relaxed ${tier.accent ? 'text-cream/60' : 'text-charcoal/50'}`}>
                {tier.desc}
              </p>

              <ul className="space-y-3 mb-10 flex-1">
                {tier.features.map(feat => (
                  <li key={feat} className="flex items-start gap-2.5">
                    <ChevronRight size={14} className={`mt-0.5 flex-shrink-0 ${tier.accent ? 'text-clay' : 'text-charcoal/40'}`} />
                    <span className={`font-heading text-sm ${tier.accent ? 'text-cream/80' : 'text-charcoal/60'}`}>{feat}</span>
                  </li>
                ))}
              </ul>

              <MagneticButton accent={tier.accent} className={`w-full justify-center ${!tier.accent ? 'bg-moss/10 text-moss' : ''}`}>
                상담하기 <ArrowRight size={14} />
              </MagneticButton>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════
   FOOTER
   ═══════════════════════════════════════════════ */
function Footer() {
  return (
    <footer className="bg-charcoal rounded-t-[4rem] mt-[-2rem] relative z-10">
      <div className="max-w-7xl mx-auto px-6 md:px-16 lg:px-24 py-16 md:py-24">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-8 mb-16">
          {/* Brand */}
          <div className="md:col-span-1">
            <h3 className="font-heading font-bold text-cream text-xl mb-3">Joytree</h3>
            <p className="font-heading text-cream/40 text-sm leading-relaxed">
              한 번의 포옹으로 인류와 숲을 다시 연결합니다.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <p className="font-mono text-xs text-cream/30 tracking-widest mb-4">탐색</p>
            <ul className="space-y-2.5">
              {[{ label: '서비스', href: 'features' }, { label: '철학', href: 'philosophy' }, { label: '프로토콜', href: 'protocol' }, { label: '멤버십', href: 'pricing' }].map(link => (
                <li key={link.href}>
                  <a href={`#${link.href}`} className="lift-hover inline-block font-heading text-sm text-cream/50 hover:text-cream transition-colors">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <p className="font-mono text-xs text-cream/30 tracking-widest mb-4">자료</p>
            <ul className="space-y-2.5">
              {['연구 자료', '숲 지도', '블로그', '파트너'].map(link => (
                <li key={link}>
                  <a href="#" className="lift-hover inline-block font-heading text-sm text-cream/50 hover:text-cream transition-colors">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <p className="font-mono text-xs text-cream/30 tracking-widest mb-4">법적 고지</p>
            <ul className="space-y-2.5">
              {['개인정보처리방침', '이용약관', '쿠키 정책'].map(link => (
                <li key={link}>
                  <a href="#" className="lift-hover inline-block font-heading text-sm text-cream/50 hover:text-cream transition-colors">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-cream/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="font-heading text-xs text-cream/30">
            © 2026 조이트리. 모든 권리 보유.
          </p>

          {/* 시스템 정상 운영 */}
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-green-400 status-pulse" />
            <span className="font-mono text-xs text-cream/40 tracking-wider">시스템 정상 운영</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

/* ═══════════════════════════════════════════════
   APP ROOT
   ═══════════════════════════════════════════════ */
export default function App() {
  return (
    <div className="relative">
      <Navbar />
      <Hero />
      <Features />
      <Philosophy />
      <Protocol />
      <Pricing />
      <Footer />
    </div>
  );
}