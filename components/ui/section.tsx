type SectionProps = {
  id?: string;
  className?: string;
  children: React.ReactNode;
};

export function Section({ id, className = "", children }: SectionProps) {
  return (
    <section id={id} className={`mx-auto max-w-7xl px-6 py-20 md:px-8 ${className}`}>
      {children}
    </section>
  );
}
