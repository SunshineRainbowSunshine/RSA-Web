type HighlightProps = {
  children: React.ReactNode;
  variant?: "green" | "purple";
};

export default function Highlight({ children, variant = "green" }: HighlightProps) {
  const className = `hl ${variant === "purple" ? "hl-purple" : "hl-green"}`;
  return <span className={className}>{children}</span>;
}
