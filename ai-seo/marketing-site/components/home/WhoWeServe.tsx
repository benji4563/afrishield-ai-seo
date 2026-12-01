import { Section, SectionHeader } from '@/components/ui/Section';

const SEGMENTS = [
  {
    img: '/images/serve-small-dentist.jpg',
    alt: 'A dentist in blue scrubs examines a patient in a dental clinic in Lagos, Nigeria.',
    label: 'Small business',
    body: 'The shop, the salon, the one-person practice. Found by the neighbourhood already looking for them.',
  },
  {
    img: '/images/serve-mid-lodge.jpg',
    alt: 'Four smiling lodge staff in matching uniforms on the wooden steps of a lodge in Uganda.',
    label: 'Growing & mid-market',
    body: 'Several services, more than one city, and competitors who already invest in being found.',
  },
  {
    img: '/images/serve-corporate-accountant.jpg',
    alt: 'An accountant in a suit reviews financial documents with a client across an office desk.',
    label: 'Corporate & professional',
    body: 'Firms where trust drives the sale — insurers, accountants, lawyers, consultancies.',
  },
];

export function WhoWeServe() {
  return (
    <Section tone="light">
      <SectionHeader
        eyebrow="Who we serve"
        tone="light"
        title="Built for African businesses, at every size"
        blurb="From a single kiosk to a firm across several markets — the same three loops, priced so the smallest business can start."
      />
      <div className="mt-12 grid gap-5 md:grid-cols-3">
        {SEGMENTS.map((segment) => (
          <article key={segment.label} className="overflow-hidden border border-ink/10 bg-white">
            <div className="aspect-[1200/720] overflow-hidden">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={segment.img}
                alt={segment.alt}
                width={1200}
                height={720}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="p-6">
              <h3 className="font-display text-[17px] font-semibold text-ink">{segment.label}</h3>
              <p className="mt-3 text-small body-dim-light">{segment.body}</p>
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}
