import { logo } from "@/content/art";

/** The JC monogram, still (filled). For the one that writes itself, see LogoWrite. */
export function Logo() {
  return (
    <svg className="logo-mark" viewBox={logo.viewBox} aria-hidden="true">
      <path fill="currentColor" fillRule="evenodd" d={logo.fill} />
      <circle className="logo-dot" {...logo.dot} />
    </svg>
  );
}
