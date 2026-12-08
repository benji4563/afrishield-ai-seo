import type { Metadata } from 'next';
import { ScoreQuiz, type ScoreParams } from '@/components/score/ScoreQuiz';
import { SITE_URL } from '@/lib/site';

const TITLE = 'Free visibility score for restaurants and salons';
const DESCRIPTION =
  '8 questions, 60 seconds: your score out of 100 and the 3 fixes that matter most to be found on Google and get more bookings in Cameroon.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: '/visibility-score',
    languages: { 'fr-CM': '/score', 'en-CM': '/visibility-score' },
  },
  openGraph: { title: TITLE, description: DESCRIPTION, url: `${SITE_URL}/visibility-score`, type: 'website' },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION },
};

type SearchParams = Promise<Record<string, string | string[] | undefined>>;

function pick(value: string | string[] | undefined): string | undefined {
  return Array.isArray(value) ? value[0] : value;
}

export default async function VisibilityScorePage({ searchParams }: { searchParams: SearchParams }) {
  const sp = await searchParams;
  const params: ScoreParams = { src: pick(sp.src), l: pick(sp.l), t: pick(sp.t), c: pick(sp.c), n: pick(sp.n) };
  return (
    <section className="surface-dark min-h-[80vh] pb-[110px] pt-[120px]">
      <div className="container-page">
        <div className="container-inner max-w-[760px]">
          <ScoreQuiz lang="en" params={params} />
        </div>
      </div>
    </section>
  );
}
