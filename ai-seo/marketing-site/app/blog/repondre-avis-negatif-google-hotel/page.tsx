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

const post = getPost('repondre-avis-negatif-google-hotel')!;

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
  { id: 'ecrire', label: 'Que faut-il écrire, phrase par phrase ?' },
  { id: 'escroc', label: 'Faut-il répondre à un avis qui vous traite d’escroc ?' },
  { id: 'faux-avis', label: 'Comment répondre à un faux avis ?' },
  { id: 'langue', label: 'Répondre en français ou en anglais ?' },
  { id: 'delai', label: 'En combien de temps répondre ?' },
  { id: 'note', label: 'Une réponse fait-elle remonter la note ?' },
  { id: 'decider', label: 'Avant de vous décider' },
  { id: 'semaine', label: 'Par quoi commencer cette semaine' },
];

const FAQ = [
  {
    q: 'Quel exemple de réponse à un avis négatif pour un hôtel ?',
    a: '« Bonjour, merci pour votre message. Votre chambre n’était pas prête à votre arrivée et vous avez attendu : nous vous présentons nos excuses. Nous confirmons désormais l’heure d’arrivée la veille. Vous pouvez me joindre directement au [numéro]. [Prénom], responsable de l’hôtel. » Gardez seulement ce qui est vrai chez vous.',
  },
  {
    q: 'Faut-il répondre à un avis qui vous traite d’escroc ?',
    a: 'Oui, dans la plupart des cas, avec une réponse courte et sans insulte en retour. Dites que vous prenez l’accusation au sérieux, donnez un contact et demandez la date du séjour. Si l’avis accuse une personne nommée d’un délit, parlez à un avocat avant de répondre.',
  },
  {
    q: 'Comment répondre à un faux avis Google ?',
    a: 'Vérifiez d’abord vos registres, puis signalez l’avis à Google depuis votre fiche. En attendant la décision, publiez une réponse neutre : vous ne retrouvez pas ce séjour et vous invitez l’auteur à vous écrire. Google ne supprime que les avis qui enfreignent ses règles, pas ceux qui vous déplaisent.',
  },
  {
    q: 'Dans quelle langue répondre à un avis Google ?',
    a: 'Dans la langue de l’avis. Le 16 décembre 2026, au moins 140 des 260 avis que nous avons lus sur 14 hôtels du Cameroun étaient en anglais, dont 55 sur 74 à Limbé et 50 sur 60 à Buea. Deux modèles courts, un en français et un en anglais, couvrent la plupart des besoins.',
  },
  {
    q: 'En combien de temps faut-il répondre à un avis négatif ?',
    a: 'Google conseille de répondre rapidement, sans donner de délai chiffré. Nous conseillons de viser le lendemain : assez tôt pour être utile, assez tard pour être calme. Google examine ensuite la réponse avant de la publier, en général en 10 minutes, parfois jusqu’à 30 jours.',
  },
  {
    q: 'Répondre à un avis négatif fait-il remonter la note de l’hôtel ?',
    a: 'Pas directement : la réponse ne change pas les étoiles déjà données. Le client est prévenu de votre réponse et peut modifier son avis. Une étude publiée en 2017 dans Marketing Science mesure une hausse de 0,12 étoile chez les hôtels qui répondent, mais elle ne porte pas sur le Cameroun.',
  },
];

