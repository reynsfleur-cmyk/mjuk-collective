import {VALUES_CONTENT} from '../data/content';

export function ValuesSection() {
  return (
    <section
      aria-labelledby="values-heading"
      className="border-b border-rule bg-paper"
    >
      <div className="mx-auto max-w-6xl px-6 py-20 sm:py-28 lg:px-10">
        <h2
          id="values-heading"
          className="font-serif text-[clamp(1.75rem,3vw,2.5rem)] leading-[1.2] tracking-[-0.01em] text-ink"
        >
          {VALUES_CONTENT.heading}
        </h2>

        <div className="mt-12 grid grid-cols-1 border-t border-rule sm:grid-cols-2 lg:grid-cols-4">
          {VALUES_CONTENT.items.map((value, idx) => (
            <div
              key={value.title}
              className={`border-b border-rule py-8 sm:px-6 lg:border-b-0 ${
                idx === 0 ? 'sm:pl-0' : ''
              } ${idx % 2 === 1 ? 'sm:border-l lg:border-l' : ''} ${
                idx === 2 ? 'lg:border-l sm:pl-0 lg:pl-6' : ''
              } ${idx === 3 ? 'lg:pr-0' : ''}`}
            >
              <span className="block font-sans text-xs font-medium tracking-[0.16em] text-earth tabular-nums">
                {value.index}
              </span>
              <h3 className="mt-3 font-serif text-2xl leading-snug text-ink">
                {value.title}
              </h3>
              <p className="mt-2.5 font-sans text-[15px] leading-relaxed text-ink-muted">
                {value.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
