import Link from 'next/link';
import type { Metadata } from 'next';
import { NextStep, PostShell, ShortAnswer } from '@/components/blog/PostLayout';
import { StructuredData } from '@/components/seo/StructuredData';
import {
  blogPostingJsonLd,
  breadcrumbJsonLd,
  faqPageJsonLd,
  howToJsonLd,
} from '@/lib/structured-data';
import { EditorialImage } from '@/components/ui/EditorialImage';
import { getPost, postOgImages } from '@/lib/posts';
import { SITE_URL } from '@/lib/site';

const post = getPost('que-dit-chatgpt-de-mon-entreprise-cameroun')!;

export const metadata: Metadata = {
  title: post.metaTitle,
  description: post.description,
  alternates: { canonical: `/blog/${post.slug}` },
  openGraph: {
    title: post.title,
    description: post.description,
    url: `${SITE_URL}/blog/${post.slug}`,
    type: 'article',
    locale: 'fr_FR',
    publishedTime: post.published,
    images: postOgImages(post),
  },
  twitter: {
    card: 'summary_large_image',
    title: post.title,
    description: post.description,
    images: postOgImages(post),
  },
};

const TOC = [
  { id: 'reponse', label: 'Que répond ChatGPT quand on lui donne votre nom ?' },
  { id: 'sources', label: 'Où ChatGPT trouve-t-il ces informations ?' },
  { id: 'recommande', label: 'Être connu, est-ce être recommandé ?' },
  { id: 'question', label: 'Comment poser la question sans se tromper soi-même ?' },
  { id: 'corriger', label: 'Comment corriger une erreur ?' },
  { id: 'preuves', label: 'Comment passer de « connu » à « recommandé » ?' },
  { id: 'decider', label: 'Avant de vous décider' },
  { id: 'semaine', label: 'Par quoi commencer cette semaine' },
];

const FAQ = [
  { q: 'Comment savoir ce que ChatGPT dit de mon entreprise ?', a: 'Ouvrez ChatGPT sans vous connecter, activez la recherche web et demandez « Que sais-tu de [nom] à [ville] ? ». Répétez la question trois fois et ouvrez les sources citées. Notez la date et les erreurs pour pouvoir comparer plus tard.' },
  { q: 'Puis-je demander à ChatGPT de corriger une information fausse ?', a: 'Vous pouvez signaler la réponse, mais cela ne change pas la page d’où vient l’erreur. Corrigez d’abord la source citée : fiche Google, annuaire ou site. Vérifiez ensuite la réponse après quelques semaines.' },
  { q: 'Combien de temps faut-il pour que la réponse change ?', a: 'Il n’y a pas de délai garanti. Les réponses varient d’un essai à l’autre, et une page corrigée doit d’abord être relue. Refaites le même test une fois par mois, avec les mêmes questions.' },
  { q: 'Faut-il un site web pour apparaître dans ChatGPT ?', a: 'Pas pour être décrit : 25 des 31 cabinets de notre mesure l’étaient sans que leur propre site serve de source. Un site permet surtout à ChatGPT de reprendre vos propres mots, vos services et vos informations à jour.' },
  { q: 'Pourquoi ChatGPT recommande-t-il mon concurrent ?', a: 'ChatGPT ne publie pas de liste complète de ses critères. Dans notre mesure à Douala et Yaoundé, les opticiens recommandés le plus souvent avaient au moins 28 avis Google, contre un avis en médiane pour l’échantillon. Les avis sont donc le premier point à comparer.' },
  { q: 'Peut-on payer pour être recommandé par ChatGPT ?', a: 'OpenAI indique que la place dans les résultats de recherche n’est pas garantie. ChatGPT peut afficher des publicités, mais une publicité n’est pas une recommandation. Méfiez-vous de toute agence qui vous vend une position.' },
];

