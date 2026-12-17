import { Link } from "react-router-dom";
import { gsap, reducedMotion, useScrollFx } from "../../lib/motion";
import Line from "../fx/Line";
import { dummyData } from "../../lib/dummyData";

const FALLBACK_TEAM = dummyData.team;

export default function Team({ team }) {
  const key = (name) => name?.trim().toLowerCase();
  const members = Array.isArray(team) && team.length
    ? team.map((person) => {
        const local = FALLBACK_TEAM.find((m) => key(m.name) === key(person.name));
        return { ...local, ...person, photo: person.photo || local?.photo };
      })
    : FALLBACK_TEAM;

  const ref = useScrollFx([members.length]);
  const open = (url) => url && window.open(url, "_blank", "noopener,noreferrer");

  // Cards lean toward the cursor
  const tilt = (e) => {
    if (e.pointerType !== "mouse" || reducedMotion()) return;
    const r = e.currentTarget.getBoundingClientRect();
    gsap.to(e.currentTarget.firstChild, {
      rotateY: ((e.clientX - r.left) / r.width - 0.5) * 12,
      rotateX: -((e.clientY - r.top) / r.height - 0.5) * 12,
      duration: 0.4, transformPerspective: 800,
    });
  };
  const reset = (e) => gsap.to(e.currentTarget.firstChild, { rotateX: 0, rotateY: 0, duration: 0.7 });

  return (
    <section ref={ref} id="team" className="relative bg-cinema-black py-28 lg:py-44 overflow-hidden">
      <div className="shell">
        <div className="text-center mb-20">
          <p data-reveal className="section-label mb-6">Our Team</p>
          <h2 data-lines className="section-title mb-6">
            <Line>Meet The <em className="text-gradient-gold">Creative Minds</em></Line>
            <Line>Behind Bros</Line>
          </h2>
          <p data-reveal className="text-cinema-muted leading-relaxed max-w-2xl mx-auto">
            A talented team of storytellers, designers, and strategists dedicated to bringing your vision to life with
            innovation and passion.
          </p>
        </div>

        <div data-zoom className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 lg:pb-12">
          {members.map((member, i) => (
            <div key={member._id || i} data-reveal role="link" tabIndex={0} aria-label={`${member.name}, ${member.role}`}
              onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(member.instagramUrl); } }}
              className={`group cursor-pointer ${i % 2 ? "translate-y-6 lg:translate-y-12" : ""}`}>
              <div onPointerMove={tilt} onPointerLeave={reset} onClick={() => open(member.instagramUrl)}>
                <div className="on-dark relative aspect-[3/4] overflow-hidden rounded-2xl bg-cinema-card border border-cinema-border group-hover:border-cinema-gold/60 transition-colors">
                  {!member.photo && (
                    <span className="absolute inset-0 grid place-items-center font-display text-5xl text-cinema-muted">
                      {member.name?.split(" ").map((w) => w[0]).slice(0, 2).join("")}
                    </span>
                  )}
                  {member.photo && (
                    <img src={member.photo} alt={member.name} loading="lazy"
                      className="w-full h-full object-cover md:grayscale group-hover:grayscale-0 group-hover:scale-110 transition duration-700" />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/10 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-4 md:p-5">
                    <h3 className="font-display text-lg md:text-xl text-cinema-cream uppercase">{member.name}</h3>
                    <p className="font-mono text-xs md:text-xs uppercase tracking-wider text-cinema-gold-light mt-1">{member.role}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div data-reveal className="mt-24 text-center">
          <p className="text-cinema-muted mb-6">Want to collaborate with our talented team?</p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a href="#contact" className="cinema-btn-solid">Get In Touch</a>
            <Link to="/careers" className="cinema-btn">Join Our Team</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
