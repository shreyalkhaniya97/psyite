type TextareaProps = {
  label?: string;
  error?: string;
  className?: string;
} & React.TextareaHTMLAttributes<HTMLTextAreaElement>;

export function Textarea({ label, error, className = "", id, ...props }: TextareaProps) {
  const textareaId = id || props.name;

  return (
    <div className={className}>
      {label && (
        <label htmlFor={textareaId} className="mb-2 block text-sm font-medium text-[#CFCFCF]">
          {label}
        </label>
      )}
      <textarea
        id={textareaId}
        className={`w-full rounded-lg border bg-[#1A1A1A] px-4 py-2.5 text-sm text-white placeholder:text-[#7A7A7A] outline-none transition-colors duration-200 focus:border-white/40 resize-y min-h-[120px] ${
          error ? "border-red-500/60" : "border-[#EAEAEA]/15"
        }`}
        {...props}
      />
      {error && <p className="mt-1.5 text-xs text-red-400">{error}</p>}
    </div>
  );
}
