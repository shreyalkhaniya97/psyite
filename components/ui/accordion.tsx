type AccordionItemProps = {
  question: string;
  answer: string;
  className?: string;
};

export function AccordionItem({ question, answer, className = "" }: AccordionItemProps) {
  return (
    <details
      className={`group border-b border-[#EAEAEA]/10 [&_summary::-webkit-details-marker]:hidden ${className}`}
    >
      <summary className="flex cursor-pointer items-center justify-between py-5 text-white font-medium transition-colors hover:text-[#CFCFCF]">
        {question}
        <span className="ml-4 shrink-0 text-[#7A7A7A] transition-transform duration-300 group-open:rotate-45">
          +
        </span>
      </summary>
      <div className="pb-5 text-sm leading-relaxed text-[#7A7A7A]">
        {answer}
      </div>
    </details>
  );
}

type AccordionProps = {
  items: { question: string; answer: string }[];
  className?: string;
};

export function Accordion({ items, className = "" }: AccordionProps) {
  return (
    <div className={`divide-y divide-[#EAEAEA]/10 rounded-xl border border-[#EAEAEA]/10 bg-[#111111] px-6 ${className}`}>
      {items.map((item) => (
        <AccordionItem key={item.question} question={item.question} answer={item.answer} />
      ))}
    </div>
  );
}
