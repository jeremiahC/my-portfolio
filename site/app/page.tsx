import { About } from "@/components/organisms/About";
import { Closing } from "@/components/organisms/Closing";
import { Faq } from "@/components/organisms/Faq";
import { Hero } from "@/components/organisms/Hero";
import { HowItWorks } from "@/components/organisms/HowItWorks";
import { Services } from "@/components/organisms/Services";
import { Work } from "@/components/organisms/Work";
import { OnePage } from "@/components/templates/OnePage";
import { siteUrl } from "@/lib/env";
import { structuredData } from "@/lib/structured-data";

/** Page: the one-page portfolio, composed from organisms in the OnePage template. */
export default function Home() {
  return (
    <OnePage>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData(siteUrl)) }} />
      <Hero />
      <Services />
      <Work />
      <HowItWorks />
      <Faq />
      <About />
      <Closing />
    </OnePage>
  );
}
