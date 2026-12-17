import { useEffect, useRef, useState } from "react";
import { dummyData } from "../../lib/dummyData";
import { gsap, reducedMotion, useScrollFx } from "../../lib/motion";
import Line from "../fx/Line";

const MANIFESTO =
  "Bros Companies is a creative collective bringing together production, digital marketing, clothing, and print solutions under one vision. We build brands, create experiences, and help businesses connect with their audience through creativity, strategy, and execution.";

const ADVANTAGES = [
  ["Guaranteed Results", "Data-driven, goal-focused strategies designed to produce real, tangible outcomes."],
  ["End-to-End Service", "From concept to delivery — we handle every creative and strategic touchpoint."],
  ["Sustainability First", "Long-term partnerships built on trust, transparency, and consistent excellence."],
  ["Professional Service", "Clients satisfaction is our benchmark — both online and offline."],
];

const FALLBACK_STATS = dummyData.about.stats;

const normalizeStats = (stats) =>
  FALLBACK_STATS.map((fallback, i) => {
    const stat = Array.isArray(stats) ? stats[i] : null;
    const numericValue = Number.parseInt(String(stat?.value ?? ""), 10);

    return !stat?.value || !Number.isFinite(numericValue) || numericValue <= 0
      ? fallback
      : stat;
  });

function CountUp({ value }) {
  const [displayed, setDisplayed] = useState(value);
  const ref = useRef(null);

  useEffect(() => {
    const match = String(value).match(/^(\d+)(.*)$/);
    if (!match) return;

    const target = Number(match[1]);
    const suffix = match[2];
    setDisplayed(`0${suffix}`);

    if (reducedMotion() || typeof IntersectionObserver === "undefined") {
      setDisplayed(value);
      return;
    }

    let frame;
    const observer = new IntersectionObserver((entries) => {
      if (!entries[0]?.isIntersecting) return;
      observer.disconnect();

      const startedAt = performance.now();
      const duration = 1800;
      const tick = (now) => {
        const progress = Math.min((now - startedAt) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        setDisplayed(`${Math.round(target * eased)}${suffix}`);
        if (progress < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    }, { threshold: 0.35 });

    observer.observe(ref.current);
    return () => {
      observer.disconnect();
      if (frame) cancelAnimationFrame(frame);
    };
  }, [value]);

  return <dd ref={ref} className="font-display text-7xl md:text-8xl text-gradient-gold">{displayed}</dd>;
}

export default function About({ data }) {
  const founderImage = data?.founderImage || dummyData.about.founderImage;
  const subtitle = data?.subtitle || "Storytellers. Strategists. Creators.";
  const founderBio =
    data?.founderBio ||
    "With a vision to bridge creativity and commerce, Lakshith built Bros Companies to be a one-stop destination for brands seeking authentic storytelling and measurable results.";
  const stats = normalizeStats(data?.stats);
  const ref = useScrollFx([stats.length]);
  const founderName = "Lakshith Anand";
  const founderRole = "Founder & CEO";

  // Manifesto lights up word by word as it is read
  useEffect(() => {
    if (reducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.fromTo("[data-word]", { opacity: 0.14 }, {
        opacity: 1, stagger: 0.1, ease: "none",
        scrollTrigger: { trigger: "[data-manifesto]", start: "top 80%", end: "bottom 45%", scrub: true },
      });
    }, ref);
    return () => ctx.revert();
  }, [ref]);

  return (
    <section ref={ref} id="about" className="relative bg-cinema-black py-28 lg:py-44 overflow-hidden">
      <div className="shell relative">
        <div data-reveal className="flex items-center gap-3 mb-8">
          <div className="gold-line" />
          <span className="section-label">About Us</span>
        </div>
        <h2 data-lines className="section-title mb-4">
          <Line>We Are <em className="text-gradient-gold">Bros Companies</em></Line>
        </h2>
        <p data-reveal className="font-display italic text-xl text-cinema-gold mb-16">{subtitle}</p>

        <p data-manifesto className="font-display text-3xl md:text-5xl leading-[1.25] text-cinema-cream max-w-5xl lg:ml-auto mb-28">
          {MANIFESTO.split(" ").map((w, i) => (<span key={i} data-word>{w} </span>))}
        </p>

        <div className="grid lg:grid-cols-12 gap-16 lg:gap-12 mb-28">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <div data-mask className="relative aspect-[4/5] overflow-hidden rounded-t-[999px] bg-cinema-card">
                <img src={founderImage} alt={founderName} loading="lazy" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent" />
                <div className="on-dark absolute bottom-6 left-6">
                  <p className="font-display text-2xl text-cinema-cream">{founderName}</p>
                  <p className="section-label mt-1">{founderRole}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 lg:col-start-7">
            <div data-reveal className="mb-12">
              <p className="section-label mb-4">Our Vision</p>
              <p className="-indent-[0.42em] pl-[0.42em] font-display text-3xl italic text-cinema-cream leading-snug">
                &ldquo;To become a leading creative powerhouse that transforms brands into unforgettable experiences.&rdquo;
              </p>
            </div>
            <div data-reveal className="mb-12">
              <p className="section-label mb-4">Our Mission</p>
              <p className="text-cinema-muted text-lg leading-relaxed">{founderBio}</p>
            </div>
            <p className="section-label mb-2">Our Advantages</p>
            <ul data-stagger>
              {ADVANTAGES.map(([title, desc], i) => (
                <li key={title} className="group flex gap-6 border-b border-cinema-border py-6">
                  <span className="font-mono text-xs text-cinema-gold pt-2">0{i + 1}</span>
                  <div className="transition-transform duration-500 group-hover:translate-x-2">
                    <h3 className="font-display text-2xl text-cinema-cream mb-1">{title}</h3>
                    <p className="text-cinema-muted text-sm leading-relaxed">{desc}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <dl data-stagger className="grid grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-12 border-t border-cinema-border pt-12">
          {stats.map((stat, i) => (
            <div key={stat.label || i} className="flex flex-col-reverse">
              <dt className="section-label !text-cinema-muted mt-2">{stat.label}</dt>
              <CountUp value={stat.value} />
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
