import Link from 'next/link';
import type { Metadata } from 'next';
import { PostShell, ShortAnswer } from '@/components/blog/PostLayout';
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

const post = getPost('espace-coworking-douala-google-chatgpt')!;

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
  { id: 'clients', label: 'Qui cherche un bureau partagé à Douala' },
  { id: 'premiere-page', label: 'La première page, comptée le 4 décembre 2026' },
  { id: 'annonces', label: 'Les sites d’annonces : y être sans s’y effacer' },
  { id: 'quartier', label: 'Une page pour votre quartier' },
  { id: 'prix', label: 'Le prix dans l’extrait, en FCFA' },
  { id: 'domiciliation', label: 'Domiciliation : la règle Google à expliquer' },
  { id: 'chatgpt', label: 'Ce que ChatGPT doit pouvoir lire' },
  { id: 'ordre', label: 'Dans quel ordre travailler' },
  { id: 'inutile', label: 'Quand ce n’est pas la priorité' },
];

const FAQ = [
  {
    q: 'Comment faire apparaître un espace de coworking à Douala sur Google et ChatGPT ?',
    a: 'Un espace de coworking à Douala apparaît sur Google et dans ChatGPT quand trois sources concordent : une fiche d’établissement Google validée, un site qui publie en texte le quartier, les formules et les prix en FCFA, et des fiches à jour sur les sites d’annonces de bureaux. Google classe les résultats locaux selon la pertinence, la distance et la notoriété. ChatGPT reprend ce qu’il peut lire et vérifier sur plusieurs pages.',
  },
  {
    q: 'Faut-il inscrire son coworking sur les sites d’annonces de bureaux ?',
    a: 'Oui, parce que ces sites occupent déjà une partie de la première page de Google à Douala et qu’ils servent de source aux assistants d’IA. La fiche doit porter le même nom, la même adresse et le même numéro que votre site et votre fiche Google, avec un lien vers votre site. Elle complète votre site, elle ne le remplace pas.',
  },
  {
    q: 'Une entreprise domiciliée dans un coworking peut-elle créer sa fiche Google à cette adresse ?',
    a: 'Non, si elle loue seulement un bureau virtuel. Les consignes de Google interdisent de créer une fiche d’établissement à l’adresse d’un bureau virtuel loué via un service de domiciliation commerciale. Un bureau dans un coworking n’est accepté que s’il est clairement signalé, si l’entreprise y reçoit des clients et si son personnel y est présent pendant les horaires d’ouverture.',
  },
  {
    q: 'Faut-il afficher le prix de la journée en FCFA ou en dollars ?',
    a: 'En FCFA sur votre propre site, avec le prix TTC ou HT clairement indiqué. Certains sites d’annonces internationaux affichent les tarifs des espaces de Douala en dollars américains, ce qui oblige le client à convertir. Si une clientèle étrangère compte pour vous, ajoutez un équivalent en euros ou en dollars à côté du prix en FCFA, jamais à sa place.',
  },
  {
    q: 'Combien de temps faut-il pour voir un effet sur Google Maps ?',
    a: 'Il faut compter en semaines plutôt qu’en jours : la fiche doit d’abord être validée, puis Google doit prendre en compte les informations complétées et les nouvelles pages du site. Les avis, eux, s’accumulent sur des mois. Aucun prestataire honnête ne peut promettre une position précise sur Google Maps à une date donnée.',
  },
  {
    q: 'Comment savoir si ChatGPT recommande mon espace de coworking à Douala ?',
    a: 'Posez-lui la question qu’un client poserait, par exemple « un coworking avec salle de réunion à Akwa », sans citer votre nom, et notez les espaces qu’il nomme et les sources qu’il donne. Recommencez chaque mois avec les mêmes questions, car une seule réponse ne prouve rien. AfriShield propose aussi une vérification gratuite qui interroge plusieurs assistants et envoie les captures d’écran.',
  },
];

