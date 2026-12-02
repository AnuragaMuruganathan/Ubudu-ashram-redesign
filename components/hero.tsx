import LocalImage from "@/components/local-image";
import { ArrowRight } from "@/components/icons";

const pathways = [
  {
    title: "Ashram experience",
    text: "Three nights or more, with daily practice and vegetarian breakfast.",
    href: "#stay",
    className: "pathway-stay",
  },
  {
    title: "Programs & activities",
    text: "Chanting, yoga, meditation and fire purification.",
    href: "#programs",
    className: "pathway-programs",
  },
  {
    title: "About the ashram",
    text: "A centre for spiritual travellers and sincere seekers.",
    href: "#about",
    className: "pathway-about",
  },
];

export default function Hero() {
  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <div className="hero-main page-shell">
        <div className="hero-copy">
          <h1 id="hero-title">Return to<br />{" "}stillness.</h1>
          <p className="hero-intro">Yoga, meditation and selfless service in the heart of Ubud, Bali.</p>
          <div className="hero-actions">
            <a className="button button-gold" href="#stay">Plan your stay <ArrowRight /></a>
            <a className="text-link text-link-light" href="#programs">Explore daily practice <ArrowRight /></a>
          </div>
          <p className="hero-practice">Yoga <span>•</span> Meditation <span>•</span> Seva <span>•</span> Spiritual sadhana</p>
        </div>
        <div className="hero-visual">
          <div className="hero-arch">
            <LocalImage
              src="/images/ashram-hero.jpg"
              alt="The wooden Anand Ashram temple surrounded by tropical gardens"
              priority
              sizes="(max-width: 700px) calc(100vw - 32px), (max-width: 1080px) 46vw, 42vw"
            />
          </div>
          <div className="hero-caption"><p>Center for wellbeing<br />& self-empowerment</p></div>
        </div>
      </div>
      <div className="pathways page-shell">
        {pathways.map((pathway) => (
          <a key={pathway.href} className={`pathway ${pathway.className}`} href={pathway.href}>
            <div><h2>{pathway.title}</h2><p>{pathway.text}</p></div>
            <ArrowRight />
          </a>
        ))}
      </div>
    </section>
  );
}
