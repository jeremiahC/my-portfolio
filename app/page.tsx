import Image from "next/image";
import { ContactForm } from "@/components/ContactForm";
import { Emphasis } from "@/components/Emphasis";
import { Header } from "@/components/Header";
import { IntroVideo } from "@/components/IntroVideo";
import { BookingPair, mockups } from "@/components/Mockups";
import { Reveal } from "@/components/Reveal";
import { about, carePlan, closing, faq, hero, offer, services, site, work } from "@/content/site";
import { ph, real, showPlaceholders } from "@/lib/placeholder";

const bookHref = site.bookingUrl || "#contact";
const bookExternal = Boolean(site.bookingUrl);
const bookProps = bookExternal ? { target: "_blank", rel: "noopener noreferrer" } : {};
const bookArrow = bookExternal ? "↗" : "→";

const profileLinks = [
  { label: "LinkedIn", href: site.links.linkedin },
  { label: "Upwork", href: site.links.upwork },
  { label: "GitHub", href: site.links.github },
  { label: "Email", href: site.links.email ? `mailto:${site.links.email}` : "" },
].filter((l) => l.href || showPlaceholders);

export default function Home() {
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Header />

      <main id="main">
        <span id="top" />

        {/* Hero: short bold headline, one button, one big intro video still */}
        <section className="hero" id="hero" aria-labelledby="hero-title">
          <div className="wrap">
            <p className="hero__kicker">{hero.kicker}</p>
            <div className="hero__top">
              <h1 id="hero-title">
                <Emphasis text={hero.headline} />
              </h1>
              <div className="hero__row">
                <p className="hero__lead">{hero.lead}</p>
                <a className="btn" href={bookHref} {...bookProps}>
                  Book a free 20-minute call <span className="arrow" aria-hidden="true">{bookArrow}</span>
                </a>
              </div>
            </div>
            <IntroVideo />
          </div>
        </section>

        {/* Services */}
        <section className="band" id="services" aria-labelledby="services-title">
          <div className="wrap">
            <div className="section-head reveal">
              <span className="eyebrow">Services</span>
              <h2 id="services-title">Three ways I can help.</h2>
            </div>
            <div className="rows">
              {services.map((s) => (
                <article className="row" key={s.n}>
                  <h3>{s.name}</h3>
                  <div className="row__body">
                    <p className="row__summary">{s.summary}</p>
                    <p className="row__details">{s.details}</p>
                    <p className="row__price">{ph(s.price)}</p>
                  </div>
                </article>
              ))}
            </div>
            <p className="care">
              <strong>{carePlan.title}</strong> {carePlan.body}
              {showPlaceholders && <span> {carePlan.note}</span>}
            </p>
          </div>
        </section>

        {/* Direct client offer: the one forest green panel */}
        <section className="offer" aria-labelledby="offer-title">
          <div className="wrap">
            <h2 id="offer-title">
              <Emphasis text={offer.headline} />
            </h2>
            <a className="text-link text-link--light" href={bookHref} {...bookProps}>
              Book a free 20-minute call <span className="arrow" aria-hidden="true">{bookArrow}</span>
            </a>
            {showPlaceholders && <span className="offer__note">{offer.note}</span>}
          </div>
        </section>

        {/* Selected work */}
        <section className="band band--alt" id="work" aria-labelledby="work-title">
          <div className="wrap">
            <div className="section-head reveal">
              <span className="eyebrow">Work</span>
              <div className="section-head__text">
                <h2 id="work-title">{work.heading}</h2>
                {showPlaceholders && <p>{work.note}</p>}
              </div>
            </div>
            <div className="work">
              {work.cases.map((c) => {
                const Mock = c.featured ? BookingPair : mockups[c.id as keyof typeof mockups];
                return (
                  <article className={`case${c.featured ? " case--featured" : ""}`} key={c.id} id={`case-${c.id}`}>
                    <div className="case__pic">
                      <Mock />
                    </div>
                    <h3 className="case__title">{c.title}</h3>
                    <p className="case__meta">{c.meta}</p>
                    {real(c.result) && <p className="case__result">{c.result}</p>}
                    {/* [Placeholder] points at the contact form until each case study has its own page */}
                    <a className="case__cover" href="#contact" aria-label={`${c.title}: ask me about this project`} />
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* About */}
        <section className="band" id="about" aria-labelledby="about-title">
          <div className="wrap about">
            <div className="portrait">
              {site.portrait ? (
                <Image src={site.portrait} alt="Portrait of Jeremiah Caballero" width={800} height={1000} sizes="(max-width: 820px) 360px, 40vw" />
              ) : (
                showPlaceholders && "[Placeholder: your portrait, 4:5, natural light]"
              )}
            </div>
            <div className="about__text">
              <span className="eyebrow">About</span>
              <h2 id="about-title">{about.heading}</h2>
              {about.paragraphs.map((p) => (
                <p key={p.slice(0, 24)}>{ph(p)}</p>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ: four questions */}
        <section className="band band--alt" id="faq" aria-labelledby="faq-title">
          <div className="wrap">
            <div className="section-head reveal">
              <span className="eyebrow">Questions</span>
              <div className="section-head__text">
                <h2 id="faq-title">What clients usually ask first.</h2>
                {showPlaceholders && <p>{faq.note}</p>}
              </div>
            </div>
            <div className="faq">
              {faq.items.map((item, i) => (
                <details key={item.q} open={i === 0}>
                  <summary>{item.q}</summary>
                  <p>{ph(item.a)}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* Closing call to action (ink) */}
        <section className="band on-ink" id="contact" aria-labelledby="contact-title">
          <div className="wrap closing">
            <div>
              <h2 id="contact-title">
                <Emphasis text={closing.headline} />
              </h2>
              <p className="closing__lead">{closing.lead}</p>
              {site.bookingUrl ? (
                <a className="btn btn--light" href={site.bookingUrl} {...bookProps}>
                  Book a free 20-minute call <span className="arrow" aria-hidden="true">↗</span>
                </a>
              ) : (
                showPlaceholders && <p className="closing__booking">{closing.bookingPlaceholder}</p>
              )}
            </div>
            <ContactForm />
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="wrap">
          <span className="wordmark">
            <b>{site.name}</b>
          </span>
          {profileLinks.length > 0 && (
            <nav aria-label="Profiles">
              {profileLinks.map((l) =>
                l.href ? (
                  <a key={l.label} href={l.href} {...(l.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
                    {l.label}
                  </a>
                ) : (
                  <span key={l.label}>{l.label} [add link]</span>
                ),
              )}
            </nav>
          )}
          <small>
            © {new Date().getFullYear()} {site.name} · {site.location}
          </small>
        </div>
      </footer>

      <Reveal />
    </>
  );
}
