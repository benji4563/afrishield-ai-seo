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

const post = getPost('visibilite-google-cabinet-ophtalmologie-douala')!;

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
  { id: 'confusion', label: 'Pourquoi vos patients arrivent chez l’opticien' },
  { id: 'maps', label: 'Ce que montrent vingt fiches Google Maps' },
  { id: 'fiche', label: 'Une fiche pour le médecin, une pour le cabinet' },
  { id: 'jours', label: 'Les jours de présence et le tarif' },
  { id: 'motifs', label: 'Une page par motif de consultation' },
  { id: 'confreres', label: 'Confrères, opticiens et règles de l’Ordre' },
  { id: 'ia', label: 'Ce que ChatGPT doit pouvoir lire' },
  { id: 'decider', label: 'Avant de vous décider' },
  { id: 'etapes', label: 'Dans quel ordre tout faire' },
];

const FAQ = [
  {
    q: 'Quelle est la différence entre un ophtalmologue et un opticien ?',
    a: 'L’ophtalmologue est un médecin spécialiste des yeux : il pose un diagnostic, prescrit un traitement ou des lunettes et peut opérer. L’opticien fabrique, ajuste et vend l’équipement, le plus souvent à partir d’une ordonnance. Un cabinet d’ophtalmologie a intérêt à écrire cette phrase sur son site, car c’est la première question que Google associe à cette recherche.',
  },
  {
    q: 'Un opticien peut-il remplacer un ophtalmologue ?',
    a: 'Non. Un opticien ne pose pas de diagnostic médical et ne traite pas les maladies de l’œil, comme le glaucome ou la cataracte. Il intervient pour les lunettes et les lentilles. Pour une douleur, une baisse brutale de la vision ou le suivi d’une maladie, c’est un médecin qu’il faut consulter.',
  },
  {
    q: 'Combien coûte une consultation chez un ophtalmologue à Douala ?',
    a: 'L’annuaire MonDocteur237 annonçait, dans son relevé du 30 décembre 2026, de 4 000 à 15 000 FCFA la consultation à Douala, avec un tarif médian de 15 000 FCFA. Ce relevé ne couvre que les médecins inscrits sur cette plateforme. Le tarif exact est celui que chaque cabinet confirme.',
  },
  {
    q: 'Quel est le tarif d’une opération de la cataracte à Douala ?',
    a: 'Nous n’avons trouvé aucun tarif public vérifiable pour Douala, et nous n’en donnons donc pas. Le montant dépend du bilan préopératoire, du type d’implant, de l’anesthésie, des collyres et des contrôles. Un cabinet qui opère peut publier la liste de ce que son devis comprend, même sans publier de montant.',
  },
  {
    q: 'Un ophtalmologue a-t-il le droit de faire de la publicité au Cameroun ?',
    a: 'L’article 7 du décret n° 83-166 du 12 avril 1983 interdit la publicité et la réclame touchant à la médecine quand elles n’ont pas un but exclusivement scientifique ou éducatif. Un code plus récent de l’Ordre a été rendu exécutoire en juin 2022. Demandez-en le texte à l’Ordre avant toute campagne.',
  },
  {
    q: 'Comment faire citer mon cabinet d’ophtalmologie par ChatGPT ?',
    a: 'Publiez en texte, sur votre propre site, le nom du médecin, sa spécialité, le quartier, les jours de consultation et les maladies prises en charge. Reprenez les mêmes informations sur la fiche Google et dans les annuaires. Vérifiez aussi que le site autorise OAI-SearchBot, le robot de recherche de ChatGPT. Rien ne garantit une citation.',
  },
];

