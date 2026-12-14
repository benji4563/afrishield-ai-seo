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

const post = getPost('plus-de-clientes-salon-coiffure-institut-douala-yaounde')!;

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
  { id: 'voisine', label: 'Pourquoi les clientes vont chez la voisine' },
  { id: 'tarifs', label: 'Afficher ses tarifs en ligne' },
  { id: 'rendez-vous', label: 'Éviter les rendez-vous annulés et l’attente' },
  { id: 'avis-plus', label: 'Avoir plus d’avis Google sans tricher' },
  { id: 'avis-negatif', label: 'Répondre à un avis négatif' },
  { id: 'recherches', label: 'Sortir sur « massage Douala » ou « spa Bonapriso »' },
  { id: 'avant-de-decider', label: 'Avant de décider' },
];

const FAQ = [
  {
    q: 'Comment attirer la clientèle dans un salon de coiffure au Cameroun ?',
    a: 'Publiez vos prestations avec leurs prix, confirmez chaque rendez-vous par écrit sur WhatsApp et demandez un avis Google à chaque cliente. Indiquez aussi votre quartier sur votre fiche Google, car les clientes cherchent souvent par quartier.',
  },
  {
    q: 'Faut-il afficher les prix des tresses en ligne ?',
    a: 'Oui, avec ce qui fait varier le prix : longueur, mèches fournies ou non, durée. Une fourchette honnête vaut mieux qu’un silence qui pousse la cliente à demander ailleurs.',
  },
  {
    q: 'Faut-il une application de réservation pour son salon ?',
    a: 'Pas forcément. Au Cameroun, les clientes réservent surtout sur WhatsApp. Un agenda unique, des confirmations écrites et un rappel la veille règlent la plupart des problèmes de rendez-vous.',
  },
  {
    q: 'Comment avoir plus d’avis Google pour son institut de beauté ?',
    a: 'Proposez le lien d’avis à chaque cliente, avec une carte QR à l’accueil et un message après la prestation. Les règles de Google interdisent de ne le proposer qu’aux clientes satisfaites.',
  },
  {
    q: 'Que répondre à une cliente mécontente sur Google ?',
    a: 'Remerciez-la, dites ce que vous avez corrigé et invitez-la à revenir, en trois phrases. Ne contestez pas les faits en public. Si l’avis est faux, signalez-le à Google depuis votre fiche.',
  },
  {
    q: 'Comment mon spa peut-il apparaître quand on cherche « massage Douala » ?',
    a: 'Remplissez votre fiche Google avec vos prestations exactes, votre quartier et vos horaires, ajoutez des photos et une page de soins avec les tarifs sur votre site. Aucune agence ne peut garantir une position ; ces informations donnent à Google de quoi vous proposer.',
  },
];

