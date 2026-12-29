import Image from "next/image";
import { about, site } from "@/content/site";
import { ph, showPlaceholders } from "@/lib/placeholder";

export function About() {
  return (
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
  );
}
