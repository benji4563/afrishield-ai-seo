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

const post = getPost('visibilite-google-cabinet-dentaire-yaounde')!;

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
  { id: 'annuaires', label: 'Ce que les annuaires publient déjà sur vous' },
  { id: 'tarifs', label: 'Le tarif de consultation, quartier par quartier' },
  { id: 'premiere-page', label: 'Aucun site de cabinet sur « dentiste Yaoundé »' },
  { id: 'classement', label: 'Comment Google choisit un dentiste à Yaoundé' },
  { id: 'fiche', label: 'La fiche Google : quartier, repère, horaires, tarif' },
  { id: 'site', label: 'Ce que votre site peut dire, et l’annuaire non' },
  { id: 'ia', label: 'Ce que ChatGPT doit pouvoir recouper' },
  { id: 'decider', label: 'Avant de vous décider' },
  { id: 'etapes', label: 'Dans quel ordre tout faire' },
];

const FAQ = [
  {
    q: 'Comment un cabinet dentaire à Yaoundé peut-il apparaître sur Google ?',
    a: 'Il doit valider sa fiche d’établissement Google dans la catégorie Dentiste, avec le quartier et un repère dans l’adresse, ses horaires et un numéro qui répond. Son site doit ensuite publier en texte le tarif de consultation, les soins pratiqués et le quartier, c’est-à-dire les informations que les annuaires de Yaoundé affichent déjà. Les avis réguliers font le reste ; Google précise qu’aucun paiement n’améliore le classement local.',
  },
  {
    q: 'Combien coûte une consultation chez un dentiste à Yaoundé ?',
    a: 'Selon l’observatoire des prix de MonDocteur237, relevé le 14 décembre 2026, la consultation chez un chirurgien-dentiste de Yaoundé inscrit sur la plateforme coûte de 1 000 à 15 000 FCFA, pour un tarif médian de 10 000 FCFA. La moitié des tarifs relevés se situent entre 5 000 et 10 000 FCFA. Les tarifs les plus bas sont ceux de praticiens exerçant dans des hôpitaux et centres médicaux publics.',
  },
  {
    q: 'Pourquoi Facebook et les annuaires passent-ils avant le site de mon cabinet ?',
    a: 'Parce qu’ils répondent plus précisément à la recherche. Un annuaire publie pour chaque dentiste le quartier, le tarif et le prochain créneau, et une page Facebook active porte le nom de la ville et du métier. Le 14 décembre 2026, la première page de la recherche « dentiste Yaoundé » relevée depuis le Cameroun ne contenait aucun site de cabinet, seulement des pages Facebook, des annuaires et une petite annonce.',
  },
  {
    q: 'Faut-il inscrire son cabinet sur MonDocteur237 ou Dentist237 ?',
    a: 'Les deux fonctionnent différemment. MonDocteur237 affiche une fiche par praticien avec son tarif et sa réservation en ligne, et classe d’abord ses partenaires ; Dentist237 oriente les patients sur WhatsApp vers six cabinets partenaires. Une inscription apporte des rendez-vous, mais c’est la plateforme qui fixe l’ordre d’affichage : elle complète la fiche Google et le site du cabinet, elle ne les remplace pas.',
  },
  {
    q: 'Comment justifier un tarif plus élevé que celui d’un hôpital de district ?',
    a: 'En écrivant ce que la consultation comprend chez vous et ce qui change pour le patient : le délai pour obtenir un rendez-vous, la durée de l’examen, le devis remis, les horaires, les assurances acceptées. Sur MonDocteur237, des praticiens d’hôpitaux de district de Yaoundé affichent 2 000 à 2 600 FCFA, pendant que le tarif médian de la ville est de 10 000 FCFA. Un tarif expliqué se compare mieux qu’un tarif absent.',
  },
  {
    q: 'Comment faire citer son cabinet dentaire de Yaoundé par ChatGPT ?',
    a: 'Un assistant d’IA cite un cabinet quand il trouve, à plusieurs endroits, les mêmes faits en texte : le nom, le quartier, les soins, le tarif de consultation, les horaires et le numéro. Le site du cabinet, sa fiche Google et ses fiches d’annuaire doivent donc dire la même chose. Personne ne peut garantir qu’un assistant recommandera un cabinet donné.',
  },
];

