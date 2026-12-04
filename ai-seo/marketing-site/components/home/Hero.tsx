import Image from 'next/image';
import { Button } from '@/components/ui/Button';
import { Bluf } from '@/components/ui/Bluf';
import { SITE } from '@/lib/site';
import { GOOGLE_PROFILE_URL, REVIEW_TOTALS } from '@/lib/testimonials';
import { HeroAnswer } from '@/components/home/Artefacts';

/**
 * Thin proof row under the hero. Every item links to something public and
 * checkable; nothing here is a claim the visitor has to take on trust.
 */
const DIRECTORIES = [
  { name: 'Clutch', url: 'https://clutch.co/profile/afrishield-ai' },
  { name: 'GoodFirms', url: 'https://www.goodfirms.co/company/afrishield-ai' },
  { name: 'TechBehemoths', url: 'https://techbehemoths.com/company/afrishield-ai' },
].filter((d) => SITE.profiles.includes(d.url));

function ProofRow() {
  const link = 'underline-offset-4 hover:text-ink hover:underline';
  return (
    <div className="border-y border-ink/10 py-5">
      <ul className="flex flex-wrap items-center gap-x-8 gap-y-3 text-small font-medium text-ink/65">
        <li>
          <a href={GOOGLE_PROFILE_URL} target="_blank" rel="noopener" className={link}>
            <span className="text-green-600" aria-hidden="true">★</span> {REVIEW_TOTALS.google.rating} on
            Google · {REVIEW_TOTALS.google.count} reviews
          </a>
        </li>
        <li>
          Listed on{' '}
          {DIRECTORIES.map((d, i) => (
            <span key={d.name}>
              {i > 0 ? ' · ' : ''}
              <a href={d.url} target="_blank" rel="noopener" className={link}>
                {d.name}
              </a>
            </span>
          ))}
        </li>
        <li>
          <a href="/blog/barometre-ia-cameroun-2026" className={link}>
            Authors of the Baromètre IA Cameroun 2026
          </a>
        </li>
      </ul>
    </div>
  );
}

/** H1 words, split so each can rise in. The text content is unchanged. */
const H1_WORDS = ['Are', 'your', 'customers', 'finding', 'your', 'business', 'on', 'Google', 'and'];
const H1_GREEN_FROM = 7; // "Google and AI search?" is green; "AI search?" is underlined
const H1_MARK = 'AI search?';

/** Decorative engine ribbon under the hero; aria-hidden, so it adds no copy. */
const RIBBON = ['Google Search', 'Google Maps', 'ChatGPT', 'Gemini', 'Perplexity', 'Claude', 'Copilot'];

const PHOTO = {
  src: '/images/home-hero-clinic.webp',
  alt: "A smiling doctor in a white coat listens to a patient's chest with a stethoscope.",
  // Same src and sizes for both placements, so the browser fetches it once.
  sizes: '100vw',
};

