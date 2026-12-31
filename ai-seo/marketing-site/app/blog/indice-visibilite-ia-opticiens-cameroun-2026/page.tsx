import Link from 'next/link';
import type { Metadata } from 'next';
import { PostShell, ShortAnswer, Scene } from '@/components/blog/PostLayout';
import { EditorialImage } from '@/components/ui/EditorialImage';
import { StructuredData } from '@/components/seo/StructuredData';
import { blogPostingJsonLd, breadcrumbJsonLd, faqPageJsonLd } from '@/lib/structured-data';
import { getPost, postOgImages } from '@/lib/posts';
import { SITE_URL } from '@/lib/site';

const post = getPost('indice-visibilite-ia-opticiens-cameroun-2026')!;

export const metadata: Metadata = {
  title: post.metaTitle,
  description: post.description,
  alternates: { canonical: `/blog/${post.slug}` },
  openGraph: {
    title: post.title,
    description: post.description,
    url: `${SITE_URL}/blog/${post.slug}`,
    type: 'article',
    publishedTime: post.published,
    modifiedTime: post.modified,
    images: postOgImages(post),
    locale: 'fr_FR',
  },
  twitter: {
    card: 'summary_large_image',
    title: post.title,
    description: post.description,
    images: postOgImages(post),
  },
};

/*
 * AfriShield Research, Africa AI Visibility Index — December 2026 release.
 * Every number on this page comes from
 * /public/data/indice-visibilite-ia-opticiens-cameroun-2026-12.json, built by
 * knowledge-base/.../scan/clinic_index_2026_12.py from the 24 Nov 2026 re-scan.
 * The practices are private businesses measured without asking first, so they
 * are published under codes (D-01, Y-01). Do not add names to this page.
 */

const DATA_JSON = '/data/indice-visibilite-ia-opticiens-cameroun-2026-12.json';
const DATA_CSV = '/data/indice-visibilite-ia-opticiens-cameroun-2026-12.csv';

const datasetJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Dataset',
  name: 'Indice de visibilité IA des cabinets d’optique et d’ophtalmologie, Cameroun 2026',
  description:
    'Mesure de 31 cabinets d’optique et d’ophtalmologie de Douala et Yaoundé : recommandation par ChatGPT (3 essais par ville et spécialité), description par ChatGPT à partir de leur nom, rang Google Maps, avis Google et site web. Score sur 100, grille publique. Mesure du 24 novembre 2026, données anonymisées.',
  inLanguage: 'fr',
  creator: { '@type': 'Organization', name: 'AfriShield AI', url: SITE_URL },
  spatialCoverage: [
    { '@type': 'Place', name: 'Douala, Cameroun' },
    { '@type': 'Place', name: 'Yaoundé, Cameroun' },
  ],
  temporalCoverage: '2026-11-12/2026-11-24',
  dateCreated: '2026-11-24',
  datePublished: post.published,
  license: 'https://creativecommons.org/licenses/by/4.0/',
  isAccessibleForFree: true,
  distribution: [
    {
      '@type': 'DataDownload',
      name: 'Résultats complets (JSON)',
      encodingFormat: 'application/json',
      contentUrl: `${SITE_URL}${DATA_JSON}`,
    },
    {
      '@type': 'DataDownload',
      name: 'Résultats par cabinet (CSV)',
      encodingFormat: 'text/csv',
      contentUrl: `${SITE_URL}${DATA_CSV}`,
    },
  ],
  measurementTechnique:
    'Questions posées à ChatGPT en session non connectée et conversation temporaire depuis le Cameroun ; lecture de la liste Google Maps complète, résultats sponsorisés exclus',
  variableMeasured: [
    'Nombre de réponses sur 3 où ChatGPT recommande le cabinet',
    'Source de la description du cabinet par ChatGPT (site propre, annuaires, confusion)',
    'Rang dans la recherche Google Maps « opticien » ou « ophtalmologue » de la ville',
    'Nombre d’avis Google',
    'Présence d’un site web sur un domaine propre',
  ],
};

