import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useScrollFx } from "../../lib/motion";
import Line from "../fx/Line";
import { dummyData } from "../../lib/dummyData";

const FALLBACK_FAQS = dummyData.faqs;

export default function FAQ({ faqs }) {
  const [openIndex, setOpenIndex] = useState(0);

  // ── Position-based merge for FAQs ────────────────────────────────
  const items = (() => {
    const base = FALLBACK_FAQS.map((item) => ({ ...item }));

    if (faqs && Array.isArray(faqs) && faqs.length > 0) {
      faqs.forEach((sanityFaq, sanityIdx) => {
        const idx = typeof sanityFaq.order === "number" ? sanityFaq.order - 1 : sanityIdx;

        if (idx >= 0 && idx < base.length) {
          base[idx] = {
            ...base[idx],
            ...sanityFaq,
            _id: sanityFaq._id || base[idx]._id,
          };
        } else {
          base.push(sanityFaq);
        }
      });
    }

    return base;
  })();

  const ref = useScrollFx([items.length]);

  const toggle = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section ref={ref} id="faq" className="relative bg-cinema-dark py-28 lg:py-40">
      <div className="shell grid lg:grid-cols-12 gap-14">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-32">
            <p data-reveal className="section-label mb-6">FAQ</p>
            <h2 data-lines className="font-display font-medium text-5xl lg:text-6xl leading-[1.02] text-cinema-cream mb-6">
              <Line>Questions We Get</Line>
              <Line><em className="text-gradient-gold">All The Time</em></Line>
            </h2>
            <p data-reveal className="text-cinema-muted leading-relaxed max-w-sm mb-8">
              Everything you need to know before working with us. Can't find your answer? Just reach out — we're always
              happy to chat.
            </p>
            <p className="text-cinema-muted mb-4">Still have questions? We'd love to hear from you.</p>
            <a href="#contact" className="cinema-btn-solid">Contact Us</a>
          </div>
        </div>

        <div data-stagger className="lg:col-span-7 border-t border-cinema-border">
          {items.map((item, index) => {
            const isOpen = openIndex === index;
            return (
              <div key={item._id || index} className="border-b border-cinema-border">
                <button onClick={() => toggle(index)} aria-expanded={isOpen} aria-controls={`faq-answer-${index}`} id={`faq-question-${index}`}
                  className="group w-full flex items-center gap-5 py-6 text-left">
                  <span className="font-mono text-xs text-cinema-gold w-6">{String(index + 1).padStart(2, "0")}</span>
                  <span className={`flex-1 font-display text-xl md:text-2xl transition-colors group-hover:text-cinema-gold ${isOpen ? "text-cinema-gold" : "text-cinema-cream"}`}>
                    {item.question}
                  </span>
                  <span aria-hidden="true" className={`w-9 h-9 shrink-0 grid place-items-center rounded-full border text-xl transition-all duration-300 ${isOpen ? "rotate-45 bg-cinema-gold border-cinema-gold text-cinema-black" : "border-cinema-border text-cinema-muted"}`}>+</span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div id={`faq-answer-${index}`} role="region" aria-labelledby={`faq-question-${index}`}
                      initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }} className="overflow-hidden">
                      <p className="pl-11 pr-12 pb-7 text-cinema-muted leading-relaxed">{item.answer}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
