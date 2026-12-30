import { Eyebrow } from "@/components/atoms/Eyebrow";
import { SiteLink } from "@/components/atoms/SiteLink";
import { Portrait } from "@/components/molecules/Portrait";
import { about } from "@/content/site";

export function About() {
  return (
    <section className="band band--line" id="about" aria-labelledby="about-title">
      <div className="wrap about">
        <Portrait src={about.portrait} alt={about.portraitAlt} />
        <div className="about__text reveal">
          <Eyebrow>About</Eyebrow>
          <h2 id="about-title">{about.title}</h2>
          <p>{about.text}</p>
          <ul className="contact">
            <li>
              <SiteLink to="booking">Book a call ↗</SiteLink>
            </li>
            <li>
              <SiteLink to="email">Email me</SiteLink>
            </li>
            <li>
              <SiteLink to="linkedin">LinkedIn ↗</SiteLink>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
