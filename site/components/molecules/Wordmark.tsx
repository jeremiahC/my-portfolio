import { Logo } from "@/components/atoms/Logo";
import { LogoWrite } from "@/components/atoms/LogoWrite";
import { site } from "@/content/site";

/** Logo and name. In the header it links to the top and the logo writes itself. */
export function Wordmark({ href, write = false }: { href?: string; write?: boolean }) {
  const inner = (
    <>
      {write ? <LogoWrite /> : <Logo />}
      <span>{site.name}</span>
    </>
  );
  return href ? (
    <a className="wordmark" href={href}>
      {inner}
    </a>
  ) : (
    <span className="wordmark">{inner}</span>
  );
}