const STEPS = [
  {
    name: 'Confirmer le rendez-vous par écrit',
    text: 'Rendez-vous confirmé : jour, heure, prestation, durée approximative.',
  },
  {
    name: 'Envoyer un rappel la veille',
    text: 'On vous attend demain à telle heure. Toujours bon pour vous ?',
  },
  {
    name: 'Proposer deux créneaux en cas d’imprévu',
    text: 'Nous devons décaler votre rendez-vous. Voici deux créneaux possibles.',
  },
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
      <StructuredData
        data={howToJsonLd(STEPS, 'Confirmer les rendez-vous d’un salon de coiffure sur WhatsApp')}
      />

      <PostShell post={post} toc={TOC} faq={FAQ}>
        <ShortAnswer>
          Pour avoir plus de clientes dans un salon ou un institut à Douala et Yaoundé,{' '}
          <strong>publiez vos prestations avec leurs prix</strong>,{' '}
          <strong>confirmez chaque rendez-vous par écrit sur WhatsApp</strong>, et{' '}
          <strong>demandez un avis Google à chaque cliente</strong>. Sur 282 avis de 10 salons et
          spas lus le 8 décembre 2026, les reproches visaient surtout les prix flous et les
          rendez-vous mal tenus.
        </ShortAnswer>

        <NextStep href="/score?src=blog" label="Faites le score de visibilité en 60 secondes">
          Vous voulez savoir où votre salon perd des clientes ?
        </NextStep>

        <EditorialImage
          src={post.image!.src}
          alt={post.image!.alt}
          priority
          className="my-10"
        />

        <div className="my-10 border-y border-ink/10 py-8">
          <div className="space-y-5 text-lead text-slate">
            <p>
              Imaginez un institut à Bonapriso, un samedi de décembre. La gérante pose des tresses
              depuis 9 h. Son téléphone affiche 14 messages : « C’est combien les knotless ? », «
              Vous avez de la place demain ? », « Je peux venir à 15 h ? ». Elle répondra ce soir,
              vers 21 h.
            </p>
            <p>
              D’ici là, la moitié des clientes auront écrit à un autre salon, celui qui a affiché
              ses tarifs, ou à une coiffeuse à domicile trouvée sur Facebook. Le travail était
              excellent. Il n’a juste jamais été vu.
            </p>
          </div>
          <p className="mt-6 font-mono text-[11px] uppercase tracking-[0.1em] text-mute">
            Cas illustratif composite — ni un client, ni un témoignage
          </p>
        </div>

        <h2 id="voisine">Pourquoi les clientes vont chez la voisine ?</h2>

        <p>
          Les clientes choisissent le salon dont elles connaissent le prix et dont elles sont
          sûres d’obtenir le rendez-vous. Les avis que nous avons lus le montrent. Un couple
          demande la grille tarifaire d’un spa et s’entend répondre « qu’il n’y en avait pas ».
          Une cliente raconte que la main-d’œuvre « est passée de 15 000 fcfa à 18 000 » d’une
          visite à l’autre. Une autre note simplement : « pas de liste de prix ».
        </p>

        <p>
          La qualité du travail est rarement en cause dans ces avis. C’est l’incertitude qui fait
          fuir. Et elle se corrige avant même que la cliente pousse la porte.
        </p>

        <h2 id="tarifs">Faut-il afficher ses tarifs en ligne ?</h2>

        <p>
          Oui : publiez vos prestations avec un prix ou une fourchette, et dites ce qui fait
          varier le prix (longueur, mèches fournies ou non, durée). Les clientes cherchent déjà
          les prix : Google propose « spa douala prix », « spa yaoundé prix » et même « spa c’est
          yaoundé combien », et affiche la question « Combien coûte une tresse africaine chez un
          coiffeur ? ».
        </p>

        <p>
          Les grands instituts l’ont compris : pour « institut de beauté douala prix », les
          premiers résultats du 8 décembre 2026 étaient des pages de tarifs publiées par les
          salons eux-mêmes. Pour « prix tresses douala », ce sont des groupes Facebook et des
          services de coiffure à domicile. Si votre salon ne dit rien, d’autres répondent à sa
          place.
        </p>

        <p>
          Afficher vos prix ne vous oblige pas à baisser. Une cliente a écrit d’un institut : «
          les tarifs sont élevés il faudra donc être preparés ». Elle aurait préféré le savoir
          avant. Un prix clair attire les clientes qui peuvent le payer, et vous épargne les
          autres. Nous ne donnons ici aucun prix de tresses ou de soin : ils varient trop d’un
          salon à l’autre, et nous n’inventons pas de chiffres.
        </p>

        <h2 id="rendez-vous">Comment éviter les rendez-vous annulés et l’attente ?</h2>

        <p>
          Notez tous les rendez-vous au même endroit, confirmez-les par écrit, et envoyez un
          rappel la veille. Deux avis décrivent la même scène : une cliente arrive à l’heure, sur
          rendez-vous, et attend tout l’après-midi, ou passe après une cliente sans rendez-vous.
          Une autre, fidèle depuis douze ans, écrit que son rendez-vous a été annulé « et ce
          n’est pas la première fois ».
        </p>

        <p>
          Il n’y a pas besoin d’une application de réservation pour cela. Au Cameroun, « rendez
          vous coiffure en ligne » ne recueille pratiquement aucune recherche (0 par mois selon
          Google Keyword Planner, décembre 2026) : les clientes réservent sur WhatsApp. Trois
          réponses rapides suffisent :
        </p>
        <ol>
          <li>« Rendez-vous confirmé : [jour] à [heure], [prestation], environ [durée]. »</li>
          <li>La veille : « On vous attend demain à [heure]. Toujours bon pour vous ? »</li>
          <li>
            En cas d’imprévu : « Nous devons décaler votre rendez-vous. Voici deux créneaux : … »
          </li>
        </ol>

        <p>
          Le troisième message ne rend pas l’annulation agréable. Il évite qu’elle se termine en
          avis à une étoile.
        </p>

        <h2 id="avis-plus">Comment avoir plus d’avis Google sans tricher ?</h2>

        <p>
          Demandez un avis à chaque cliente après la prestation, avec une carte QR à l’accueil et
          un message WhatsApp le soir même. Dans notre liste de 86 salons, instituts et spas de
          Douala et Yaoundé, 44 ont moins de 20 avis. Face à un salon voisin qui en a 200, la
          cliente qui ne vous connaît pas a peu de raisons de choisir le moins noté.
        </p>

        <p>
          La règle de Google est simple : proposez le lien à toutes les clientes, pas seulement
          aux contentes. Trier les clientes avant de leur donner le lien est interdit, et les faux
          avis sont retirés. Si votre fiche Google n’est pas encore à votre nom, notre guide{' '}
          <Link href="/blog/creer-sa-fiche-etablissement-google-au-cameroun">
            créer et revendiquer sa fiche Google au Cameroun
          </Link>{' '}
          explique comment la récupérer. La fiche est gratuite.
        </p>

        <h2 id="avis-negatif">Que répondre à un avis négatif ?</h2>

        <p>
          Répondez à chaque avis négatif, poliment et en trois phrases : merci, ce que vous avez
          corrigé, une invitation à revenir. Sur les 282 avis que nous avons lus, les salons
          avaient répondu 53 fois, dont 44 fois pour deux salons seulement. Sur 27 avis à une ou
          deux étoiles, il y avait 3 réponses.
        </p>

        <p>
          La future cliente lit l’avis et la réponse. Un avis dur avec une réponse calme rassure
          souvent plus qu’une page de cinq étoiles muettes. Évitez de corriger la cliente en
          public, même quand elle se trompe : vous gagnez le débat et vous perdez les lectrices.
        </p>

        <h2 id="recherches">
          Comment sortir quand on cherche « massage Douala » ou « spa Bonapriso » ?
        </h2>

        <p>
          Écrivez votre ville, votre quartier et vos prestations exactes sur votre fiche Google et
          sur votre site, avec les mots que tapent les clientes. Les volumes mesurés en décembre
          2026 (Google Keyword Planner, Cameroun) montrent où est la demande : « massage douala »
          390 recherches par mois, « massage yaoundé » 260, « salon de coiffure douala » 140, «
          spa douala » 140, « salon de coiffure bonamoussadi » 40, « spa bonapriso » 30.
        </p>

        <p>
          Pour « meilleur salon de coiffure yaoundé », Google montrait le 8 décembre 2026 une
          plateforme de réservation, une liste « 10 salons » faite par un site de tourisme et des
          comptes Instagram. Les salons eux-mêmes étaient rares. Une fiche complète et une page
          claire sur votre site vous donnent une chance d’être celui qu’on cite, au lieu
          d’attendre qu’un autre vous mette dans sa liste.
        </p>

        <p>
          C’est ce travail par quartier que fait notre{' '}
          <Link href="/ai-seo/douala">service de référencement local à Douala</Link>, d’Akwa à
          Bonamoussadi, et notre{' '}
          <Link href="/ai-seo/yaounde">service de référencement à Yaoundé</Link>.
        </p>

        <h2 id="avant-de-decider">Avant de décider : ce qu’il faut savoir</h2>

        <p>L’essentiel coûte du temps, pas de l’argent. Pour choisir :</p>

        <ul>
          <li>
            <strong>Le faire vous-même.</strong> Tarifs dans le catalogue WhatsApp Business, fiche
            Google, réponses rapides, carte QR d’avis : gratuit. Le plus dur est de s’y tenir
            pendant le rush de décembre.
          </li>
          <li>
            <strong>Payer quelqu’un.</strong> Un site avec vos prestations et tarifs, la fiche
            tenue à jour, un assistant WhatsApp qui confirme les rendez-vous. Demandez à qui
            appartiennent le site et la fiche, et ce qui reste si vous arrêtez. Nos tarifs sont
            sur la page <Link href="/pricing">tarifs</Link>.
          </li>
          <li>
            <strong>Qui devrait attendre.</strong> Un salon complet jusqu’en janvier n’a pas
            besoin de plus de clientes ce mois-ci. Commencez par les confirmations et rappels : ils
            protègent les rendez-vous que vous avez déjà.
          </li>
          <li>
            <strong>Les risques.</strong> Afficher un prix que vous ne tenez pas, acheter des
            avis, ou ne montrer le lien qu’aux clientes ravies. Chacun finit par se voir.
          </li>
          <li>
            <strong>Ce qui se passe après.</strong> Les tarifs et les rappels servent dès la
            semaine suivante. Pour monter dans Google, comptez des semaines. Personne ne peut
            garantir la première place, même avec beaucoup d’assurance dans la voix.
          </li>
        </ul>

        <figure className="my-10 overflow-x-auto">
          <table>
            <thead>
              <tr>
                <th>Ce que disent les avis</th>
                <th>Correction</th>
                <th>Coût</th>
                <th>Délai</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>« Pas de grille tarifaire », prix qui changent</td>
                <td>Prestations et tarifs en ligne, datés</td>
                <td>Gratuit (catalogue WhatsApp) ou un site</td>
                <td>1 à 2 jours</td>
              </tr>
              <tr>
                <td>Frais en plus à la caisse</td>
                <td>Conditions écrites (duo, mèches, produits)</td>
                <td>Gratuit</td>
                <td>1 heure</td>
              </tr>
              <tr>
                <td>Rendez-vous annulé, attente malgré le rendez-vous</td>
                <td>Un seul agenda, confirmation et rappel la veille</td>
                <td>Gratuit</td>
                <td>Une heure pour préparer</td>
              </tr>
              <tr>
                <td>Peu d’avis</td>
                <td>Carte QR et message après chaque prestation</td>
                <td>Impression de la carte</td>
                <td>Dès cette semaine</td>
              </tr>
              <tr>
                <td>Avis sans réponse</td>
                <td>Répondre à tous, d’abord aux mauvais</td>
                <td>Gratuit</td>
                <td>10 minutes par semaine</td>
              </tr>
            </tbody>
          </table>
          <figcaption>
            Source : 282 avis Google de 10 salons et spas de Douala et Yaoundé, lus par AfriShield
            le 8 décembre 2026.
          </figcaption>
        </figure>

        <NextStep href="/score?src=blog" label="Faire le test en 60 secondes">
          Vous voulez votre score avant les fêtes ?
        </NextStep>
      </PostShell>
    </>
  );
}