const STEPS = [
  {
    name: 'Relever ce que les annuaires disent déjà du cabinet',
    text: 'Chercher le nom du cabinet et du praticien sur Google, MonDocteur237, Dentist237 et Facebook. Noter le tarif, le quartier, les horaires et le numéro affichés partout, et les erreurs.',
  },
  {
    name: 'Fixer un tarif de consultation unique',
    text: 'Un seul montant, le même sur le site, la fiche Google, les annuaires et au téléphone. Écrire ce que la consultation comprend.',
  },
  {
    name: 'Compléter la fiche Google',
    text: 'Catégorie principale Dentiste, adresse avec le quartier et un repère, horaires complets et exceptionnels, numéro WhatsApp, photos de l’entrée et de la salle de soins.',
  },
  {
    name: 'Publier une page tarifs et une page par soin',
    text: 'Le tarif de consultation, puis pour chaque soin courant ce que c’est, le nombre de séances et une fourchette tirée de la grille du cabinet.',
  },
  {
    name: 'Écrire ce qui distingue le cabinet',
    text: 'Délai de rendez-vous, langues parlées, assurances acceptées, moyens de paiement, accès et stationnement : ce que l’annuaire ne publie pas.',
  },
  {
    name: 'Demander un avis à chaque patient',
    text: 'Un lien vers la fiche Google envoyé sur WhatsApp après le rendez-vous, à tous les patients sans exception, et une réponse à chaque avis.',
  },
  {
    name: 'Vérifier chaque mois',
    text: 'Chercher « dentiste » suivi du quartier, puis « dentiste Yaoundé », poser la même question à ChatGPT, et noter qui apparaît.',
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
        data={howToJsonLd(STEPS, 'Rendre un cabinet dentaire de Yaoundé visible sur Google et dans l’IA')}
      />

      <PostShell post={post} toc={TOC} faq={FAQ}>
        <ShortAnswer>
          À Yaoundé, un cabinet dentaire devient visible sur Google en publiant ce que les annuaires
          publient déjà pour lui : le 14 décembre 2026, MonDocteur237 affichait le tarif de
          consultation de chaque chirurgien-dentiste inscrit, de 1 000 à 15 000 FCFA. Il lui faut
          donc une <strong>fiche Google complète</strong> avec quartier et horaires, son{' '}
          <strong>tarif et une page par soin</strong> sur son site, WhatsApp pour les rendez-vous
          et des avis réguliers.
        </ShortAnswer>

        <NextStep href="/ai-visibility-check" label="Lancer la vérification gratuite">
          Vous voulez savoir ce que Google et ChatGPT disent aujourd’hui de votre cabinet ?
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
              Un dimanche soir à Biyem-Assi, Mme Ngono prépare la semaine. Sa fille de douze ans
              doit voir un dentiste pour un appareil, et elle a promis de prendre rendez-vous avant
              lundi. Sur son téléphone, un annuaire lui montre trois cabinets du quartier, leur
              tarif de consultation et un bouton WhatsApp.
            </p>
            <p>
              Le cabinet du Dr Essomba, à Bastos, a pourtant la meilleure réputation de la famille.
              Son site est très beau : une grande photo de sourire, un bouton « Prenez rendez-vous »
              et un formulaire. Ni quartier écrit, ni horaires, ni tarif. Le sourire de la page
              d’accueil vient d’une banque d’images et n’a jamais mis les pieds à Bastos.
            </p>
            <p>
              Mme Ngono a réservé à Biyem-Assi, chez le cabinet qui affichait 5 000 FCFA. Elle ne
              cherchait pas le moins cher. Elle cherchait un prix.
            </p>
          </div>
          <p className="mt-6 font-mono text-[11px] uppercase tracking-[0.1em] text-mute">
            Cas illustratif composite — ni un client, ni un témoignage
          </p>
        </div>

        <p>
          Ce guide s’adresse aux propriétaires de cabinets dentaires à Yaoundé, de Bastos à Odza et
          de Mvog-Beti à Etoudi. La création de la fiche Google, champ par champ, est détaillée dans{' '}
          <a href="/blog/creer-sa-fiche-etablissement-google-au-cameroun">
            notre guide pour créer sa fiche d’établissement Google au Cameroun
          </a>
          . Ici, nous partons de ce qui est propre à Yaoundé : des annuaires qui comparent déjà les
          cabinets par quartier et par prix, et une première page où le site du cabinet est souvent
          absent.
        </p>

        <h2 id="annuaires">Ce que les annuaires publient déjà sur votre cabinet</h2>

        <p>
          Les annuaires dentaires de Yaoundé publient déjà, pour chaque cabinet inscrit, le quartier,
          le tarif de consultation et un moyen de réserver, souvent mieux que le site du cabinet. Le
          14 décembre 2026, la page Yaoundé de MonDocteur237, mise à jour le 7 décembre, proposait
          une page par quartier, dix-huit en tout, de Biyem-Assi à Mvan. Chaque fiche de praticien y
          montre un tarif, une adresse, le prochain créneau libre et un bouton WhatsApp.
        </p>

        <p>
          L’ordre d’affichage n’est pas neutre. La même page indique que sa liste montre « les
          partenaires d’abord, puis les plus consultés », et les partenaires prioritaires y portent
          la mention « confirmation immédiate ». Un cabinet qui compte sur l’annuaire pour être vu
          accepte donc que la plateforme décide de sa place.
        </p>

        <p>
          Dentist237 fonctionne autrement. Le site ne réserve pas en ligne : il oriente les patients
          par téléphone ou WhatsApp, à toute heure, vers six cabinets partenaires, et le cabinet
          confirme le tarif et le créneau avant le déplacement. Il publie une page pour chacun des
          vingt-quatre quartiers qu’il dessert, d’Ekounou à Nkolbisson. Les deux annuaires ont un
          point commun : ils écrivent en toutes lettres ce que le patient de Yaoundé demande avant
          de se déplacer.
        </p>

        <h2 id="tarifs">Le tarif de consultation à Yaoundé, quartier par quartier</h2>

        <p>
          Une consultation chez un chirurgien-dentiste de Yaoundé coûte de 1 000 à 15 000 FCFA selon
          l’observatoire des prix de MonDocteur237, relevé le 14 décembre 2026, avec un tarif médian
          de 10 000 FCFA. La moitié des tarifs relevés se situent entre 5 000 et 10 000 FCFA. Ces
          chiffres ne valent que pour les praticiens inscrits sur cette plateforme.
        </p>

        <figure>
          <table>
            <thead>
              <tr>
                <th>Quartier de Yaoundé</th>
                <th>Tarif le plus bas affiché</th>
                <th>Tarif médian affiché</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Ngoa-Ekellé</td>
                <td>1 000 FCFA</td>
                <td>1 000 FCFA</td>
              </tr>
              <tr>
                <td>Odza</td>
                <td>2 000 FCFA</td>
                <td>2 000 FCFA</td>
              </tr>
              <tr>
                <td>Cité-Verte</td>
                <td>2 000 FCFA</td>
                <td>2 600 FCFA</td>
              </tr>
              <tr>
                <td>Essos</td>
                <td>6 000 FCFA</td>
                <td>6 000 FCFA</td>
              </tr>
              <tr>
                <td>Bastos</td>
                <td>2 000 FCFA</td>
                <td>10 000 FCFA</td>
              </tr>
              <tr>
                <td>Biyem-Assi</td>
                <td>5 000 FCFA</td>
                <td>10 000 FCFA</td>
              </tr>
            </tbody>
          </table>
          <figcaption>
            Source : observatoire des prix MonDocteur237, chirurgiens-dentistes de Yaoundé, relevé
            du 14 décembre 2026. Extrait de six quartiers sur douze.
          </figcaption>
        </figure>

        <p>
          Le bas de la fourchette vient surtout du secteur public. Les tarifs de 2 000 à 2 600 FCFA
          relevés ce jour-là appartiennent en majorité à des praticiens de l’Hôpital Central, de
          l’hôpital de district de la Cité-Verte et de centres médicaux d’arrondissement, comme ceux
          d’Odza et de Mendong. Les cabinets privés listés affichent le plus souvent 5 000 à 15 000
          FCFA.
        </p>

        <p>
          Pour un cabinet privé de Bastos ou de Tsinga, la conséquence est simple. Sur le même
          écran, son tarif de 10 000 FCFA voisine avec un tarif hospitalier de 2 000 FCFA. Si son
          site n’explique pas ce que le patient obtient pour cette différence, l’annuaire ne
          l’expliquera pas à sa place. L’annuaire n’a pas de fauteuil, mais il a votre tarif.
        </p>

        <h2 id="premiere-page">Sur « dentiste Yaoundé », aucun site de cabinet en première page</h2>

        <p>
          Le 14 décembre 2026, la première page de la recherche « dentiste Yaoundé », relevée depuis
          le Cameroun, ne contenait aucun site de cabinet dentaire. Elle comptait cinq pages
          Facebook de cabinets ou de praticiens, quatre annuaires généralistes et une petite annonce
          d’un service d’orientation.
        </p>

        <p>
          Sur la recherche plus longue « visibilité google cabinet dentaire yaoundé », le même jour,
          quatre sites de cabinets apparaissaient, dont des cabinets de Fouda, de Bastos et d’Essos,
          à côté d’une fiche Google Maps, d’une page Facebook, de deux annuaires et de deux pages
          françaises écrites pour des dentistes de France. Aucune page n’était écrite pour
          le propriétaire d’un cabinet de Yaoundé.
        </p>

        <p>
          Les cabinets ont donc de la place à prendre, mais pas avec une page Facebook seule.
          Facebook convient très bien pour annoncer une journée de détartrage ; il est moins doué
          pour expliquer à Google, un mardi, quel cabinet de Mvog-Ada reçoit sans rendez-vous.
        </p>

        <h2 id="classement">Comment Google choisit un dentiste à Yaoundé</h2>

        <p>
          Google classe les résultats locaux surtout selon la pertinence, la distance et la
          proéminence, d’après sa page d’aide sur le classement local consultée le 14 décembre 2026.
          La proéminence tient compte, entre autres, du nombre de sites qui renvoient vers
          l’établissement et du nombre d’avis reçus.
        </p>

        <p>
          À Yaoundé, la distance se traduit en quartiers. Un patient d’Odza qui tape « dentiste » verra d’abord les
          cabinets proches de lui, pas ceux d’Etoudi, à l’autre bout de la ville. Un cabinet ne
          gagne donc pas « Yaoundé » : il gagne d’abord son quartier et les quartiers voisins.
        </p>

        <p>
          La pertinence, elle, se travaille. Une fiche qui indique la bonne catégorie, des horaires
          complets et les soins pratiqués correspond à plus de recherches qu’une fiche réduite à un
          nom et un numéro. La même page d’aide rappelle qu’aucune place dans le classement local ne
          s’obtient contre paiement.
        </p>

        <h2 id="fiche">La fiche Google : quartier, repère, horaires, tarif</h2>

        <p>
          La fiche Google d’un cabinet de Yaoundé doit donner les quatre faits que l’annuaire donne
          déjà : le quartier avec un repère, les horaires, le tarif de consultation et un moyen de
          réserver. Google demande lui-même une adresse complète, les horaires, y compris les
          horaires exceptionnels, et le type d’établissement.
        </p>

        <ul>
          <li>
            <strong>Le quartier et un repère.</strong> À Yaoundé, une adresse se donne par rapport à
            un carrefour, une chapelle, une pharmacie ou une école. Dentist237 situe ainsi un de ses
            partenaires « derrière le carrefour MEEC » ; écrivez votre repère de la même façon, dans
            la fiche et sur le site.
          </li>
          <li>
            <strong>Des horaires exacts, samedi compris.</strong> Avec les horaires exceptionnels de
            fin d’année et des jours fériés, déclarés avant la date.
          </li>
          <li>
            <strong>Le tarif de consultation dans la description.</strong> Le même montant que sur
            le site et sur les annuaires où le cabinet est inscrit.
          </li>
          <li>
            <strong>Le numéro WhatsApp.</strong> C’est le canal que les deux annuaires de Yaoundé
            proposent ; le patient l’attend aussi du cabinet.
          </li>
          <li>
            <strong>Des photos de l’entrée et de la salle de soins.</strong> Le patient qui n’est
            jamais venu doit reconnaître le bâtiment depuis la route.
          </li>
        </ul>

        <p>
          Pour les avis, demandez-les à tous les patients, sans choisir les plus satisfaits, et
          répondez à chacun. Google indique que répondre aux avis montre au patient que son retour
          compte.
        </p>

        <h2 id="site">Ce que votre site peut dire, et l’annuaire non</h2>

        <p>
          Le site d’un cabinet dentaire de Yaoundé doit d’abord publier le tarif et le quartier, puis
          tout ce qu’un annuaire ne peut pas écrire à sa place : ce que comprend la consultation, les
          soins et leurs fourchettes, les langues parlées et les assurances acceptées. C’est la
          partie de la comparaison que le cabinet est seul à pouvoir gagner.
        </p>

        <ul>
          <li>
            <strong>Une page tarifs.</strong> Le tarif de consultation, et ce qu’il comprend chez
            vous : la durée de l’examen, un devis écrit si un traitement est nécessaire, un contrôle
            éventuel.
          </li>
          <li>
            <strong>Une page par soin.</strong> Détartrage, soin de carie, extraction,
            dévitalisation, couronne, appareil dentaire, implant : ce que c’est, combien de séances,
            et une fourchette tirée de votre grille, jamais d’une autre.
          </li>
          <li>
            <strong>Les langues.</strong> Yaoundé reçoit des patients francophones et anglophones ;
            Dentist237 répond en anglais, et MonDocteur237 précise sur chaque fiche la langue parlée
            par le praticien. Si vous recevez en anglais, écrivez-le.
          </li>
          <li>
            <strong>Les assurances et le paiement.</strong> La fiche Dentist237 d’un cabinet de
            Ngousso liste les assureurs avec lesquels il travaille. MonDocteur237 rappelle que le
            paiement se fait en espèces, par Orange Money, par MTN Mobile Money ou par carte selon
            l’établissement. Dites ce que vous acceptez, et si un traitement long se paie en
            plusieurs fois.
          </li>
          <li>
            <strong>Le délai de rendez-vous.</strong> Si vous recevez sous 48 heures, c’est un
            argument face à un service hospitalier ; écrivez-le seulement si c’est vrai.
          </li>
        </ul>

        <p>
          Les règles de communication des professions de santé au Cameroun, et la façon de présenter
          ces informations sans faire de réclame, sont détaillées dans{' '}
          <a href="/blog/marketing-digital-clinique-cameroun">
            notre guide du marketing digital pour une clinique au Cameroun
          </a>
          . Pour toute question déontologique, l’Ordre National des Chirurgiens-Dentistes du
          Cameroun reste l’autorité.
        </p>

        <h2 id="ia">Ce que ChatGPT doit pouvoir recouper</h2>

        <p>
          ChatGPT et les autres assistants d’IA recommandent un cabinet dentaire de Yaoundé quand ils
          trouvent les mêmes faits en plusieurs endroits : le nom, le quartier, les soins, le tarif,
          les horaires et le numéro. Un tarif qui vaut 10 000 FCFA sur le site, 7 000 FCFA sur un
          annuaire et rien sur la fiche Google donne à l’assistant trois raisons de citer quelqu’un
          d’autre.
        </p>

        <ul>
          <li>
            <strong>Une seule version des faits.</strong> Corrigez d’abord les annuaires et les pages
            Facebook qui affichent un ancien numéro ou un ancien tarif.
          </li>
          <li>
            <strong>Du texte plutôt que des visuels.</strong> Une grille de tarifs publiée en image
            sur Facebook se lit moins bien qu’un tableau sur le site.
          </li>
          <li>
            <strong>Le type Dentist de Schema.org.</strong> Un bloc de données structurées avec le
            nom, l’adresse, le téléphone et les horaires décrit le cabinet dans un format que les
            moteurs lisent directement.
          </li>
          <li>
            <strong>Les questions du téléphone, avec leur réponse.</strong> « Recevez-vous en anglais
            ? », « Acceptez-vous mon assurance ? », « Combien coûte la consultation ? ».
          </li>
        </ul>

        <p>
          Personne ne peut garantir qu’un assistant d’IA citera un cabinet précis. Ce que nous avons
          mesuré sur un autre métier de santé de la ville, dans{' '}
          <a href="/blog/indice-visibilite-ia-opticiens-cameroun-2026">
            l’indice de visibilité IA des opticiens au Cameroun
          </a>
          , et nos autres études sont sur la page{' '}
          <Link href="/research">AfriShield Research</Link>. Le même travail appliqué aux
          opticiens de la capitale est dans{' '}
          <a href="/blog/visibilite-google-opticien-yaounde">
            notre guide de la visibilité Google pour un opticien à Yaoundé
          </a>
          , et sa version pour les dentistes de l’autre grande ville du pays, centrée sur les
          urgences, dans{' '}
          <a href="/blog/visibilite-google-cabinet-dentaire-douala">
            notre guide pour un cabinet dentaire à Douala
          </a>
          .
        </p>

        <h2 id="decider">Avant de vous décider : coûts, options et qui devrait attendre</h2>

        <p>
          L’essentiel de ce travail ne coûte que du temps : la fiche Google est gratuite, et la page
          tarifs comme les pages de soins peuvent être écrites au cabinet. Ce qui coûte de l’argent,
          ce sont le site lui-même, sa mise à jour et, si le cabinet le délègue, le suivi mensuel. Les
          conditions d’inscription des annuaires sont fixées par chaque plateforme ; demandez-les
          avant de vous engager.
        </p>

        <p>
          <strong>Les options.</strong> Rester sur les annuaires et Facebook, ce qui apporte des
          patients mais laisse l’ordre d’affichage à d’autres. Faire soi-même la fiche et les pages,
          ce qui suffit à un cabinet qui a un site modifiable et une personne pour s’en occuper. Ou
          confier le travail à un prestataire. Nos formules sont sur la{' '}
          <Link href="/pricing">page des tarifs</Link> ; nous ne citons ici aucun prix que nous
          n’avons pas fixé nous-mêmes.
        </p>

        <p>
          <strong>Qui devrait attendre.</strong> Un cabinet qui n’a pas encore arrêté son tarif de
          consultation doit le faire avant de le publier, sinon il en publiera trois. Un cabinet
          complet pour un mois n’a pas besoin de visibilité, mais d’un deuxième praticien. Un
          praticien dont l’inscription à l’Ordre n’est pas à jour règle cela en premier. Nous sommes
          une agence qui vient d’écrire un long article pour dire que la moitié du travail est
          gratuite ; la réunion de lundi sera animée.
        </p>

        <p>
          <strong>Les risques.</strong> Un tarif différent entre le site, l’annuaire et le
          téléphone détruit la confiance plus vite qu’un tarif élevé. Promettre un résultat, publier
          des avant-après sans précaution ou ne demander un avis qu’aux patients contents exposent le
          cabinet, auprès de l’Ordre comme de Google.
        </p>

        <p>
          <strong>Les questions à poser à un prestataire.</strong> Qui rédige les pages de soins, et
          qui les valide médicalement ? Le cabinet reste-t-il propriétaire de son site et de sa fiche
          Google ? Comment saura-t-on, dans trois mois, si cela a servi ? Un prestataire qui promet
          la première place sur Google vend une chose que Google déclare impossible à acheter.
        </p>

        <h2 id="etapes">Dans quel ordre tout faire</h2>

        <p>
          Un cabinet dentaire de Yaoundé commence par relever ce que les annuaires disent déjà de
          lui, fixe un tarif unique, puis complète sa fiche Google et publie ses pages tarifs et
          soins. La suite est une question de régularité.
        </p>

        <ol>
          {STEPS.map((step) => (
            <li key={step.name}>
              <strong>{step.name}.</strong> {step.text}
            </li>
          ))}
        </ol>

        <p>
          Les trois premières étapes tiennent en quelques jours. Pour confier le site, les pages et
          le suivi, notre <Link href="/ai-seo/yaounde">service de référencement à Yaoundé</Link>{' '}
          couvre ce travail. Pour savoir d’abord ce que Google et les assistants d’IA disent de votre
          cabinet, la{' '}
          <Link href="/ai-visibility-check">vérification gratuite de visibilité dans l’IA</Link>{' '}
          vous le dit.
        </p>

        <p>
          Le Dr Essomba a gardé sa photo de sourire. Elle est désormais accompagnée d’une ligne qui
          dit « Bastos, en face de la pharmacie, consultation 10 000 FCFA, devis écrit, on vous
          répond sur WhatsApp ». Le sourire de la banque d’images ne vient toujours pas à Bastos,
          mais les patients, si.
        </p>
      </PostShell>
    </>
  );
}
