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

const post = getPost('visibilite-google-maternite-clinique-accouchement-yaounde')!;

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
  { id: 'recherche', label: 'Ce que trouve une famille qui cherche où accoucher' },
  { id: 'maps', label: 'Vingt fiches Google Maps, et peu de quartiers' },
  { id: 'fiche', label: 'La fiche Google d’une maternité, champ par champ' },
  { id: 'page', label: 'La page accouchement que le site doit avoir' },
  { id: 'forfait', label: 'Forfait, Chèque Santé et remises : les règles' },
  { id: 'groupes', label: 'Les groupes Facebook de mamans' },
  { id: 'ia', label: 'Ce que ChatGPT peut dire de votre maternité' },
  { id: 'decider', label: 'Avant de vous décider' },
  { id: 'etapes', label: 'Dans quel ordre tout faire' },
];

const FAQ = [
  {
    q: 'Comment une maternité de Yaoundé peut-elle apparaître sur Google ?',
    a: 'Elle valide sa fiche d’établissement Google, choisit la catégorie Clinique de maternité, écrit son quartier et un repère, et déclare ses horaires réels, nuit et dimanche compris. Elle publie ensuite sur son site une page consacrée à l’accouchement. Google classe les résultats locaux surtout selon la pertinence, la distance et la proéminence, et n’accepte aucun paiement pour améliorer ce classement.',
  },
  {
    q: 'Combien coûte un accouchement à l’Hôpital Central de Yaoundé ?',
    a: 'Un communiqué du 29 avril 2025, rapporté par Actu Cameroun le 6 mai 2025, fixe un forfait de 90 000 FCFA payable en deux versements. Selon l’article, il couvre six consultations prénatales, deux échographies, les bilans, l’accouchement, l’hospitalisation et une visite postnatale. Le tarif en vigueur se vérifie auprès de l’hôpital.',
  },
  {
    q: 'Une clinique privée a-t-elle le droit de proposer un forfait accouchement au Cameroun ?',
    a: 'Oui. L’article 32 du Code de déontologie des médecins, décret n° 83-166 du 12 avril 1983, interdit le forfait pour la durée d’un traitement mais fait une exception pour l’accouchement. L’article 13 interdit en revanche toute ristourne en argent ou en nature faite à un malade. Pour la façon de publier ce forfait, l’Ordre National des Médecins est l’autorité à consulter.',
  },
  {
    q: 'Quelle catégorie Google choisir pour une clinique d’accouchement ?',
    a: 'La catégorie Clinique de maternité, si la maternité est l’activité principale. Une clinique générale garde sa catégorie principale et ajoute Clinique de maternité en catégorie secondaire. Le 25 décembre 2026, deux des vingt premiers résultats Maps pour « maternité Yaoundé » portaient cette catégorie.',
  },
  {
    q: 'Faut-il répondre aux mamans qui demandent une clinique dans les groupes Facebook ?',
    a: 'Une réponse courte au nom de la clinique est possible si le règlement du groupe l’autorise, avec le quartier et un lien vers la page accouchement. Il ne faut pas publier de faux témoignages ni parler d’une patiente, même pour la remercier. Le plus efficace est de donner aux familles une page facile à partager.',
  },
  {
    q: 'ChatGPT peut-il recommander une clinique d’accouchement à Yaoundé ?',
    a: 'Il peut citer une clinique dont il trouve le nom, le quartier, les services et les horaires écrits en texte sur le web, de façon concordante. Il lit mal ce qui n’existe que dans une affiche ou une discussion de groupe. Personne ne peut garantir qu’un assistant citera un établissement donné.',
  },
];

