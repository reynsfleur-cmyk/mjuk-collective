import {ArrowRight} from 'lucide-react';
import {TOOLS_CONTENT, type ProductTool} from '../data/content';
import {EditorialImage} from './EditorialImage';

const PRODUCT_IMAGES: Record<
  ProductTool['id'],
  {src: string; alt: string; fallbackClassName: string}
> = {
  ordna: {
    src: '/src/assets/images/mjuk_ordna_editorial_1796233827451.jpg',
    alt: 'Open unbleached paper notebook and cedar pencil resting on warm sand stone in calm morning daylight',
    fallbackClassName: 'bg-cream-soft border-sand/70',
  },
  klar: {
    src: '/src/assets/images/mjuk_klar_editorial_1796233826192.jpg',
    alt: 'Quiet morning mist drifting across calm coastal water, muted sage reeds, and weathered stones',
    fallbackClassName: 'bg-[#E1E2D8] border-[#C9CABB]',
  },
};

function ProductFallbackArtwork({productId}: {productId: ProductTool['id']}) {
  if (productId === 'ordna') {
    return (
      <svg
        viewBox="0 0 280 210"
        className="h-auto w-full"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <rect x="16" y="16" width="248" height="178" fill="#FAF7F2" stroke="#C9B69B" strokeWidth="1" />
        <line x1="40" y1="58" x2="240" y2="58" stroke="#DDD2C3" strokeWidth="1" />
        <line x1="40" y1="92" x2="196" y2="92" stroke="#78816A" strokeWidth="1.25" />
        <line x1="40" y1="124" x2="220" y2="124" stroke="#C9B69B" strokeWidth="1" />
        <line x1="40" y1="154" x2="164" y2="154" stroke="#795C49" strokeWidth="1.25" />
        <circle cx="220" cy="92" r="14" stroke="#78816A" strokeWidth="1" fill="#EDE3D3" />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 280 210"
      className="h-auto w-full"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <rect x="16" y="16" width="248" height="178" fill="#FAF7F2" stroke="#C9CABB" strokeWidth="1" />
      <path
        d="M40 132C72 132 84 72 120 72C156 72 164 118 200 104C218 97 228 92 240 92"
        stroke="#929477"
        strokeWidth="1.25"
      />
      <path
        d="M40 98C84 98 102 132 144 132C184 132 202 92 240 92"
        stroke="#B87961"
        strokeWidth="1"
        strokeOpacity="0.75"
      />
      <line x1="40" y1="160" x2="240" y2="160" stroke="#78816A" strokeWidth="1" strokeDasharray="3 4" />
    </svg>
  );
}

export function ToolsSection() {
  return (
    <section
      id="tools"
      aria-labelledby="tools-heading"
      className="scroll-mt-20 border-b border-rule bg-paper"
    >
      <div className="mx-auto max-w-6xl px-6 py-20 sm:py-28 lg:px-10">
        <div className="mb-14 max-w-2xl sm:mb-16">
          <h2
            id="tools-heading"
            className="font-serif text-[clamp(2rem,3.6vw,3rem)] leading-[1.15] tracking-[-0.01em] text-ink [text-wrap:balance]"
          >
            {TOOLS_CONTENT.heading}
          </h2>
        </div>

        <div className="flex flex-col gap-10 sm:gap-12">
          {TOOLS_CONTENT.products.map((product) => {
            const isOrdna = product.id === 'ordna';
            const media = PRODUCT_IMAGES[product.id];

            return (
              <article
                key={product.id}
                aria-labelledby={`tool-heading-${product.id}`}
                className={`border p-8 sm:p-12 lg:p-14 ${
                  isOrdna
                    ? 'border-sand/70 bg-cream'
                    : 'border-[#CFD0C2] bg-sage-mist'
                }`}
              >
                <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
                  <div className="lg:col-span-7">
                    <div className="flex items-center gap-2.5 text-xs font-medium tracking-[0.14em] uppercase text-ink-muted tabular-nums">
                      <span>{product.index}</span>
                      <span aria-hidden="true">·</span>
                      <span className={product.status === 'Available' ? 'text-sage-deep' : 'text-earth'}>
                        {product.status}
                      </span>
                    </div>

                    <h3
                      id={`tool-heading-${product.id}`}
                      className="mt-4 font-serif text-3xl leading-[1.15] text-ink sm:text-4xl"
                    >
                      {product.name}
                    </h3>

                    <p className="mt-2 font-serif text-lg italic text-earth sm:text-xl">
                      {product.tagline}
                    </p>

                    <p className="mt-5 max-w-xl font-sans text-base leading-[1.7] text-ink-muted sm:text-[17px]">
                      {product.description}
                    </p>

                    <div className="mt-8">
                      {product.status === 'Available' && product.ctaHref && product.ctaLabel ? (
                        <a
                          href={product.ctaHref}
                          className="group inline-flex min-h-[46px] items-center gap-3 rounded-sm bg-sage-deep px-6 py-3 text-sm font-medium text-paper transition-colors duration-200 hover:bg-ink whitespace-nowrap shrink-0"
                        >
                          <span>{product.ctaLabel}</span>
                          <ArrowRight
                            className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                            strokeWidth={1.75}
                            aria-hidden="true"
                          />
                        </a>
                      ) : (
                        <p className="inline-flex min-h-[46px] items-center border-b border-sand pb-1 text-sm font-medium tracking-[0.06em] text-ink-muted">
                          Coming soon
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="lg:col-span-5">
                    <EditorialImage
                      src={media.src}
                      alt={media.alt}
                      fallbackClassName={media.fallbackClassName}
                      fallback={<ProductFallbackArtwork productId={product.id} />}
                    />
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
