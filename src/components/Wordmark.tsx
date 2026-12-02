interface WordmarkProps {
  variant?: 'inline' | 'stacked';
  className?: string;
}

export function Wordmark({variant = 'inline', className = ''}: WordmarkProps) {
  if (variant === 'stacked') {
    return (
      <span className={`inline-flex flex-col items-start select-none ${className}`}>
        <span className="font-serif lowercase text-[1.75rem] leading-none tracking-[-0.015em] text-ink">
          mjuk
        </span>
        <span className="mt-1.5 font-sans text-[10px] font-medium uppercase tracking-[0.32em] text-ink-muted">
          COLLECTIVE
        </span>
      </span>
    );
  }

  return (
    <span className={`inline-flex items-baseline gap-2.5 select-none whitespace-nowrap shrink-0 ${className}`}>
      <span className="font-serif lowercase text-[1.625rem] leading-none tracking-[-0.015em] text-ink">
        mjuk
      </span>
      <span className="font-sans text-[10px] font-medium uppercase tracking-[0.28em] text-ink-muted">
        COLLECTIVE
      </span>
    </span>
  );
}
