import { useState, useEffect, useRef } from "react";
import bannerHero from "@/assets/banner-hero.jpeg";
import logo from "@/assets/logo.jpeg";
import realmFrost from "@/assets/realm-frost.jpeg";
import realmPhoenix from "@/assets/realm-phoenix.jpeg";
import realmDesert from "@/assets/realm-desert.jpeg";
import realmLightning from "@/assets/realm-lightning.jpeg";
import realmScholar from "@/assets/realm-scholar.jpeg";
import realmAlliance from "@/assets/realm-alliance.jpeg";

const useReveal = () => {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setVisible(true); },
      { threshold: 0.15 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return { ref, visible };
};

const Reveal = ({ children, delay = 0, className = "" }: { children: React.ReactNode; delay?: number; className?: string }) => {
  const { ref, visible } = useReveal();
  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(40px)",
        transition: `all 0.8s ease-out ${delay}s`,
      }}
    >
      {children}
    </div>
  );
};

const Index = () => {
  const [copied, setCopied] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 100);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const copyCA = () => {
    navigator.clipboard.writeText("CONTRACT_ADDRESS_HERE");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const BUY_LINK = "https://pippinus.xyz";
  const TG_LINK = "https://x.com/PippinusMaximus";
  const X_LINK = "https://x.com/PippinusMaximus";

  return (
    <div className="min-h-screen font-body">
      {/* NAV */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? "bg-background/95 backdrop-blur-md border-b border-border" : "bg-background/50 backdrop-blur-sm"}`}>
        <div className="container mx-auto px-6 py-4 flex items-center justify-between">
          <a href="#" className="font-display text-xl font-bold text-primary tracking-wider">PIPPINUS</a>
          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-8">
            {["About", "Realms", "Tokenomics", "Roadmap", "Legion"].map((item) => (
              <a key={item} href={`#${item.toLowerCase()}`} className="text-sm uppercase tracking-widest text-foreground/70 hover:text-primary transition-colors">
                {item}
              </a>
            ))}
            <a href={BUY_LINK} target="_blank" rel="noopener" className="px-4 py-2 bg-primary text-primary-foreground font-bold text-sm uppercase tracking-wider hover:bg-gold-glow transition-colors">
              BUY $PIPPINUS
            </a>
          </div>
          {/* Hamburger */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden flex flex-col gap-1.5 p-2"
            aria-label="Toggle menu"
          >
            <span className={`block w-6 h-0.5 bg-primary transition-all duration-300 ${menuOpen ? "rotate-45 translate-y-2" : ""}`} />
            <span className={`block w-6 h-0.5 bg-primary transition-all duration-300 ${menuOpen ? "opacity-0" : ""}`} />
            <span className={`block w-6 h-0.5 bg-primary transition-all duration-300 ${menuOpen ? "-rotate-45 -translate-y-2" : ""}`} />
          </button>
        </div>
        {/* Mobile menu */}
        <div className={`md:hidden overflow-hidden transition-all duration-300 ${menuOpen ? "max-h-96 border-t border-border" : "max-h-0"}`}>
          <div className="container mx-auto px-6 py-4 flex flex-col gap-4 bg-background/95 backdrop-blur-md">
            {["About", "Realms", "Tokenomics", "Roadmap", "Legion"].map((item) => (
              <a key={item} href={`#${item.toLowerCase()}`} onClick={() => setMenuOpen(false)} className="text-sm uppercase tracking-widest text-foreground/70 hover:text-primary transition-colors">
                {item}
              </a>
            ))}
            <a href={BUY_LINK} target="_blank" rel="noopener" className="px-4 py-2 bg-primary text-primary-foreground font-bold text-sm uppercase tracking-wider hover:bg-gold-glow transition-colors text-center">
              BUY $PIPPINUS
            </a>
          </div>
        </div>
      </nav>

      {/* FLOATING BUY */}
      <a
        href={BUY_LINK}
        target="_blank"
        rel="noopener"
        className={`fixed bottom-6 right-6 z-50 px-6 py-3 bg-primary text-primary-foreground font-bold text-sm rounded-full shadow-lg animate-float-pulse transition-all duration-300 ${scrolled ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4 pointer-events-none"}`}
      >
        🚀 BUY NOW
      </a>

      {/* HERO */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img src={bannerHero} alt="PIPPINUS emperor battlefield" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/30 to-background" />
        </div>
        <div className="relative z-10 text-center px-4">
          <div className="w-32 h-32 mx-auto mb-8 rounded-full border-4 border-primary overflow-hidden animate-glow-pulse">
            <img src={logo} alt="PIPPINUS" className="w-full h-full object-cover" />
          </div>
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary/30 bg-background/40 backdrop-blur-sm mb-6">
            <span className="w-2 h-2 rounded-full animate-live-dot" style={{ backgroundColor: "hsl(120 60% 50%)" }} />
            <span className="text-xs uppercase tracking-widest text-primary font-semibold">Live on Solana</span>
          </div>
          <h1 className="font-display mb-4">
            <span className="block text-6xl md:text-8xl lg:text-9xl font-black text-foreground tracking-wider">PIPPINUS</span>
            <span className="block text-5xl md:text-7xl lg:text-8xl font-black text-primary tracking-wider">MAXIMUS</span>
          </h1>
          <div className="w-20 h-1 bg-primary mx-auto mb-6" />
          <p className="text-sm md:text-base uppercase tracking-[0.3em] text-foreground/60 mb-10">
            Emperor of the Blockchain · Ruler of Eight Realms
          </p>
          <div className="flex flex-wrap justify-center gap-3 mb-16">
            <a href={BUY_LINK} target="_blank" rel="noopener" className="px-6 py-3 bg-primary text-primary-foreground font-bold text-sm md:text-base uppercase tracking-wider hover:bg-gold-glow transition-all hover:shadow-[0_0_30px_hsl(45_100%_50%/0.4)]">
              🚀 Buy Now
            </a>
            <a href={X_LINK} target="_blank" rel="noopener" className="px-6 py-3 border-2 border-foreground/30 text-foreground font-bold text-sm md:text-base uppercase tracking-wider hover:border-primary hover:text-primary transition-all">
              𝕏 Twitter
            </a>
            <a href={TG_LINK} target="_blank" rel="noopener" className="px-6 py-3 border-2 border-foreground/30 text-foreground font-bold text-sm md:text-base uppercase tracking-wider hover:border-primary hover:text-primary transition-all">
              💬 Telegram
            </a>
          </div>
        </div>
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2">
          <div className="w-6 h-10 rounded-full border-2 border-foreground/30 flex justify-center pt-2">
            <div className="w-1 h-3 bg-primary rounded-full animate-scroll-bounce" />
          </div>
        </div>
      </section>

      {/* MARQUEE */}
      <div className="bg-primary py-3 overflow-hidden">
        <div className="animate-marquee flex whitespace-nowrap">
          {[...Array(2)].map((_, i) => (
            <div key={i} className="flex gap-8 px-4">
              <span className="text-primary-foreground font-bold text-sm uppercase tracking-wider">PIPPINUS IS INEVITABLE</span>
              <span className="text-primary-foreground font-bold text-sm uppercase tracking-wider">👑 EMPEROR OF THE CHAIN</span>
              <span className="text-primary-foreground font-bold text-sm uppercase tracking-wider">ZERO TAX · NO BS</span>
              <span className="text-primary-foreground font-bold text-sm uppercase tracking-wider">⚔️ 8 REALMS CONQUERED</span>
              <span className="text-primary-foreground font-bold text-sm uppercase tracking-wider">BUILT DIFFERENT</span>
              <span className="text-primary-foreground font-bold text-sm uppercase tracking-wider">💀 THE EMPEROR NEVER SLEEPS</span>
              <span className="text-primary-foreground font-bold text-sm uppercase tracking-wider">YOUR FAVORITE TOKEN'S FAVORITE TOKEN</span>
            </div>
          ))}
        </div>
      </div>

      {/* CONTRACT ADDRESS */}
      <div className="bg-secondary py-4">
        <div className="container mx-auto px-6 text-center">
          <p className="font-display text-lg md:text-xl font-bold text-primary tracking-wider">
            $PIPPINUS CA : <span className="text-foreground/60">coming soon</span>
          </p>
        </div>
      </div>

      <section className="py-24 relative">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <Reveal>
              <div className="relative">
                <div className="absolute -inset-4 bg-primary/10 rounded-lg blur-xl" />
                <img src={logo} alt="PIPPINUS on the Throne" className="relative w-full rounded-lg" />
              </div>
            </Reveal>
            <Reveal delay={0.2}>
              <div className="space-y-6">
                <span className="text-xs uppercase tracking-widest text-primary font-semibold">The Legend</span>
                <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground">The Emperor Who Conquered Everything</h2>
                <p className="text-foreground/70 text-lg leading-relaxed">Born on Solana. Forged by blockchain. Crowned by degenerates who saw greatness first.</p>
                <p className="text-foreground/70 text-lg leading-relaxed">Pippinus conquered <span className="text-primary font-bold">eight kingdoms</span> before its first candle even closed. Early holders already knew.</p>
                <p className="text-foreground/70 text-lg leading-relaxed">No taxes. No team tokens. No bullshit. Just <span className="text-primary font-bold">pure memetic supremacy</span>.</p>
                <div className="flex flex-wrap gap-4 pt-2">
                  <div className="flex items-center gap-2 px-4 py-2 bg-secondary rounded-lg"><span>⚡</span><span className="text-sm font-semibold text-foreground">0% Tax</span></div>
                  <div className="flex items-center gap-2 px-4 py-2 bg-secondary rounded-lg"><span>🔒</span><span className="text-sm font-semibold text-foreground">LP Locked</span></div>
                  <div className="flex items-center gap-2 px-4 py-2 bg-secondary rounded-lg"><span>✅</span><span className="text-sm font-semibold text-foreground">Renounced</span></div>
                </div>
                <a href={BUY_LINK} target="_blank" rel="noopener" className="inline-block mt-4 px-8 py-4 bg-primary text-primary-foreground font-bold text-lg uppercase tracking-wider hover:bg-gold-glow transition-all">
                  ⚡ Join the Empire
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="py-24 bg-secondary/30">
        <div className="container mx-auto px-6 text-center">
          <Reveal>
            <span className="text-xs uppercase tracking-widest text-primary font-semibold">Why PIPPINUS?</span>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mt-4 mb-4">A Unique Unicorn Emperor</h2>
            <p className="text-foreground/60 text-lg max-w-2xl mx-auto mb-16">While other tokens promise "utility" and deliver PowerPoint slides, PIPPINUS conquered 8 kingdoms before breakfast.</p>
          </Reveal>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: "🧠", title: "1000x Based", desc: "More based than your entire portfolio combined. The emperor doesn't follow trends — trends follow him." },
              { icon: "💀", title: "Unstoppable", desc: "PIPPINUS gets stronger every day. Diamond-forged, community-powered, absolutely unstoppable." },
              { icon: "👑", title: "Pure Supremacy", desc: "No tax, no team tokens, no bullshit. Pure memetic supremacy. The unicorn emperor reigns supreme." },
            ].map((item, i) => (
              <Reveal key={item.title} delay={i * 0.1}>
                <div className="p-8 bg-card border border-border rounded-xl hover:border-primary/50 transition-all group">
                  <div className="text-4xl mb-4">{item.icon}</div>
                  <h3 className="font-display text-xl font-bold text-foreground mb-3">{item.title}</h3>
                  <p className="text-foreground/60">{item.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA BREAK 1 */}
      <section className="relative py-32 overflow-hidden">
        <div className="absolute inset-0">
          <img src={realmLightning} alt="PIPPINUS lightning" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-background/70" />
        </div>
        <Reveal className="relative z-10 text-center px-4">
          <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-4">You're Still Not In?</h2>
          <p className="text-foreground/60 text-lg mb-8 max-w-lg mx-auto">While you're reading, others are accumulating. The emperor rewards the bold.</p>
          <a href={BUY_LINK} target="_blank" rel="noopener" className="inline-block px-10 py-4 bg-primary text-primary-foreground font-bold text-lg uppercase tracking-wider hover:bg-gold-glow transition-all">
            🚀 APE IN NOW
          </a>
        </Reveal>
      </section>

      {/* REALMS */}
      <section id="realms" className="py-24">
        <div className="container mx-auto px-6 text-center">
          <Reveal>
            <span className="text-xs uppercase tracking-widest text-primary font-semibold">Eight Realms</span>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mt-4 mb-4">Domains of Power</h2>
            <p className="text-foreground/60 text-lg max-w-2xl mx-auto mb-16">Each realm conquered. Each territory claimed. Hover to explore the emperor's dominion.</p>
          </Reveal>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { img: logo, icon: "👑", title: "The Golden Throne", desc: "Where the emperor reigns eternal." },
              { img: realmPhoenix, icon: "🔥", title: "The Phoenix Rider", desc: "Rising on wings of glory. Eternal." },
              { img: realmFrost, icon: "❄️", title: "The Frost Conqueror", desc: "Even frozen giants bow." },
              { img: realmDesert, icon: "🏛️", title: "The Desert Ruins", desc: "Ancient civilizations kneel." },
              { img: realmLightning, icon: "⚡", title: "The Lightning God", desc: "Ancient ruins tremble with power." },
              { img: realmScholar, icon: "📚", title: "The Scholar Emperor", desc: "Knowledge is power." },
              { img: realmAlliance, icon: "🤝", title: "The Grand Alliance", desc: "United with legendary warriors." },
              { img: bannerHero, icon: "🌋", title: "The Volcanic Forge", desc: "Forged in molten fire." },
            ].map((realm, i) => (
              <Reveal key={realm.title} delay={i * 0.05}>
                <div className="relative group rounded-xl overflow-hidden aspect-square cursor-pointer">
                  <img src={realm.img} alt={realm.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-background via-background/30 to-transparent opacity-60 group-hover:opacity-90 transition-opacity duration-300" />
                  <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                    <span className="text-2xl">{realm.icon}</span>
                    <h3 className="font-display text-sm md:text-base font-bold text-foreground mt-1">{realm.title}</h3>
                    <p className="text-foreground/60 text-xs md:text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300">{realm.desc}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA BREAK 2 */}
      <section className="relative py-32 overflow-hidden">
        <div className="absolute inset-0">
          <img src={realmPhoenix} alt="PIPPINUS phoenix" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-background/70" />
        </div>
        <Reveal className="relative z-10 text-center px-4">
          <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-4">To The Moon. Literally.</h2>
          <p className="text-foreground/60 text-lg mb-8 max-w-lg mx-auto">Zero tax. LP locked. Contract renounced. The smoothest ride to the moon.</p>
          <a href={BUY_LINK} target="_blank" rel="noopener" className="inline-block px-10 py-4 bg-primary text-primary-foreground font-bold text-lg uppercase tracking-wider hover:bg-gold-glow transition-all">
            👑 CLAIM YOUR THRONE
          </a>
        </Reveal>
      </section>

      {/* TOKENOMICS */}
      <section id="tokenomics" className="py-24 bg-secondary/30">
        <div className="container mx-auto px-6 text-center">
          <Reveal>
            <span className="text-xs uppercase tracking-widest text-primary font-semibold">Power Stats</span>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mt-4 mb-4">Emperor's Power Level: MAX</h2>
            <p className="text-foreground/60 text-lg max-w-2xl mx-auto mb-16">Every warrior has stats. PIPPINUS maxed them all.</p>
          </Reveal>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { emoji: "⚔️", val: "1,000,000,000", desc: "Total Supply — Fixed forever." },
              { emoji: "🛡️", val: "LOCKED", desc: "LP locked forever. Secure." },
              { emoji: "⚡", val: "0% TAX", desc: "No fees. Pure speed. Pure power." },
              { emoji: "🍀", val: "RENOUNCED", desc: "No backdoors. No admin keys." },
            ].map((stat, i) => (
              <Reveal key={stat.val} delay={i * 0.1}>
                <div className="p-6 bg-card border border-border rounded-xl text-center hover:border-primary/50 transition-all">
                  <span className="text-3xl">{stat.emoji}</span>
                  <h3 className="font-display text-xl font-bold text-primary mt-3">{stat.val}</h3>
                  <p className="text-foreground/60 text-sm mt-2">{stat.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ROADMAP */}
      <section id="roadmap" className="py-24 relative overflow-hidden">
        <div className="absolute inset-0">
          <img src={realmDesert} alt="" className="w-full h-full object-cover opacity-20" />
          <div className="absolute inset-0 bg-background/80" />
        </div>
        <div className="container mx-auto px-6 text-center relative z-10">
          <Reveal>
            <span className="text-xs uppercase tracking-widest text-primary font-semibold">Conquest Plan</span>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mt-4 mb-4">The Path to Dominion</h2>
            <p className="text-foreground/60 text-lg max-w-2xl mx-auto mb-16">Four phases. One destiny. PIPPINUS only moves forward.</p>
          </Reveal>
          <div className="grid md:grid-cols-4 gap-6">
            {[
              { emoji: "👑", phase: "Phase I — Awakening", title: "Launch Day", desc: "Launch. Website. Community. From zero to 'this is real.'", active: true },
              { emoji: "⚔️", phase: "Phase II — Conquest", title: "Empire Strikes", desc: "DEX listings. CG & CMC. CT raids. KOL alliances." },
              { emoji: "🤖", phase: "Phase III — Domination", title: "Full Send", desc: "Trading bot. Staking. NFTs. DAO governance." },
              { emoji: "⚡", phase: "Phase IV — Transcendence", title: "God Mode", desc: "CEX listings. Cross-chain. Full transcendence." },
            ].map((phase, i) => (
              <Reveal key={phase.phase} delay={i * 0.1}>
                <div className={`p-6 rounded-xl border transition-all ${phase.active ? "bg-primary/10 border-primary" : "bg-card border-border hover:border-primary/50"}`}>
                  <span className="text-3xl">{phase.emoji}</span>
                  <div className="text-xs uppercase tracking-widest text-primary font-semibold mt-3">{phase.phase}</div>
                  <h3 className="font-display text-lg font-bold text-foreground mt-2">{phase.title}</h3>
                  <p className="text-foreground/60 text-sm mt-2">{phase.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* COMMUNITY */}
      <section id="legion" className="py-24">
        <div className="container mx-auto px-6 text-center">
          <Reveal>
            <span className="text-xs uppercase tracking-widest text-primary font-semibold">Legion</span>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mt-4 mb-4">Join the Empire</h2>
            <p className="text-foreground/60 text-lg max-w-2xl mx-auto mb-16">The gates are open. Enter, or be conquered.</p>
          </Reveal>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { icon: "💬", title: "Telegram", desc: "Inner circle. Alpha daily.", link: TG_LINK },
              { icon: "𝕏", title: "Twitter / X", desc: "Emperor speaks. Join the legion.", link: X_LINK },
              { icon: "🌐", title: "Website", desc: "The official domain.", link: "https://pippinus.xyz" },
              { icon: "🚀", title: "Buy Now", desc: "Ape in. Emperor rewards the bold.", link: BUY_LINK },
            ].map((comm, i) => (
              <Reveal key={comm.title} delay={i * 0.1}>
                <a href={comm.link} target="_blank" rel="noopener" className="block p-6 bg-card border border-border rounded-xl hover:border-primary/50 hover:-translate-y-1 transition-all group">
                  <span className="text-3xl">{comm.icon}</span>
                  <h3 className="font-display text-lg font-bold text-foreground mt-3 group-hover:text-primary transition-colors">{comm.title}</h3>
                  <p className="text-foreground/60 text-sm mt-2">{comm.desc}</p>
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="py-8 border-t border-border text-center">
        <p className="text-foreground/40 text-sm">© 2026 PIPPINUS MAXIMUS. All rights reserved. Not financial advice.</p>
      </footer>

      {/* TOAST */}
      {copied && (
        <div className="fixed bottom-20 left-1/2 -translate-x-1/2 px-6 py-3 bg-primary text-primary-foreground font-bold rounded-lg shadow-lg z-50">
          ✅ Copied!
        </div>
      )}
    </div>
  );
};

export default Index;
