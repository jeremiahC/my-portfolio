/** Marks something that still needs real content, e.g. "Placeholder image: Website". */
export function PlaceholderLabel({ children, as: Tag = "figcaption" }: { children: React.ReactNode; as?: "figcaption" | "p" }) {
  return <Tag className="ph-label">{children}</Tag>;
}
