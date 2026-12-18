import Image from "next/image";
import { ChatDemo } from "@/components/ChatDemo";
import { ContactForm } from "@/components/ContactForm";
import { Emphasis } from "@/components/Emphasis";
import { Header } from "@/components/Header";
import { ArrowIcon } from "@/components/icons";
import { IntroVideo } from "@/components/IntroVideo";
import { BookingPair, mockups } from "@/components/Mockups";
import { Reveal } from "@/components/Reveal";
import {
  about,
  carePlan,
  closing,
  faq,
  hero,
  ledger,
  offer,
  services,
  site,
  steps,
  testimonial,
  work,
} from "@/content/site";

const bookHref = site.bookingUrl || "#contact";
const bookExternal = Boolean(site.bookingUrl);
const bookProps = bookExternal ? { target: "_blank", rel: "noopener noreferrer" } : {};

const profileLinks = [
  { label: "LinkedIn", href: site.links.linkedin },
  { label: "Upwork", href: site.links.upwork },
  { label: "GitHub", href: site.links.github },
  { label: "Email", href: site.links.email ? `mailto:${site.links.email}` : "" },
];

export default function Home() {
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Header />

      <main id="main">
        <span id="top" />

        {/* Hero: light paper, bold headline first, framed video still (rules 7b) */}
        <section className="hero" id="hero" aria-labelledby="hero-title">
          <div className="wrap">
            <p className="hero__kicker">{hero.kicker}</p>
            <h1 id="hero-title">
              <Emphasis text={hero.headline} />
            </h1>
            <div className="hero__grid">
              <div>
                <p className="hero__lead">{hero.lead}</p>
                <div className="hero__ctas">
                  <a className="btn" href={bookHref} {...bookProps}>
                    Book a free 20-minute call <span className="arrow" aria-hidden="true">{bookExternal ? "↗" : "→"}</span>
                  </a>
                  <a className="text-link" href="#work">
                    See my work
                  </a>
                </div>
              </div>
              <IntroVideo />
            </div>
          </div>
        </section>

        {/* Strip of three projects right under the hero */}
        <section className="strip" aria-label="Recent work">
          <div className="wrap">
            {work.cases.map((c) => {
              const Mock = mockups[c.id as keyof typeof mockups];
              return (
                <a href={`#case-${c.id}`} key={c.id}>
                  <div className="strip__thumb">
                    <Mock />
                  </div>
                  <b>{c.short}</b>
                  <span>{c.stripMeta}</span>
                </a>
              );
            })}
          </div>
        </section>

        {/* Proof ledger */}
        <section className="band" aria-label="Experience">
          <div className="wrap ledger">
            {ledger.map((item) => (
              <div key={item.label}>
                <span className="eyebrow">{item.label}</span>
                {item.tech ? (
                  <span className="ledger__tech">{item.tech}</span>
                ) : (
                  <strong className={item.placeholder ? "placeholder" : undefined}>{item.value}</strong>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* (01) Services */}
        <section className="band band--flush-top" id="services" aria-labelledby="services-title">
          <div className="wrap">
            <div className="section-head reveal">
              <span className="eyebrow">(01) Services</span>
              <h2 id="services-title">Three ways I can help, starting with the one most businesses need.</h2>
            </div>
            <div className="rows">
              {services.map((s) => (
                <article className="row" key={s.n}>
                  <span className="row__n" aria-hidden="true">
                    {s.n}
                  </span>
                  <div className="row__body">
                    <h3>{s.name}</h3>
                    <div>
                      <p className="row__summary">{s.summary}</p>
                      <p className="row__details">{s.details}</p>
                    </div>
                    <div className="row__price">
                      <b>{s.price}</b>
                      <a className="circle-arrow" href="#contact" aria-label={`Ask about ${s.name}`}>
                        <ArrowIcon />
                      </a>
                    </div>
                  </div>
                </article>
              ))}
            </div>
            <p className="care">
              <span>
                <strong>{carePlan.title}</strong> {carePlan.body}
              </span>
              <span>{carePlan.note}</span>
            </p>
          </div>
        </section>

        {/* Direct client offer: the one forest green panel */}
        <section className="offer" aria-labelledby="offer-title">
          <div className="wrap">
            <span className="eyebrow">{offer.label}</span>
            <div>
              <h2 id="offer-title">
                <Emphasis text={offer.headline} />
              </h2>
              <div className="offer__row">
                <a className="btn btn--light" href={bookHref} {...bookProps}>
                  Book a free 20-minute call <span className="arrow" aria-hidden="true">{bookExternal ? "↗" : "→"}</span>
                </a>
                <span>{offer.note}</span>
              </div>
            </div>
          </div>
        </section>

        {/* (02) Selected work */}
        <section className="band band--alt" id="work" aria-labelledby="work-title">
          <div className="wrap">
            <div className="section-head reveal">
              <span className="eyebrow">(02) Selected work</span>
              <div className="section-head__text">
                <h2 id="work-title">{work.heading}</h2>
                <p>{work.note}</p>
              </div>
            </div>
            <div className="work">
              {work.cases.map((c, i) => {
                const Mock = c.featured ? BookingPair : mockups[c.id as keyof typeof mockups];
                return (
                  <article className={`case${c.featured ? " case--featured" : ""}`} key={c.id} id={`case-${c.id}`}>
                    <div className="case__pic">
                      <Mock />
                      <span className="case__pic-label">[Placeholder screenshot]</span>
                    </div>
                    <p className="case__top">
                      <i>{String(i + 1).padStart(2, "0")}</i>
                      <span>{c.tag}</span>
                    </p>
                    <h3 className="case__title">{c.title}</h3>
                    <p className="case__meta">{c.meta}</p>
                    <p className="case__result">{c.result}</p>
                    <span className="case__go">
                      View case study <span className="arrow" aria-hidden="true">→</span>
                    </span>
                    {/* [Placeholder] points at the contact form until each case study has its own page */}
                    <a className="case__cover" href="#contact" aria-label={`${c.title}: case study (placeholder, opens contact form)`} />
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* (03) How I work */}
        <section className="band" aria-labelledby="process-title">
          <div className="wrap">
            <div className="section-head reveal">
              <span className="eyebrow">(03) How I work</span>
              <h2 id="process-title">A clear scope, small phases and a written update every week.</h2>
            </div>
            <ol className="steps">
              {steps.map((s, i) => (
                <li key={s.title}>
                  <p className="steps__n" aria-hidden="true">
                    {i + 1}.
                  </p>
                  <h3>{s.title}</h3>
                  <p>{s.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Testimonial */}
        <section className="band band--alt" aria-label="Client testimonial">
          <figure className="quote reveal">
            <blockquote>“{testimonial.quote}”</blockquote>
            <figcaption className="eyebrow">{testimonial.attribution}</figcaption>
          </figure>
        </section>

        {/* (04) About */}
        <section className="band" id="about" aria-labelledby="about-title">
          <div className="wrap about">
            <div className="portrait">
              {site.portrait ? (
                <Image src={site.portrait} alt="Portrait of Jeremiah Caballero" width={800} height={1000} sizes="(max-width: 820px) 360px, 40vw" />
              ) : (
                "[Placeholder: your portrait, 4:5, natural light]"
              )}
            </div>
            <div className="about__text">
              <span className="eyebrow">(04) About</span>
              <h2 id="about-title">{about.heading}</h2>
              {about.paragraphs.map((p) => (
                <p key={p.slice(0, 24)}>{p}</p>
              ))}
              <a className="text-link" href={bookHref} {...bookProps}>
                Book a free 20-minute call <span className="arrow" aria-hidden="true">{bookExternal ? "↗" : "→"}</span>
              </a>
            </div>
          </div>
        </section>

        {/* (05) FAQ */}
        <section className="band band--alt" id="faq" aria-labelledby="faq-title">
          <div className="wrap">
            <div className="section-head reveal">
              <span className="eyebrow">(05) Questions</span>
              <div className="section-head__text">
                <h2 id="faq-title">What clients usually ask first.</h2>
                <p>{faq.note}</p>
              </div>
            </div>
            <div className="faq">
              {faq.items.map((item, i) => (
                <details key={item.q} open={i === 0}>
                  <summary>{item.q}</summary>
                  <p>{item.a}</p>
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
                <a className="btn btn--light" href="#f-name">
                  Book a free 20-minute call <span className="arrow" aria-hidden="true">→</span>
                </a>
              )}
              <p className="closing__booking">{closing.bookingPlaceholder}</p>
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
          <nav aria-label="Profiles">
            {profileLinks.map((l) =>
              l.href ? (
                <a key={l.label} href={l.href} {...(l.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
                  {l.label}
                </a>
              ) : (
                <span key={l.label} title="Link not added yet">
                  {l.label} [add link]
                </span>
              ),
            )}
          </nav>
          <small>
            © {new Date().getFullYear()} {site.name} · {site.location}
          </small>
        </div>
      </footer>

      <ChatDemo />
      <Reveal />
    </>
  );
}
