import { Link } from "react-router-dom";
import { useScrollFx } from "../../lib/motion";
import Line from "../fx/Line";
// Local fallback logos
import brosClothingLogo from "../../assets/images/bros_clothing_logo.webp";
import brosProductionLogo from "../../assets/images/bros_production_logo.jpeg";
import brosPrintora from "../../assets/images/Bros_Printora_Logo.webp";

const SERVICE_CARDS = [
  {
    id: "bros-digital-marketing",
    title: "Bros Digital Marketing",
    to: "/digital-marketing",
    fallbackLogo: brosProductionLogo,
  },
  {
    id: "bros-clothings",
    title: "Bros Clothings",
    to: "/clothing",
    fallbackLogo: brosClothingLogo,
  },
  {
    id: "bros-printos",
    title: "Bros Printora",
    to: "/printora",
    fallbackLogo: brosPrintora,
  },
  {
    id: "bros-production",
    title: "Bros Production",
    to: "/production",
    fallbackLogo: brosProductionLogo,
  },
];

export default function OtherServices({ otherServices }) {
  const ref = useScrollFx();
  // Build a map from serviceKey → logo URL from Sanity
  const sanityLogoMap = {};
  if (otherServices && Array.isArray(otherServices)) {
    otherServices.forEach((svc) => {
      if (svc.serviceKey && svc.logo) {
        sanityLogoMap[svc.serviceKey] = svc.logo;
      }
    });
  }

  return (
    <section ref={ref} id="other-services" className="relative bg-cinema-dark py-28 lg:py-36 overflow-hidden">
      <div className="shell">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-14">
          <div>
            <p data-reveal className="section-label mb-6">We Are Bros Companies</p>
            <h2 data-lines className="section-title">
              <Line>Explore <em className="text-gradient-gold">Our</em></Line>
              <Line>Services</Line>
            </h2>
          </div>
          <p data-reveal className="text-cinema-muted max-w-xs">Click any card to know more about that service.</p>
        </div>

        <div data-slide data-zoom className="panels grid sm:grid-cols-2 lg:flex gap-4 lg:h-[30rem]">
          {SERVICE_CARDS.map((card, i) => (
            <Link key={card.id} to={card.to}
              className="panel on-dark group relative h-72 lg:h-full min-w-0 overflow-hidden rounded-2xl bg-black border border-cinema-border hover:border-cinema-gold/60">
              <img src={sanityLogoMap[card.id] || card.fallbackLogo} alt={card.title} loading="lazy"
                className="absolute inset-0 w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-105 transition duration-700" />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/10 to-transparent" />
              <span className="absolute top-5 left-5 font-mono text-xs text-cinema-gold-light">0{i + 1}</span>
              <span className="absolute top-4 right-4 w-10 h-10 grid place-items-center rounded-full border border-white/30 text-white transition-all duration-500 group-hover:bg-cinema-gold group-hover:rotate-45">↗</span>
              <h3 className="absolute bottom-6 left-5 right-5 font-display text-2xl text-cinema-cream">{card.title}</h3>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
