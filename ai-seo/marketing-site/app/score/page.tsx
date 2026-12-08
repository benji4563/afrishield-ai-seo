import type { Metadata } from 'next';
import { ScoreQuiz, type ScoreParams } from '@/components/score/ScoreQuiz';
import { SITE_URL } from '@/lib/site';

const TITLE = 'Score de visibilité gratuit pour restaurants et salons';
const DESCRIPTION =
  '8 questions, 60 secondes : votre score sur 100 et les 3 corrections qui comptent le plus pour être trouvé sur Google et recevoir plus de réservations au Cameroun.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: '/score',
    languages: { 'fr-CM': '/score', 'en-CM': '/visibility-score' },
  },
  openGraph: { title: TITLE, description: DESCRIPTION, url: `${SITE_URL}/score`, type: 'website', locale: 'fr_FR' },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION },
};

type SearchParams = Promise<Record<string, string | string[] | undefined>>;

function pick(value: string | string[] | undefined): string | undefined {
  return Array.isArray(value) ? value[0] : value;
}

export default async function ScorePage({ searchParams }: { searchParams: SearchParams }) {
  const sp = await searchParams;
  const params: ScoreParams = { src: pick(sp.src), l: pick(sp.l), t: pick(sp.t), c: pick(sp.c), n: pick(sp.n) };
  return (
    <section lang="fr" className="surface-dark min-h-[80vh] pb-[110px] pt-[120px]">
      <div className="container-page">
        <div className="container-inner max-w-[760px]">
          <ScoreQuiz lang="fr" params={params} />
        </div>
      </div>
    </section>
  );
}
