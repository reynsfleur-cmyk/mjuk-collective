import {ArrowDown} from 'lucide-react';
import {HERO_CONTENT} from '../data/content';
import {EditorialImage} from './EditorialImage';

interface HeroSectionProps {
  onExploreTools: () => void;
}

const HERO_IMAGE_PATH = '/src/assets/images/mjuk_hero_still_life_1796233824978.jpg';

export function HeroSection({onExploreTools}: HeroSectionProps) {
  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="scroll-mt-20 border-b border-rule bg-paper"
    >
      <div className="mx-auto max-w-6xl px-6 py-20 sm:py-28 lg:px-10 lg:py-32">
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <h1
              id="hero-heading"
              className="font-serif text-[clamp(2.5rem,5.2vw,4.25rem)] leading-[1.08] tracking-[-0.015em] text-ink [text-wrap:balance]"
            >
              {HERO_CONTENT.headline}
            </h1>

            <p className="mt-7 max-w-xl font-sans text-lg leading-[1.7] text-ink-muted sm:text-xl">
              {HERO_CONTENT.supportingText}
            </p>

            <div className="mt-10 flex items-center">
              <button
                type="button"
                onClick={onExploreTools}
                className="group inline-flex min-h-[48px] items-center gap-3 rounded-sm bg-earth px-7 py-3.5 text-[15px] font-medium text-paper transition-colors duration-200 hover:bg-earth-deep whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>{HERO_CONTENT.ctaLabel}</span>
                <ArrowDown
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-y-0.5"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
              </button>
            </div>
          </div>

          <div className="lg:col-span-5">
            <EditorialImage
              src={HERO_IMAGE_PATH}
              alt="Matte stoneware vessel holding sage and olive branches on natural cream linen in soft Nordic morning light"
              priority
              fallbackClassName="bg-cream/65"
              fallback={
                <svg
                  viewBox="0 0 360 270"
                  className="h-auto w-full"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                >
                  <rect x="20" y="16" width="320" height="238" stroke="#C9B69B" strokeWidth="1" />
                  <circle cx="180" cy="135" r="58" fill="#EDE3D3" stroke="#929477" strokeWidth="1" />
                  <path
                    d="M40 194C90 194 124 162 180 162C236 162 270 194 320 194"
                    stroke="#795C49"
                    strokeWidth="1.25"
                  />
                </svg>
              }
            />
          </div>
        </div>
      </div>
    </section>
  );
}
