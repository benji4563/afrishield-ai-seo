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

const post = getPost('hotel-avis-google-sans-site-web')!;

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
  { id: 'qui-parle', label: 'Sans site, qui parle de votre hôtel ?' },
  { id: 'prix', label: 'Où le voyageur voit-il vos prix et vos chambres ?' },
  { id: 'fiche', label: 'La fiche Google suffit-elle ?' },
  { id: 'ia', label: 'Que peut citer l’IA de Google sans site ?' },
  { id: 'lien', label: 'Avez-vous vraiment un site, et s’ouvre-t-il ?' },
  { id: 'une-page', label: 'Une seule page suffit-elle pour commencer ?' },
  { id: 'cout', label: 'Combien coûte un site d’hôtel ?' },
  { id: 'decider', label: 'Avant de vous décider' },
  { id: 'semaine', label: 'Par quoi commencer cette semaine' },
];

const FAQ = [
  {
    q: 'Un hôtel peut-il se contenter de sa fiche Google ?',
    a: 'Oui, pour être trouvé sur Maps, appelé et noté. La fiche ne remplace pas un site pour décrire chaque chambre, publier vos conditions ou recevoir une réservation directe. Selon l’aide de Google, une fiche d’hôtel s’affiche sans prix tant que les tarifs ne sont pas partagés par un partenaire de connectivité.',
  },
  {
    q: 'D’où viennent les prix affichés sur la fiche Google de mon hôtel ?',
    a: 'Ils viennent de Google Hotel Ads et des liens de réservation gratuits, selon l’aide de Google consultée le 30 décembre 2026. Si vous ne partagez pas vos tarifs vous-même, ce sont donc les prix transmis par les plateformes de réservation qui peuvent apparaître à côté du nom de votre hôtel.',
  },
  {
    q: 'Puis-je mettre ma page Facebook à la place du site sur ma fiche Google ?',
    a: 'Non, pas dans le champ du site web. Les règles de Google demandent de ne pas fournir une adresse qui renvoie vers des pages autres que celles de l’établissement, et citent les pages créées sur des réseaux sociaux. Vos identifiants de réseaux sociaux peuvent figurer ailleurs sur la fiche.',
  },
  {
    q: 'L’IA de Google peut-elle citer un hôtel qui n’a pas de site ?',
    a: 'Oui, mais avec les mots des autres. Le 30 décembre 2026, pour un hôtel de Douala sans site relié à sa fiche, l’aperçu IA citait Tripadvisor, Booking.com, Hotels.com et trivago. Pour un hôtel de Limbé qui a son propre site, ce site était cité en premier.',
  },
  {
    q: 'Une seule page suffit-elle pour un petit hôtel ?',
    a: 'Oui, pour commencer. Une page suffit si elle donne en texte le nom exact, le quartier, chaque type de chambre avec son prix en FCFA, ce qui est compris, les heures d’arrivée et de départ, le téléphone et WhatsApp. Elle ne suffit pas si vous voulez des réservations en ligne avec disponibilités.',
  },
  {
    q: 'Combien coûte un site d’hôtel au Cameroun ?',
    a: 'Le prix dépend du nombre de pages, des langues, des photos, du moteur de réservation, du paiement en ligne et de l’entretien annuel. Nous n’avons pas trouvé de tarif public assez fiable pour donner une moyenne. Demandez plusieurs devis écrits pour la même liste de besoins, avec le coût de la deuxième année.',
  },
];