const STEPS = [
  {
    name: 'Chercher les fiches qui existent déjà',
    text: 'Tapez le nom du médecin, puis celui du cabinet, sur Google Maps. Notez chaque fiche trouvée, avec son adresse et son numéro.',
  },
  {
    name: 'Corriger la catégorie, l’adresse et les horaires',
    text: 'Choisissez une catégorie d’ophtalmologie, ajoutez le quartier et un repère, et n’affichez que les heures où quelqu’un reçoit.',
  },
  {
    name: 'Publier les jours de présence du médecin',
    text: 'Écrivez les jours et heures de consultation par médecin, sur le site et sur la fiche, avec le numéro qui prend les rendez-vous.',
  },
  {
    name: 'Expliquer la différence avec un opticien',
    text: 'Une phrase sur la page d’accueil : un médecin ophtalmologue examine, diagnostique et traite ; l’opticien réalise les lunettes prescrites.',
  },
  {
    name: 'Écrire une page par motif de consultation',
    text: 'Commencez par le glaucome, la cataracte et le suivi du diabète, relus par le médecin, puis la vue de l’enfant.',
  },
  {
    name: 'Faire corriger les annuaires',
    text: 'Demandez à chaque annuaire de corriger la profession, le nom, le quartier, le numéro et le tarif, à l’identique du site.',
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
        data={howToJsonLd(STEPS, 'Rendre un cabinet d’ophtalmologie de Douala visible sur Google')}
      />

      <PostShell post={post} toc={TOC} faq={FAQ}>
        <ShortAnswer>
          La visibilité Google d’un cabinet d’ophtalmologie à Douala dépend d’abord de ce qui le
          distingue d’un opticien : le 30 décembre 2026, l’annuaire GoAfrica rangeait six enseignes
          de lunetterie parmi ses 19 « ophtalmologues ». Publiez{' '}
          <strong>
            le nom du médecin, ses jours de présence, les maladies traitées, le tarif et le quartier
          </strong>
          , à l’identique sur la fiche Google, le site et les annuaires.
        </ShortAnswer>

        <NextStep href="/ai-visibility-check" label="Lancer la vérification gratuite">
          Vous voulez savoir si Google et ChatGPT citent votre cabinet, ou l’opticien d’à côté ?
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
              Imaginez un comptable de Ndokoti, la cinquantaine, qui voit moins bien d’un œil depuis
              la rentrée. Un soir, il cherche « docteur des yeux Douala » sur son téléphone. Une
              carte s’ouvre, avec des noms, des étoiles, et le mot « optique » un peu partout.
            </p>
            <p>
              Il choisit l’adresse la plus proche. On l’y reçoit très bien, et il ressort avec une
              monture qui lui va. Le Dr Ekambi, ophtalmologue à Bali, consulte à quinze minutes de
              là, le mardi et le jeudi. C’est imprimé sur la plaque à l’entrée de l’immeuble.
            </p>
            <p>
              La monture est très réussie. Mais sa question était pour un médecin, et personne, sur
              l’écran, ne lui a signalé qu’il y en avait un.
            </p>
          </div>
          <p className="mt-6 font-mono text-[11px] uppercase tracking-[0.1em] text-mute">
            Cas illustratif composite — ni un client, ni un témoignage
          </p>
        </div>

        <p>
          Ce guide s’adresse aux ophtalmologues et aux gérants de cabinets de Douala. Il ne donne
          aucun conseil médical. La création de la fiche, champ par champ, se trouve dans{' '}
          <a href="/blog/creer-sa-fiche-etablissement-google-au-cameroun">
            notre guide pour créer sa fiche d’établissement Google au Cameroun
          </a>
          .
        </p>

        <h2 id="confusion">Pourquoi vos patients arrivent chez l’opticien</h2>

        <p>
          Vos patients arrivent chez l’opticien parce que les listes en ligne mélangent les deux
          métiers sous le mot « ophtalmologue ». Le 30 décembre 2026, la page{' '}
          <a
            href="https://www.goafricaonline.com/cm/annuaire/ophtalmologues"
            target="_blank"
            rel="noopener noreferrer"
          >
            « Ophtalmologues » de GoAfrica pour le Cameroun
          </a>{' '}
          comptait 19 établissements. Six portent un nom de lunetterie ou d’opticien, et un
          septième est un centre d’optométrie.
        </p>

        <p>
          Google n’aide pas toujours. Sur « ophtalmologue douala », il proposait le même jour une
          page intitulée « Les 10 meilleurs ophtalmologues à Douala ». Trois des cinq noms visibles
          dans l’extrait contenaient le mot « optique ». Le classement est généreux, surtout avec
          les diplômes.
        </p>

        <p>
          Le patient, lui, pose la question franchement. « C’est quoi la différence entre un
          ophtalmologue et un opticien ? » figurait en tête des « Autres questions » de Google pour
          la recherche qui oppose les deux métiers à Douala. Une bonne partie des réponses venait d’enseignes et d’écoles d’optique françaises. Un cabinet de Douala qui l’explique en trois
          phrases, sur sa page d’accueil, répond à une question que ses confrères laissent ouverte.
        </p>

        <h2 id="maps">Ce que montrent vingt fiches Google Maps à Douala</h2>

        <p>
          Sur Google Maps, 15 des 20 premières fiches pour « ophtalmologue douala » avaient moins de
          dix avis le 30 décembre 2026, et 13 n’affichaient aucun site web. Nous les avons lues une
          par une, avec Google réglé en français.
        </p>

        <ul>
          <li>
            <strong>Sept fiches</strong> n’avaient pour adresse qu’un code de localisation, du type
            « 2ABC+XY ». Aucun quartier, aucun repère.
          </li>
          <li>
            <strong>Cinq fiches</strong> s’annonçaient ouvertes 24 h/24. Si personne ne consulte à
            3 heures du matin, cet horaire envoie un patient devant un portail.
          </li>
          <li>
            <strong>Un même médecin</strong> apparaissait deux fois, avec deux adresses et deux
            numéros. Ses quelques avis étaient partagés entre les deux.
          </li>
          <li>
            <strong>Une enseigne de lunetterie</strong> était classée « Clinique ophtalmologique ».
          </li>
          <li>
            <strong>Une fiche</strong> donnait un numéro de téléphone à la place de l’adresse.
          </li>
        </ul>

        <p>
          C’est un relevé d’un seul jour, et l’ordre change selon l’endroit d’où l’on cherche. Il
          montre surtout que la barre est basse. Une fiche avec un quartier, des horaires vrais et
          un site fait déjà mieux que la plupart de ces vingt.
        </p>

        <h2 id="fiche">Une fiche pour le médecin, une pour le cabinet</h2>

        <p>
          Dans un cabinet où plusieurs spécialistes reçoivent, Google demande une fiche pour le
          cabinet et une fiche pour chaque praticien, au seul nom de ce praticien. Ses{' '}
          <a
            href="https://support.google.com/business/answer/3038177?hl=fr"
            target="_blank"
            rel="noopener noreferrer"
          >
            consignes sur les professionnels indépendants
          </a>{' '}
          citent expressément les médecins. Un praticien qui exerce seul sous l’enseigne d’un cabinet
          partage plutôt une fiche unique, au format « cabinet : nom du médecin ».
        </p>

        <p>
          Deux limites comptent pour un ophtalmologue. Google interdit de créer une fiche par
          spécialité : pas de fiche « glaucome » à côté de la fiche « cataracte ». Et le praticien
          doit être joignable à l’adresse indiquée pendant les horaires affichés. Un médecin présent
          deux jours par semaine n’affiche donc que ces deux jours.
        </p>

        <p>
          Pour la catégorie, les fiches de Douala utilisent « Ophtalmologiste », « Clinique
          ophtalmologique » ou « Centre d’ophtalmologie ». Prenez celle qui décrit votre structure,
          et laissez « Opticien » à la boutique, si elle existe et si elle a sa propre fiche. Côté{' '}
          <a href="/blog/visibilite-google-opticien-douala">
            visibilité Google d’un opticien à Douala
          </a>
          , le travail est différent : nous l’avons décrit à part.
        </p>

        <h2 id="jours">Les jours de présence du médecin et le tarif</h2>

        <p>
          Les jours où le médecin consulte sont l’information qui évite le plus de déplacements
          inutiles, car un ophtalmologue peut partager sa semaine entre deux adresses : au moins un
          médecin listé par l’Hôpital Général de Douala figure aussi, dans un annuaire, dans une
          clinique privée. Une clinique de Yassa l’a compris : dans les résultats de Google, l’extrait de sa
          page donne les jours de consultation, l’heure de début et le numéro WhatsApp. Le patient
          sait quand venir avant même de cliquer.
        </p>

        <p>
          Le tarif, lui, est déjà public, avec ou sans vous. Le{' '}
          <a
            href="https://www.mondocteur237.com/prix/ophtalmologue/douala"
            target="_blank"
            rel="noopener noreferrer"
          >
            relevé de MonDocteur237 du 30 décembre 2026
          </a>{' '}
          annonce de 4 000 à 15 000 FCFA la consultation, avec un tarif médian de 4 000 FCFA à
          Bonanjo, de 7 500 FCFA à Bonamoussadi et de 15 000 FCFA à Akwa, Bonapriso et Deido. Le
          résumé automatique de Google reprenait une fourchette voisine et y associait des noms de
          centres.
        </p>

        <p>
          Si votre tarif a changé, ces pages ne le savent pas. Écrivez le vôtre sur votre site, avec
          la date, et précisez ce qu’il comprend : la mesure de la vue, le fond d’œil ou la pression
          de l’œil sont-ils inclus, ou facturés à part ? C’est souvent là que naît la mauvaise
          surprise à la caisse.
        </p>

        <h2 id="motifs">Une page par motif de consultation</h2>

        <p>
          Un cabinet d’ophtalmologie doit consacrer une page à chaque motif de consultation, en
          commençant par la cataracte et le glaucome. Ces deux maladies étaient les premières causes
          de cécité des deux yeux dans une{' '}
          <a
            href="https://www.dovepress.com/prevalence-and-causes-of-blindness-at-a-tertiary-hospital-in-douala-ca-peer-reviewed-fulltext-article-OPTH"
            target="_blank"
            rel="noopener noreferrer"
          >
            étude menée à l’Hôpital Général de Douala
          </a>{' '}
          sur les consultations de 1990 à 2009 : 50,1 % des cas pour la cataracte, 19,7 % pour le
          glaucome, 7,8 % pour la rétinopathie diabétique. Les données sont anciennes et ne couvrent
          qu’un hôpital, mais elles viennent de votre ville.
        </p>

        <figure>
          <table>
            <thead>
              <tr>
                <th>Motif</th>
                <th>Ce que le patient tape</th>
                <th>Ce que la page doit dire</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Vue qui baisse</td>
                <td>« ophtalmologue Bonamoussadi »</td>
                <td>Différence avec l’opticien, durée, tarif, ordonnance remise ou non</td>
              </tr>
              <tr>
                <td>Cataracte</td>
                <td>« opération cataracte Douala »</td>
                <td>Opérez-vous ? Où ? Contenu du devis, contrôles prévus</td>
              </tr>
              <tr>
                <td>Glaucome</td>
                <td>« dépistage glaucome Douala »</td>
                <td>Examens réalisés sur place, rythme de suivi fixé par le médecin</td>
              </tr>
              <tr>
                <td>Diabète</td>
                <td>« fond d’œil diabète Douala »</td>
                <td>Appareils disponibles, compte rendu envoyé au médecin traitant</td>
              </tr>
              <tr>
                <td>Enfant</td>
                <td>« ophtalmologue enfant Douala »</td>
                <td>Âge à partir duquel vous recevez, jours réservés</td>
              </tr>
            </tbody>
          </table>
          <figcaption>
            Les recherches sont des exemples de formulation. Nous n’avons pas de volume de recherche
            fiable pour Douala, et nous n’en inventons pas.
          </figcaption>
        </figure>

        <p>
          Dites aussi ce que vous ne faites pas. Un cabinet qui n’opère pas et qui écrit « nous
          assurons le bilan, puis nous adressons à un confrère chirurgien » rend service au patient
          et à la standardiste. Chaque page médicale est relue et signée par le médecin, jamais par
          l’agence. Nous avons des avis sur les titres de pages ; sur votre pression intraoculaire,
          mieux vaut ne pas nous écouter.
        </p>

        <h2 id="confreres">Confrères, opticiens et règles de l’Ordre</h2>

        <p>
          Au Cameroun, un médecin ne peut ni verser ni accepter de commission pour l’envoi d’un
          patient vers un cabinet ou une clinique précis. C’est l’article 13 du{' '}
          <a
            href="https://www.memoireonline.com/10/10/4008/m_La-responsabilite-penale-du-medecin-traitant-dans-le-systeme-penal-camerounais41.html"
            target="_blank"
            rel="noopener noreferrer"
          >
            Code de déontologie des médecins, décret n° 83-166 du 12 avril 1983
          </a>
          , dont le texte est reproduit dans un mémoire de droit. Ce que vous pouvez offrir à un
          généraliste, c’est une page claire : quels cas vous recevez, sous quel délai, par quel
          numéro, et comment le compte rendu lui revient.
        </p>

        <ul>
          <li>
            <strong>L’article 7</strong> interdit la publicité et la réclame, sauf but exclusivement
            scientifique ou éducatif. Une page qui explique le dépistage du glaucome éduque. Une
            affiche « le meilleur ophtalmologue de Douala » fait de la réclame.
          </li>
          <li>
            <strong>Le même article</strong> autorise sur la plaque du cabinet les noms, titres,
            qualifications, jours et heures de consultation. Les publier aussi en ligne reste dans
            cet esprit.
          </li>
          <li>
            <strong>L’article 15</strong> interdit de consulter dans des locaux commerciaux où l’on
            vend des médicaments ou des appareils. Si vous recevez dans une boutique d’optique,
            demandez à l’Ordre comment il lit ce mot avant de l’écrire sur votre fiche.
          </li>
        </ul>

        <p>
          Une réserve importante : une{' '}
          <a
            href="https://www.minsante.cm/site/sites/default/files/ELECTIONS%20ONMC%2009%20DECEMBRE%202023.pdf"
            target="_blank"
            rel="noopener noreferrer"
          >
            note du ministère de la Santé publique
          </a>{' '}
          mentionne un code de déontologie de l’Ordre rendu exécutoire par un arrêté du 21 juin 2022.
          Nous n’en avons pas trouvé le texte en ligne. Il peut avoir modifié ces règles : l’Ordre
          National des Médecins du Cameroun est le seul à pouvoir vous le confirmer. Notre guide du{' '}
          <a href="/blog/marketing-digital-clinique-cameroun">
            marketing digital pour une clinique au Cameroun
          </a>{' '}
          détaille le cadre de 1983.
        </p>

        <h2 id="ia">Ce que ChatGPT doit pouvoir lire</h2>

        <p>
          ChatGPT a besoin de lire en toutes lettres le nom du médecin, sa spécialité, son quartier et
          ses jours de consultation avant de pouvoir orienter un patient vers lui. Dans notre{' '}
          <Link href="/blog/indice-visibilite-ia-opticiens-cameroun-2026">
            indice de visibilité IA de 31 cabinets de Douala et Yaoundé
          </Link>
          , mesuré le 24 novembre 2026, les sept cabinets d’ophtalmologie obtenaient 35 sur 100 en
          moyenne, contre 26 pour les 24 opticiens. Les deux seuls cabinets de l’échantillon
          recommandés par ChatGPT étaient des cabinets d’ophtalmologie de Yaoundé, que des annuaires
          rattachent à un médecin nommé.
        </p>

        <p>
          Deux cabinets, ce n’est pas une loi. C’est tout de même un indice utile : pour cette
          spécialité, le nom du médecin semble compter davantage que le nombre d’avis. Un site qui
          présente « notre équipe de spécialistes » sans nommer personne se prive de cet appui.
        </p>

        <ul>
          <li>
            <strong>Une page par médecin</strong>, avec ses titres exacts et ses jours de présence.
          </li>
          <li>
            <strong>Du texte plutôt que des affiches.</strong> Un planning publié en photo sur
            Facebook change chaque mois et se lit mal.
          </li>
          <li>
            <strong>Le robot autorisé.</strong> OpenAI indique que les sites qui bloquent
            OAI-SearchBot{' '}
            <a
              href="https://platform.openai.com/docs/bots"
              target="_blank"
              rel="noopener noreferrer"
            >
              ne sont pas affichés dans les réponses de recherche de ChatGPT
            </a>
            . Demandez à votre webmaster de vérifier le fichier robots.txt.
          </li>
          <li>
            <strong>Le balisage adapté.</strong> Schema.org prévoit la spécialité médicale
            « Ophthalmology », à ne pas confondre avec « Optometric ».
          </li>
        </ul>

        <p>
          Nos autres mesures sur les entreprises africaines sont réunies sur la page{' '}
          <Link href="/research">AfriShield Research</Link>.
        </p>

        <h2 id="decider">Avant de vous décider : coûts, options et qui devrait attendre</h2>

        <p>
          L’essentiel de ce travail ne coûte que du temps : la fiche Google est gratuite, et Google
          précise qu’aucun paiement n’améliore le{' '}
          <a
            href="https://support.google.com/business/answer/7091?hl=fr"
            target="_blank"
            rel="noopener noreferrer"
          >
            classement local
          </a>
          . Ce qui se paie, c’est le site, la rédaction des pages et le suivi. Le montant dépend du
          nombre de pages, de médecins et de langues, et de l’état du site actuel.
        </p>

        <p>
          <strong>Vos options.</strong> Tout faire vous-même : la fiche et les jours de présence se
          règlent en une matinée. Vous appuyer sur un annuaire de rendez-vous : c’est rapide, mais
          c’est lui qui fixe l’ordre d’affichage, et MonDocteur237 indique placer ses partenaires
          d’abord. Ou confier le site et les pages à un prestataire ; nos formules sont sur la{' '}
          <Link href="/pricing">page des tarifs</Link>.
        </p>

        <p>
          <strong>Qui devrait attendre.</strong> Un cabinet dont les rendez-vous sont déjà pris pour
          deux mois n’a pas besoin de plus d’appels. Un médecin qui ne vient qu’un jour par mois
          devrait d’abord stabiliser son planning. Et un cabinet dont tous les patients sont adressés
          par un hôpital peut se contenter d’une fiche exacte. Voilà trois ventes que nous ne ferons
          pas cette semaine.
        </p>

        <p>
          <strong>Les risques.</strong> Promettre une guérison, publier la photo d’un patient ou
          laisser en ligne un jour de consultation supprimé. Pour les avis, les règles de Google
          interdisent de solliciter seulement les patients contents et d’offrir un avantage en
          échange. En réponse à un avis, ne confirmez jamais qu’une personne est votre patient.
        </p>

        <p>
          <strong>Les questions à poser à un prestataire.</strong> Qui relit les pages médicales ? À
          quel nom est la fiche Google, et la gardez-vous si vous partez ? Qui met à jour les jours de
          présence, et en combien de temps ? Avez-vous lu le Code de déontologie ? Si la réponse est
          « lequel ? », c’est, pour une fois, une bonne réponse.
        </p>

        <h2 id="etapes">Dans quel ordre tout faire</h2>

        <p>
          Commencez par retrouver les fiches qui portent déjà votre nom, puis corrigez-les avant
          d’écrire la moindre page. Un article sur le glaucome ne sert à rien si la carte envoie le
          patient à votre ancienne adresse.
        </p>

        <ol>
          {STEPS.map((step) => (
            <li key={step.name}>
              <strong>{step.name}.</strong> {step.text}
            </li>
          ))}
        </ol>

        <p>
          Comptez une matinée pour les trois premières étapes, et quelques semaines pour les pages, au
          rythme des relectures du médecin. Si vous préférez déléguer, notre{' '}
          <Link href="/ai-seo/douala">service de référencement à Douala</Link> prend ce travail en
          charge. Pour savoir d’abord ce que les assistants répondent sur vous, la{' '}
          <Link href="/ai-visibility-check">vérification gratuite de visibilité dans l’IA</Link>{' '}
          suffit.
        </p>

        <p>
          Dans notre exemple, le Dr Ekambi a recopié sa plaque sur sa fiche Google : son nom, sa
          spécialité, le mardi, le jeudi et l’étage. Il a ajouté le quartier et une phrase sur ce que
          fait un ophtalmologue. La plaque disait déjà tout. Il fallait seulement que l’on puisse la
          lire depuis Ndokoti.
        </p>
      </PostShell>
    </>
  );
}
