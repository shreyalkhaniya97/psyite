type InputProps = {
  label?: string;
  error?: string;
  className?: string;
} & React.InputHTMLAttributes<HTMLInputElement>;

export function Input({ label, error, className = "", id, ...props }: InputProps) {
  const inputId = id || props.name;

  return (
    <div className={className}>
      {label && (
        <label htmlFor={inputId} className="mb-2 block text-sm font-medium text-[#CFCFCF]">
          {label}
        </label>
      )}
      <input
        id={inputId}
        className={`w-full rounded-lg border bg-[#1A1A1A] px-4 py-2.5 text-sm text-white placeholder:text-[#7A7A7A] outline-none transition-colors duration-200 focus:border-white/40 ${
          error ? "border-red-500/60" : "border-[#EAEAEA]/15"
        }`}
        {...props}
      />
      {error && <p className="mt-1.5 text-xs text-red-400">{error}</p>}
    </div>
  );
}
