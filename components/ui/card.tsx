type CardProps = {
  children: React.ReactNode;
  className?: string;
};

export function Card({ children, className = "" }: CardProps) {
  return (
    <div
      className={`rounded-xl border border-[#EAEAEA]/10 bg-[#111111] p-6 transition-all duration-300 hover:scale-[1.02] hover:border-[#EAEAEA]/25 ${className}`}
    >
      {children}
    </div>
  );
}
