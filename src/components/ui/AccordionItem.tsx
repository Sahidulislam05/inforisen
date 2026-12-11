"use client";

interface AccordionItemProps {
  question: string;
  answer: string;
  isOpen: boolean;
  onToggle: () => void;
}

/** Accessible FAQ accordion item with keyboard focus and smooth expand/collapse. */
export function AccordionItem({
  question,
  answer,
  isOpen,
  onToggle,
}: AccordionItemProps) {
  return (
    <div
      className={`gradient-border rounded-2xl transition-colors ${
        isOpen ? "bg-white/[0.06]" : "bg-white/[0.02] hover:bg-white/[0.04]"
      }`}
    >
      <button
        type="button"
        aria-expanded={isOpen}
        onClick={onToggle}
        className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-orange rounded-2xl"
      >
        <span className="text-base sm:text-lg font-semibold text-dark-white">
          {question}
        </span>
        <span
          aria-hidden="true"
          className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-primary-orange/40 text-primary-orange transition-transform duration-200 ${
            isOpen ? "rotate-45 bg-primary-orange/15" : ""
          }`}
        >
          +
        </span>
      </button>
      {isOpen ? (
        <div className="px-6 pb-5 pt-0 text-sm sm:text-base leading-relaxed text-dark-body">
          {answer}
        </div>
      ) : null}
    </div>
  );
}
