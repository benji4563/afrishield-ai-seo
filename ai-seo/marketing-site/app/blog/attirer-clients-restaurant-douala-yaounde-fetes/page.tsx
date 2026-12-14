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

const post = getPost('attirer-clients-restaurant-douala-yaounde-fetes')!;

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
  { id: 'pourquoi', label: 'Pourquoi les clients ne viennent pas' },
  { id: 'prix', label: 'Afficher les prix du menu en ligne' },
  { id: 'reservations', label: 'Les réservations du 24 et du 31 sur WhatsApp' },
  { id: 'avis-reponses', label: 'Répondre aux avis Google' },
  { id: 'avis-plus', label: 'Avoir plus d’avis, sans tricher' },
  { id: 'quartier', label: 'Être trouvé par quartier' },
  { id: 'avant-de-decider', label: 'Avant de décider' },
];

const FAQ = [
  {
    q: 'Comment attirer des clients dans un restaurant au Cameroun ?',
    a: 'Rendez visibles avant la visite le menu avec les prix, des horaires justes et un moyen de réserver sur WhatsApp. Demandez un avis à chaque client et répondez à tous les avis. Ces actions répondent aux plaintes les plus fréquentes que nous avons lues dans les avis de restaurants à Douala et Yaoundé.',
  },
  {
    q: 'Faut-il mettre les prix de son menu sur internet ?',
    a: 'Oui, si vous pouvez les tenir à jour. Un prix affiché qui ne correspond pas à la note crée plus de dégâts qu’un prix absent. Mettez à jour le menu en ligne le même jour que la carte papier.',
  },
  {
    q: 'La fiche d’établissement Google est-elle payante ?',
    a: 'Non. Google ne fait pas payer la fiche d’établissement. Elle demande un compte Google et une validation. Notre guide sur la fiche Google au Cameroun détaille chaque étape.',
  },
  {
    q: 'Comment répondre à un mauvais avis Google sur son restaurant ?',
    a: 'Répondez vite, poliment, en trois phrases : merci, ce qui a été corrigé, une invitation à revenir. Ne contestez pas les faits en public. Si l’avis est faux, signalez-le à Google depuis votre fiche.',
  },
  {
    q: 'Peut-on demander des avis seulement aux clients contents ?',
    a: 'Non. Les règles de Google interdisent de trier les clients avant de leur proposer de laisser un avis. Proposez-le à tout le monde, par exemple avec une carte QR sur chaque table.',
  },
  {
    q: 'Comment prendre les réservations du réveillon sur WhatsApp ?',
    a: 'Préparez trois réponses rapides dans WhatsApp Business : confirmation avec heure et nombre de personnes, rappel le jour même, heure de fermeture. Notez chaque réservation au même endroit, pour ne pas promettre la même table deux fois.',
  },
];