const STEPS = [
  {
    name: 'Valider la fiche d’établissement Google de l’espace',
    text: 'Revendiquez ou créez la fiche sur un compte Google que l’entreprise contrôle, validez-la, choisissez la catégorie la plus précise et posez le repère sur l’entrée réelle.',
  },
  {
    name: 'Écrire la page de tarifs en FCFA',
    text: 'Heure, demi-journée, journée, mois, bureau privé, salle de réunion et domiciliation, chacun avec son prix et ce qu’il comprend, en texte et non dans une image.',
  },
  {
    name: 'Écrire la page de votre quartier',
    text: 'Où se trouve l’espace dans le quartier, comment y arriver depuis les axes connus, où se garer, ce qu’il y a autour pour un client qui vient en réunion.',
  },
  {
    name: 'Mettre à jour les sites d’annonces',
    text: 'Même nom, même adresse, même numéro WhatsApp au format +237 que sur le site et la fiche Google, avec les prix en FCFA et un lien vers votre site.',
  },
  {
    name: 'Expliquer la règle Google aux clients domiciliés',
    text: 'Dites par écrit, dans l’offre de domiciliation, qu’un bureau virtuel ne permet pas de créer une fiche Google à votre adresse, et à quelles conditions un bureau occupé le permet.',
  },
  {
    name: 'Demander un avis à chaque client, sans filtre',
    text: 'Envoyez le lien de la fiche après une réunion, une première semaine ou le premier mois de domiciliation, à tous les clients, sans contrepartie.',
  },
  {
    name: 'Contrôler chaque mois Google et ChatGPT',
    text: 'Les mêmes recherches, les mêmes questions, à la même date : qui apparaît, avec quel prix, et quelle source l’assistant cite.',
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
        data={howToJsonLd(STEPS, 'Faire trouver un espace de coworking à Douala sur Google et ChatGPT')}
      />

      <PostShell post={post} toc={TOC} faq={FAQ}>
        <ShortAnswer>
          Pour qu’un espace de coworking à Douala soit trouvé sur Google et cité par ChatGPT,
          il lui faut <strong>une fiche d’établissement Google validée</strong>,{' '}
          <strong>un site qui publie en texte son quartier, ses formules et ses prix en FCFA</strong>,
          et des fiches identiques sur les sites d’annonces de bureaux. Le 4 décembre 2026, sur la
          recherche « espace de coworking Douala », deux réseaux internationaux, deux sites
          d’annonces et deux pages de réseaux sociaux occupaient six des dix premiers résultats.
          Les espaces indépendants qui se classent sont ceux dont le site répond déjà, par écrit,
          aux questions du client.
        </ShortAnswer>

        <EditorialImage
          src={post.image!.src}
          alt={post.image!.alt}
          priority
          className="my-10"
        />

        <div className="my-10 border-y border-ink/10 py-8">
          <div className="space-y-5 text-lead text-slate">
            <p>
              Ruth tient un espace de coworking à Akwa, au deuxième étage d’un immeuble de
              bureaux. Vingt-deux postes, trois bureaux fermés, une salle de réunion de huit
              places et un onduleur dont elle parle avec plus d’affection que de son ancien
              associé.
            </p>
            <p>
              Un mardi, un transitaire installé à Bonabéri doit recevoir pendant deux jours un
              client venu de N’Djamena pour un conteneur bloqué. Son bureau est un conteneur
              aménagé, ce qui est cohérent avec le métier mais pas avec l’image. Il tape
              « salle de réunion Akwa » sur son téléphone, puis demande à ChatGPT « un coworking
              à Douala avec salle de réunion et facture ». Google lui montre un réseau
              international et un site d’annonces qui affiche les prix en dollars. ChatGPT cite
              le même réseau.
            </p>
            <p>
              La salle de Ruth est libre ces deux jours. Son prix est sur une affiche, dans une
              publication Instagram de mars.
            </p>
          </div>
          <p className="mt-6 font-mono text-[11px] uppercase tracking-[0.1em] text-mute">
            Cas illustratif composite — ni un client, ni un témoignage
          </p>
        </div>

        <p>
          Ce guide s’adresse aux gestionnaires d’espaces de coworking et de centres d’affaires à
          Douala, d’Akwa à Bonamoussadi, de Bonapriso à Ndokoti. Il s’appuie sur quatre recherches
          Google que nous avons relevées le 4 décembre 2026 et sur les consignes publiées par
          Google. La version Yaoundé, où la clientèle est surtout faite d’ONG et d’équipes en
          mission, se trouve dans{' '}
          <a href="/blog/visibilite-ia-coworking-yaounde">
            notre guide de la visibilité IA d’un coworking à Yaoundé
          </a>
          .
        </p>

        <h2 id="clients">Qui cherche un bureau partagé à Douala</h2>

        <p>
          Un coworking de Douala peut servir une clientèle propre à la ville : celle du port.
          Commerçants, transitaires et petites sociétés de logistique ont besoin d’une adresse,
          d’une salle pour recevoir un client et d’une facture, plus que d’un poste pour la
          journée. Le port de
          Douala sert aussi de porte d’entrée au Tchad, à la Centrafrique et au Niger : son
          trafic en transit a atteint 501 367 tonnes au premier trimestre 2026, contre 456 805
          tonnes un an plus tôt, selon les chiffres rapportés par{' '}
          <a
            href="https://www.agenceecofin.com/actualites/0205-138072-cameroun-le-port-de-douala-consolide-son-corridor-logistique-vers-le-niger"
            rel="noopener"
          >
            Agence Ecofin
          </a>
          . Derrière ces tonnes, il y a des chargeurs, des clients étrangers de passage et des
          réunions qu’il faut bien tenir quelque part.
        </p>

        <p>
          Ces clients cherchent avec des mots précis : un quartier (Akwa, Bonanjo, Bonapriso),
          un besoin (« salle de réunion », « domiciliation », « bureau privé ») et souvent un
          prix. Les freelances et les étudiants existent aussi, mais ce sont rarement eux qui
          louent la salle de réunion à la journée ou la domiciliation à l’année.
        </p>

        <h2 id="premiere-page">La première page de Google, comptée le 4 décembre 2026</h2>

        <p>
          Le 4 décembre 2026, sur « espace de coworking Douala », les espaces indépendants
          n’occupaient que quatre des dix premiers résultats avec leur propre site. Les six
          autres places revenaient à deux réseaux internationaux de bureaux flexibles, deux sites
          d’annonces de coworking et deux pages de réseaux sociaux.
        </p>

        <figure>
          <table>
            <thead>
              <tr>
                <th>Type de résultat</th>
                <th>Places sur 10</th>
                <th>Ce que le client y trouve</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Sites des espaces indépendants</td>
                <td>4</td>
                <td>Quand la page est bien faite : formules, prix, quartier, contact</td>
              </tr>
              <tr>
                <td>Réseaux internationaux de bureaux flexibles</td>
                <td>2</td>
                <td>Une page par ville, des paragraphes par quartier, un prix « à partir de »</td>
              </tr>
              <tr>
                <td>Sites d’annonces de coworking</td>
                <td>2</td>
                <td>Une comparaison entre espaces, parfois des prix en dollars</td>
              </tr>
              <tr>
                <td>Pages Facebook et Instagram</td>
                <td>2</td>
                <td>Des horaires, des photos, un numéro, rarement un prix lisible</td>
              </tr>
            </tbody>
          </table>
          <figcaption>
            Recherche « espace de coworking Douala », relevée par AfriShield le 4 décembre 2026,
            localisation Cameroun. Un relevé d’un jour, pas une moyenne.
          </figcaption>
        </figure>

        <p>
          Un détail dit beaucoup de la concurrence : l’un des deux sites d’annonces affichait
          lui-même ne référencer qu’un seul espace vérifié à Douala, et il était quand même sur la
          première page. Ce n’est pas la qualité de son offre qui l’y a placé. C’est qu’il a une
          page écrite pour « coworking Douala », et que peu d’espaces en ont une.
        </p>

        <h2 id="annonces">Les sites d’annonces : y être sans s’y effacer</h2>

        <p>
          Un espace de coworking à Douala doit être présent sur les sites d’annonces, parce
          qu’ils occupent déjà la première page et que les assistants d’IA les lisent, mais sa
          fiche doit y renvoyer vers son propre site. Sur la recherche « coworking Douala
          Ndokoti Bonapriso bureau privé », deux sites d’annonces figuraient parmi les dix
          premiers résultats, à côté des espaces qu’ils listent.
        </p>

        <ul>
          <li>
            <strong>Le même nom partout.</strong> Le nom de la fiche Google, du site, de la page
            Facebook et de l’annonce doit être identique, à la lettre. Une variante suffit pour
            qu’un assistant croie à deux lieux différents.
          </li>
          <li>
            <strong>Le même numéro.</strong> Le numéro WhatsApp que vous lisez vraiment, au format
            +237, et pas celui de l’ancien gérant.
          </li>
          <li>
            <strong>Vos prix, en FCFA.</strong> Si le site d’annonces convertit en dollars, mettez
            le prix en FCFA dans la description. Un transitaire sait convertir des dollars, c’est
            même son métier, mais il ne le fera pas pour une journée de bureau.
          </li>
          <li>
            <strong>Un lien vers votre site.</strong> L’annonce attire le client ; votre site
            conclut, sans commission et sans intermédiaire entre vous et lui.
          </li>
        </ul>

        <h2 id="quartier">Une page pour votre quartier, comme le font les réseaux</h2>

        <p>
          Les réseaux internationaux se classent sur les recherches de quartier parce que leur
          page Douala contient un paragraphe sur chaque quartier, et un espace indépendant peut
          faire mieux sur le sien. Le 4 décembre, sur la recherche qui citait Ndokoti et
          Bonapriso, l’extrait affiché par Google pour l’un des réseaux décrivait Bonanjo et
          celui de l’autre décrivait Bonapriso.
        </p>

        <p>
          Un réseau écrit trois lignes génériques sur un quartier qu’il connaît depuis son siège.
          Vous pouvez écrire la page que seul quelqu’un d’installé sur place peut écrire :
        </p>

        <ul>
          <li>
            <strong>Comment arriver.</strong> Depuis quel carrefour, quel repère connu, quelle
            rue, quel étage, quelle porte. À Douala, l’adresse se donne par repères ; le site
            doit faire pareil, par écrit.
          </li>
          <li>
            <strong>Où se garer</strong>, et si le gardien connaît votre nom.
          </li>
          <li>
            <strong>Ce qu’il y a autour.</strong> Banques, restaurants, hôtels proches pour un
            client qui vient de l’étranger, temps de trajet vers le port ou l’aéroport aux heures
            habituelles.
          </li>
          <li>
            <strong>Pour qui l’espace est fait.</strong> Un espace de Bonapriso qui reçoit des
            cadres en réunion et un espace de Ndokoti qui sert des commerçants n’ont pas la même
            page, et c’est très bien.
          </li>
        </ul>

        <p>
          Une seule page de quartier, la vôtre, suffit. Écrire dix pages pour dix quartiers où
          vous n’êtes pas reviendrait à fabriquer des pages satellites, que les{' '}
          <a
            href="https://developers.google.com/search/docs/essentials/spam-policies?hl=fr"
            rel="noopener"
          >
            règles de Google contre le spam
          </a>{' '}
          interdisent et que les clients repèrent au premier trajet.
        </p>

        <h2 id="prix">Le prix dans l’extrait, en FCFA</h2>

        <p>
          À Douala, le prix d’un coworking s’affiche déjà dans les résultats de Google : sur la
          recherche « coworking Akwa Douala prix journée », huit des dix extraits relevés le 4
          décembre 2026 montraient un prix. Le client compare avant de cliquer, et l’espace qui
          ne publie pas de prix sort de la comparaison avant d’y être entré.
        </p>

        <p>
          Le premier résultat de cette recherche n’était pas un site, mais la publication d’un
          espace d’Akwa dans un groupe Facebook, qui donnait un prix pour deux heures et un prix
          pour la journée. Un groupe Facebook, sans site ni fiche, devant tous les sites
          professionnels : Google ne récompense pas la présentation, il récompense la réponse.
          Les prix à la journée affichés dans ces extraits allaient d’environ 1 700 FCFA à
          15 000 FCFA selon l’espace et le type de poste, souvent en « à partir de », et un site
          d’annonces les affichait en dollars.
        </p>

        <ul>
          <li>
            <strong>Le prix en texte, sur une page à lui.</strong> Pas dans une affiche
            Instagram, que ni Google ni ChatGPT ne lisent de façon fiable.
          </li>
          <li>
            <strong>Chaque formule avec ce qu’elle comprend.</strong> Wi-Fi, électricité de
            secours, café, impressions, accueil des visiteurs, accès le samedi.
          </li>
          <li>
            <strong>La salle de réunion à l’heure et à la journée</strong>, avec sa capacité,
            l’écran et la possibilité d’une facture au nom de la société, puisque c’est ce que
            cherchent les entreprises liées au port.
          </li>
          <li>
            <strong>HT ou TTC, dit clairement.</strong> Le client professionnel qui refait votre
            facture de tête n’apprécie pas les surprises.
          </li>
        </ul>

        <p>
          « Tarif sur demande » se lit à Douala à peu près comme « le pont est fluide ce soir » :
          avec un optimisme prudent, et en prévoyant un plan B. Le plan B du client, c’est
          l’espace suivant dans la liste.
        </p>

        <h2 id="domiciliation">Domiciliation : la règle Google à expliquer à vos clients</h2>

        <p>
          Une entreprise qui loue seulement une domiciliation dans votre espace ne peut pas créer
          de fiche Google à votre adresse : les{' '}
          <a
            href="https://support.google.com/business/answer/3038177?hl=fr"
            rel="noopener"
          >
            consignes de Google
          </a>{' '}
          l’interdisent explicitement pour un bureau virtuel loué via un service de domiciliation
          commerciale. Un bureau dans un coworking n’est accepté que s’il est clairement signalé,
          si l’entreprise y reçoit des clients et si son personnel y est présent pendant les
          horaires d’ouverture.
        </p>

        <p>
          Ce point compte à Douala, où la domiciliation se vend largement dans les espaces de
          travail : le 4 décembre 2026, sur « domiciliation entreprise Douala », cinq des dix
          premiers résultats renvoyaient vers des centres d’affaires et des espaces de coworking.
          Deux conséquences :
        </p>

        <ul>
          <li>
            <strong>Pour vos clients.</strong> Écrivez la règle dans votre offre de domiciliation.
            Le client qui crée quand même sa fiche à votre adresse risque de la voir suspendue, et
            il vous en parlera, rarement avec douceur.
          </li>
          <li>
            <strong>Pour votre propre fiche.</strong> Vingt fiches de sociétés domiciliées à la
            même adresse que la vôtre rendent la vôtre moins lisible. Votre fiche doit rester
            celle de l’espace, avec sa catégorie, ses horaires et ses photos.
          </li>
        </ul>

        <p>
          Les démarches de création de fiche, étape par étape, sont détaillées dans{' '}
          <a href="/blog/creer-sa-fiche-etablissement-google-au-cameroun">
            notre guide pour créer sa fiche d’établissement Google au Cameroun
          </a>
          . Google rappelle de son côté que le classement local repose principalement sur la
          pertinence, la distance et la notoriété, et que des informations complètes et exactes
          aident un établissement à apparaître dans les résultats locaux.
        </p>

        <h2 id="chatgpt">Ce que ChatGPT doit pouvoir lire pour citer votre espace</h2>

        <p>
          ChatGPT et les autres assistants d’IA citent un coworking de Douala quand ils trouvent
          plusieurs sources qui disent la même chose de lui : son nom, son quartier, ses
          formules, ses prix et son contact. Quand l’espace n’existe que sur Instagram, l’assistant
          se rabat sur ce qu’il peut lire, c’est-à-dire les réseaux internationaux et les sites
          d’annonces.
        </p>

        <ul>
          <li>
            <strong>Des phrases complètes.</strong> « Salle de réunion de 8 places à Akwa, à
            l’heure ou à la journée, avec facture au nom de la société » peut être repris tel quel.
            Une photo de la salle, non.
          </li>
          <li>
            <strong>Une page de questions fréquentes.</strong> Débit de la connexion, groupe
            électrogène ou onduleur, accès le samedi, domiciliation, parking, visiteurs : les
            vraies questions, avec des réponses courtes.
          </li>
          <li>
            <strong>Des informations identiques partout.</strong> Si le site dit Akwa, l’annonce
            Bonanjo et la fiche Google un ancien numéro, l’assistant ne tranchera pas en votre
            faveur.
          </li>
        </ul>

        <p>
          Personne ne peut garantir qu’un assistant recommandera un espace donné. Pour savoir ce
          qu’il répond aujourd’hui, demandez notre{' '}
          <Link href="/ai-visibility-check">vérification gratuite de visibilité dans l’IA</Link>,
          qui interroge plusieurs assistants et vous envoie les captures d’écran. Pour le faire
          vous-même, suivez notre guide pour{' '}
          <Link href="/blog/que-dit-chatgpt-de-mon-entreprise-cameroun">voir ce que ChatGPT dit de votre entreprise et le corriger</Link>. Nos études sur
          la façon dont les assistants décrivent les entreprises africaines sont publiées sur{' '}
          <Link href="/research">AfriShield Research</Link>.
        </p>

        <h2 id="ordre">Dans quel ordre travailler</h2>

        <p>
          Un espace de coworking à Douala commence par sa fiche Google, puis sa page de tarifs et
          sa page de quartier, puis les sites d’annonces, parce que chaque source doit pouvoir
          renvoyer vers une précédente déjà juste. Une annonce parfaite qui renvoie vers un site
          sans prix fait le travail de vente à moitié.
        </p>

        <ol>
          {STEPS.map((step) => (
            <li key={step.name}>
              <strong>{step.name}.</strong> {step.text}
            </li>
          ))}
        </ol>

        <p>
          La fiche et les annonces ne coûtent rien et tiennent en quelques jours. Les pages du
          site demandent une semaine d’écriture. Les avis prennent des mois, et les règles de
          Google interdisent d’offrir une contrepartie ou de ne solliciter que les clients
          contents. Pour confier ce travail, notre{' '}
          <Link href="/ai-seo/douala">service de référencement et de visibilité IA à Douala</Link>{' '}
          le prend en charge, et la <Link href="/pricing">page des tarifs</Link> présente les
          formules. Si vous cherchez plutôt un prestataire pour tout votre site, lisez d’abord{' '}
          <a href="/blog/referencement-naturel-douala">
            notre guide du référencement naturel à Douala
          </a>
          .
        </p>

        <h2 id="inutile">Quand ce n’est pas la priorité</h2>

        <p>
          Ce travail n’est pas la priorité pour un espace dont tous les bureaux sont loués à
          l’année à des entreprises qui restent, ou dont la clientèle vient entièrement d’un
          partenaire, d’un incubateur ou d’un réseau professionnel. Il ne l’est pas non plus si
          l’électricité de secours ou la connexion lâche tous les jours : une meilleure visibilité
          enverra simplement plus de clients le constater, et ils laisseront un avis.
        </p>

        <p>
          Et si vous comptez tout faire vous-même, c’est possible : les trois premières étapes ne
          demandent qu’un téléphone, un compte Google et un après-midi. Nous venons d’expliquer
          gratuitement la partie qui ne coûte rien, ce que notre comptable a noté dans un coin.
        </p>

        <p>
          Ruth a publié sa page de tarifs en FCFA, avec la salle de réunion à l’heure et la
          mention « facture au nom de la société ». Elle a écrit une page sur Akwa, repères
          compris, et corrigé le numéro sur deux sites d’annonces. L’affiche de mars est toujours
          sur Instagram. Elle est très réussie, et elle n’a toujours pas appris à répondre au
          téléphone.
        </p>
      </PostShell>
    </>
  );
}