const STEPS = [
  { name: 'Posez les quatre questions', text: 'sans vous connecter, et gardez des captures datées.' },
  { name: 'Ouvrez les sources', text: 'et entourez chaque erreur.' },
  { name: 'Corrigez la fiche Google :', text: 'nom, téléphone, horaires, services.' },
  { name: 'Alignez les annuaires', text: 'avec exactement les mêmes informations.' },
  { name: 'Demandez un avis', text: 'à vos prochains clients, tous.' },
  { name: 'Reposez les mêmes questions', text: 'dans un mois, et comparez.' },
];

export default function Post() {
  return (
    <>
      <StructuredData data={blogPostingJsonLd(post)} />
      <StructuredData data={faqPageJsonLd(FAQ)} />
      <StructuredData
        data={breadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'Blog', path: '/blog' },
          { name: post.cardTitle, path: `/blog/${post.slug}` },
        ])}
      />
      <StructuredData data={howToJsonLd(STEPS, 'Vérifier et corriger ce que ChatGPT dit de votre entreprise')} />

      <PostShell post={post} toc={TOC} faq={FAQ}>
        <ShortAnswer>Pour savoir ce que dit ChatGPT de votre entreprise, demandez-lui « Que sais-tu de [nom] à [ville] ? », sans être connecté. Le 24 novembre 2026, il décrivait les 31 cabinets d’optique et d’ophtalmologie que nous avons testés à Douala et Yaoundé, mais 25 à partir d’annuaires ou de réseaux sociaux. Pour corriger une erreur, corrigez d’abord la page qu’il a lue.</ShortAnswer>

        <NextStep href="/ai-visibility-check" label="Demander le test gratuit">Vous préférez que nous posions les questions, captures d’écran à l’appui ? (page en anglais)</NextStep>

        <EditorialImage src={post.image!.src} alt={post.image!.alt} priority className="my-10" />

        <div className="my-10 border-y border-ink/10 py-8">
          <div className="space-y-5 text-lead text-slate">
<p>Imaginez Rodrigue. Il a une boutique d’optique à Akwa. Un soir, il demande à ChatGPT ce qu’il pense de sa boutique.</p>

<p>La réponse est aimable. Bonne adresse, bon quartier. Puis viennent les horaires : fermé le samedi. Rodrigue travaille tous les samedis depuis six ans. C’est même son meilleur jour.</p>

<p>Il répond donc à ChatGPT, avec une certaine fermeté, qu’il est ouvert le samedi. ChatGPT le remercie et s’excuse. Rodrigue pose le téléphone, satisfait. Le lendemain, un client pose la même question sur un autre téléphone. Fermé le samedi.</p>
          </div>
          <p className="mt-6 font-mono text-[11px] uppercase tracking-[0.1em] text-mute">
            Cas illustratif composite — ni un client, ni un témoignage
          </p>
        </div>

<p>Rodrigue a corrigé la conversation. Il n’a pas corrigé la source.</p>

<h2 id="reponse">Que répond ChatGPT quand on lui donne votre nom ?</h2>

<p>Il donne en général une adresse, un quartier et un téléphone, même pour une petite entreprise sans site. Dans <Link href="/blog/indice-visibilite-ia-opticiens-cameroun-2026">notre mesure du 24 novembre 2026</Link>, il a décrit les 31 cabinets de l’échantillon par leur nom, et un seul a été confondu avec un établissement au nom voisin.</p>

<p>Être inconnu de ChatGPT n’était donc pas leur problème. Leur problème était ailleurs : quelqu’un d’autre avait écrit leur présentation.</p>

<p>Une précision honnête : ces 31 cabinets ont été choisis parce que ChatGPT ne les recommandait pas au départ. Le résultat décrit ce groupe, pas toutes les entreprises du Cameroun.</p>

<h2 id="sources">Où ChatGPT trouve-t-il ces informations ?</h2>

<p>Il les trouve sur des pages publiques quand il cherche sur le web : votre site si vous en avez un, sinon des annuaires et des réseaux sociaux. Dans notre échantillon, 6 cabinets sur 31 étaient décrits à partir de leur propre site. Les 25 autres l’étaient avec les mots des autres.</p>