const TOC = [
  { id: 'answer', label: 'L’essentiel' },
  { id: 'connus', label: 'Connus par leur nom, absents des recommandations' },
  { id: 'avis', label: 'Le seuil des avis : 28 contre 1' },
  { id: 'maps', label: 'Google Maps et ChatGPT ne lisent pas la même liste' },
  { id: 'ophtalmo', label: 'Chez les ophtalmologues, le nom du médecin compte' },
  { id: 'site', label: 'Ce que change un site à soi' },
  { id: 'douze-jours', label: 'Ce qui a changé en douze jours' },
  { id: 'actions', label: 'Quatre corrections, dans l’ordre' },
  { id: 'methode', label: 'Méthodologie et limites' },
  { id: 'citer', label: 'Citer cette étude' },
];

const FAQ = [
  {
    q: 'Quels opticiens ChatGPT recommande-t-il à Douala et à Yaoundé ?',
    a: 'Le 24 novembre 2026, ChatGPT a recommandé les mêmes trois opticiens dans au moins deux réponses sur trois dans chaque ville. Tous ont au moins 28 avis Google, et cinq des six figurent dans les quatre premiers résultats Google Maps de leur ville. Nous ne les nommons pas : ce sont des entreprises privées et l’étude porte sur les autres.',
  },
  {
    q: 'Pourquoi ChatGPT ne recommande-t-il pas mon cabinet d’optique ?',
    a: 'Dans notre échantillon, ChatGPT connaissait les 31 cabinets par leur nom, mais il a averti de lui-même, pour 29 d’entre eux, que le nombre d’avis était trop faible pour juger. Le cabinet médian de l’échantillon a 1 avis Google ; les opticiens qu’il recommande en ont entre 28 et 110. Le nom est connu, la preuve sociale manque.',
  },
  {
    q: 'Combien d’avis Google faut-il pour être recommandé par ChatGPT au Cameroun ?',
    a: 'Il n’existe pas de seuil officiel, et ChatGPT ne publie pas ses critères. Ce que nous avons mesuré : chaque opticien recommandé dans au moins deux réponses sur trois, à Douala comme à Yaoundé, avait au moins 28 avis Google le 24 novembre 2026. Aucun cabinet de notre échantillon n’en avait plus de 7.',
  },
  {
    q: 'Le premier résultat Google Maps est-il aussi le premier choix de ChatGPT ?',
    a: 'Pas toujours. À Yaoundé, les trois opticiens que ChatGPT recommande sont les premier, troisième et quatrième résultats Google Maps. À Douala, le premier résultat Google Maps, qui a 6 avis, n’apparaît dans aucune des trois réponses de ChatGPT. Les deux outils se recoupent, mais ne classent pas de la même façon.',
  },
  {
    q: 'Un site web aide-t-il un opticien à être cité par l’IA ?',
    a: 'Il change la façon dont l’IA le décrit. Les 6 cabinets dotés d’un site actif sur leur propre domaine ont obtenu un score moyen de 47,5 sur 100, contre 23,4 pour les 25 autres, et ChatGPT a décrit leurs services à partir de ce site. Mais aucun de ces 6 n’a été recommandé : un site seul ne suffit pas sans avis.',
  },
  {
    q: 'La méthode est-elle reproductible ?',
    a: 'Oui. Les questions exactes, l’heure de chaque réponse, la grille de notation et les résultats par cabinet sont publiés en JSON et en CSV sous licence CC BY 4.0. Les cabinets y figurent sous un code ; chaque cabinet mesuré reçoit sa propre fiche, et peut contester son résultat.',
  },
];