export function Hero() {
  return (
    <section className="surface-light pb-[72px]">
      {/*
       * Cinematic hero, 2026-12-04. Ben's brief: an African clinic scene (a
       * Black female doctor with a Black patient) and a hero that feels like a
       * top digital platform, not flat - benchmark: the Ojong Consulting hero.
       * The hero alone goes dark (ink, like the nav it sits under) with the
       * photo full-bleed on a slow zoom; every section below stays light, so
       * the 2026-11-04 "the site is dark" feedback still holds for the page.
       * H1 text, copy, buttons, destinations and tracking are unchanged.
       *
       * History: Answer Card hero (2026-11-30, optometrist photo on cream);
       * daylight Lagos skyline (2026-11-04); dusk skyline before that.
       */}
      <div className="ah-hero">
        {/* Desktop: the photo fills the hero behind an ink wash. */}
        <div className="ah-bg hidden lg:block" aria-hidden="true">
          <Image
            src={PHOTO.src}
            alt=""
            fill
            priority
            sizes={PHOTO.sizes}
            className="object-cover object-[70%_35%]"
          />
        </div>

        <div className="container-page">
          <div className="container-inner">
            <div className="flex flex-col pb-14 pt-[112px] md:pt-[136px] lg:min-h-[min(calc(100svh-52px),900px)] lg:justify-center lg:pb-[150px] lg:pt-[150px]">
              <div className="max-w-[660px]">
                {/*
                 * Conversion rework, 2026-11 (reports/homepage-conversion-audit-2026-11-23.md):
                 * the free AI-visibility check is the first step, the call second.
                 *
                 * The brand name stays inside the H1, on its own line. Google
                 * resolves "AfriShield AI" to afrishield.org - a different company
                 * - partly because this page's primary heading once never said the
                 * name. The question is the headline; the name keeps the entity.
                 */}
                <h1 className="mt-0">
                  <span className="eyebrow-dark ah-eyebrow ah-fade">
                    <span>
                      AfriShield AI<span className="hidden sm:inline"> · AI visibility for African businesses</span>
                    </span>
                  </span>
                  <span className="sr-only">: </span>
                  <span className="h1 mt-5 block max-w-[19ch] text-white sm:mt-7">
                    {H1_WORDS.map((word, i) => (
                      <span key={i}>
                        <span className="ah-w">
                          <span
                            className={i >= H1_GREEN_FROM ? 'text-green-300' : undefined}
                            style={{ animationDelay: `${0.12 + i * 0.07}s` }}
                          >
                            {word}
                          </span>
                        </span>{' '}
                      </span>
                    ))}
                    <span className="ah-w">
                      <span className="ah-mark" style={{ animationDelay: `${0.12 + H1_WORDS.length * 0.07}s` }}>
                        {H1_MARK}
                        <svg viewBox="0 0 400 18" preserveAspectRatio="none" aria-hidden="true">
                          <path d="M2 13 C 90 3, 210 3, 398 9" />
                        </svg>
                      </span>
                    </span>
                  </span>
                </h1>
                <p
                  className="ah-slide mt-6 max-w-[52ch] text-lead text-white/80 sm:mt-8"
                  style={{ animationDelay: '0.75s' }}
                >
                  Discover whether ChatGPT, Gemini, Perplexity and Google can find and
                  recommend your business. Get a clear assessment of your online
                  visibility and what to improve to attract more customers.
                </p>
                <div className="ah-fade mt-8 flex flex-wrap gap-3 sm:mt-10" style={{ animationDelay: '0.9s' }}>
                  <Button
                    href="/ai-visibility-check"
                    variant="accent"
                    className="h-12 w-full px-4 text-[12.5px] shadow-[0_10px_40px_-10px_rgba(92,190,145,0.6)] sm:w-auto sm:px-7 sm:text-[14px]"
                    cta={{ location: 'hero', target: 'free_check' }}
                  >
                    Get my free AI visibility check
                  </Button>
                  <Button
                    href="/contact"
                    variant="ghost-dark"
                    className="h-12 bg-white/5 backdrop-blur-sm"
                    cta={{ location: 'hero', target: 'consultation' }}
                  >
                    Book a consultation
                  </Button>
                </div>
                <p className="ah-fade mt-6 text-small font-medium text-white/70" style={{ animationDelay: '1.05s' }}>
                  Free · One-page visibility report · Delivered within 48 hours
                </p>
                {/* The Google rating and the Baromètre are shown once, in the linked
                    ProofRow under the hero (decision 2026-11-30). */}
              </div>

              {/* Desktop: the Answer Card floats over the photo, bottom right. */}
              <div
                className="ah-fade hidden xl:absolute xl:bottom-[104px] xl:right-[max(70px,calc((100vw-1264px)/2+70px))] xl:block"
                style={{ animationDelay: '1.25s' }}
              >
                <HeroAnswer tone="dark" className="ah-float" />
              </div>
              <div className="ah-fade mt-12 hidden lg:block xl:hidden" style={{ animationDelay: '1.25s' }}>
                <HeroAnswer tone="dark" />
              </div>

              {/* Below lg: the photo becomes a framed, full-colour panel. */}
              <div className="relative mt-12 lg:hidden">
                <div className="ah-frame relative aspect-[4/3] rounded-card sm:aspect-[16/10]">
                  <Image
                    src={PHOTO.src}
                    alt={PHOTO.alt}
                    fill
                    sizes={PHOTO.sizes}
                    className="object-cover object-[62%_40%]"
                  />
                </div>
                <div className="ah-fade relative z-10 -mt-16 px-3 sm:-mt-20" style={{ animationDelay: '1.1s' }}>
                  <HeroAnswer tone="dark" className="mx-auto" />
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="ah-ribbon lg:absolute lg:inset-x-0 lg:bottom-0" aria-hidden="true">
          <div className="ah-track">
            {[0, 1].map((copy) => (
              <div key={copy} className="flex">
                {RIBBON.map((name) => (
                  <span key={name} className="ah-item">
                    {name}
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="container-page mt-[56px]">
        <div className="container-inner">
          {/* GEO answer block — factual, entity-dense, in the server HTML. */}
          <ProofRow />
          <Bluf className="mt-10 max-w-[70ch]" tone="light">
            AfriShield AI is an AI visibility (GEO) and AI SEO firm for African
            businesses, focused on private clinics and hospitality. Through
            AfriShield Research it publishes the Africa AI Visibility Index series,
            including the Baromètre IA Cameroun 2026. Its work covers visibility in
            ChatGPT, Gemini, Perplexity, Claude and Google, technical SEO and AI-crawler
            access, content and local search across West, Central, East and Southern
            Africa, from USD 150 a month, reported monthly in plain numbers. It also
            runs EVA, an AI assistant that answers customers on WhatsApp.
          </Bluf>
        </div>
      </div>
    </section>
  );
}
