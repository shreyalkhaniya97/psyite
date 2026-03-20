const metrics = [
  "2 Senior Engineers",
  "6+ Years Each",
  "Build / Scale / Maintain",
  "MERN + Next.js",
  "SEO-Aware Development",
];

export function CredibilityStrip() {
  return (
    <div className="border-y border-[#EAEAEA]/10">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-10 gap-y-4 px-6 py-6 md:justify-between md:px-8">
        {metrics.map((metric) => (
          <span
            key={metric}
            className="text-xs font-medium uppercase tracking-widest text-[#7A7A7A]"
          >
            {metric}
          </span>
        ))}
      </div>
    </div>
  );
}
