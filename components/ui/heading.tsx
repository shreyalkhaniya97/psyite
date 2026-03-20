type HeadingProps = {
  tag?: "h1" | "h2" | "h3" | "h4";
  eyebrow?: string;
  children: React.ReactNode;
  className?: string;
};

const tagStyles = {
  h1: "text-5xl md:text-7xl font-bold tracking-tight",
  h2: "text-3xl md:text-5xl font-bold tracking-tight",
  h3: "text-2xl md:text-3xl font-semibold tracking-tight",
  h4: "text-xl md:text-2xl font-semibold",
} as const;

export function Heading({
  tag = "h2",
  eyebrow,
  children,
  className = "",
}: HeadingProps) {
  const Tag = tag;

  return (
    <div className={className}>
      {eyebrow && (
        <span className="mb-3 block text-sm font-medium uppercase tracking-widest text-[#7A7A7A]">
          {eyebrow}
        </span>
      )}
      <Tag className={`text-white ${tagStyles[tag]}`}>{children}</Tag>
    </div>
  );
}
