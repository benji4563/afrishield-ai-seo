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

const post = getPost('chambre-pas-prete-arrivee-hotel')!;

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
  { id: 'complet', label: 'Pourquoi Booking ou Expedia envoie-t-il un client quand l’hôtel est complet ?' },
  { id: 'heure', label: 'Quelle heure d’arrivée afficher ?' },
  { id: 'veille', label: 'Que dire au client la veille, sur WhatsApp ?' },
  { id: 'reception', label: 'Que faire quand le client attend déjà ?' },
  { id: 'avis', label: 'Comment répondre ensuite à l’avis ?' },
  { id: 'decider', label: 'Avant de vous décider' },
  { id: 'semaine', label: 'Par quoi commencer cette semaine' },
];

const FAQ = [
  {
    q: 'Que faire si la chambre d’un client n’est pas prête à son arrivée ?',
    a: 'Présentez des excuses, donnez une heure précise, gardez les bagages et proposez un endroit pour s’asseoir. Si une autre chambre équivalente est libre et propre, donnez-la tout de suite. Revenez vers le client avant l’heure annoncée, même si la chambre n’est toujours pas prête.',
  },
  {
    q: 'Pourquoi Booking envoie-t-il une réservation quand l’hôtel est complet ?',
    a: 'Parce que la plateforme croit qu’une chambre est encore libre. La documentation de Booking.com cite une panne qui empêche la mise à jour, une fermeture demandée trop tard, ou une chambre annulée remise en vente automatiquement. Une réservation prise par WhatsApp et jamais reportée sur la plateforme produit le même effet.',
  },
  {
    q: 'À quelle heure un hôtel doit-il fixer l’arrivée des clients ?',
    a: 'À l’heure où la dernière chambre peut réellement être prête. Partez de l’heure de départ, ajoutez le temps de ménage de toutes les chambres à refaire, puis gardez une marge. Affichez ensuite la même heure sur votre site, sur les plateformes et dans vos messages WhatsApp.',
  },
  {
    q: 'Peut-on modifier les horaires d’un hôtel sur sa fiche Google ?',
    a: 'Non, pas les horaires d’ouverture. L’aide de Google, consultée le 25 décembre 2026, indique que les hôtels ne peuvent pas les modifier, car ils sont considérés comme ouverts 24 heures sur 24 à leurs clients. Écrivez donc l’heure d’arrivée sur votre site, sur les plateformes et dans le message de confirmation.',
  },
  {
    q: 'Que faire si l’hôtel n’a plus aucune chambre pour un client qui a réservé ?',
    a: 'Trouvez-lui une chambre comparable dans un autre hôtel avant de lui annoncer la nouvelle, et prévenez la plateforme concernée. Expedia conseille à ses partenaires de réserver et de payer un hébergement comparable. Pour les frais exacts, relisez votre contrat avec chaque plateforme.',
  },
  {
    q: 'Que répondre à un avis sur une chambre qui n’était pas prête ?',
    a: 'Reconnaissez l’attente avec sa durée réelle, présentez des excuses et dites ce qui a changé depuis. N’écrivez pas que le client est arrivé trop tôt, sauf si l’heure d’arrivée lui avait été communiquée, et même dans ce cas, restez factuel. Terminez par un contact direct.',
  },
];

