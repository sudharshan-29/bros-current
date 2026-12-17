import { useCallback, useEffect, useRef, useState } from "react";
import { FaPlay } from "react-icons/fa";
import { dummyData } from "../../lib/dummyData";
import { gsap, reducedMotion, useScrollFx } from "../../lib/motion";
import Line from "../fx/Line";
import VideoModal from "../ui/VideoModal";

// Note: `productions` prop items use `link` field.
// App.jsx mapProduction() aliases Sanity's `videoUrl` → `link` automatically.


// Position-matched fallback thumbnails — used when Sanity item has no thumbnail uploaded
const FALLBACK_THUMBNAILS = dummyData.productions.map((p) => p.thumbnail);

const FALLBACK_PRODUCTIONS = dummyData.productions;

export default function Production({ productions }) {
  const [lightboxItem, setLightboxItem] = useState(null);
  const close = useCallback(() => setLightboxItem(null), []);

  // ── Position-based merge for Productions ─────────────────────────
  const displayProductions = (() => {
    const base = FALLBACK_PRODUCTIONS.map((p) => ({ ...p }));

    if (productions && Array.isArray(productions) && productions.length > 0) {
      productions.forEach((sanityProd, sanityIdx) => {
        const idx = typeof sanityProd.order === "number" ? sanityProd.order - 1 : sanityIdx;

        if (idx >= 0 && idx < base.length) {
          base[idx] = {
            ...base[idx],
            ...sanityProd,
            _id: sanityProd._id || base[idx]._id,
            thumbnail: sanityProd.thumbnail || base[idx].thumbnail,
          };
        } else {
          base.push({
            ...sanityProd,
            thumbnail: sanityProd.thumbnail || FALLBACK_THUMBNAILS[sanityIdx] || FALLBACK_THUMBNAILS[0],
          });
        }
      });
    }

    return base;
  })();

  const ref = useScrollFx([displayProductions.length]);
  const track = useRef(null);

  // Desktop: vertical scroll drives the reel sideways
  useEffect(() => {
    if (reducedMotion()) return;
    const mm = gsap.matchMedia();
    mm.add("(min-width: 1024px) and (min-height: 640px)", () => {
      const el = track.current;
      const distance = () => Math.max(0, el.scrollWidth - el.parentElement.clientWidth);
      if (!distance()) return;
      gsap.to(el, {
        x: () => -distance(), ease: "none",
        scrollTrigger: { trigger: ref.current, start: "top top", end: () => `+=${distance()}`, pin: true, scrub: 0.6, invalidateOnRefresh: true, refreshPriority: 1 },
      });
    });
    return () => mm.revert();
  }, [displayProductions.length, ref]);

  return (
    <div>
      <section ref={ref} id="production" className="relative bg-cinema-dark py-24 lg:py-16 lg:min-h-screen flex flex-col justify-center overflow-hidden">
        <div className="shell w-full">
          <p data-reveal className="section-label mb-5">Production</p>
          <div className="grid lg:grid-cols-2 gap-6 mb-10">
            <h2 data-lines className="section-title">
              <Line>Our <em className="text-gradient-gold">Cinematic</em> Work</Line>
            </h2>
            <p data-reveal className="text-cinema-muted leading-relaxed self-end max-w-md lg:ml-auto">
              From short films to viral ad campaigns — every project is a testament to our commitment to cinematic
              excellence and storytelling craft.
            </p>
          </div>
        </div>

        <div className="shell w-full">
          <Sprockets />
          <div ref={track} data-slide data-zoom className="flex flex-col lg:flex-row gap-6 py-6 lg:w-max">
            {displayProductions.map((item, i) => (
              <ProductionCard key={item._id} item={item} index={i} onExpand={() => setLightboxItem(item)} />
            ))}
          </div>
          <Sprockets />
        </div>
      </section>
      <VideoModal item={lightboxItem} onClose={close} />
    </div>
  );
}

const Sprockets = () => (
  <div aria-hidden="true" className="hidden lg:block h-3 opacity-60 bg-[repeating-linear-gradient(90deg,rgb(var(--line))_0_16px,transparent_16px_32px)]" />
);

function ProductionCard({ item, index, onExpand }) {
  return (
    <button type="button" onClick={onExpand}
      className="group relative text-left lg:w-[34rem] lg:shrink-0 overflow-hidden rounded-2xl border border-cinema-border bg-cinema-card hover:border-cinema-gold/60 transition-colors">
      <div className="relative aspect-video overflow-hidden">
        {item.thumbnail && (
          <img src={item.thumbnail} alt={item.title} loading="lazy" className="w-full h-full object-cover transition duration-700 group-hover:scale-110" />
        )}
        <span className="absolute inset-0 grid place-items-center bg-black/10 group-hover:bg-black/40 transition-colors">
          <span data-magnetic className="w-16 h-16 grid place-items-center rounded-full bg-white/10 backdrop-blur border border-white/40 text-white transition-[scale,background-color] duration-500 group-hover:scale-110 group-hover:bg-cinema-gold">
            <FaPlay size={14} />
          </span>
        </span>
      </div>
      <div className="p-6">
        <div className="flex items-center justify-between mb-3">
          <span className="section-label">{item.category}</span>
          <span className="font-mono text-xs text-cinema-muted">{String(index + 1).padStart(2, "0")}</span>
        </div>
        <h3 className="font-display text-2xl text-cinema-cream mb-2">{item.title}</h3>
        <p className="text-cinema-muted text-sm leading-relaxed line-clamp-2">{item.description}</p>
        {item.tags && (
          <div className="flex flex-wrap gap-2 mt-4">
            {item.tags.map((tag) => (
              <span key={tag} className="font-mono text-xs text-cinema-muted border border-cinema-border rounded-full px-3 py-1">{tag}</span>
            ))}
          </div>
        )}
      </div>
    </button>
  );
}