const STEPS = [
  {
    name: 'Appeler sa propre clinique un dimanche soir',
    text: 'Chercher la maternité sur Google depuis un téléphone, appeler le numéro affiché et noter qui répond, en combien de temps et avec quelles informations.',
  },
  {
    name: 'Corriger la fiche Google',
    text: 'Catégorie, quartier, repère, position du point sur la carte, horaires, numéro. Vérifier aussi que le nom affiché est bien celui de la clinique.',
  },
  {
    name: 'Écrire la page accouchement',
    text: 'Suivi de grossesse, contenu du forfait, ce qui est facturé à part, garde de nuit, visites, documents et affaires à apporter. Faire relire le texte par le médecin responsable.',
  },
  {
    name: 'Relier la fiche, le site et la page Facebook',
    text: 'Le même nom, le même quartier et le même numéro partout, et un lien vers la page accouchement sur chacun.',
  },
  {
    name: 'Demander un avis à chaque famille',
    text: 'Un message identique pour toutes, quelques jours après la sortie, sans contrepartie et sans rappeler le motif du séjour.',
  },
  {
    name: 'Relire tous les trois mois',
    text: 'Chercher « maternité » avec le nom du quartier, poser la question à ChatGPT et corriger ce qui a changé : numéro, médecins, forfait, assurances.',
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
        data={howToJsonLd(STEPS, 'Rendre une maternité de Yaoundé visible sur Google et dans l’IA')}
      />

      <PostShell post={post} toc={TOC} faq={FAQ}>
        <ShortAnswer>
          À Yaoundé, une clinique d’accouchement gagne en visibilité sur Google en écrivant ce qui
          manquait à 13 des 20 premiers résultats Maps pour « maternité Yaoundé » le 25 décembre
          2026 : <strong>un quartier lisible</strong>. Il lui faut aussi la catégorie Clinique de
          maternité, des horaires de nuit exacts, un numéro qui répond et, sur son site, une{' '}
          <strong>page accouchement</strong> qui détaille le forfait et le séjour.
        </ShortAnswer>

        <NextStep href="/ai-visibility-check" label="Lancer la vérification gratuite">
          Vous voulez savoir si Google et ChatGPT citent déjà votre maternité ?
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
              Imaginez Clarisse, enceinte de sept mois, qui vient d’emménager à Mendong. Elle ne
              connaît pas encore le quartier. Un soir, elle écrit dans un groupe Facebook de mamans :
              « Bonsoir, une bonne clinique pour accoucher vers Mendong ? »
            </p>
            <p>
              En une heure, elle reçoit trente réponses. Onze cliniques, deux avis opposés sur la même,
              une prière et quelqu’un qui vend des poussettes. Elle ouvre Google pour vérifier les
              trois noms qui reviennent. Le premier n’a pas de site. Le deuxième est « fermé le
              dimanche ». Le troisième a pour adresse une suite de lettres et de chiffres.
            </p>
            <p>
              À quatre rues de chez elle, une maternité assure une garde toutes les nuits. Personne ne
              l’a citée, et sa fiche Google ne le dit pas.
            </p>
          </div>
          <p className="mt-6 font-mono text-[11px] uppercase tracking-[0.1em] text-mute">
            Cas illustratif composite — ni un client, ni un témoignage
          </p>
        </div>

        <p>
          Ce guide est écrit pour les promoteurs et les responsables de maternités privées de
          Yaoundé. Les règles générales de communication d’une clinique sont dans{' '}
          <a href="/blog/marketing-digital-clinique-cameroun">
            notre guide du marketing digital pour une clinique au Cameroun
          </a>
          . Ici, il est question d’un choix particulier : celui d’un lieu de naissance, fait des
          semaines à l’avance, en famille, et parfois confirmé à trois heures du matin.
        </p>

        <h2 id="recherche">Ce que trouve une famille qui cherche où accoucher à Yaoundé</h2>

        <p>
          Une famille qui cherche une clinique d’accouchement à Yaoundé trouve d’abord des pages
          Facebook, des articles sur l’Hôpital Central et des cliniques d’autres villes. Nous avons
          relevé deux recherches le 25 décembre 2026, avec une localisation au Cameroun.
        </p>

        <ul>
          <li>
            <strong>« clinique accouchement Yaoundé maternité prix ».</strong> Quatre des dix
            résultats venaient de Facebook et trois étaient des articles sur le forfait de l’Hôpital
            Central. Le reste : un hôpital de Douala, une grille de prix sur Scribd et un hôpital en
            France. Aucun site de clinique privée de Yaoundé.
          </li>
          <li>
            <strong>« quelle bonne clinique pour accoucher à Yaoundé ».</strong> La première
            réponse était la maternité d’une clinique de Douala. La deuxième, une demande de
            recommandation dans un groupe Facebook. La cinquième, une clinique de Bafoussam. Un seul
            centre médical privé de la capitale y figurait avec son propre site, par sa page
            d’accueil.
          </li>
        </ul>

        <p>
          La clinique de Douala n’a rien fait d’extraordinaire. Elle a une page consacrée à sa
          maternité, qui dit que le service est ouvert 24 heures sur 24, ce qu’il propose et où il se
          trouve. Cela suffit pour passer en tête sur une question qui parlait de Yaoundé, ce qui est
          flatteur pour elle et un peu loin pour accoucher.
        </p>

        <h2 id="maps">Vingt fiches Google Maps, et peu de quartiers</h2>

        <p>
          Sur les 20 premiers résultats Google Maps pour « maternité Yaoundé », relevés le 25 décembre
          2026, cinq seulement affichaient une rue, un quartier ou un repère dans leur adresse. Treize
          n’avaient qu’un code de localisation, du type « VGXX+XX, Yaoundé ». La liste mêle hôpitaux
          publics, centres confessionnels et cliniques privées.
        </p>

        <figure>
          <table>
            <thead>
              <tr>
                <th>Ce que la famille cherche</th>
                <th>Ce que montraient les 20 fiches</th>
                <th>Ce que la clinique doit écrire</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Est-ce près de chez moi ?</td>
                <td>5 avec une rue, un quartier ou un repère, 13 avec un code seul</td>
                <td>Le quartier, un repère, le point sur la bonne entrée</td>
              </tr>
              <tr>
                <td>Est-ce bien une maternité ?</td>
                <td>2 avec la catégorie Clinique de maternité</td>
                <td>Cette catégorie, principale ou secondaire</td>
              </tr>
              <tr>
                <td>Est-ce ouvert la nuit et le dimanche ?</td>
                <td>15 ouvertes 24 h/24, 3 fermées le dimanche, 2 sans horaires</td>
                <td>La garde réelle, distincte des consultations</td>
              </tr>
              <tr>
                <td>Qui appeler ?</td>
                <td>18 avec un numéro, 2 sans</td>
                <td>Un numéro tenu la nuit, pas celui du bureau</td>
              </tr>
              <tr>
                <td>Où lire le détail ?</td>
                <td>5 avec un site, 15 sans</td>
                <td>Un lien vers la page accouchement</td>
              </tr>
              <tr>
                <td>Qu’en disent les autres familles ?</td>
                <td>6 avec moins de dix avis, ou aucun</td>
                <td>Un avis demandé à chaque famille</td>
              </tr>
            </tbody>
          </table>
          <figcaption>
            Source : relevé AfriShield des 20 premiers résultats Google Maps pour « maternité
            Yaoundé », 25 décembre 2026. Les résultats varient selon le lieu et le jour.
          </figcaption>
        </figure>

        <p>
          Un des établissements de la liste avait même pour nom un code de localisation. C’est une
          identité très précise pour un satellite, et assez peu pour une grand-mère dans un taxi.
        </p>

        <h2 id="fiche">La fiche Google d’une maternité, champ par champ</h2>

        <p>
          La fiche Google d’une maternité doit répondre à trois questions avant toutes les autres : où
          exactement, à quelle heure et à quel numéro. Google indique que les établissements aux
          informations complètes et exactes ont plus de chances d’apparaître dans les résultats à
          proximité.
        </p>

        <ul>
          <li>
            <strong>Le lieu.</strong> Mendong, Nkoabang, Ekié ou le quartier de l’Omnisports : le nom
            que les familles emploient, suivi d’un repère visible de nuit. Placez ensuite le point de
            la carte sur l’entrée qui reste ouverte après 22 heures, si ce n’est pas l’entrée
            principale.
          </li>
          <li>
            <strong>La garde.</strong> Si une équipe accueille réellement les accouchements jour et
            nuit, les horaires principaux sont « ouvert 24 h/24 ». Google permet d’ajouter des
            horaires supplémentaires par service, qui doivent en général tenir dans les horaires
            principaux. S’il ne propose pas de type adapté aux consultations, écrivez ces heures dans
            la description et sur le site.
          </li>
          <li>
            <strong>Les photos.</strong> L’entrée de nuit, l’accueil, une chambre vide. Aucune mère et
            aucun nouveau-né sans accord écrit des parents.
          </li>
          <li>
            <strong>Le lien.</strong> Il mène à la page accouchement, pas à la page d’accueil.
          </li>
        </ul>

        <p>
          La création et la validation de la fiche sont décrites pas à pas dans{' '}
          <a href="/blog/creer-sa-fiche-etablissement-google-au-cameroun">
            notre guide pour créer sa fiche d’établissement Google au Cameroun
          </a>
          .
        </p>

        <h2 id="page">La page accouchement que le site doit avoir</h2>

        <p>
          La page accouchement d’une maternité doit contenir, en texte, tout ce qu’une famille demande
          au téléphone avant de choisir. Deux exemples camerounais montrent ce niveau de détail :
          l’Hôpital Général de Douala publie sa procédure d’admission, sa caution et la liste des
          affaires à apporter, et une clinique privée de Yassa sépare sur sa page les horaires de
          consultation et ceux de la maternité.
        </p>

        <ul>
          <li>
            <strong>Le suivi de grossesse.</strong> Les jours de consultation, les échographies faites
            sur place, et si une femme suivie ailleurs peut accoucher chez vous.
          </li>
          <li>
            <strong>L’équipe présente.</strong> Qui est sur place la nuit et le week-end, qui est
            d’astreinte, et comment se décide un transfert vers un autre établissement. Dites la
            vérité, y compris sur ce que vous ne faites pas.
          </li>
          <li>
            <strong>L’admission.</strong> Le montant demandé à l’entrée s’il y en a un, les documents,
            la carte d’assurance, les affaires de la mère et du bébé.
          </li>
          <li>
            <strong>Les visites.</strong> Les heures, le nombre de personnes, et si un accompagnant
            peut dormir sur place. À Yaoundé, une naissance attire rarement un seul visiteur.
          </li>
          <li>
            <strong>Après la naissance.</strong> La durée habituelle du séjour, la visite postnatale
            et le numéro à appeler une fois rentrée.
          </li>
        </ul>

        <p>
          La page informe, elle ne remplace pas une consultation : les conseils médicaux restent au
          médecin et à la sage-femme. Elle doit aussi s’ouvrir vite sur un téléphone moyen, avec une
          seule barre de réseau, parce que c’est souvent là qu’on la lira.
        </p>

        <h2 id="forfait">Forfait, Chèque Santé et remises : ce que les règles permettent</h2>

        <p>
          Le Code de déontologie des médecins du Cameroun autorise le forfait pour un accouchement et
          interdit les ristournes aux malades. Ce sont les articles 32 et 13 du décret n° 83-166 du 12
          avril 1983, publié par l’Ordre National des Médecins. L’article 7 interdit par ailleurs la
          publicité qui n’a pas exclusivement un but scientifique ou éducatif.
        </p>

        <p>
          En clair, « forfait accouchement, voici ce qu’il comprend » est une information. « Moins 20 %
          pour les mamans de janvier » est une ristourne annoncée en public, et le prestataire qui vous
          la propose n’a pas lu le texte. En cas de doute sur une formulation, demandez à l’Ordre avant
          de publier.
        </p>

        <p>
          Votre forfait sera comparé à deux montants publics, autant les connaître :
        </p>

        <ul>
          <li>
            <strong>90 000 FCFA à l’Hôpital Central de Yaoundé.</strong> Un forfait payable en deux
            versements, annoncé par un communiqué du 29 avril 2025 et détaillé par{' '}
            <a
              href="https://actucameroun.com/2025/05/06/accouchement-a-90-000-fcfa-a-lhopital-central-de-yaounde-nouveau-tarif-forfaitaire/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Actu Cameroun le 6 mai 2025
            </a>
            . Il a pu changer depuis.
          </li>
          <li>
            <strong>6 000 FCFA avec le Chèque Santé.</strong> Cette contribution forfaitaire couvre le
            suivi, l’accouchement, la césarienne si nécessaire et le suivi postnatal jusqu’à 42 jours,
            dans les formations sanitaires accréditées. Le{' '}
            <a
              href="https://www.minsante.cm/site/?q=en/node/5284"
              target="_blank"
              rel="noopener noreferrer"
            >
              ministère de la Santé publique
            </a>{' '}
            a annoncé le 27 septembre 2025 que les dix régions étaient couvertes.
          </li>
        </ul>

        <p>
          Votre page doit donc dire si votre maternité est accréditée pour le Chèque Santé, oui ou non.
          Si elle ne l’est pas, expliquez ce que votre forfait comprend et ce qui se facture à part.
          Une famille accepte plus facilement une différence qu’elle comprend.
        </p>

        <h2 id="groupes">Les groupes Facebook de mamans, le vrai comparateur de la ville</h2>

        <p>
          Dans les groupes Facebook de mamans, une clinique se recommande par quartier et par
          souvenir, et la clinique concernée n’écrit pas la réponse. Dans la demande relevée en
          deuxième position le 25 décembre, une réponse conseillait un hôpital de Nkoabang pour son
          accueil et ses sages-femmes : un lieu, une expérience, aucun lien.
        </p>

        <p>
          C’est ce lien qui manque, et c’est la seule partie que vous pouvez fournir. Une famille
          satisfaite vous citera avec plus de précision si elle a une page à coller sous son message.
          Donnez-la à la sortie, avec la demande d’avis Google, la même pour toutes les familles. Google
          tient compte du nombre d’avis dans son classement local ; la tante la plus écoutée du groupe
          aussi, avec un algorithme qu’elle ne publie pas non plus.
        </p>

        <p>
          Ne faites pas écrire de faux témoignages, et ne remerciez jamais une patiente par son nom ou
          pour son accouchement. Le secret professionnel, article 4 du même Code, ne s’arrête pas à la
          porte de Facebook.
        </p>

        <h2 id="ia">Ce que ChatGPT peut dire de votre maternité</h2>

        <p>
          ChatGPT ne peut décrire une maternité de Yaoundé qu’à partir de pages qu’il parvient à lire :
          votre site, les annuaires, la presse. Une recommandation laissée dans un groupe réservé à ses
          membres, ou un tarif écrit sur une affiche, lui échappe en grande partie.
        </p>

        <ul>
          <li>
            <strong>Des phrases complètes.</strong> « La maternité est à Ekié et accueille les
            accouchements jour et nuit » se reprend tel quel, à condition d’être vrai.
          </li>
          <li>
            <strong>Des données structurées.</strong> Le type MedicalClinic de Schema.org, avec la
            spécialité Obstetric, l’adresse, le téléphone et les horaires.
          </li>
          <li>
            <strong>Une date.</strong> « Forfait mis à jour en janvier 2027 » permet au lecteur, humain
            ou non, de savoir ce que vaut l’information.
          </li>
        </ul>

        <p>
          Nos mesures sur un autre métier de santé de la ville, les opticiens, et nos autres études
          sont publiées sur <Link href="/research">AfriShield Research</Link>. Nous n’avons pas encore
          mesuré les maternités dans les assistants d’IA, et nous ne ferons pas semblant. Pour comparer
          avec une spécialité où les annuaires affichent déjà les tarifs, voyez{' '}
          <a href="/blog/visibilite-google-cabinet-dentaire-yaounde">
            notre guide pour un cabinet dentaire à Yaoundé
          </a>
          .
        </p>

        <h2 id="decider">Avant de vous décider : coûts, options et qui devrait attendre</h2>

        <p>
          Corriger la fiche Google est gratuit ; ce qui coûte, c’est le site s’il n’existe pas, le temps
          du médecin qui relit la page, et le suivi si vous le déléguez. Le prix d’un site dépend du
          nombre de pages, des photos, des langues et de la personne qui le mettra à jour.
        </p>

        <p>
          <strong>Les options.</strong> Garder Facebook seul, ce qui entretient le lien avec les
          familles qui vous connaissent déjà. Corriger la fiche et écrire une seule page, ce qui suffit
          à une petite maternité. Ou confier l’ensemble à un prestataire ; nos formules sont sur la{' '}
          <Link href="/pricing">page des tarifs</Link>. Commencez par l’option du milieu. Nous vendons
          la troisième, notre comptable a demandé à relire ce paragraphe.
        </p>

        <p>
          <strong>Qui devrait attendre.</strong> Une clinique dont la garde de nuit n’est pas assurée
          toutes les nuits : la visibilité lui amènerait des urgences qu’elle ne peut pas recevoir. Une
          clinique dont les autorisations ne sont pas à jour. Et une maternité déjà pleine, qui a besoin
          de lits avant d’avoir besoin de clics.
        </p>

        <p>
          <strong>Les risques.</strong> Un horaire faux est le plus grave, car on le découvre au pire
          moment. Viennent ensuite un forfait publié sans ses exclusions, puis une photo de bébé
          diffusée sans accord.
        </p>

        <p>
          <strong>Les questions à poser à un prestataire.</strong> Qui relit les textes médicaux ? À
          quel nom sont la fiche Google et le domaine ? Que se passe-t-il si nous changeons de numéro ?
          Connaissez-vous le décret de 1983 ? La dernière question fait gagner du temps.
        </p>

        <p>
          <strong>À quoi s’attendre.</strong> Une fiche corrigée aide tout de suite les familles qui
          vous cherchent par votre nom. Les recherches par quartier prennent plus de temps, et personne
          ne peut promettre une position. Demandez à chaque inscription comment la famille vous a
          connus : c’est la mesure la plus simple.
        </p>

        <h2 id="etapes">Dans quel ordre tout faire</h2>

        <p>
          Une maternité de Yaoundé commence par vérifier son propre numéro, corrige sa fiche Google,
          puis écrit sa page accouchement avant de demander des avis. Demander des avis vers une fiche
          fausse ne fait que la rendre plus visible.
        </p>

        <ol>
          {STEPS.map((step) => (
            <li key={step.name}>
              <strong>{step.name}.</strong> {step.text}
            </li>
          ))}
        </ol>

        <p>
          Pour être accompagné, notre{' '}
          <Link href="/ai-seo/yaounde">service de référencement à Yaoundé</Link> couvre la fiche, la
          page et le suivi. Pour savoir d’abord où vous en êtes, la{' '}
          <Link href="/ai-visibility-check">vérification gratuite de visibilité dans l’IA</Link> suffit.
        </p>

        <p>
          Quant à Clarisse, la prochaine fois qu’une maman posera sa question dans le groupe, il
          faudrait qu’une des trente réponses soit un lien. Les poussettes, elles, trouveront toujours
          leur chemin.
        </p>
      </PostShell>
    </>
  );
}