const STEPS = [
  {
    name: 'Chercher votre hôtel par son nom',
    text: 'Sur Google, notez qui apparaît, quels prix sont affichés et quelles sources l’aperçu IA cite. Gardez une capture datée.',
  },
  {
    name: 'Tester le lien de votre fiche',
    text: 'Ouvrez votre fiche Google depuis un autre téléphone et touchez « Site Web ». Si le bouton manque ou si la page ne s’ouvre pas, vous avez trouvé votre premier travail.',
  },
  {
    name: 'Corriger les erreurs des plateformes',
    text: 'Heures d’arrivée et de départ, numéro, petit-déjeuner, prix : corrigez chaque écart dans l’extranet concerné.',
  },
  {
    name: 'Écrire votre page sur une feuille',
    text: 'Une ligne par type de chambre, avec le prix, ce qui est compris et la période. Cette feuille servira à n’importe quel prestataire.',
  },
  {
    name: 'Réserver le nom de domaine au nom de l’hôtel',
    text: 'Le compte et l’adresse e-mail doivent appartenir à l’hôtel. Notez la date de renouvellement dans l’agenda de la réception.',
  },
  {
    name: 'Publier la page, puis la relier à la fiche',
    text: 'Ajoutez l’adresse dans le champ « Site Web » de la fiche, puis testez le lien depuis deux téléphones.',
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
        data={howToJsonLd(STEPS, 'Donner un premier site à un hôtel qui n’a qu’une fiche Google')}
      />

      <PostShell post={post} toc={TOC} faq={FAQ}>
        <ShortAnswer>
          Vous perdez la main sur ce que Google dit de vous : le 30 décembre 2026, pour un hôtel de
          Douala à plus de 1 000 avis, sans <strong>site relié à sa fiche</strong>, l’aperçu IA
          citait Booking.com, Tripadvisor et trivago. Vous perdez aussi une page à vous pour vos
          prix, vos chambres et la <strong>réservation directe</strong>. Vos avis, eux, restent.
        </ShortAnswer>

        <NextStep href="/score?src=blog" label="Faire le test gratuit en 60 secondes">
          Que trouve un client qui cherche votre hôtel ce soir ? Pour un hôtel, choisissez « Autre
          commerce ».
        </NextStep>

        <EditorialImage src={post.image!.src} alt={post.image!.alt} priority className="my-10" />

        <div className="my-10 border-y border-ink/10 py-8">
          <div className="space-y-5 text-lead text-slate">
            <p>
              Imaginez un hôtel de trente chambres à Douala, près de l’aéroport. Huit cents avis
              Google. Le propriétaire, M. Ekambi, les connaît presque par cœur.
            </p>
            <p>
              Une assistante de direction lui écrit : elle doit loger quatre techniciens pendant une
              semaine. Elle demande simplement le lien du site, pour le montrer à son chef.
              M. Ekambi envoie une capture de sa fiche Google. Puis trois photos de chambres. Puis
              un message vocal de deux minutes, très complet, sur le groupe électrogène.
            </p>
            <p>
              Le chef, lui, voulait un lien. L’assistante lui transmet celui de Booking.
            </p>
          </div>
          <p className="mt-6 font-mono text-[11px] uppercase tracking-[0.1em] text-mute">
            Cas illustratif composite — ni un client, ni un témoignage
          </p>
        </div>

        <h2 id="qui-parle">Sans site, qui parle de votre hôtel à votre place ?</h2>

        <p>
          Les plateformes de réservation, les guides et les comparateurs parlent pour vous. Le
          30 décembre 2026, nous avons cherché trois hôtels camerounais par leur nom sur Google, en
          français, avec le Cameroun comme pays. Voici ce que l’aperçu IA utilisait comme sources.
        </p>

        <figure>
          <table>
            <thead>
              <tr>
                <th>Hôtel</th>
                <th>Avis Google</th>
                <th>Site de l’hôtel vu en première page</th>
                <th>Sources citées par l’aperçu IA</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Douala</td>
                <td>Plus de 1 000</td>
                <td>Aucun</td>
                <td>Tripadvisor, Booking.com, Hotels.com, trivago</td>
              </tr>
              <tr>
                <td>Kribi</td>
                <td>131</td>
                <td>Aucun</td>
                <td>Petit Futé, Tripadvisor, Trip.com</td>
              </tr>
              <tr>
                <td>Limbé</td>
                <td>313</td>
                <td>Oui, en premier</td>
                <td>Le site de l’hôtel d’abord, puis Booking.com et trivago</td>
              </tr>
            </tbody>
          </table>
          <figcaption>
            Relevé AfriShield, google.com, 30 décembre 2026. Seules les sources nommées à l’écran
            sont listées ; Google en indiquait d’autres sans les nommer. Nous ne citons pas les
            hôtels.
          </figcaption>
        </figure>

        <p>
          Trois recherches, un seul jour : c’est une observation, pas une étude. Mais la différence
          est nette. L’hôtel de Limbé est décrit d’abord avec ses propres mots. Les deux autres sont
          décrits par des gens qui, pour la plupart, vendent aussi les chambres du voisin.
        </p>

        <p>
          Un détail nous a arrêtés. Au-dessus des résultats de l’hôtel de Douala, une annonce portait
          le nom de l’hôtel, et plus bas, la même annonce se terminait par « Site Officiel De
          Booking.com ». C’était exact. Il y avait bien un site officiel sur la page. Pas celui de
          l’hôtel.
        </p>

        <h2 id="prix">Où le voyageur voit-il vos prix et vos chambres ?</h2>

        <p>
          Il les voit sur les plateformes, et pas toujours au même montant. Pour l’hôtel de Douala, la
          même page de Google montrait 27 274 FCFA sur la fiche, 30 000 FCFA dans une annonce, environ
          34 069 FCFA dans l’aperçu IA et un prix de départ de 19 000 FCFA sur un autre site.
        </p>

        <p>
          Les dates et les chambres n’étaient pas toujours les mêmes, donc aucun de ces prix n’est
          forcément faux. Pour l’hôtel de Kribi, l’aperçu IA donnait de 14 075 à 17 606 FCFA sur les
          plateformes, puis 30 000 à 40 000 FCFA selon « certaines fiches ». Il conseillait enfin de
          confirmer par téléphone. Même l’intelligence artificielle finit par appeler la réception.
        </p>

        <p>
          Google explique que les prix et les liens d’une fiche d’hôtel{' '}
          <a
            href="https://support.google.com/business/answer/9177958?hl=fr"
            target="_blank"
            rel="noopener noreferrer"
          >
            proviennent de Google Hotel Ads et des liens de réservation gratuits
          </a>
          . Autrement dit, si vous ne transmettez pas vos tarifs, ce sont ceux des autres qui
          peuvent s’afficher sous votre nom. Pour choisir la bonne formule, lisez{' '}
          <Link href="/blog/afficher-prix-chambres-hotel-douala-kribi">
            faut-il afficher le prix de ses chambres en ligne
          </Link>
          .
        </p>

        <h2 id="fiche">La fiche Google suffit-elle pour un hôtel ?</h2>

        <p>
          La fiche suffit pour être trouvé, appelé et noté ; elle ne suffit pas pour expliquer vos
          chambres ni pour recevoir une réservation directe. Si vous devez choisir, soignez d’abord
          la fiche : un site ne rattrape pas un mauvais numéro.
        </p>

        <ul>
          <li>
            <strong>Ce que la fiche fait bien.</strong> Elle place l’hôtel sur la carte, montre vos
            photos et vos avis. Selon Google, le nombre d’avis et de sites qui renvoient vers
            l’établissement compte dans{' '}
            <a
              href="https://support.google.com/business/answer/7091?hl=fr"
              target="_blank"
              rel="noopener noreferrer"
            >
              le classement local
            </a>
            . Vos avis travaillent donc déjà pour vous.
          </li>
          <li>
            <strong>Ce qu’elle ne fait pas seule.</strong> Google précise qu’une fiche d’hôtel{' '}
            <a
              href="https://support.google.com/hotelprices/answer/11946931?hl=fr"
              target="_blank"
              rel="noopener noreferrer"
            >
              s’affiche sans prix
            </a>{' '}
            tant que les tarifs ne sont pas partagés par un partenaire de connectivité.
          </li>
          <li>
            <strong>Ce qu’elle demande.</strong> Un{' '}
            <a
              href="https://support.google.com/hotelprices/answer/10472393?hl=fr"
              target="_blank"
              rel="noopener noreferrer"
            >
              lien de réservation gratuit
            </a>{' '}
            envoie le voyageur vers une page de destination. Sans page à vous, il n’y a nulle part où
            l’envoyer.
          </li>
        </ul>

        <p>
          Et la page Facebook ? Gardez-la, elle est utile. Mais ne la mettez pas dans le champ « Site
          Web » : les{' '}
          <a
            href="https://support.google.com/business/answer/3038177?hl=fr"
            target="_blank"
            rel="noopener noreferrer"
          >
            règles de Google
          </a>{' '}
          écartent les adresses qui renvoient vers des pages créées sur des réseaux sociaux. Si votre
          fiche n’est pas encore à votre nom, commencez par{' '}
          <Link href="/blog/creer-sa-fiche-etablissement-google-au-cameroun">
            créer ou revendiquer sa fiche Google au Cameroun
          </Link>
          .
        </p>

        <h2 id="ia">Que peut citer l’IA de Google quand l’hôtel n’a pas de site ?</h2>

        <p>
          Elle cite ce que les autres ont publié sur vous : plateformes, guides de voyage, annuaires
          et résumés d’avis. Google indique qu’une page doit être{' '}
          <a
            href="https://developers.google.com/search/docs/appearance/ai-features?hl=fr"
            target="_blank"
            rel="noopener noreferrer"
          >
            indexée et éligible à un extrait
          </a>{' '}
          pour figurer dans ses réponses d’IA. Une page qui n’existe pas remplit mal ces conditions.
        </p>

        <p>
          Le résultat est parfois juste, parfois hésitant. Pour l’hôtel de Douala, l’aperçu annonçait
          un départ « jusqu’à 10:00 sur Booking », mais 12 h selon d’autres fiches. Le client qui lit
          midi et que l’on réveille à dix heures ne se plaindra pas à l’intelligence artificielle. Il
          se plaindra dans un avis, et il faudra{' '}
          <Link href="/blog/repondre-avis-negatif-google-hotel">y répondre calmement</Link>.
        </p>

        <p>
          Une page à vous ne garantit pas d’être cité. Elle donne simplement à Google une source qui
          connaît l’heure du petit-déjeuner.
        </p>

        <h2 id="lien">Avez-vous vraiment un site, et s’ouvre-t-il encore ?</h2>

        <p>
          Vérifiez avant de payer, car certains hôtels ont un site que personne ne peut atteindre. Le
          16 décembre 2026, nous avons ouvert 17 fiches d’hôtels à Douala, Yaoundé, Kribi, Limbé et
          Buea : 12 affichaient un site, 5 n’en affichaient aucun.
        </p>

        <p>Deux surprises sont venues ensuite :</p>

        <ul>
          <li>
            <strong>Des liens morts.</strong> Le 30 décembre, 3 des 12 adresses relevées
            n’existaient plus : le nom de domaine ne répondait sur aucun des deux annuaires publics
            interrogés, ceux de Google et de Cloudflare. Nous ne savons pas depuis
            quand ; un nom non renouvelé est une explication possible.
          </li>
          <li>
            <strong>Un site oublié.</strong> L’un des 5 hôtels sans lien, celui de Limbé, avait
            pourtant un site. Il sortait premier sur Google. Il manquait seulement sur la fiche vue
            le 16 décembre.
          </li>
        </ul>

        <p>
          Dans ces deux cas, il ne faut pas forcément un nouveau site. Il faut un renouvellement, ou
          deux minutes pour coller une adresse. Ce n’est pas le genre de phrase qui enrichit une
          agence, mais elle peut vous éviter une facture.
        </p>

        <h2 id="une-page">Une seule page suffit-elle pour commencer ?</h2>

        <p>
          Oui, une seule page suffit à un petit hôtel, si elle répond en texte aux questions que la
          réception entend chaque jour. Elle doit s’ouvrir vite sur un téléphone moyen, avec une
          barre de réseau et beaucoup de patience.
        </p>

        <p>
          Pour la première version, visez cinq blocs : le nom exact et le quartier avec un repère ;
          chaque type de chambre avec son prix en FCFA ; ce qui est compris ; les heures d’arrivée et
          de départ ; un bouton pour appeler et un autre pour WhatsApp. Prenez vos propres photos.
        </p>

        <p>
          À Limbé, prévoyez l’anglais dès le départ. À Kribi, montrez la plage et dites à quelle
          distance elle se trouve, à pied. À Douala, donnez le temps de trajet depuis l’aéroport, de
          jour et aux heures de pointe. Le jour où vous voudrez des pages séminaires ou entreprises,
          suivez{' '}
          <Link href="/blog/visibilite-google-ia-hotel-yaounde">
            la liste détaillée de notre guide pour les hôtels de Yaoundé
          </Link>
          .
        </p>

        <p>
          Une page simple a une limite : elle n’affiche pas vos disponibilités. Le client appelle ou
          écrit, et quelqu’un doit répondre. Une solution intermédiaire existe : à Kribi, une des 17
          fiches renvoyait directement vers la page d’un moteur de réservation.
        </p>

        <h2 id="cout">Combien coûte un site d’hôtel ?</h2>

        <p>
          Le coût dépend surtout du moteur de réservation, du nombre de pages et de langues, des
          photos et de l’entretien. Nous ne donnons pas de moyenne pour Douala : nous n’avons pas
          trouvé de source publique assez fiable, et une fourchette inventée vous servirait mal.
        </p>

        <ul>
          <li>
            <strong>Au départ :</strong> la rédaction, les photos, la création des pages et la
            traduction.
          </li>
          <li>
            <strong>Chaque année :</strong> le nom de domaine, l’hébergement et les mises à jour.
          </li>
          <li>
            <strong>Selon l’usage :</strong> l’abonnement ou la commission du moteur de réservation,
            et les frais du paiement en ligne, Mobile Money compris.
          </li>
        </ul>

        <p>
          Demandez toujours le prix de la deuxième année. C’est elle qui explique, parfois, les noms
          de domaine disparus de la section précédente.
        </p>

        <h2 id="decider">Avant de vous décider : options, risques et qui devrait attendre</h2>

        <p>
          Choisissez selon votre problème principal : être trouvé, être compris ou être réservé. La
          fiche règle le premier, une page règle le deuxième, un moteur de réservation aide pour le
          troisième.
        </p>

        <p>
          <strong>Les options.</strong> Garder la fiche seule et bien la tenir ; publier une page ;
          relier la fiche à la page d’un moteur de réservation ; faire un site complet. Commencez par
          la plus petite qui règle votre problème. Les plateformes restent utiles pour les voyageurs
          qui ne vous connaissent pas encore.
        </p>

        <p>
          <strong>Qui devrait attendre.</strong> Un hôtel dont le numéro Google est faux corrige
          d’abord sa fiche. Un hôtel en travaux attend ses nouvelles chambres. Un hôtel rempli toute
          l’année par des contrats n’a pas d’urgence. Et si personne ne peut mettre à jour un prix,
          une page de plus sera surtout une page fausse de plus.
        </p>

        <p>
          <strong>Les risques.</strong> Le plus sérieux est un nom de domaine enregistré au nom du
          prestataire, ou du cousin qui « connaît l’informatique ». Le jour où il change de numéro,
          votre adresse part avec lui.
        </p>

        <p>
          <strong>Ce que nous ne savons pas.</strong> Nous n’avons aucun chiffre sur les réservations
          perdues par un hôtel sans site au Cameroun. Pour connaître le vôtre, demandez à chaque
          client, pendant un mois, comment il vous a trouvé. Un cahier suffit.
        </p>

        <p>
          <strong>Les questions à poser à un prestataire.</strong> Le nom de domaine est-il au nom de
          l’hôtel ? Puis-je changer un prix depuis mon téléphone ? Combien vais-je payer la deuxième
          année ? Que me reste-t-il si nous arrêtons ? La page s’ouvre-t-elle avec une connexion
          faible ?
        </p>

        <h2 id="semaine">Par quoi commencer cette semaine</h2>

        <p>
          Commencez par chercher votre propre hôtel sur Google et par tester le lien de votre fiche.
          C’est gratuit, et cela vous dira s’il faut un site, un renouvellement ou une simple
          correction.
        </p>

        <ol>
          {STEPS.map((step) => (
            <li key={step.name}>
              <strong>{step.name}.</strong> {step.text}
            </li>
          ))}
        </ol>

        <p>
          Si vous préférez confier ce travail, voyez notre{' '}
          <Link href="/ai-seo/douala">service de référencement à Douala</Link>, ce que nous faisons{' '}
          <Link href="/for-lodges-hotels">pour les hôtels et lodges</Link>, et{' '}
          <Link href="/pricing">nos tarifs</Link>.
        </p>

        <p>
          Quant à M. Ekambi, il peut garder son message vocal sur le groupe électrogène. Écrit en
          deux lignes sur une page, il aurait simplement voyagé plus vite jusqu’au chef.
        </p>
      </PostShell>
    </>
  );
}