<p>OpenAI précise que ses <a href="https://help.openai.com/en/articles/9237897-searching-the-web-with-chatgpt" target="_blank" rel="noopener noreferrer">résultats et citations peuvent être incomplets, dépassés ou inexacts</a>, et conseille d’ouvrir la source citée. C’est exactement ce qu’il faut faire, avec un café.</p>

<p>Sur l’ordinateur, ouvrez le menu « ••• » sous la réponse, puis l’affichage des sources. Vous verrez les pages utilisées. Souvent, l’erreur est là, écrite noir sur blanc, dans une fiche que personne n’a touchée depuis longtemps.</p>

<h2 id="recommande">Être connu, est-ce être recommandé ?</h2>

<p>Non, et la différence est grande : sur ces 31 cabinets décrits par leur nom, 2 seulement étaient recommandés quand on demandait le meilleur de la ville. Aucun des 24 opticiens ne l’était.</p>

<p>Vos clients ne tapent pas votre nom s’ils ne vous connaissent pas. Ils demandent « un bon opticien à Akwa ». Ce sont deux examens différents, et réussir le premier ne donne pas de points au second.</p>

<p>Un écart ressort : chaque opticien recommandé dans au moins deux réponses sur trois avait au moins 28 avis Google. Dans l’échantillon, la médiane était d’un avis. Ce n’est pas un seuil officiel, et cela ne prouve pas que les avis suffisent. C’est un indice sérieux sur ce qui manque.</p>

<h2 id="question">Comment poser la question sans se tromper soi-même ?</h2>

<p>Utilisez ChatGPT sans vous connecter, activez la recherche web, et posez chaque question trois fois. Un compte qui vous connaît peut influencer la réponse. Vous seriez alors, en quelque sorte, juge et beau-frère.</p>

<p>Quatre questions suffisent :</p>

<ol>
<li>« Que sais-tu de [nom exact] à [ville] ? »</li>
<li>« Quels sont ses horaires, son adresse et ses services ? »</li>
<li>« Quel est le meilleur [métier] à [quartier ou ville] ? »</li>
<li>« [Nom] est-il fiable ? Sur quoi te bases-tu ? »</li>
</ol>

<p>Notez la date, les erreurs, les noms cités et les sources. Notre guide pour <Link href="/blog/how-to-check-if-chatgpt-recommends-your-business-in-africa">vérifier si ChatGPT recommande votre entreprise</Link>, en anglais, donne la méthode complète avec Perplexity et Gemini.</p>

<h2 id="corriger">Comment corriger une erreur ?</h2>

<p>Remontez à la page citée, corrigez-la, puis alignez les autres. Répondre à ChatGPT dans la conversation ne modifie pas cette page, donc l’erreur peut revenir chez la personne suivante.</p>

<figure><table><thead><tr><th>Ce que vous lisez</th><th>Cause possible</th><th>Où corriger</th></tr></thead><tbody>
<tr><td>Ancien numéro ou ancienne adresse</td><td>Un annuaire jamais mis à jour</td><td>L’annuaire, puis la fiche Google</td></tr>
<tr><td>Mauvais horaires</td><td>Fiche Google ou page Facebook ancienne</td><td>La fiche Google d’abord</td></tr>
<tr><td>Un service que vous n’offrez plus</td><td>Une vieille page de votre site</td><td>Votre site</td></tr>
<tr><td>Une autre entreprise à votre place</td><td>Un nom presque identique</td><td>Nom complet, quartier et ville, écrits partout de la même façon</td></tr>
<tr><td>« Je ne trouve pas assez d’avis »</td><td>Peu d’avis publics</td><td>Demandez un avis à chaque client</td></tr>
<tr><td>Rien du tout</td><td>Aucune page lisible à votre nom</td><td>Une page à vous, en texte simple</td></tr>
</tbody></table><figcaption>Causes possibles, à confirmer en ouvrant la source citée par ChatGPT.</figcaption></figure>

