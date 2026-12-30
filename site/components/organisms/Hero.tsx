import { EstimateButton } from "@/components/atoms/EstimateButton";
import { Eyebrow } from "@/components/atoms/Eyebrow";
import { SiteLink } from "@/components/atoms/SiteLink";
import { HeroArt } from "@/components/molecules/HeroArt";
import { hero } from "@/content/site";

/** Navy, result-led hero with one main button and the building-blocks art. */
export function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="wrap hero__grid">
        <div className="hero__copy">
          <Eyebrow>{hero.eyebrow}</Eyebrow>
          <h1 id="hero-title">{hero.headline}</h1>
          <p className="hero__lead">{hero.lead}</p>
          <div className="hero__actions">
            <EstimateButton from="hero" />
            <SiteLink to="booking">or book a call</SiteLink>
          </div>
        </div>
        <HeroArt />
      </div>
    </section>
  );
}
