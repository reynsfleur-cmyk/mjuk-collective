import {PHILOSOPHY_CONTENT} from '../data/content';

export function PhilosophySection() {
  return (
    <section
      id="philosophy"
      aria-labelledby="philosophy-heading"
      className="scroll-mt-20 border-b border-rule bg-cream-soft"
    >
      <div className="mx-auto max-w-6xl px-6 py-20 sm:py-28 lg:px-10">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <h2
              id="philosophy-heading"
              className="font-serif text-[clamp(2rem,3.6vw,3rem)] leading-[1.15] tracking-[-0.01em] text-ink [text-wrap:balance]"
            >
              {PHILOSOPHY_CONTENT.heading}
            </h2>
          </div>

          <div className="lg:col-span-8">
            <div className="max-w-2xl space-y-6 font-sans text-lg leading-[1.78] text-ink-muted">
              {PHILOSOPHY_CONTENT.paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-10 max-w-2xl border-t border-b border-sand py-8">
              <p className="font-serif text-2xl leading-[1.35] text-ink sm:text-[1.75rem]">
                {PHILOSOPHY_CONTENT.closingEmphasis}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