const STEPS = [
  {
    name: 'Remercier et saluer',
    text: 'Une phrase suffit. Reprenez le prénom seulement s’il est affiché publiquement avec l’avis.',
  },
  {
    name: 'Nommer le problème précis',
    text: 'Écrivez « la climatisation de votre chambre ne fonctionnait pas », pas « les désagréments rencontrés ».',
  },
  {
    name: 'S’excuser si l’hôtel est en faute',
    text: 'Reconnaissez l’erreur réelle. Si le fait est inexact, donnez l’information correcte en une phrase, sans accuser le client de mentir.',
  },
  {
    name: 'Dire ce qui a changé',
    text: 'Une action déjà faite, avec sa date si possible. Si rien n’a encore changé, dites ce qui est prévu, sans promettre plus.',
  },
  {
    name: 'Donner un contact et signer',
    text: 'Un numéro ou une adresse de l’hôtel, puis un prénom et une fonction. La suite de la discussion se passe en privé.',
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
        data={howToJsonLd(STEPS, 'Répondre à un avis négatif sur la fiche Google d’un hôtel')}
      />

      <PostShell post={post} toc={TOC} faq={FAQ}>
        <ShortAnswer>
          Pour répondre à un avis négatif sur la fiche Google de votre hôtel, écrivez{' '}
          <strong>cinq phrases courtes</strong> : remerciez, nommez le problème, excusez-vous si
          l’hôtel est en faute, dites ce qui a changé, donnez un contact. Répondez dans la langue du
          client, sans l’attaquer ni publier ses informations privées, comme le demande Google.
        </ShortAnswer>

        <NextStep href="/score?src=blog" label="Faire le test gratuit en 60 secondes">
          Que voit un voyageur quand il cherche votre hôtel ? Pour un hôtel, choisissez « Autre
          commerce ».
        </NextStep>

        <EditorialImage src={post.image!.src} alt={post.image!.alt} priority className="my-10" />

        <div className="my-10 border-y border-ink/10 py-8">
          <div className="space-y-5 text-lead text-slate">
            <p>
              Imaginez un hôtel de quinze chambres à Limbé. Il est 23 h. Le gérant, M. Ekema, lit
              sur son téléphone : « Une étoile. Pas d’eau le matin. Personnel désagréable. À fuir. »
            </p>
            <p>
              Il écrit aussitôt une réponse de quarante lignes. On y trouve l’histoire de la pompe,
              le caractère du client et trois mots en majuscules.
            </p>
            <p>
              Puis il la relit et ne l’envoie pas. C’est sage. Mais il n’envoie rien d’autre non
              plus. Six mois plus tard, l’avis est toujours là, et il a toujours le dernier mot.
            </p>
          </div>
          <p className="mt-6 font-mono text-[11px] uppercase tracking-[0.1em] text-mute">
            Cas illustratif composite — ni un client, ni un témoignage
          </p>
        </div>

        <p>
          M. Ekema n’est pas seul. Le 16 décembre 2026, nous avons lu 260 avis Google sur 14 hôtels
          de Douala, Yaoundé, Kribi, Limbé et Buea. <strong>Huit de ces 14 hôtels n’avaient répondu
          à aucun des avis lus.</strong> Les six autres avaient laissé 55 réponses. C’est un petit
          relevé, sur les avis que Google montrait en premier, pas une statistique nationale. Mais
          ces avis sont justement ceux que le voyageur voit d’abord.
        </p>

        <h2 id="ecrire">Que faut-il écrire, phrase par phrase ?</h2>

        <p>
          Écrivez cinq phrases, chacune avec un seul rôle : remercier, nommer le problème,
          s’excuser si l’hôtel est en faute, dire ce qui a changé, donner un contact.
        </p>

        <ol>
          {STEPS.map((step) => (
            <li key={step.name}>
              <strong>{step.name}.</strong> {step.text}
            </li>
          ))}
        </ol>

        <p>Pour M. Ekema, cela donne ceci. Remplacez chaque détail par ce qui est vrai chez vous :</p>

        <blockquote>
          « Bonjour, et merci pour votre message. Vous n’avez pas eu d’eau le matin de votre départ,
          et nous vous présentons nos excuses. La pompe a été réparée le [date]. J’ai aussi parlé
          de l’accueil avec l’équipe. Vous pouvez me joindre au [numéro de l’hôtel]. Ekema, gérant. »
        </blockquote>

        <p>
          Ces règles suivent{' '}
          <a
            href="https://support.google.com/business/answer/3474122?hl=fr"
            target="_blank"
            rel="noopener noreferrer"
          >
            les conseils de Google pour répondre aux avis négatifs
          </a>
          : rester bref, reconnaître les erreurs commises sans endosser celles des autres, ne jamais
          attaquer l’auteur, signer de son nom ou de ses initiales. Souvenez-vous aussi que vous
          n’écrivez pas seulement à ce client. Vous écrivez au suivant, qui hésite encore entre
          vous et l’hôtel d’à côté.
        </p>

        <figure>
          <table>
            <thead>
              <tr>
                <th>L’avis parle de…</th>
                <th>À écrire</th>
                <th>À ne pas écrire</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Chambre sale ou pas prête</td>
                <td>Des excuses, puis le contrôle ajouté avant l’arrivée</td>
                <td>« Vous êtes arrivé trop tôt »</td>
              </tr>
              <tr>
                <td>Coupure d’eau ou de courant</td>
                <td>Ce que le groupe ou la réserve couvre vraiment</td>
                <td>« C’est partout pareil »</td>
              </tr>
              <tr>
                <td>Accueil désagréable</td>
                <td>Des excuses, et ce qui a été fait avec l’équipe</td>
                <td>Le nom de l’employé</td>
              </tr>
              <tr>
                <td>Prix ou supplément contesté</td>
                <td>Ce que le prix comprend, en une phrase</td>
                <td>La facture ou le numéro de chambre du client</td>
              </tr>
              <tr>
                <td>Réservation introuvable</td>
                <td>Un contact, et la vérification avec la plateforme</td>
                <td>« Voyez avec la plateforme », et rien d’autre</td>
              </tr>
            </tbody>
          </table>
          <figcaption>
            Synthèse AfriShield, à partir des reproches lus dans les avis du 16 décembre 2026 et des
            conseils de Google.
          </figcaption>
        </figure>

        <h2 id="escroc">Faut-il répondre à un avis qui vous traite d’escroc ?</h2>

        <p>
          Oui, dans la plupart des cas : une accusation sans réponse reste la seule version que lit
          le voyageur. Répondez au fait, pas à l’insulte.
        </p>

        <p>
          Dans notre relevé, un avis commençait par « Établissement des bandits ». Un autre, en
          anglais, racontait une réservation payée sur une plateforme et refusée à la réception. Ni
          l’un ni l’autre n’avait de réponse. Le second hôtel avait peut-être une explication
          parfaitement valable. Personne ne la connaîtra.
        </p>

        <blockquote>
          « Bonjour. Votre message décrit une situation grave et nous voulons la vérifier. Pouvez-vous
          nous donner la date de votre séjour au [numéro de l’hôtel] ? Je m’en occupe moi-même.
          [Prénom], directrice. »
        </blockquote>

        <p>
          Cette réponse ne reconnaît rien et ne nie rien. Elle montre qu’une personne responsable a
          lu. Une exception : si l’avis accuse d’un vol, d’une agression ou d’un autre délit, surtout
          avec un nom, appelez un avocat avant de publier quoi que ce soit. Nous savons aider une
          fiche Google. Au tribunal, nous serions surtout décoratifs.
        </p>

        <h2 id="faux-avis">Comment répondre à un faux avis ?</h2>

        <p>
          Vérifiez vos registres, signalez l’avis à Google, puis publiez une réponse neutre en
          attendant la décision. Dans cet ordre : un client réel peut utiliser un pseudonyme.
        </p>

        <ul>
          <li>
            <strong>Vérifier.</strong> Cherchez les dates, la plateforme de réservation et le nom de
            la personne qui a réglé. Le mari réserve, la femme écrit l’avis : cela arrive.
          </li>
          <li>
            <strong>Signaler.</strong> Sur votre fiche, ouvrez « Voir les avis », puis « Signaler ».
            Google indique que l’examen prend généralement plusieurs jours. Si l’avis est maintenu,
            vous pouvez{' '}
            <a
              href="https://support.google.com/business/answer/4596773?hl=fr"
              target="_blank"
              rel="noopener noreferrer"
            >
              faire appel une fois
            </a>
            .
          </li>
          <li>
            <strong>Répondre.</strong> « Bonjour, nous ne retrouvons pas votre séjour dans nos
            registres. Écrivez-nous au [numéro de l’hôtel] avec la date, et nous vérifierons.
            [Prénom], réception. »
          </li>
        </ul>

        <p>
          Un avis publié par un concurrent, ou sans expérience réelle, enfreint{' '}
          <a
            href="https://support.google.com/contributionpolicy/answer/7400114?hl=fr"
            target="_blank"
            rel="noopener noreferrer"
          >
            le règlement de Google
          </a>
          . Un avis dur mais sincère ne l’enfreint pas, et Google précise qu’il ne prend pas parti
          entre un établissement et un client. N’écrivez donc pas « faux avis » en public sans
          preuve. Si le client a bien dormi chez vous, c’est votre réponse qui aura l’air fausse.
        </p>

        <h2 id="langue">Répondre en français ou en anglais ?</h2>

        <p>
          Répondez dans la langue de l’avis, surtout si votre hôtel est à Buea ou à Limbé. Au moins
          140 des 260 avis que nous avons lus étaient en anglais.
        </p>

        <p>
          La part change beaucoup d’une ville à l’autre : 55 avis sur 74 à Limbé, 50 sur 60 à Buea,
          23 sur 60 à Douala, 11 sur 40 à Kribi et 1 sur 26 à Yaoundé. Un hôtel de Douala a donc
          lui aussi besoin de son modèle anglais. Dans un avis lu à Limbé, un voyageur regrettait
          justement que presque personne à l’hôtel ne parle anglais. L’avis n’avait pas de réponse,
          ni en anglais, ni en français.
        </p>

        <blockquote lang="en">
          “Hello, and thank you for telling us. The air conditioning in your room was not working,
          and we are sorry. It was repaired on [date]. Please call me on [hotel number] if you would
          like to discuss your stay. [First name], manager.”
        </blockquote>

        <p>
          Des phrases simples suffisent. Si un outil de traduction ou d’IA vous aide, faites relire
          le texte par un collègue anglophone. Et vérifiez les faits : une machine s’excuse très
          bien pour une piscine que vous n’avez pas.
        </p>

        <h2 id="delai">En combien de temps faut-il répondre ?</h2>

        <p>
          Visez le lendemain. Google conseille de répondre rapidement, mais ne fixe aucun délai
          chiffré ; le lendemain est notre conseil, pas une règle.
        </p>

        <p>
          Une nuit de sommeil corrige presque toutes les majuscules. Elle laisse aussi le temps de
          demander à la réception ce qui s’est passé. Après l’envoi, Google examine votre réponse
          avant de la publier :{' '}
          <a
            href="https://support.google.com/business/answer/3474050?hl=fr"
            target="_blank"
            rel="noopener noreferrer"
          >
            en général 10 minutes, parfois jusqu’à 30 jours
          </a>
          . Ne la renvoyez donc pas trois fois si elle n’apparaît pas tout de suite.
        </p>

        <p>
          Et les anciens avis ? Répondez à ceux qui apparaissent en premier sur votre fiche, même
          s’ils datent de plusieurs mois. Commencez par la phrase : « Nous vous répondons tard, et
          nous nous en excusons. » C’est simple, et c’est vrai.
        </p>

        <h2 id="note">Une réponse fait-elle remonter la note ?</h2>

        <p>
          Pas directement : votre réponse ne change pas les étoiles déjà données. Elle peut agir
          autrement, car le client reçoit une notification et peut modifier son avis.
        </p>

        <p>
          Une{' '}
          <a
            href="https://doi.org/10.1287/mksc.2017.1043"
            target="_blank"
            rel="noopener noreferrer"
          >
            étude de Proserpio et Zervas
          </a>
          , publiée dans <em>Marketing Science</em> en 2017, a suivi des hôtels qui répondent aux
          avis. Elle mesure une hausse de 0,12 étoile et 12 % d’avis en plus. Les avis négatifs
          deviennent moins nombreux, mais plus longs. Cette étude compare des plateformes d’avis de
          voyage ; elle ne dit rien du Cameroun. Prenez-la comme un encouragement, pas comme une
          promesse.
        </p>

        <p>
          Le calcul le plus utile reste celui de la moyenne. Avec 50 avis à 4,0 de moyenne, un avis
          à une étoile vous amène à environ 3,9. Avec 100 avis à 3,9, il faut dix nouveaux avis à
          cinq étoiles pour revenir à 4,0. Demandez donc un avis honnête à chaque client, content ou
          non : Google interdit de choisir seulement les clients satisfaits. La méthode est dans{' '}
          <Link href="/blog/how-to-get-more-google-reviews-in-nigeria">
            notre guide pour obtenir des avis Google
          </Link>
          , écrit en anglais pour le Nigeria ; les règles de Google sont les mêmes.
        </p>

        <p>
          Un piège à éviter : la remise en échange d’un avis modifié ou supprimé. Google l’interdit
          clairement. Vous pouvez rembourser un client parce que vous lui devez réparation. Vous ne
          pouvez pas acheter ses étoiles.
        </p>

        <h2 id="decider">Avant de vous décider : temps, options et qui devrait attendre</h2>

        <p>
          Répondre aux avis ne coûte rien sur Google ; cela demande du temps, une personne nommée et
          une fiche validée. Sans validation, Google ne vous laisse pas répondre.
        </p>

        <p>
          <strong>Les options.</strong> Le gérant répond lui-même : c’est le plus crédible, s’il
          reste calme. La réception prépare et le gérant valide : c’est souvent le meilleur partage.
          Un prestataire rédige : utile avec beaucoup d’avis ou plusieurs hôtels, à condition qu’il
          vous interroge avant d’écrire. Son prix dépend du nombre d’avis, des langues et du nombre
          de fiches.
        </p>

        <p>
          <strong>Qui devrait attendre.</strong> Si l’eau manque encore le matin, réparez la pompe
          avant d’écrire qu’elle est réparée. Si votre fiche n’est pas validée, commencez par{' '}
          <Link href="/blog/creer-sa-fiche-etablissement-google-au-cameroun">
            créer et valider votre fiche Google
          </Link>
          . Et si vous recevez deux ou trois avis par mois, vous n’avez pas besoin d’une agence pour
          cela. Nous l’écrivons ici, et notre service commercial fait semblant de ne pas lire.
        </p>

        <p>
          <strong>Les risques.</strong> Une réponse agressive se partage plus vite que l’avis. Un
          texte identique collé sous vingt avis montre que personne ne les a lus. Et une promesse non
          tenue revient dans l’avis suivant.
        </p>

        <p>
          <strong>Les questions à poser à un prestataire.</strong> Qui valide le texte avant
          publication ? Répondez-vous aussi en anglais ? Me prévenez-vous le jour même en cas
          d’accusation grave ? Est-ce que je reste propriétaire de la fiche ? S’il promet de faire
          disparaître vos mauvais avis, terminez poliment la conversation.
        </p>

        <h2 id="semaine">Par quoi commencer cette semaine</h2>

        <p>
          Commencez par répondre aux cinq avis négatifs les plus visibles de votre fiche, puis
          nommez une personne pour les suivants. Trente minutes par semaine peuvent suffire à un
          petit hôtel.
        </p>

        <ul>
          <li>Ouvrez votre fiche et lisez les avis dans l’ordre où Google les montre.</li>
          <li>Notez le reproche qui revient le plus : c’est votre prochaine réparation.</li>
          <li>Préparez deux modèles, un en français et un en anglais, avec des espaces à remplir.</li>
          <li>Activez les notifications d’avis sur le téléphone de la personne choisie.</li>
        </ul>

        <p>
          Beaucoup de reproches naissent avant l’arrivée, d’un prix ou d’un service mal annoncé.
          D’autres naissent à la réception : voyez comment éviter{' '}
          <Link href="/blog/chambre-pas-prete-arrivee-hotel">
            une chambre réservée pas prête à l’arrivée
          </Link>
          .
          Lisez aussi{' '}
          <Link href="/blog/afficher-prix-chambres-hotel-douala-kribi">
            faut-il afficher le prix de ses chambres en ligne
          </Link>
          . Pour savoir ce que ChatGPT, Perplexity et Gemini disent déjà de votre hôtel, demandez
          notre <Link href="/ai-visibility-check">vérification gratuite de visibilité</Link>, et
          voyez <Link href="/case-studies">le travail fait pour nos clients</Link>. Ces deux pages
          sont en anglais.
        </p>

        <p>
          Quant à la réponse de quarante lignes de M. Ekema, qu’il la garde. Elle lui a fait du
          bien. Les cinq phrases, elles, feront du bien à l’hôtel.
        </p>
      </PostShell>
    </>
  );
}