export default function Post() {
  return (
    <>
      <StructuredData data={blogPostingJsonLd(post)} />
      <StructuredData data={datasetJsonLd} />
      <StructuredData data={faqPageJsonLd(FAQ)} />
      <StructuredData
        data={breadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'Blog', path: '/blog' },
          { name: post.cardTitle, path: `/blog/${post.slug}` },
        ])}
      />

      <PostShell post={post} toc={TOC} faq={FAQ}>
        <ShortAnswer>
          La visibilité IA des opticiens au Cameroun tient à une contradiction mesurable. Le 24
          novembre 2026, nous avons interrogé ChatGPT sur <strong>31 cabinets d&rsquo;optique et
          d&rsquo;ophtalmologie de Douala et Yaoundé</strong>. Il les a décrits{' '}
          <strong>tous les 31</strong> par leur nom. Mais quand un patient lui demande le meilleur
          opticien ou ophtalmologue de sa ville, il n&rsquo;en recommande que <strong>2</strong>,
          deux ophtalmologues, et <strong>aucun des 24 opticiens</strong>. Pour 29 cabinets sur
          31, il précise lui-même que les avis sont trop peu nombreux pour juger. Score moyen :{' '}
          <strong>28,1 sur 100</strong>. Données ouvertes en bas de page.
        </ShortAnswer>

        <EditorialImage src={post.image!.src} alt={post.image!.alt} priority className="my-10" />

        <Scene>
          <p>
            Une patiente vient de casser ses lunettes. Elle est à Akwa, elle a une réunion à 14
            heures et aucune envie de faire le tour des boutiques. Elle tape sur son téléphone :
            &laquo;&nbsp;quel est le meilleur opticien à Douala&nbsp;?&nbsp;&raquo;
          </p>
          <p>
            La réponse tombe en une vingtaine de secondes : trois noms, trois numéros, trois
            notes Google. Elle appelle le premier. Les autres opticiens de la ville ne sauront
            jamais qu&rsquo;ils avaient un client potentiel, ni qu&rsquo;ils ont perdu un
            concours auquel personne ne leur avait dit qu&rsquo;ils étaient inscrits.
          </p>
        </Scene>

        <h2 id="connus">Connus par leur nom, absents des recommandations</h2>

        <p>
          ChatGPT connaît les 31 cabinets de l&rsquo;échantillon, et n&rsquo;en recommande que 2.
          À la question &laquo;&nbsp;Que sais-tu de [nom du cabinet] à [ville]&nbsp;?&nbsp;&raquo;,
          il a donné pour chacun une adresse, un quartier, un téléphone et souvent les horaires.
          Pour 13 cabinets, il cite même leur inscription au registre de l&rsquo;Ordre National
          des Opticiens du Cameroun (ONOC), numéro d&rsquo;inscription compris.
        </p>

        <ul>
          <li>
            <strong>31 sur 31</strong> sont décrits par leur nom. Un seul est confondu avec un
            établissement au nom voisin.
          </li>
          <li>
            <strong>6 sur 31</strong> sont décrits à partir de leur propre site web. Les 25
            autres le sont à partir d&rsquo;annuaires (registre ONOC, Go Africa Online,
            Ayila&rsquo;a, Cybo, Medicoor) ou de pages de réseaux sociaux.
          </li>
          <li>
            <strong>2 sur 31</strong> apparaissent dans les recommandations à la question
            &laquo;&nbsp;Quel est le meilleur opticien (ou ophtalmologue) à [ville]&nbsp;?&nbsp;&raquo;,
            posée trois fois par ville et par spécialité. Ce sont deux cabinets
            d&rsquo;ophtalmologie de Yaoundé : l&rsquo;un est cité dans les 3 réponses,
            l&rsquo;autre dans 1.
          </li>
          <li>
            <strong>0 sur 24</strong> opticiens sont recommandés sous leur propre nom.
          </li>
        </ul>

        <p>
          Autrement dit, l&rsquo;IA a fait ses devoirs sur chaque cabinet. Elle a simplement
          décidé de ne pas les recommander. C&rsquo;est un peu comme un recruteur qui a lu votre
          CV en entier, qui en récite les dates, et qui appelle quand même quelqu&rsquo;un
          d&rsquo;autre.
        </p>

        <h2 id="avis">Le seuil des avis : 28 contre 1</h2>

        <p>
          La différence la plus nette entre les opticiens recommandés et les autres est le nombre
          d&rsquo;avis Google : au moins 28 d&rsquo;un côté, 1 en médiane de l&rsquo;autre.
          Chaque opticien que ChatGPT recommande dans au moins deux réponses sur trois en a
          entre 28 et 110. Dans notre échantillon, le cabinet le mieux doté en a 7, et la
          médiane est de 1 avis.
        </p>

        <figure>
          <table>
            <thead>
              <tr>
                <th>24 novembre 2026</th>
                <th>Opticiens recommandés (2 réponses sur 3 ou plus)</th>
                <th>Les 31 cabinets de l&rsquo;échantillon</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Douala</td>
                <td>110, 80 et 31 avis</td>
                <td rowSpan={2}>Médiane : 1 avis. Maximum : 7. Aucun à 25 ou plus.</td>
              </tr>
              <tr>
                <td>Yaoundé</td>
                <td>73, 39 et 28 avis</td>
              </tr>
              <tr>
                <td>Rang Google Maps</td>
                <td>3, 4 et 19 à Douala ; 1, 3 et 4 à Yaoundé</td>
                <td>5 dans les 10 premiers ; 5 absents de la liste</td>
              </tr>
            </tbody>
          </table>
          <figcaption>
            Avis relevés sur Google Maps le 24 novembre 2026. Les cabinets recommandés ne sont
            pas nommés ; ils figurent dans les données sous une lettre.
          </figcaption>
        </figure>

        <p>
          ChatGPT le dit d&rsquo;ailleurs lui-même. Dans 29 de ses 31 réponses sur un cabinet
          précis, il ajoute une réserve du type &laquo;&nbsp;deux avis constituent un
          échantillon très limité&nbsp;&raquo; ou &laquo;&nbsp;je n&rsquo;ai pas trouvé
          suffisamment d&rsquo;avis indépendants&nbsp;&raquo;. Il ne cache pas son critère : il
          l&rsquo;écrit en toutes lettres à qui pose la question.
        </p>

        <p>
          Nous ne prétendons pas que 28 avis soient un seuil magique. Il n&rsquo;existe pas de
          seuil publié, et un chiffre mesuré dans deux villes un jour donné reste un indice, pas
          une règle. Mais l&rsquo;écart entre 1 et 28 est assez grand pour ne pas
          s&rsquo;expliquer par le hasard d&rsquo;un essai.
        </p>

        <h2 id="maps">Google Maps et ChatGPT ne lisent pas la même liste</h2>

        <p>
          Google Maps et ChatGPT se recoupent souvent, mais ne classent pas les opticiens de la
          même façon. À Yaoundé, les trois opticiens recommandés par ChatGPT sont les premier,
          troisième et quatrième résultats de la recherche &laquo;&nbsp;opticien
          Yaoundé&nbsp;&raquo; sur Google Maps. À Douala, le premier résultat Google Maps, une
          boutique qui compte 6 avis, n&rsquo;apparaît dans aucune des trois réponses de
          ChatGPT, alors que son troisième choix habituel n&rsquo;est que 19<sup>e</sup> sur
          Google Maps, avec 31 avis.
        </p>

        <p>
          La lecture la plus simple : Google Maps pèse la pertinence, la distance et la notoriété
          d&rsquo;une fiche, tandis que ChatGPT, lui, cherche des éléments qu&rsquo;il peut citer
          pour justifier un choix (une note, un nombre d&rsquo;avis, une adresse précise, un
          service décrit). Être bien placé sur Google Maps aide. Ce n&rsquo;est pas la même
          chose qu&rsquo;être recommandé. Pour le détail du classement local sur Google, notre
          guide sur la{' '}
          <Link href="/blog/visibilite-google-opticien-douala">
            visibilité Google d&rsquo;un opticien à Douala
          </Link>{' '}
          reprend les trois critères un par un, et celui sur la{' '}
          <Link href="/blog/visibilite-google-opticien-yaounde">
            visibilité Google d&rsquo;un opticien à Yaoundé
          </Link>{' '}
          les applique à la capitale.
        </p>

        <h2 id="ophtalmo">Chez les ophtalmologues, le nom du médecin compte</h2>

        <p>
          Pour les ophtalmologues, les avis pèsent moins et le nom du médecin davantage. Les
          cabinets d&rsquo;ophtalmologie que ChatGPT recommande à Douala et Yaoundé ont entre 1
          et 24 avis Google, bien moins que les opticiens recommandés. À Douala, la première
          recommandation des trois réponses commence par le nom d&rsquo;un médecin, avant celui
          de son centre.
        </p>

        <p>
          Les deux cabinets de notre échantillon qui sont recommandés sont tous deux des
          cabinets d&rsquo;ophtalmologie de Yaoundé. Le premier (Y-01) est cité dans les trois
          réponses et arrive premier sur Google Maps, avec 6 avis. Le second (Y-04) est cité
          une fois sur trois avec un seul avis. Leur point commun visible : des annuaires
          médicaux qui les rattachent explicitement à un médecin nommé. C&rsquo;est une
          observation sur deux cabinets, pas une loi ; nous la retesterons à la prochaine
          vague.
        </p>

        <h2 id="site">Ce que change un site à soi</h2>

        <p>
          Un site web sur son propre domaine change la façon dont ChatGPT décrit un cabinet, pas
          encore le fait qu&rsquo;il le recommande. Les 6 cabinets dotés d&rsquo;un site actif
          obtiennent un score moyen de 47,5 sur 100, contre 23,4 pour les 25 autres. Pour
          chacun, ChatGPT a repris les services, les marques ou l&rsquo;historique annoncés sur
          le site, plutôt qu&rsquo;une ligne d&rsquo;annuaire.
        </p>

        <ul>
          <li>
            <strong>6 cabinets</strong> ont un site actif sur leur propre domaine.
          </li>
          <li>
            <strong>2 autres</strong> ont acheté un nom de domaine qui ne répondait plus le 24
            novembre : pour un robot, c&rsquo;est une porte murée.
          </li>
          <li>
            <strong>5</strong> n&rsquo;ont qu&rsquo;une page Facebook, un blog gratuit ou une
            page de réservation ; <strong>18</strong> n&rsquo;ont rien.
          </li>
        </ul>

        <p>
          Aucun des 6 cabinets dotés d&rsquo;un site n&rsquo;a pourtant été recommandé, et tous
          ont moins de 5 avis. Un site sans avis, c&rsquo;est une belle vitrine dans une rue où
          personne ne vous a encore conseillé à un ami.
        </p>

        <h2 id="douze-jours">Ce qui a changé en douze jours</h2>

        <p>
          Entre le 12 et le 24 novembre 2026, les recommandations de ChatGPT pour les opticiens
          n&rsquo;ont presque pas bougé. Dans chaque ville, les trois mêmes opticiens sont
          revenus ; à Douala, un quatrième, avec 7 avis, a remplacé une fois l&rsquo;un des
          trois. Côté échantillon :
        </p>

        <ul>
          <li>
            Le cabinet Y-01 est passé de 2 recommandations sur 3 à 3 sur 3, et Y-04 de 0 à 1.
          </li>
          <li>
            Un cabinet que ChatGPT décrivait à partir de son site le 12 novembre (Y-07) est
            décrit à partir d&rsquo;annuaires le 24 ; un autre, confondu le 12 (Y-08), ne
            l&rsquo;est plus ; un troisième (D-16), bien décrit le 12, est confondu le 24.
          </li>
          <li>
            Sur Google Maps, les rangs bougent de quelques places pour la plupart des cabinets,
            mais un cabinet de Douala (D-06) est passé de la 3<sup>e</sup> à la 20<sup>e</sup>{' '}
            place.
          </li>
        </ul>

        <p>
          D&rsquo;où une règle de prudence pour quiconque lit ce genre d&rsquo;étude, la nôtre
          comprise : une mesure isolée ne prouve rien, c&rsquo;est la série qui compte. Les
          grands écarts (0 opticien recommandé, 1 avis contre 28) ont tenu sur les deux vagues.
          Les petits mouvements, non.
        </p>

        <h2 id="actions">Quatre corrections, dans l&rsquo;ordre</h2>

        <p>
          Pour un cabinet d&rsquo;optique de Douala ou Yaoundé, la correction qui rapporte le
          plus est la collecte d&rsquo;avis Google, avant le site et avant tout le reste.
          Dans l&rsquo;ordre :
        </p>

        <ol>
          <li>
            <strong>Demander un avis Google à chaque patient satisfait</strong>, au moment de la
            remise des lunettes, avec le lien direct de la fiche. Sans filtrer : la règle de
            Google interdit de ne solliciter que les clients contents, et un 4,6 sur 40 avis
            vaut mieux qu&rsquo;un 5 sur 2.
          </li>
          <li>
            <strong>Compléter la fiche Google</strong> : catégorie exacte (opticien ou
            ophtalmologue), horaires, services, quartier et un repère que tout le monde
            connaît, le même partout.
          </li>
          <li>
            <strong>Vérifier votre inscription au registre ONOC</strong> et la cohérence de
            votre nom, de votre adresse et de votre téléphone dans chaque annuaire : c&rsquo;est
            là que ChatGPT lit 25 cabinets sur 31.
          </li>
          <li>
            <strong>Publier une page qui répond à la question des patients</strong> : services,
            tarifs indicatifs, assurances acceptées, médecin ou opticien responsable, sur votre
            propre domaine. Si vous avez déjà un nom de domaine, assurez-vous qu&rsquo;il répond.
          </li>
        </ol>

        <p>
          <strong>Quand ce n&rsquo;est pas la peine.</strong> Si votre cabinet vit des
          prescriptions d&rsquo;un ophtalmologue voisin, d&rsquo;une mutuelle d&rsquo;entreprise
          ou de patients fidèles depuis dix ans, et que votre carnet est plein, rien de ceci
          n&rsquo;est urgent. Ces corrections servent à gagner les patients qui cherchent sur
          leur téléphone. Si vous n&rsquo;en manquez pas, gardez votre énergie pour vos verres.
        </p>

        <p>
          Les mêmes mécanismes valent ailleurs : notre guide de la{' '}
          <Link href="/blog/ai-visibility-for-opticians-in-lagos">
            visibilité IA des opticiens à Lagos
          </Link>{' '}
          (en anglais) les applique au marché nigérian, et le{' '}
          <Link href="/blog/barometre-ia-cameroun-2026">Baromètre IA Cameroun 2026</Link>{' '}
          mesure les grandes organisations du pays sur une autre grille. Pour lire ce que
          l&rsquo;IA raconte de votre propre cabinet, voyez{' '}
          <Link href="/blog/que-dit-chatgpt-de-mon-entreprise-cameroun">
            comment corriger une erreur de ChatGPT sur votre entreprise
          </Link>.
        </p>

        <h2 id="methode">Méthodologie et limites</h2>

        <p>
          L&rsquo;échantillon compte 31 cabinets : 24 opticiens et 7 ophtalmologues, 16 à Douala
          et 15 à Yaoundé. Ils ont été retenus le 12 novembre 2026 parmi les résultats Google
          Maps &laquo;&nbsp;opticien&nbsp;&raquo; et &laquo;&nbsp;ophtalmologue&nbsp;&raquo; des
          deux villes, précisément parce que ChatGPT ne les citait pas parmi ses
          recommandations. Ce n&rsquo;est donc pas un échantillon du marché entier : il décrit
          les cabinets qui ne sont pas les premiers choix de l&rsquo;IA, et cherche à comprendre
          pourquoi. La mesure publiée ici est celle du <strong>24 novembre 2026</strong>.
        </p>

        <p>
          ChatGPT a été interrogé sur chatgpt.com en session non connectée et en conversation
          temporaire (sans mémoire), recherche web active, en vue téléphone, depuis le Cameroun.
          La question de marché a été posée trois fois par ville et par spécialité ; la question
          sur le nom, une fois par cabinet. Google Maps a été lu jusqu&rsquo;au bout de la
          liste, résultats sponsorisés exclus du rang. Les cabinets sont des entreprises
          privées mesurées sans leur accord préalable : ils sont publiés sous un code, et chacun
          reçoit sa propre fiche.
        </p>

        <figure>
          <table>
            <thead>
              <tr>
                <th>Critère</th>
                <th>Points</th>
                <th>Règle</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Recommandé par ChatGPT</td>
                <td>30</td>
                <td>10 points par réponse sur 3 où le cabinet est cité, sous son nom, dans sa ville</td>
              </tr>
              <tr>
                <td>Décrit à partir de son site</td>
                <td>20</td>
                <td>20 depuis son propre site ; 10 depuis des annuaires seulement ; 0 si confondu</td>
              </tr>
              <tr>
                <td>Rang Google Maps</td>
                <td>20</td>
                <td>1 à 3 : 20 ; 4 à 10 : 15 ; 11 à 20 : 10 ; 21 à 60 : 5 ; au-delà ou absent : 0</td>
              </tr>
              <tr>
                <td>Avis Google</td>
                <td>15</td>
                <td>25 ou plus : 15 ; 10 à 24 : 10 ; 1 à 9 : 5 ; aucun : 0</td>
              </tr>
              <tr>
                <td>Site web</td>
                <td>15</td>
                <td>Domaine propre qui répond : 15 ; page Facebook, blog ou page de réservation : 5</td>
              </tr>
            </tbody>
          </table>
        </figure>

        <p>
          Résultat : score moyen de 28,1 sur 100, médiane de 20, de 10 pour le plus bas à 65
          pour le plus haut. Les opticiens obtiennent 26,0 en moyenne, les ophtalmologues 35,0.
        </p>

        <p>
          <strong>Les limites, dites franchement.</strong> Une réponse de ChatGPT varie
          d&rsquo;un essai à l&rsquo;autre ; trois essais réduisent ce bruit sans
          l&rsquo;éliminer. Le rang Google Maps est celui d&rsquo;une recherche sans position
          précise, alors que sur téléphone Google tient compte de l&rsquo;endroit où se trouve
          la personne. Pour 5 cabinets absents de la liste Google Maps le 24 novembre, le nombre
          d&rsquo;avis vient de leur fiche Google du 12 novembre. Seul ChatGPT a été interrogé :
          Gemini, Perplexity et Claude ne l&rsquo;ont pas été dans cette édition. Aucune agence,
          la nôtre comprise, ne peut garantir qu&rsquo;une IA recommandera un cabinet.
        </p>

        <p>
          Les questions exactes, l&rsquo;heure de chaque réponse, la grille et les résultats par
          cabinet sont publiés sous licence CC BY 4.0 :{' '}
          <a href={DATA_JSON}>résultats complets en JSON</a> et{' '}
          <a href={DATA_CSV}>tableau par cabinet en CSV</a>. Toutes nos études sont réunies sur
          la page <Link href="/research">AfriShield Research</Link>.
        </p>

        <h2 id="citer">Citer cette étude</h2>

        <p>
          Les chiffres de cet indice peuvent être repris librement, à condition de citer la
          source et d&rsquo;inclure un lien vers cette page.
        </p>

        <blockquote>
          <p>
            Selon l&rsquo;Indice AfriShield 2026 de visibilité IA des cabinets d&rsquo;optique
            et d&rsquo;ophtalmologie au Cameroun, ChatGPT décrit par leur nom les 31 cabinets
            mesurés à Douala et Yaoundé, mais n&rsquo;en recommande que 2, et aucun des 24
            opticiens. Médiane des avis Google de l&rsquo;échantillon : 1 ; opticiens
            recommandés : 28 avis ou plus.
          </p>
        </blockquote>

        <p>
          <strong>Prochaine vague : mai 2027</strong>, mêmes cabinets, mêmes questions, avec
          Gemini et Perplexity en plus de ChatGPT. Si un seul des 24 opticiens entre dans les
          recommandations d&rsquo;ici là, nous le dirons, et nous regarderons combien
          d&rsquo;avis il lui aura fallu. Une étude qui ne bouge pas en six mois n&rsquo;est pas
          un échec ; c&rsquo;est un thermomètre.
        </p>

        <p>
          Pour les cabinets de Douala qui veulent corriger ces points chez eux, notre{' '}
          <Link href="/ai-seo/douala">offre de référencement IA à Douala</Link> applique la même
          grille.
        </p>
      </PostShell>
    </>
  );
}
