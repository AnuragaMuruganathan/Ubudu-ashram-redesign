import Image from "next/image";
import BookShelf from "@/components/book-shelf";
import Hero from "@/components/hero";
import LocalImage from "@/components/local-image";
import SiteHeader from "@/components/site-header";
import { ArrowRight, ArrowUpRight, Clock, Leaf, MapPin, MessageCircle, Play } from "@/components/icons";
import { articles, schedule } from "@/lib/site-data";

const facilities = [
  { title: "La Shamiana Dharamshala", subtitle: "An inn for spiritual travellers", image: "/images/inn.jpg" },
  { title: "Global Harmony Monument", subtitle: "A symbol of unity in diversity", image: "/images/monument.jpg" },
  { title: "Adi Parashakti Devi Temple", subtitle: "A temple to the Divine Mother", image: "/images/temple.jpg" },
  { title: "Samskriti Sindhu Museum", subtitle: "World culture under one roof", image: "/images/museum.jpg" },
];

const rooms = [
  { name: "Non-AC room", rate: "IDR 500,000", detail: "Single or double · fan · en-suite", image: "/images/standard-room.jpg" },
  { name: "Garden hut", rate: "IDR 500,000", detail: "Single occupancy · fan · en-suite", image: "/images/hut.jpg" },
  { name: "AC room", rate: "IDR 600,000", detail: "Single or double · air conditioning · en-suite", image: "/images/ac-room.jpg" },
];