const STEPS = [
  {
    name: 'À midi, compter',
    text: 'Comparez les arrivées de demain avec les chambres qui seront vraiment libres. Comptez toutes les sources : plateformes, téléphone, WhatsApp, clients de passage.',
  },
  {
    name: 'L’après-midi, écrire à chaque client',
    text: 'Rappelez l’heure d’arrivée et demandez l’heure prévue. Notez la réponse à côté du nom.',
  },
  {
    name: 'Le soir, donner l’ordre de ménage',
    text: 'Les chambres des clients qui arrivent tôt passent en premier. La liste est écrite, pas seulement racontée.',
  },
  {
    name: 'Le matin, contrôler avant de promettre',
    text: 'Une personne entre dans la chambre : draps, eau, climatisation, serviettes. La chambre est dite prête après ce passage, pas avant.',
  },
  {
    name: 'En cas de retard, prévenir avant l’arrivée',
    text: 'Envoyez la nouvelle heure au client pendant qu’il est encore en route. Il peut s’arrêter déjeuner au lieu d’attendre chez vous.',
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
        data={howToJsonLd(STEPS, 'Éviter qu’une chambre d’hôtel réservée ne soit pas prête à l’arrivée')}
      />

      <PostShell post={post} toc={TOC} faq={FAQ}>
        <ShortAnswer>
          Pour éviter une chambre réservée pas prête à l’arrivée, reproche lu dans les avis de{' '}
          <strong>4 hôtels camerounais sur 14</strong> le 16 décembre 2026, tenez un seul calendrier,
          affichez une heure d’arrivée réaliste et confirmez la veille sur WhatsApp. Si l’avis est
          déjà publié, reconnaissez l’attente, excusez-vous et dites ce qui a changé.
        </ShortAnswer>

        <NextStep href="/score?src=blog" label="Faire le test gratuit en 60 secondes">
          Que voit un voyageur quand il cherche votre hôtel ? Pour un hôtel, choisissez « Autre
          commerce ».
        </NextStep>

        <EditorialImage src={post.image!.src} alt={post.image!.alt} priority className="my-10" />

        <div className="my-10 border-y border-ink/10 py-8">
          <div className="space-y-5 text-lead text-slate">
            <p>
              Imaginez un hôtel de douze chambres à Kribi, un samedi. À 11 h, une famille entre avec
              trois valises, deux enfants et une bouée déjà gonflée. Elle a réservé il y a trois
              semaines.
            </p>
            <p>
              La chambre 7 est encore occupée. Mme Ndongo, à la réception, sourit et dit : « Cinq
              minutes. » Elle le dira quatre fois.
            </p>
            <p>
              À 12 h 30, la chambre est prête. Elle est même très belle. Mais l’avis est déjà à moitié
              écrit, et il ne parlera pas de la vue sur la mer.
            </p>
          </div>
          <p className="mt-6 font-mono text-[11px] uppercase tracking-[0.1em] text-mute">
            Cas illustratif composite — ni un client, ni un témoignage
          </p>
        </div>

        <p>
          La scène est inventée, le reproche ne l’est pas. Le 16 décembre 2026, nous avons lu 260 avis
          Google sur 14 hôtels du Cameroun. À Kribi, une famille raconte 1 h 30 d’attente pour un
          appartement réservé. Un autre voyageur a réservé une chambre double sur Expedia, et l’hôtel
          n’en avait plus. À Douala, un client a dû changer de chambre parce que la sienne était sale.
          Un autre écrit, en anglais : n’acceptez pas de réservations quand les chambres sont
          occupées. C’est un petit relevé, pas une statistique nationale.
        </p>

        <h2 id="complet">Pourquoi Booking ou Expedia envoie-t-il un client quand l’hôtel est complet ?</h2>

        <p>
          La plateforme envoie un client parce que, dans son calendrier, il reste une chambre. Elle ne
          voit ni votre cahier, ni votre téléphone, ni le cousin du propriétaire installé dans la 4.
        </p>

        <p>
          La{' '}
          <a
            href="https://developers.booking.com/connectivity/docs/con-faq-reservations-troubleshooting-overbookings"
            target="_blank"
            rel="noopener noreferrer"
          >
            documentation technique de Booking.com sur la surréservation
          </a>{' '}
          cite plusieurs causes. Trois concernent directement un petit hôtel :
        </p>

        <ul>
          <li>
            <strong>La fermeture tardive.</strong> Vous fermez la date après l’arrivée d’une
            réservation, parfois à quelques minutes près.
          </li>
          <li>
            <strong>La panne.</strong> Le système qui met à jour les disponibilités s’est arrêté, et
            personne ne l’a vu.
          </li>
          <li>
            <strong>La remise en vente automatique.</strong> Par défaut, une chambre annulée sur
            Booking.com repart en vente, même si vous aviez fermé cette date. Ce réglage peut être
            désactivé sur demande auprès de la plateforme.
          </li>
        </ul>

        <p>
          Il y a une quatrième cause, plus simple : la réservation prise sur WhatsApp un dimanche soir
          et jamais recopiée. Pour l’éviter, une règle suffit.{' '}
          <strong>
            Une réservation n’est confirmée au client que lorsqu’elle est écrite dans le calendrier
            commun et que la chambre est fermée sur les plateformes.
          </strong>{' '}
          Dans cet ordre. La mémoire du réceptionniste est excellente, mais elle finit son service à
          18 h.
        </p>

        <h2 id="heure">Quelle heure d’arrivée afficher sur sa fiche Google et ailleurs ?</h2>

        <p>
          Affichez l’heure à laquelle votre dernière chambre est réellement prête, et la même heure
          partout. Copier l’heure de l’hôtel voisin revient à promettre avec son équipe de ménage.
        </p>

        <p>
          Faites le calcul sur votre journée la plus chargée. Prenons un exemple : départ à 12 h, dix
          chambres à refaire, 30 minutes par chambre, deux personnes au ménage. Cela représente 2 h 30
          de travail. La dernière chambre est prête à 14 h 30, si l’eau coule et si personne ne part
          en retard. Annoncez 15 h. Avec une seule personne au ménage, le même hôtel devrait annoncer
          bien plus tard, ou avancer l’heure de départ.
        </p>

        <p>
          Sur Google, il y a une surprise. Selon{' '}
          <a
            href="https://support.google.com/business/answer/9177958?hl=fr"
            target="_blank"
            rel="noopener noreferrer"
          >
            l’aide de Google pour les hôtels
          </a>
          , un hôtel ne peut pas modifier ses horaires d’ouverture, car il est considéré comme ouvert
          24 heures sur 24. Cette page, lue le 25 décembre 2026, ne décrit pas de champ pour l’heure
          d’arrivée. Regardez quand même « Modifier la fiche », puis « Informations sur
          l’hôtel » : c’est là que se modifient les services. Et surtout, écrivez l’heure là où vous êtes maître du
          texte :
        </p>

        <ul>
          <li>sur la page des chambres de votre site, à côté du prix ;</li>
          <li>dans l’espace partenaire de chaque plateforme de réservation ;</li>
          <li>dans le message WhatsApp de confirmation ;</li>
          <li>à la réception, en français et en anglais.</li>
        </ul>

        <p>
          Ajoutez une phrase pour les arrivées matinales : « Vous arrivez plus tôt ? Nous gardons vos
          bagages. La chambre est donnée dès qu’elle est prête. » À Douala, une famille arrivée
          le matin a appris dans le hall qu’il fallait attendre les départs de midi. Cette phrase le lui
          aurait dit avant le voyage.
        </p>

        <h2 id="veille">Que dire au client la veille, sur WhatsApp ?</h2>

        <p>
          Rappelez la réservation et l’heure d’arrivée, puis posez une seule question : « À quelle
          heure pensez-vous arriver ? » Sa réponse décide de l’ordre du ménage.
        </p>

        <blockquote>
          « Bonjour [Prénom]. Nous vous attendons demain, [date], pour [type de chambre], [nombre] nuits.
          La chambre est disponible à partir de 15 h. À quelle heure pensez-vous arriver ? Si vous êtes
          là plus tôt, nous gardons vos bagages. Votre contact sur place : [prénom], [numéro]. »
        </blockquote>

        <p>Et en anglais :</p>

        <blockquote lang="en">
          “Hello [First name]. We look forward to welcoming you tomorrow, [date], in your [room type]
          for [number] nights. The room is available from 3 pm. What time do you expect to arrive? If
          you come earlier, we will keep your luggage. Your contact here: [first name], [number].”
        </blockquote>

        <p>
          Ce message sert aussi de contrôle. Pour l’écrire, quelqu’un doit ouvrir le calendrier et
          vérifier qu’une chambre existe. Si elle n’existe pas, vous l’apprenez la veille, et non
          devant la bouée. Expedia donne le même conseil à ses hôtels partenaires dans son{' '}
          <a
            href="https://partner.expediagroup.com/en-us/resources/blog/reducing-relocations"
            target="_blank"
            rel="noopener noreferrer"
          >
            guide pour réduire les relogements
          </a>
          : confirmer régulièrement toutes les réservations et prévenir le client le plus tôt possible.
          La plateforme y signale des pics de relogement en novembre et en décembre.
        </p>

        <p>La routine complète tient en cinq gestes :</p>

        <ol>
          {STEPS.map((step) => (
            <li key={step.name}>
              <strong>{step.name}.</strong> {step.text}
            </li>
          ))}
        </ol>

        <h2 id="reception">Que faire quand le client attend déjà à la réception ?</h2>

        <p>
          Donnez une heure précise, prenez les bagages et revenez vers le client avant l’heure
          annoncée. Une attente expliquée reste une attente, mais le client peut l’organiser.
        </p>

        <p>
          Le temps joue vite contre vous. Une{' '}
          <a
            href="https://www.hospitalitynet.org/news/4063962.html"
            target="_blank"
            rel="noopener noreferrer"
          >
            étude publiée par Cornell en 2014
          </a>
          , sur près de 200 000 clients d’hôtels de huit pays, situe le début de l’insatisfaction
          entre cinq minutes et une demi-heure d’attente, selon le pays. Le résumé que nous avons lu ne
          donne rien sur le Cameroun. Mais aucune des valeurs citées n’atteint 1 h 30.
        </p>

        <figure>
          <table>
            <thead>
              <tr>
                <th>Situation</th>
                <th>Premier geste</th>
                <th>À dire</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Client en avance, chambre occupée</td>
                <td>Garder les bagages, rappeler l’heure d’arrivée</td>
                <td>« Votre chambre sera prête à 15 h. Je vous appelle dès qu’elle l’est. »</td>
              </tr>
              <tr>
                <td>Client à l’heure, ménage en cours</td>
                <td>S’excuser, offrir une boisson, donner une heure</td>
                <td>« C’est notre retard. Il reste 25 minutes, je viens vous voir dans 15. »</td>
              </tr>
              <tr>
                <td>Chambre sale ou en panne</td>
                <td>Donner une autre chambre, égale ou meilleure</td>
                <td>« Je vous change de chambre tout de suite, sans supplément. »</td>
              </tr>
              <tr>
                <td>Hôtel complet</td>
                <td>Trouver un hôtel comparable, puis annoncer</td>
                <td>« L’erreur vient de nous. Une chambre vous attend à [hôtel], et voici le transport. »</td>
              </tr>
            </tbody>
          </table>
          <figcaption>
            Conseils AfriShield, à partir des reproches lus dans les avis du 16 décembre 2026. Adaptez
            les gestes à vos moyens.
          </figcaption>
        </figure>

        <p>
          Le dernier cas est le plus grave. Booking.com indique que son service client contacte alors
          le client et l’hôtel pour trouver une autre chambre ou un relogement. Expedia conseille à
          l’hôtel de réserver et de payer un hébergement comparable, et précise que les relogements du
          jour même pèsent le plus lourd dans son évaluation. Appelez donc la plateforme tout de suite.
          Pour savoir qui paie quoi, lisez votre contrat avant d’en avoir besoin.
        </p>

        <p>
          Quant à « cinq minutes », retirez l’expression du vocabulaire de la réception. Personne n’y
          croit, même pas celui qui la prononce.
        </p>

        <h2 id="avis">Comment répondre ensuite à l’avis ?</h2>

        <p>
          Reconnaissez la durée réelle de l’attente, excusez-vous et nommez le changement déjà fait. Le
          prochain voyageur veut surtout savoir si cela lui arrivera aussi.
        </p>

        <blockquote>
          « Bonjour. Vous avez attendu 1 h 30 alors que votre chambre était réservée, et nous nous en
          excusons. Depuis le [date], nous confirmons chaque arrivée la veille et une personne contrôle
          la chambre avant l’heure annoncée. Je reste joignable au [numéro de l’hôtel]. [Prénom],
          gérante. »
        </blockquote>

        <p>Si la chambre n’existait plus, la réponse change :</p>

        <blockquote>
          « Bonjour. Votre réservation était valable et nous n’avions plus de chambre : l’erreur est la
          nôtre. Nous avons revu la mise à jour de nos disponibilités le [date]. Je souhaite régler ce
          dossier avec vous au [numéro de l’hôtel]. [Prénom], gérant. »
        </blockquote>

        <p>
          Deux phrases à éviter : « Vous êtes arrivé trop tôt » et « C’est la faute de Booking ». La
          première accuse le client. La seconde est peut-être vraie, mais le client a dormi, ou pas,
          chez vous. Et n’annoncez un changement que s’il existe. Sinon, le prochain avis s’en
          chargera. Pour les autres reproches, les faux avis et le choix de la langue, lisez{' '}
          <Link href="/blog/repondre-avis-negatif-google-hotel">
            comment répondre à un avis négatif sur la fiche Google de son hôtel
          </Link>
          .
        </p>

        <h2 id="decider">Avant de vous décider : cahier, calendrier partagé ou logiciel ?</h2>

        <p>
          Choisissez l’outil selon le nombre de canaux qui vendent vos chambres, pas selon le nombre
          d’étoiles. Un seul canal se gère à la main ; plusieurs plateformes plus WhatsApp demandent
          une synchronisation.
        </p>

        <ul>
          <li>
            <strong>Le cahier unique.</strong> Il ne coûte presque rien et convient à un hôtel sans
            plateforme. Sa limite : il est à un seul endroit, et une seule personne sait le lire.
          </li>
          <li>
            <strong>Le calendrier partagé en ligne.</strong> La réception et le gérant voient la même
            page. Il faut encore fermer les dates à la main sur chaque plateforme.
          </li>
          <li>
            <strong>Le channel manager.</strong> Ce logiciel met à jour les disponibilités sur
            plusieurs plateformes à la fois. Il ne connaît vos réservations WhatsApp que si quelqu’un
            les saisit.
          </li>
        </ul>

        <p>
          <strong>Ce qui fait varier le coût.</strong> Le nombre de chambres, le nombre de plateformes
          reliées, la formation de l’équipe et la qualité de la connexion. Nous ne donnons pas de prix
          ici, car nous n’en avons pas vérifié. Demandez un devis écrit.
        </p>

        <p>
          <strong>Qui devrait attendre.</strong> Si le retard vient du ménage, aucun logiciel ne fera
          les lits. Ajustez d’abord l’heure d’arrivée ou l’équipe. Un petit hôtel qui reçoit deux
          arrivées par jour peut très bien vivre avec un cahier et un message la veille. Nous vendons
          des outils numériques et nous venons de recommander un cahier ; la réunion commerciale de
          lundi sera animée.
        </p>

        <p>
          <strong>Les risques.</strong> Un logiciel mal relié crée de fausses disponibilités plus vite
          qu’une personne distraite. Et un message automatique qui confirme une chambre inexistante
          aggrave l’avis au lieu de l’éviter.
        </p>

        <p>
          <strong>Les questions à poser au vendeur.</strong> Quelles plateformes sont vraiment reliées ?
          Que se passe-t-il pendant une coupure d’internet ? Comment ajoute-t-on une réservation prise
          sur WhatsApp ? Qui nous aide le samedi, en français ?
        </p>

        <h2 id="semaine">Par quoi commencer cette semaine</h2>

        <p>
          Commencez ce soir par le message de la veille : il ne demande aucun logiciel et révèle les
          doubles réservations avant l’arrivée du client. Le reste peut suivre dans la semaine.
        </p>

        <ul>
          <li>Nommez une personne responsable du calendrier, et une remplaçante.</li>
          <li>Calculez votre heure d’arrivée sur votre jour le plus chargé.</li>
          <li>Corrigez cette heure sur le site, les plateformes et les messages.</li>
          <li>Vérifiez avec Booking.com si les chambres annulées repartent seules en vente.</li>
          <li>Notez chaque attente pendant un mois : durée, chambre, cause.</li>
        </ul>

        <p>
          L’heure d’arrivée n’est pas la seule information que le client découvre trop tard. Voyez aussi{' '}
          <Link href="/blog/afficher-prix-chambres-hotel-douala-kribi">
            faut-il afficher le prix de ses chambres en ligne
          </Link>{' '}
          et, pour prendre plus de réservations sans intermédiaire,{' '}
          <Link href="/blog/how-to-reduce-ota-commission">
            notre guide pour réduire les commissions des plateformes
          </Link>
          , en anglais. Si vous voulez un site qui affiche clairement chambres, heures et contact,
          voici <Link href="/for-lodges-hotels">notre travail pour les hôtels et lodges</Link> et{' '}
          <Link href="/ai-seo/douala">notre service à Douala</Link>, deux pages en anglais.
        </p>

        <p>
          Mme Ndongo, elle, écrit maintenant à chaque famille la veille. Celle du samedi suivant a
          répondu : « Nous arrivons à 11 h. » La chambre 7 est passée en tête de la liste de ménage. La
          bouée, elle, est toujours arrivée gonflée.
        </p>
      </PostShell>
    </>
  );
}
