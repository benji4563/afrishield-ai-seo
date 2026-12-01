import { NicheIcon } from '@/components/home/Artefacts';

/** The verticals in the GEO plan agreed on 2026-11-18, in priority order. */
const SECTORS = [
  { name: 'Eye clinics & opticians', icon: 'eye' },
  { name: 'Private clinics', icon: 'clinic' },
  { name: 'Hotels & lodges', icon: 'bed' },
  { name: 'Safari operators', icon: 'binoculars' },
  { name: 'Spas & salons', icon: 'spa' },
  { name: 'Coworking spaces', icon: 'desk' },
];

export function TrustStrip() {
  return (
    <div className="border-y border-ink/10 bg-white py-9 text-ink">
      <div className="container-page">
        <div className="container-inner">
          <p className="text-center text-small font-medium text-ink/70">
            Built for service businesses that get found or get forgotten
          </p>
          <ul className="mx-auto mt-6 grid w-fit grid-cols-1 gap-x-12 gap-y-4 sm:grid-cols-2 lg:grid-cols-3">
            {SECTORS.map((sector) => (
              <li
                key={sector.name}
                className="flex items-center gap-2.5 font-display text-[15px] font-semibold text-ink/65"
              >
                <NicheIcon name={sector.icon} className="h-6 w-6 shrink-0 text-green-600" />
                {sector.name}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