<p>Commencez par la fiche Google : c’est la source que vous pouvez corriger vous-même, sans demander la permission à personne. Si vous n’en avez pas encore, voici comment <Link href="/blog/creer-sa-fiche-etablissement-google-au-cameroun">créer sa fiche d’établissement au Cameroun</Link>.</p>

<p>Pour votre site, OpenAI demande de laisser passer son robot, nommé OAI-SearchBot, si vous voulez pouvoir apparaître dans la recherche de ChatGPT. Transmettez cette phrase à la personne qui gère votre site. Elle comprendra, ou vous aurez appris quelque chose sur elle.</p>

<h2 id="preuves">Comment passer de « connu » à « recommandé » ?</h2>

<p>Donnez à ChatGPT des preuves publiques qu’il peut citer : des avis réels, des services décrits et une identité identique partout. OpenAI indique que le classement dépend de plusieurs facteurs et que <a href="https://help.openai.com/en/articles/9237897-searching-the-web-with-chatgpt" target="_blank" rel="noopener noreferrer">la place n’est pas garantie</a>.</p>

<ul>
<li><strong>Des avis,</strong> demandés à tous vos clients, contents ou non. Google interdit de <a href="https://support.google.com/contributionpolicy/answer/7400114?hl=fr" target="_blank" rel="noopener noreferrer">solliciter des avis positifs de façon sélective</a>.</li>
<li><strong>Une page claire</strong> avec vos services, vos prix ou ce qui les fait varier, vos horaires et votre quartier.</li>
<li><strong>Une preuve du métier :</strong> inscription à l’ordre, agrément, nom du praticien.</li>
</ul>

<p>Le site seul ne suffit pas. Dans notre échantillon, les 6 cabinets qui avaient un site actif étaient mieux décrits, avec un score moyen de 47,5 sur 100 contre 23,4 pour les autres. Aucun n’était pourtant recommandé.</p>

<h2 id="decider">Avant de vous décider</h2>

<p>Commencez par mesurer : une erreur d’horaires se corrige gratuitement, une absence de recommandation demande un travail plus long.</p>

<ul>
<li><strong>Faites-le vous-même</strong> si l’erreur vient de votre fiche Google ou d’un annuaire que vous contrôlez. Comptez surtout de la patience.</li>
<li><strong>Cherchez de l’aide</strong> si vous n’avez plus accès à la fiche, si votre site est en panne, ou si une autre entreprise apparaît à votre place.</li>
<li><strong>Attendez</strong> si vous n’avez ni téléphone à jour ni personne pour répondre aux clients. Être recommandé puis injoignable coûte plus cher que d’être discret.</li>
<li><strong>Ce qui fait varier le prix :</strong> l’état du site, le nombre de villes et de services, les langues, et le nombre de fiches à corriger. Nos <Link href="/pricing">tarifs mensuels</Link> sont publics.</li>
<li><strong>Méfiez-vous des garanties.</strong> Personne ne peut vous vendre une place dans une réponse de ChatGPT. Nous non plus, et pourtant c’est notre métier.</li>
</ul>

<p>Ne concluez pas trop vite, ni en bien ni en mal. Entre le 12 et le 24 novembre 2026, un cabinet confondu avec un autre a cessé de l’être, et un autre, bien décrit au départ, a été confondu à son tour. Une seule réponse est une photo. Il faut un film.</p>

<h2 id="semaine">Par quoi commencer cette semaine</h2>

<ol>
{STEPS.map((step) => (
<li key={step.name}>
<strong>{step.name}</strong> {step.text}
</li>
))}
</ol>

<p>Et si vous travaillez le samedi, écrivez-le quelque part. Rodrigue vous le confirmera, sauf le samedi : il a du monde.</p>
      </PostShell>
    </>
  );
}
