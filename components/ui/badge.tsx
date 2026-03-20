type BadgeProps = {
  children: React.ReactNode;
  className?: string;
};

export function Badge({ children, className = "" }: BadgeProps) {
  return (
    <span
      className={`inline-block rounded-full border border-[#EAEAEA]/20 bg-[#1A1A1A] px-3 py-1 text-xs text-[#CFCFCF] ${className}`}
    >
      {children}
    </span>
  );
}
