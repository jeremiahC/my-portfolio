import { Footer } from "@/components/organisms/Footer";
import { Header } from "@/components/organisms/Header";
import { Reveal } from "@/components/templates/Reveal";

/** One-page layout: skip link, sticky header, sections, footer, scroll-in headings. */
export function OnePage({ children }: { children: React.ReactNode }) {
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Header />
      <main id="main">
        <span id="top" />
        {children}
      </main>
      <Footer />
      <Reveal />
    </>
  );
}