const playlists = [
  { title: "Satsang", subtitle: "Soul-to-soul dialogue", href: "https://www.youtube.com/playlist?list=PLwhen9-I_T6WwEw-jbKZ82adHMMMKfDg7" },
  { title: "Patanjali Yoga Sutra", subtitle: "Talks on the path of yoga", href: "https://www.youtube.com/playlist?list=PLTTGvvAczWBqUS3Yodhq3vQzQH08A_2kS" },
  { title: "Bhagavad Gita", subtitle: "Talks in Bahasa Indonesia", href: "https://www.youtube.com/playlist?list=PLTTGvvAczWBpj3hbuVpbxswmSHOxfjtnt" },
];

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <SiteHeader />
      <main id="main-content">
        <Hero />

        <section className="section about-section" id="about" aria-labelledby="about-title">
          <div className="page-shell about-grid">
            <div className="about-copy">
              <h2 id="about-title">A sanctuary for sincere seekers.</h2>
              <p>Founded by spiritual humanist Anand Krishna, Anand Ashram offers a space for self-discovery, shared practice and conscious living.</p>
              <blockquote>“One earth, one sky, one humankind.”</blockquote>
              <a className="text-link" href="#founder">Meet the founder <ArrowRight /></a>
            </div>
            <div className="facility-grid">
              {facilities.map((facility) => (
                <figure className="facility" key={facility.title}>
                  <div className="facility-image">
                    <LocalImage src={facility.image} alt="" sizes="(min-width: 1201px) 28vw, (min-width: 901px) 30vw, (min-width: 431px) 45vw, calc(100vw - 32px)" />
                  </div>
                  <figcaption><h3>{facility.title}</h3><p>{facility.subtitle}</p></figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        <section className="section programs-section" id="programs" aria-labelledby="programs-title">
          <div className="page-shell programs-grid">
            <div className="programs-intro">
              <h2 id="programs-title">A daily rhythm of practice.</h2>
              <p>Move from mantra to movement and meditation. Please arrive five minutes before each session.</p>
              <div className="programs-image">
                <LocalImage src="/images/kirtan-wide.jpg" alt="A kirtan gathering inside the ashram temple" sizes="(max-width: 900px) calc(100vw - 40px), 44vw" />
              </div>
              <div className="weekly-programs">
                <p><strong>Wednesday</strong> Kirtan & devotional singing</p>
                <p><strong>Thursday</strong> Inner Journey Meditation</p>
              </div>
            </div>
            <div className="schedule-panel">
              <table>
                <caption>Daily ashram schedule · WITA (UTC+8)</caption>
                <tbody>
                  {schedule.map((item) => (
                    <tr key={item.time}><th scope="row">{item.time}</th><td>{item.activity}</td></tr>
                  ))}
                </tbody>
              </table>
              <div className="visitor-note">
                <p><strong>For casual visitors</strong></p>
                <p>Yoga IDR 100,000 · Meditation IDR 200,000</p>
                <p>Chanting and kirtan by donation. Registration is required for each session.</p>
              </div>
              <a className="button button-forest" href="https://wa.me/6281282036972?text=Hello%2C%20I%20would%20like%20to%20register%20for%20an%20ashram%20program." target="_blank" rel="noreferrer">
                Register for a session <ArrowUpRight />
              </a>
              <p className="dress-note">Wear tops that cover shoulders and midriff, and skirts or trousers that cover the ankles.</p>
            </div>
          </div>
        </section>

        <section className="section stay-section" id="stay" aria-labelledby="stay-title">
          <div className="page-shell">
            <div className="stay-top">
              <div className="stay-image">
                <LocalImage src="/images/stay-collage.jpg" alt="La Shamiana rooms, pool, temple and community activities" sizes="(max-width: 900px) calc(100vw - 40px), 55vw" />
              </div>
              <div className="stay-copy">
                <h2 id="stay-title">Stay inside the practice.</h2>
                <p>La Shamiana is a residential ashram for genuine seekers, not a hotel or wellness resort.</p>
                <ul className="stay-inclusions">
                  <li><Leaf /> Daily chanting, yoga and meditation</li>
                  <li><Leaf /> Vegetarian breakfast and drinking water</li>
                  <li><Leaf /> Wi-Fi and an en-suite bathroom</li>
                </ul>
                <div className="stay-facts">
                  <p><Clock /> Check-in 14:00–19:00</p><p><Clock /> Check-out before 11:00</p>
                  <p><strong>Minimum stay</strong> 3 nights</p><p><strong>Minimum age</strong> 12 years</p>
                </div>
              </div>
            </div>
            <div className="room-grid">
              {rooms.map((room) => (
                <article className="room" key={room.name}>
                  <div className="room-image">
                    <LocalImage src={room.image} alt={`${room.name} at La Shamiana`} sizes="(max-width: 430px) 100px, (max-width: 700px) 120px, (max-width: 1080px) 30vw, 124px" />
                  </div>
                  <div className="room-details">
                    <h3>{room.name}</h3><p>{room.detail}</p>
                    <p className="room-rate">{room.rate}<span> / night</span></p>
                  </div>
                </article>
              ))}
            </div>
            <div className="booking-bar">
              <p>Booking opens three months ahead. Full prepayment is required; accommodation is non-refundable.</p>
              <a className="button button-forest" href="https://ubudashram.org/ashram-stay/" target="_blank" rel="noreferrer">Check availability & reserve <ArrowUpRight /></a>
            </div>
          </div>
        </section>

        <section className="section founder-section" id="founder" aria-labelledby="founder-title">
          <div className="page-shell founder-grid">
            <div className="founder-portrait">
              <LocalImage src="/images/anand-krishna.jpg" alt="Anand Krishna, founder of Anand Ashram" sizes="(max-width: 700px) 72vw, 300px" />
            </div>
            <div className="founder-copy">
              <h2 id="founder-title">Anand Krishna</h2>
              <p className="founder-dates">1956–2025 · Founder and spiritual humanist</p>
              <p>After recovering from leukaemia, he devoted his life to meditation, healing and service, sharing his insights with millions.</p>
              <blockquote>“Meditation is not only sitting quietly, but working and living dynamically, facing all the challenges of life with a smile.”</blockquote>
              <a className="text-link text-link-light" href="https://anandkrishna.org" target="_blank" rel="noreferrer">Discover his work <ArrowUpRight /></a>
            </div>
          </div>
        </section>

        <section className="section videos-section" id="videos" aria-labelledby="videos-title">
          <div className="page-shell videos-grid">
            <div>
              <h2 id="videos-title">Conversations for the inner journey.</h2>
              <p className="section-intro">Satsang and practical teachings on Yoga Sutra and the Bhagavad Gita.</p>
              <a className="featured-video" href="https://www.youtube.com/watch?v=nqkIKu3Y-PA" target="_blank" rel="noreferrer">
                <div className="video-image">
                  <LocalImage src="/images/ashram-introduction.jpg" alt="Anand Ashram Ubud introduction video" sizes="(max-width: 900px) calc(100vw - 40px), 55vw" />
                </div>
                <span className="video-link"><Play /> Watch the ashram introduction <ArrowUpRight /></span>
              </a>
            </div>
            <div className="playlist-list">
              {playlists.map((playlist) => (
                <a key={playlist.title} href={playlist.href} target="_blank" rel="noreferrer">
                  <div><h3>{playlist.title}</h3><p>{playlist.subtitle}</p></div><ArrowUpRight />
                </a>
              ))}
              <p className="playlist-note">Listen, reflect and return to the teachings in your own time.</p>
            </div>
          </div>
        </section>

        <BookShelf />

        <section className="section articles-section" id="articles" aria-labelledby="articles-title">
          <div className="page-shell">
            <div className="section-heading-row articles-heading">
              <h2 id="articles-title">Ideas to live by.</h2>
              <a className="text-link" href="https://ubudashram.org/blog/" target="_blank" rel="noreferrer">View all articles <ArrowUpRight /></a>
            </div>
            <div className="article-grid">
              {articles.map((article) => (
                <a className="article" href={article.href} target="_blank" rel="noreferrer" key={article.title}>
                  <div className="article-image">
                    <LocalImage src={article.image} alt="" sizes="(max-width: 430px) 88px, (max-width: 700px) 112px, 140px" />
                  </div>
                  <div className="article-body"><h3>{article.title}</h3><p>{article.excerpt}</p></div>
                  <span className="article-arrow" aria-hidden="true"><ArrowRight /></span>
                </a>
              ))}
            </div>
          </div>
        </section>

        <section className="section reflections-section" aria-labelledby="reflections-title">
          <div className="page-shell reflections-grid">
            <div className="reflection-media">
              <div className="ambassador-note">
                <LocalImage src="/images/visit-ambassador.jpg" alt="Manoj K. Bharti presenting a handwritten reflection at the ashram" sizes="(max-width: 700px) 100vw, (max-width: 900px) 38vw, (min-width: 1201px) 320px, 34vw" />
              </div>
              <details className="reflection-transcript">
                <summary>Read the handwritten reflection</summary>
                <p>Visiting Ananda Ashram and Civilization Museum was a great learning experience. The visit offered new things and ideas, and a reminder that divisions between religions are unnecessary and artificial. We are linked through the oneness of nature, and the earth is a speck of dust in the vast cosmos.</p>
                <p>The writer offers best wishes to Guruji, Anand Krishna, and the ashram community, and wishes luck to everyone travelling on this path.</p>
                <p><strong>Manoj K. Bharti, Ambassador of India · 13 May 2022</strong></p>
              </details>
            </div>
            <div className="reflections-copy">
              <h2 id="reflections-title">Experiences that stay with you.</h2>
              <blockquote>
                <p>“The sense of community within this beautiful place is wonderful and welcoming. I am very grateful for this opportunity to learn more about meditation and living in Dharma.”</p>
                <cite>Khristina Blajkevitch · Ukraine</cite>
              </blockquote>
              <blockquote>
                <p>“Anand Ashram is a unique holy spot that inspires the hearts of everyone who walks in, inducing the divine grace.”</p>
                <cite>Krishna Rajmohan · Malaysia</cite>
              </blockquote>
            </div>
          </div>
        </section>

        <section className="section contact-section" id="contact" aria-labelledby="contact-title">
          <div className="page-shell contact-grid">
            <div className="contact-image">
              <LocalImage src="/images/garden.jpg" alt="A stone path through the tropical gardens at Anand Ashram" sizes="(max-width: 900px) calc(100vw - 40px), 42vw" />
            </div>
            <div className="contact-copy">
              <h2 id="contact-title">Begin your inner journey today.</h2>
              <p>Visit for a daily program or stay for three nights and take part in the ashram’s complete rhythm.</p>
              <address>
                <a href="https://www.google.com/maps/search/?api=1&query=Anand+Ashram+Ubud" target="_blank" rel="noreferrer">
                  <MessageCircle /> <span>WhatsApp +62 812-8203-6972</span>
                </a>
                <a href="https://www.google.com/maps/search/?api=1&query=Anand+Ashram+Ubud" target="_blank" rel="noreferrer">
                  <MapPin /> <span>Jl. Sriwedari No. 72, Km. 3 Ubud<br />Gianyar, Bali 80571, Indonesia</span>
                </a>
              </address>
              <p className="reservation-note">Stays are reserved through the online form, not by email or telephone.</p>
              <div className="contact-actions">
                <a className="button button-gold" href="https://ubudashram.org/ashram-stay/" target="_blank" rel="noreferrer">Reserve your stay <ArrowUpRight /></a>
                <a className="text-link text-link-light" href="https://www.google.com/maps/search/?api=1&query=Anand+Ashram+Ubud" target="_blank" rel="noreferrer">Get directions <ArrowUpRight /></a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="page-shell footer-top">
          <a className="footer-brand" href="#top" aria-label="Anand Ashram Ubud, back to top">
            <Image src="/images/ashram-emblem.png" alt="" width={50} height={50} />
            <span className="brand-name">Anand Ashram</span>
          </a>
          <nav className="footer-nav" aria-label="Footer navigation">
            <a href="#about">About</a><a href="#programs">Programs</a><a href="#stay">Ashram stay</a><a href="#videos">Videos</a><a href="#books">Books</a><a href="#contact">Contact</a>
          </nav>
          <div className="social-links">
            <a href="https://facebook.com/anandashramubud" target="_blank" rel="noreferrer">Facebook</a>
            <a href="https://instagram.com/ubudashram" target="_blank" rel="noreferrer">Instagram</a>
            <a href={playlists[0].href} target="_blank" rel="noreferrer">Satsang playlist</a>
          </div>
        </div>
        <div className="page-shell footer-bottom">
          <p>© {new Date().getFullYear()} Anand Ashram Ubud</p><p>Yoga · Meditation · Seva · Spiritual sadhana</p>
        </div>
      </footer>
    </>
  );
}
