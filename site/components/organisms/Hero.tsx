import { BookLink } from "@/components/atoms/BookLink";
import { Emphasis } from "@/components/atoms/Emphasis";
import { IntroVideo } from "@/components/organisms/IntroVideo";
import { hero } from "@/content/site";

/** Short bold headline, one button, one big intro video still. */
export function Hero() {
  return (
    <section className="hero" id="hero" aria-labelledby="hero-title">
      <div className="wrap">
        <p className="hero__kicker">{hero.kicker}</p>
        <div className="hero__top">
          <h1 id="hero-title">
            <Emphasis text={hero.headline} />
          </h1>
          <div className="hero__row">
            <p className="hero__lead">{hero.lead}</p>
            <BookLink />
          </div>
        </div>
        <IntroVideo />
      </div>
    </section>
  );
}
