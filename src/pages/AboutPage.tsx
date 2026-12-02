import {ArrowLeft, ArrowRight} from 'lucide-react';
import type {NavItem} from '../config/links';

interface AboutPageProps {
  onNavigate: (id: NavItem['id']) => void;
}

export function AboutPage({onNavigate}: AboutPageProps) {
  return (
    <main id="main-content" className="flex-1 border-b border-rule bg-paper">
      <article
        aria-labelledby="about-page-heading"
        className="mx-auto max-w-2xl px-6 py-20 sm:py-28 lg:py-32"
      >
        <header className="border-b border-rule pb-10 sm:pb-12">
          <h1
            id="about-page-heading"
            className="font-serif text-[clamp(2.25rem,4.6vw,3.5rem)] leading-[1.1] tracking-[-0.015em] text-ink [text-wrap:balance]"
          >
            A note from the creator
          </h1>
        </header>

        <div className="mt-12 space-y-14 sm:mt-16 sm:space-y-16">
          <section aria-labelledby="why-started-heading">
            <h2
              id="why-started-heading"
              className="font-serif text-2xl leading-[1.25] text-ink sm:text-[1.75rem]"
            >
              Why I started Mjuk Collective
            </h2>
            <div className="mt-6 space-y-5 font-sans text-[17px] leading-[1.8] text-ink-muted">
              <p>Hi, I&apos;m Fleur. I&apos;m the person behind Mjuk Collective.</p>
              <p>
                Mjuk Collective started from a simple thought: what if I could create little things
                that might make everyday life a bit easier for someone?
              </p>
              <p>
                I&apos;ve experienced what it&apos;s like to struggle with fear of failure, put too
                much pressure on yourself and feel overwhelmed by the expectations you carry. I know
                how easily everyday life can start to feel like one long list of things you should
                be doing, achieving or getting right.
              </p>
              <p>
                Sometimes, even the smallest things can feel difficult when your mind is already
                full.
              </p>
              <p>
                And I started wondering whether there might be simple tools that could help. Not
                complicated systems, not another list of things to keep up with, but small,
                thoughtful spaces to organise your thoughts, find some clarity or simply make a
                little room to breathe.
              </p>
              <p>That&apos;s where Mjuk Collective began.</p>
            </div>
          </section>

          <section aria-labelledby="why-free-heading" className="border-t border-rule/80 pt-12">
            <h2
              id="why-free-heading"
              className="font-serif text-2xl leading-[1.25] text-ink sm:text-[1.75rem]"
            >
              Why make it free?
            </h2>
            <div className="mt-6 space-y-5 font-sans text-[17px] leading-[1.8] text-ink-muted">
              <p>
                I don&apos;t believe that helpful tools should only be available to people who can
                afford them.
              </p>
              <p>
                I also don&apos;t want to create another platform that makes people feel like they
                need to be more productive, spend more time online or constantly improve themselves.
              </p>
              <p>Life is already demanding enough.</p>
              <p>
                I want Mjuk Collective to be a place where you can find something useful without
                subscriptions, paywalls or pressure. Just tools that you can try whenever you need
                them.
              </p>
            </div>
          </section>

          <section aria-labelledby="what-believe-heading" className="border-t border-rule/80 pt-12">
            <h2
              id="what-believe-heading"
              className="font-serif text-2xl leading-[1.25] text-ink sm:text-[1.75rem]"
            >
              A little more about what I believe
            </h2>
            <div className="mt-6 space-y-5 font-sans text-[17px] leading-[1.8] text-ink-muted">
              <p>
                I believe that rest is productive in its own way. That having hobbies, spending time
                with people you love and doing absolutely nothing sometimes are all part of a
                meaningful life.
              </p>
              <p>
                I also believe that productivity starts with how we feel, not simply with how much
                we manage to get done. It&apos;s difficult to focus, think clearly or do our best
                work when our minds are already crowded with worries, expectations and things we
                haven&apos;t had the chance to process.
              </p>
              <p>
                We often try to push ourselves to do more, even when we&apos;re already running on
                empty. But constantly striving to be productive when your head is full can become
                counterproductive. Sometimes, pushing through only adds more pressure to a mind that
                is already asking for a break.
              </p>
              <p>
                I think there&apos;s something important about making space for yourself first.
                Taking a moment to breathe, untangle your thoughts and find a little clarity. Not
                because you need to become more productive afterwards, but because you deserve to
                feel a little lighter.
              </p>
              <p>
                I believe that small steps count, that things don&apos;t always have to be perfect
                and that asking for a little help should never feel like a failure.
              </p>
              <p>And I believe that creating something small can still make a difference.</p>
            </div>
          </section>

          <section aria-labelledby="one-last-thing-heading" className="border-t border-rule/80 pt-12">
            <h2
              id="one-last-thing-heading"
              className="font-serif text-2xl leading-[1.25] text-ink sm:text-[1.75rem]"
            >
              One last thing
            </h2>
            <div className="mt-6 space-y-5 font-sans text-[17px] leading-[1.8] text-ink-muted">
              <p>Mjuk Collective is just me, building these tools one project at a time.</p>
              <p>
                I don&apos;t know whether every tool I make will help everyone. I don&apos;t even
                know whether they&apos;ll make a difference for many people.
              </p>
              <p>
                But maybe someone will find Ordna useful when life feels a little disorganised.
                Maybe someone will open Klar when their thoughts become overwhelming. Maybe one of
                these little tools will make someone&apos;s day just a bit easier.
              </p>
              <p>And honestly, that&apos;s enough reason for me to try.</p>
              <p>Thank you for being here.</p>
            </div>

            <div className="mt-10 font-sans text-[17px] leading-[1.8] text-ink">
              <p className="font-semibold">Made with care,</p>
              <p className="mt-1 font-serif text-xl italic text-earth">Fleur</p>
            </div>
          </section>
        </div>

        <nav
          aria-label="Continue exploring"
          className="mt-16 flex flex-wrap items-center justify-between gap-6 border-t border-rule pt-8"
        >
          <a
            href="/"
            onClick={(event) => {
              event.preventDefault();
              onNavigate('home');
            }}
            className="group inline-flex min-h-[44px] items-center gap-2 text-sm text-ink-muted transition-colors duration-200 hover:text-ink"
          >
            <ArrowLeft
              className="h-4 w-4 transition-transform duration-200 group-hover:-translate-x-0.5"
              strokeWidth={1.5}
              aria-hidden="true"
            />
            <span>Back to home</span>
          </a>

          <a
            href="/#tools"
            onClick={(event) => {
              event.preventDefault();
              onNavigate('tools');
            }}
            className="group inline-flex min-h-[44px] items-center gap-2 text-sm font-medium text-earth transition-colors duration-200 hover:text-earth-deep"
          >
            <span>Explore our tools</span>
            <ArrowRight
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
              strokeWidth={1.5}
              aria-hidden="true"
            />
          </a>
        </nav>
      </article>
    </main>
  );
}