const STEPS = [
  {
    name: 'Confirmer la réservation par écrit',
    text: 'Réservation confirmée : jour, heure, nombre de personnes, et votre heure de fermeture.',
  },
  {
    name: 'Rappeler la réservation le jour même',
    text: 'À midi : nous vous attendons ce soir à telle heure, toujours le même nombre de personnes ?',
  },
  {
    name: 'Donner une heure pour les commandes à l’avance',
    text: 'Votre commande sera prête à telle heure, et l’équipe tient cette heure.',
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
        data={howToJsonLd(STEPS, 'Gérer les réservations des fêtes d’un restaurant sur WhatsApp')}
      />

      <PostShell post={post} toc={TOC} faq={FAQ}>
        <ShortAnswer>
          Pour attirer plus de clients dans un restaurant à Douala ou à Yaoundé, rendez trois
          choses visibles avant la visite : <strong>votre menu avec les prix</strong>,{' '}
          <strong>des horaires justes sur Google</strong>, et{' '}
          <strong>une réservation confirmée sur WhatsApp</strong>. Sur 309 avis Google de 12
          restaurants lus le 8 décembre 2026, les plaintes portaient surtout sur les prix,
          l’attente et les réservations, pas sur la cuisine.
        </ShortAnswer>

        <NextStep href="/score?src=blog" label="Faites le score de visibilité en 60 secondes">
          Vous voulez savoir où votre restaurant perd des clients ?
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
              Imaginez un restaurant d’Akwa, un 24 décembre à 20 h. La salle est pleine, le
              téléphone vibre sur le comptoir. Sept messages WhatsApp attendent : « Vous avez
              encore de la place ce soir ? », « C’est combien le menu du réveillon ? », « On
              sera 6 à 22 h, c’est bon ? ». Personne n’a les mains libres.
            </p>
            <p>
              À 21 h, trois de ces familles ont réservé ailleurs, chez le restaurant dont elles
              ont trouvé le menu et le prix en ligne. Le patron ne le saura jamais. Ce que les
              clients perdus ne disent pas, ils ne l’écrivent pas non plus dans les avis.
            </p>
          </div>
          <p className="mt-6 font-mono text-[11px] uppercase tracking-[0.1em] text-mute">
            Cas illustratif composite — ni un client, ni un témoignage
          </p>
        </div>

        <h2 id="pourquoi">Pourquoi les clients ne viennent pas, alors qu’ils vous trouvent ?</h2>

        <p>
          Les clients vous trouvent souvent déjà ; ils renoncent ensuite parce qu’ils ne voient ni
          le menu, ni les prix, ni un moyen sûr de réserver. Dans notre liste de 91 restaurants de
          Douala et Yaoundé, 65 n’ont pas de site relié à leur fiche Google, alors que seulement 15
          ont moins de 20 avis. Ils sont donc visibles sur Maps. Le problème commence après le
          clic.
        </p>

        <p>
          Les avis le disent clairement. Un client écrit que « les prix sur la carte ne reflètent
          pas toujours les prix pratiqués ». Un autre conseille : « Lisez bien la carte ». Ce
          n’est pas un reproche sur le goût des plats. C’est un problème de confiance, et il se
          règle en partie en ligne.
        </p>

        <h2 id="prix">Faut-il afficher les prix du menu en ligne ?</h2>

        <p>
          Oui : afficher votre menu avec les prix, et le tenir à jour, évite la mauvaise surprise
          qui finit en avis à une étoile. Les recherches liées montrent ce que veulent les
          clients : « Restaurant Douala menu », « Restaurant Douala pas cher », et Google propose
          même la question « Quel est le prix moyen d’un menu restaurant ? ».
        </p>

        <p>
          Un menu à jour sert aussi les jours où un plat manque. Plusieurs avis citent des
          boissons ou des plats indisponibles, ou une carte remplacée par un menu unique à midi.
          Une publication Google ou un statut WhatsApp « aujourd’hui : poisson braisé, pas de
          poulet DG » coûte deux minutes. Le client déçu, lui, coûte une étoile et une soirée de
          six personnes.
        </p>

        <p>Le format le plus simple :</p>
        <ul>
          <li>une page « Menu et prix » sur votre site, liée à votre fiche Google ;</li>
          <li>le même menu dans le catalogue WhatsApp Business ;</li>
          <li>
            un QR code sur les tables qui ouvre cette page. Des propriétaires cherchent déjà « qr
            code menu restaurant » au Cameroun, environ 10 recherches par mois selon Google
            Keyword Planner (décembre 2026).
          </li>
        </ul>

        <h2 id="reservations">
          Comment gérer les réservations du 24 et du 31 décembre sur WhatsApp ?
        </h2>

        <p>
          Confirmez chaque réservation par écrit, avec l’heure, le nombre de personnes et votre
          heure de fermeture, puis rappelez-la le jour même. Un avis d’un rooftop de Douala
          raconte une table de quatre réservée dans la journée, et un refus à l’entrée à 23 h 30
          parce que « c’est fermé ». Un seul message de confirmation aurait évité la dispute, et
          l’avis.
        </p>

        <p>Trois messages suffisent, à préparer en « réponses rapides » dans WhatsApp Business :</p>
        <ol>
          <li>
            « Réservation confirmée : [jour], [heure], [nombre] personnes. Nous fermons à
            [heure]. »
          </li>
          <li>
            Le jour même, à midi : « Nous vous attendons ce soir à [heure]. Toujours [nombre]
            personnes ? »
          </li>
          <li>Pour les commandes à l’avance : « Votre commande sera prête à [heure]. »</li>
        </ol>

        <p>
          Le troisième message répond à une plainte que nous avons lue plusieurs fois : des
          clients qui ont commandé à l’avance et attendent quand même plus d’une heure. Le message
          ne fait pas cuire le poulet plus vite. Il oblige seulement l’équipe à donner une heure,
          et à la tenir.
        </p>

        <h2 id="avis-reponses">Faut-il répondre aux avis Google, même aux mauvais ?</h2>

        <p>
          Oui : répondez à tous les avis, et d’abord aux mauvais, parce que le prochain client lit
          la réponse avant de choisir. Sur les 309 avis que nous avons lus, les restaurants
          avaient répondu 39 fois. Sur 34 avis à une ou deux étoiles, ils avaient répondu deux
          fois.
        </p>

        <p>
          Une bonne réponse tient en trois phrases : merci, ce que vous avez changé, une
          invitation à revenir. Pas de dispute en public. Et lisez vraiment les avis : nous avons
          trouvé des avis à une étoile qui disaient « J’ai été satisfait du service, de la bonne
          cuisine et du cadre ». Le client s’est trompé d’étoile. Personne ne lui a répondu, et
          la note moyenne a baissé pour rien. C’est sans doute l’avis négatif le plus facile à
          faire corriger de toute la ville.
        </p>

        <h2 id="avis-plus">Comment avoir plus d’avis Google, sans tricher ?</h2>

        <p>
          Demandez un avis à chaque client, avec une carte QR sur la table, et pas seulement aux
          clients contents. C’est la règle de Google : filtrer les clients avant de leur montrer
          le lien d’avis est interdit. Les faux avis aussi, et Google les retire.
        </p>

        <p>
          La carte QR et un message WhatsApp après le repas (« Merci pour votre visite. Votre avis
          nous aide : [lien] ») suffisent pour commencer. Si votre fiche Google n’est pas encore à
          votre nom, commencez par là : notre guide{' '}
          <Link href="/blog/creer-sa-fiche-etablissement-google-au-cameroun">
            créer et revendiquer sa fiche Google au Cameroun
          </Link>{' '}
          explique chaque étape. La fiche est gratuite.
        </p>

        <h2 id="quartier">
          Comment apparaître quand on cherche « restaurant pas cher à Bonamoussadi » ?
        </h2>

        <p>
          Indiquez votre quartier, votre type de cuisine et votre gamme de prix sur votre fiche
          Google et sur votre site, avec les mêmes mots que vos clients. Les recherches liées de
          Google montrent « Restaurant Douala pas cher Bonamoussadi », « … Akwa », « …
          Bonapriso » et « Restaurant Yaoundé Bastos pas cher ». Un client qui tape cela est prêt
          à sortir ce soir.
        </p>

        <p>
          Les mots comptent. Si votre fiche dit « restaurant » et rien d’autre, Google doit
          deviner. Il devine rarement en votre faveur. Pour la livraison, même logique : «
          livraison repas douala » est cherché environ 50 fois par mois (Google Keyword Planner,
          décembre 2026). Si vous livrez, écrivez-le, avec le numéro WhatsApp pour commander.
        </p>

        <p>
          Ce travail par quartier est celui que fait notre{' '}
          <Link href="/ai-seo/douala">service de référencement local à Douala</Link>, et la même
          logique vaut pour Bastos, Biyem-Assi ou Omnisport avec notre{' '}
          <Link href="/ai-seo/yaounde">service de référencement à Yaoundé</Link>.
        </p>

        <h2 id="avant-de-decider">Avant de décider : ce qu’il faut savoir</h2>

        <p>
          La plupart de ces corrections coûtent surtout du temps, pas de l’argent. Voici ce qui
          aide à choisir :
        </p>

        <ul>
          <li>
            <strong>Le faire vous-même.</strong> Fiche Google, horaires, photos, réponses aux
            avis, réponses rapides WhatsApp : c’est gratuit, comptez quelques heures pour démarrer
            puis un peu chaque semaine. Le risque : que personne ne le fasse en décembre, quand
            vous en avez le plus besoin.
          </li>
          <li>
            <strong>Payer quelqu’un.</strong> Une agence ou un freelance peut créer le site, tenir
            la fiche et répondre aux avis. Demandez ce qui est inclus, qui possède le site et la
            fiche Google, et ce qui se passe si vous arrêtez. Nos propres tarifs sont sur la page{' '}
            <Link href="/pricing">tarifs</Link> ; nous ne citons ici aucun prix d’ailleurs que
            nous n’avons pas vérifié.
          </li>
          <li>
            <strong>Qui devrait attendre.</strong> Un restaurant déjà plein tous les soirs de
            décembre, sans place ni personnel pour plus de réservations, n’a pas besoin de plus de
            visibilité ce mois-ci. Il a besoin de mieux gérer ce qu’il a. Commencez par les
            confirmations de réservation.
          </li>
          <li>
            <strong>Les risques.</strong> Acheter des avis, ou ne montrer le lien qu’aux clients
            contents : Google peut retirer les avis, et la confiance part avec.
          </li>
          <li>
            <strong>Ce qui se passe après.</strong> Une fiche à jour et un menu en ligne servent
            dès la semaine suivante aux clients qui vous cherchent déjà. Pour remonter dans les
            résultats de Google, comptez plutôt des semaines. Personne ne peut vous promettre la
            première place, et ceux qui la promettent vendent surtout la promesse.
          </li>
        </ul>

        <figure className="my-10 overflow-x-auto">
          <table>
            <thead>
              <tr>
                <th>Problème vu dans les avis</th>
                <th>Correction</th>
                <th>Coût</th>
                <th>Délai</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Prix différents de la carte</td>
                <td>Menu et prix en ligne, tenus à jour</td>
                <td>Gratuit (catalogue WhatsApp, fiche Google) ou un site</td>
                <td>1 à 2 jours</td>
              </tr>
              <tr>
                <td>Plat ou boisson indisponible</td>
                <td>Publication Google ou statut WhatsApp du jour</td>
                <td>Gratuit</td>
                <td>2 minutes par jour</td>
              </tr>
              <tr>
                <td>Table réservée non honorée</td>
                <td>Confirmation écrite et rappel le jour même</td>
                <td>Gratuit</td>
                <td>Une heure pour préparer les messages</td>
              </tr>
              <tr>
                <td>Attente après commande à l’avance</td>
                <td>Heure de retrait donnée par écrit</td>
                <td>Gratuit</td>
                <td>Immédiat</td>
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
            Source : 309 avis Google de 12 restaurants de Douala et Yaoundé, lus par AfriShield le
            8 décembre 2026.
          </figcaption>
        </figure>

        <NextStep href="/score?src=blog" label="Faire le test en 60 secondes">
          Vous voulez voir votre score avant le réveillon ?
        </NextStep>
      </PostShell>
    </>
  );
}
