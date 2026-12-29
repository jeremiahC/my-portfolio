import { EstimateDialog } from "@/components/organisms/EstimateDialog";
import { Footer } from "@/components/organisms/Footer";
import { Header } from "@/components/organisms/Header";
import { Toast } from "@/components/organisms/Toast";
import { Reveal } from "@/components/templates/Reveal";

/** One-page layout: skip link, glass header, sections, footer, estimate dialog, toast, scroll-in. */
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
      <EstimateDialog />
      <Toast />
      <Reveal />
    </>
  );
}
