import { About } from "@/components/organisms/About";
import { Closing } from "@/components/organisms/Closing";
import { Faq } from "@/components/organisms/Faq";
import { Hero } from "@/components/organisms/Hero";
import { Offer } from "@/components/organisms/Offer";
import { Services } from "@/components/organisms/Services";
import { Work } from "@/components/organisms/Work";
import { OnePage } from "@/components/templates/OnePage";

/** Page: the one-page portfolio, composed from organisms in the OnePage template. */
export default function Home() {
  return (
    <OnePage>
      <Hero />
      <Services />
      <Offer />
      <Work />
      <About />
      <Faq />
      <Closing />
    </OnePage>
  );
}
