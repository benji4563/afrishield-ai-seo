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

const post = getPost('visibilite-google-cabinet-dentaire-douala')!;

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
  { id: 'urgence', label: 'La recherche d’urgence, gagnée par les pages urgences' },
  { id: 'annuaires', label: 'Pourquoi l’annuaire passe avant le cabinet' },
  { id: 'criteres', label: 'Ce que Google regarde pour classer un dentiste' },
  { id: 'fiche', label: 'La fiche Google d’un cabinet dentaire' },
  { id: 'page-urgences', label: 'Une page urgences qui répond à 22 heures' },
  { id: 'soins', label: 'Une page par soin, avec ses tarifs' },
  { id: 'ia', label: 'Ce que ChatGPT a besoin de lire' },
  { id: 'decider', label: 'Avant de vous décider' },
  { id: 'etapes', label: 'Dans quel ordre tout faire' },
];

const FAQ = [
  {
    q: 'Comment un cabinet dentaire à Douala peut-il apparaître sur Google ?',
    a: 'Il lui faut une fiche d’établissement Google validée dans la catégorie Dentiste, avec l’adresse, le téléphone et tous les horaires, y compris ceux du soir, du dimanche et des jours fériés. Il lui faut ensuite des avis réguliers et un site qui décrit chaque soin et le quartier du cabinet. Google indique qu’aucun paiement ne fait monter un établissement dans le classement local.',
  },
  {
    q: 'Pourquoi les annuaires apparaissent-ils avant mon cabinet dentaire sur Google ?',
    a: 'Les annuaires médicaux publient pour chaque dentiste le tarif de consultation, le quartier, le prochain créneau libre et un bouton de prise de rendez-vous, sur une page par ville et par quartier. Ils répondent donc précisément à la recherche du patient. Un cabinet dont le site ne donne ni tarif, ni horaires, ni quartier en toutes lettres fournit moins d’informations que l’annuaire qui le liste.',
  },
  {
    q: 'Combien coûte une consultation chez un dentiste à Douala ?',
    a: 'Sur l’annuaire MonDocteur237, consulté le 7 décembre 2026, les chirurgiens-dentistes de Douala inscrits affichent un tarif de consultation compris entre 1 000 et 15 000 FCFA, avec un tarif médian de 10 000 FCFA. Ces chiffres ne concernent que les praticiens inscrits sur cette plateforme. Le prix d’un soin dépend ensuite de l’acte réalisé.',
  },
  {
    q: 'Faut-il afficher ses tarifs sur le site d’un cabinet dentaire ?',
    a: 'Afficher au moins le tarif de la consultation et une fourchette pour les soins courants aide le patient à choisir et donne aux moteurs une information précise à citer. Les annuaires de Douala publient déjà le tarif de consultation de chaque dentiste inscrit. Les fourchettes doivent venir de la grille du cabinet lui-même et être mises à jour quand elle change.',
  },
  {
    q: 'Comment être trouvé pour une urgence dentaire le soir ou le dimanche à Douala ?',
    a: 'Le cabinet doit déclarer ses horaires d’urgence sur sa fiche Google, y compris les horaires exceptionnels des jours fériés, et publier sur son site une page urgences avec un numéro qui répond réellement. Le 7 décembre 2026, les quatre premiers résultats de la recherche « dentiste urgence Douala » étaient des pages de cabinets consacrées aux urgences.',
  },
  {
    q: 'Comment faire recommander son cabinet dentaire par ChatGPT ?',
    a: 'Un assistant d’IA recommande ce qu’il peut lire et recouper. Un cabinet qui écrit en texte, sur son site, ses soins, ses tarifs, ses horaires d’urgence, son quartier et son numéro, et qui donne les mêmes informations sur sa fiche Google, lui fournit de quoi répondre. Personne ne peut garantir une recommandation.',
  },
];

const STEPS = [
  {
    name: 'Valider et compléter la fiche Google',
    text: 'Catégorie principale Dentiste, adresse avec un repère, numéro qui répond, horaires complets, horaires exceptionnels pour les jours fériés, photos de la façade et de la salle de soins.',
  },
  {
    name: 'Décider qui répond aux urgences, et quand',
    text: 'Fixer les plages réellement assurées le soir et le week-end, et le numéro WhatsApp qui les couvre. Ne rien publier que le cabinet ne peut pas tenir.',
  },
  {
    name: 'Publier la page urgences',
    text: 'Ce qui relève de l’urgence, le numéro, les horaires de garde, que faire en attendant, et quand aller directement à l’hôpital.',
  },
  {
    name: 'Écrire une page par soin',
    text: 'Détartrage, extraction, soins de carie, prothèse, orthodontie, implant : ce que c’est, combien de séances, et une fourchette de prix tirée de la grille du cabinet.',
  },
  {
    name: 'Afficher le tarif de consultation',
    text: 'Sur le site et dans la description de la fiche, le même montant que celui publié dans les annuaires où le cabinet est inscrit.',
  },
  {
    name: 'Demander un avis à chaque patient',
    text: 'Un lien vers la fiche Google envoyé sur WhatsApp après le rendez-vous, à tous les patients, sans trier selon leur satisfaction.',
  },
  {
    name: 'Vérifier chaque mois',
    text: 'Chercher « dentiste » suivi du quartier et « dentiste urgence Douala » sur Google, poser la même question à ChatGPT, et noter qui est cité.',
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
        data={howToJsonLd(STEPS, 'Rendre un cabinet dentaire de Douala visible sur Google et dans l’IA')}
      />

      <PostShell post={post} toc={TOC} faq={FAQ}>
        <ShortAnswer>
          La visibilité Google d’un cabinet dentaire à Douala se gagne d’abord sur l’urgence : le
          7 décembre 2026, les quatre premiers résultats de « dentiste urgence Douala » étaient des
          pages urgences de cabinets. Il faut ensuite une <strong>fiche Google complète</strong> avec
          les horaires du soir et du dimanche, <strong>une page par soin avec ses tarifs</strong>,
          WhatsApp comme ligne de rendez-vous et des avis réguliers.
        </ShortAnswer>

        <NextStep href="/ai-visibility-check" label="Lancer la vérification gratuite">
          Vous voulez savoir ce que Google et ChatGPT répondent aujourd’hui sur votre cabinet ?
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
              Un samedi, à 22 h 15, à Makepe, une molaire décide que la semaine a assez duré. Son
              propriétaire prend son téléphone et tape « dentiste urgence Makepe ». Il ne cherche
              pas le meilleur dentiste de Douala. Il cherche celui qui répondra ce soir.
            </p>
            <p>
              Le Dr Ebanda, à Bonamoussadi, à dix minutes de là, reçoit les urgences le dimanche
              matin depuis trois ans. C’est écrit sur une feuille scotchée à la porte du cabinet,
              en lettres bien lisibles pour qui se trouve devant la porte. Sur sa fiche Google, le
              dimanche est marqué « Fermé ».
            </p>
            <p>
              Le patient a réservé, sur un annuaire, un créneau chez un confrère d’Akwa, avec un
              bouton WhatsApp et un tarif affiché. Le Dr Ebanda ne l’a jamais su. La molaire non
              plus, d’ailleurs : elle avait d’autres préoccupations.
            </p>
          </div>
          <p className="mt-6 font-mono text-[11px] uppercase tracking-[0.1em] text-mute">
            Cas illustratif composite — ni un client, ni un témoignage
          </p>
        </div>

        <p>
          Ce guide s’adresse aux propriétaires de cabinets dentaires à Douala, de Bonapriso à
          Kotto. Il ne reprend pas la fiche Google champ par champ, détaillée dans{' '}
          <a href="/blog/creer-sa-fiche-etablissement-google-au-cameroun">
            notre guide pour créer sa fiche d’établissement Google au Cameroun
          </a>
          . Il traite de ce qui distingue le dentiste des autres professionnels de santé : un patient
          qui cherche souvent dans la douleur, et des annuaires qui publient déjà son tarif.
        </p>

        <h2 id="urgence">La recherche d’urgence, gagnée par les pages urgences</h2>

        <p>
          Sur la recherche d’un dentiste en urgence à Douala, Google met en tête les cabinets qui ont
          écrit une page consacrée aux urgences. Le 7 décembre 2026, sur la recherche « dentiste
          urgence Douala » faite depuis le Cameroun, les quatre premiers résultats étaient des pages
          de cabinets consacrées aux urgences : un article sur où trouver un dentiste en urgence et
          trois pages intitulées « Urgences ».
        </p>

        <p>
          Les six autres résultats comprenaient deux pages d’accueil de cabinets qui mentionnent les
          urgences ou l’ouverture le dimanche, un profil d’annuaire, la page du service
          d’odontostomatologie d’un hôpital public avec ses numéros d’urgence, et une page Facebook.
          Aucun de ces dix résultats n’était un article général sur la santé dentaire.
        </p>

        <p>
          Le comportement explique le résultat. Quelqu’un qui a mal ne compare pas dix sites : il
          appelle le premier numéro qui semble répondre ce soir. Un cabinet qui reçoit les urgences
          sans l’écrire nulle part en ligne laisse ce patient au premier confrère qui l’a écrit.
        </p>

        <h2 id="annuaires">Pourquoi l’annuaire passe avant le site du cabinet</h2>

        <p>
          Les annuaires médicaux passent souvent avant les cabinets parce qu’ils publient les quatre
          informations que le patient cherche : le tarif, le quartier, le prochain créneau libre et un
          moyen de réserver. Sur la recherche « visibilité google cabinet dentaire douala », la
          première page du 7 décembre 2026 contenait deux pages de l’annuaire MonDocteur237 et une
          fiche d’un autre annuaire de rendez-vous, à côté des sites de cabinets.
        </p>

        <p>
          La page Douala de MonDocteur237, mise à jour le 5 décembre 2026, affiche pour les
          chirurgiens-dentistes inscrits un tarif de consultation compris entre 1 000 et 15 000 FCFA,
          avec un tarif médian de 10 000 FCFA. Elle propose une page par quartier, dix-huit en tout,
          avec un tarif d’appel : dès 4 500 FCFA à Bonanjo, dès 6 000 FCFA à Bonapriso, dès 10 000
          FCFA à Akwa, Makepe et Bonamoussadi, dès 15 000 FCFA à Bali. Chaque praticien y a un bouton
          de rendez-vous sur WhatsApp, et la liste commence par les partenaires de la plateforme.
        </p>

        <p>
          Le patient de Douala compare donc les tarifs, qu’il les trouve sur votre site ou ailleurs.
          Un cabinet qui ne publie pas le sien ne sort pas de la comparaison ; il y figure avec une
          case vide. L’annuaire, qui n’a jamais soigné une carie, encaisse pourtant la prise de
          rendez-vous.
        </p>

        <figure>
          <table>
            <thead>
              <tr>
                <th>Ce que le patient veut savoir</th>
                <th>Annuaire médical</th>
                <th>Site de cabinet typique</th>
                <th>Ce que le cabinet devrait publier</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Combien coûte la consultation ?</td>
                <td>Affiché sur la carte du praticien</td>
                <td>Souvent absent</td>
                <td>Le tarif, sur le site et la fiche Google</td>
              </tr>
              <tr>
                <td>Est-ce près de chez moi ?</td>
                <td>Une page par quartier</td>
                <td>Une carte intégrée, sans texte</td>
                <td>Le quartier et un repère, en toutes lettres</td>
              </tr>
              <tr>
                <td>Peut-on me recevoir ce soir ou dimanche ?</td>
                <td>Prochain créneau affiché</td>
                <td>Une feuille sur la porte</td>
                <td>Horaires d’urgence et une page urgences</td>
              </tr>
              <tr>
                <td>Comment réserver ?</td>
                <td>Bouton WhatsApp</td>
                <td>Un formulaire qui part on ne sait où</td>
                <td>Un numéro WhatsApp qui répond</td>
              </tr>
            </tbody>
          </table>
        </figure>

        <h2 id="criteres">Ce que Google regarde pour classer un dentiste à Douala</h2>

        <p>
          Google classe les résultats locaux principalement selon trois critères qu’il nomme lui-même :
          la pertinence, la distance et la proéminence. La pertinence mesure si la fiche correspond à
          la recherche, la distance compte l’éloignement entre le cabinet et le patient, et la
          proéminence tient compte notamment du nombre d’avis et des sites qui mentionnent
          l’établissement.
        </p>

        <p>
          Google précise aussi qu’il n’existe aucun moyen d’obtenir une meilleure place dans le
          classement local contre rémunération. Pour un cabinet de Douala, cela laisse trois leviers
          : des informations complètes, qui servent la pertinence ; une adresse exacte, parce que la
          distance ne se négocie pas ; et des avis réguliers, qui construisent la proéminence.
        </p>

        <p>
          La distance a une conséquence pratique. Une recherche faite à Bonamoussadi fera rarement
          sortir un cabinet de Bonanjo, quelle que soit la qualité de son site. Le travail utile
          consiste à être le premier choix évident autour de son adresse, et pour les urgences, là où
          le patient ne trouve personne d’autre ouvert.
        </p>

        <h2 id="fiche">La fiche Google d’un cabinet dentaire : les horaires d’abord</h2>

        <p>
          Sur la fiche Google d’un cabinet dentaire, les horaires sont le champ qui fait gagner ou
          perdre un patient en urgence, avant même les photos ou la description. Google demande des
          horaires complets, y compris des horaires exceptionnels pour les jours fériés, et un cabinet
          marqué « Fermé » le dimanche n’apparaîtra pas comme ouvert à celui qui cherche un dimanche.
        </p>

        <ul>
          <li>
            <strong>La catégorie principale Dentiste.</strong> Les spécialités, comme l’orthodontie,
            vont en catégories secondaires seulement si le cabinet les pratique.
          </li>
          <li>
            <strong>Des horaires vrais.</strong> Le soir, le samedi, le dimanche matin s’ils sont
            assurés, et les horaires exceptionnels de Noël, du 1er janvier ou du 20 mai déclarés à
            l’avance.
          </li>
          <li>
            <strong>Le numéro qui répond.</strong> Si les rendez-vous se prennent sur WhatsApp,
            mettez ce numéro sur la fiche, pas le fixe que personne ne décroche après 18 heures.
          </li>
          <li>
            <strong>L’adresse avec un repère.</strong> À Douala, on indique une pharmacie, un
            carrefour ou une station-service. Écrivez-le dans la fiche et sur le site.
          </li>
          <li>
            <strong>Des photos de la façade.</strong> Le patient qui arrive de nuit doit reconnaître
            l’entrée.
          </li>
        </ul>

        <p>
          Pour les avis, la règle de Google est simple : demander à tous les patients, sans filtrer
          selon leur satisfaction. Un lien vers la fiche envoyé sur WhatsApp après le rendez-vous
          suffit, et répondre aux avis, bons ou mauvais, montre que quelqu’un tient le cabinet.
        </p>

        <h2 id="page-urgences">Une page urgences qui répond à 22 heures</h2>

        <p>
          Un cabinet dentaire de Douala qui reçoit des urgences doit avoir une page « Urgences » sur
          son site, parce que c’est ce format qui occupait les quatre premières places de la recherche
          d’urgence le 7 décembre 2026. Cette page sert le patient affolé autant que Google : elle doit
          se lire en dix secondes sur un téléphone.
        </p>

        <ul>
          <li>
            <strong>Ce qui relève de l’urgence.</strong> Douleur intense, dent cassée, gonflement,
            saignement qui ne s’arrête pas après une extraction.
          </li>
          <li>
            <strong>Le numéro, cliquable, en haut de la page.</strong> Avec WhatsApp si c’est là que
            le cabinet répond.
          </li>
          <li>
            <strong>Les plages réellement assurées.</strong> Le soir, le samedi, le dimanche, les
            jours fériés. Pas « 24 h/24 » si personne ne décroche à 3 heures du matin.
          </li>
          <li>
            <strong>Quoi faire en attendant.</strong> Quelques consignes simples, validées par le
            praticien.
          </li>
          <li>
            <strong>Quand aller directement à l’hôpital.</strong> Une forte fièvre ou un gonflement qui
            gêne la respiration ne se traitent pas en attendant un créneau, et le dire rassure plus
            qu’une promesse.
          </li>
        </ul>

        <p>
          Une page urgences qui annonce une permanence que le cabinet n’assure pas est pire que pas de
          page du tout. Le patient qui appelle dans le vide laisse un avis, et cet avis-là, il le
          laisse toujours.
        </p>

        <h2 id="soins">Une page par soin, avec ses tarifs</h2>

        <p>
          Un cabinet dentaire devrait consacrer une page de son site à chaque soin qu’il pratique,
          avec une fourchette de prix tirée de sa propre grille, parce que le patient cherche un soin
          précis et que l’annuaire ne publie que le tarif de consultation. Une page « Nos soins » qui
          liste douze actes en une ligne chacun ne se classe sur aucun d’eux.
        </p>

        <p>
          Pour chaque soin, quatre éléments suffisent : ce que c’est, en mots simples ; combien de
          séances il faut prévoir ; une fourchette de prix en FCFA ; et ce qui fait varier ce prix. Les
          soins à écrire en premier sont ceux que le cabinet fait le plus souvent et ceux qu’il veut
          développer : détartrage, extraction, soins de carie, prothèse, blanchiment, orthodontie,
          implant.
        </p>

        <p>
          N’écrivez jamais une fourchette que vous n’appliquez pas. Un patient qui a lu « à partir de
          » et qui reçoit un devis trois fois plus élevé ne revient pas. Si un prix dépend vraiment de
          l’examen, dites-le, et donnez le tarif de la consultation qui permet de l’établir.
        </p>

        <p>
          Pour la façon de présenter ces informations sans tomber dans la réclame, et les règles qui
          encadrent la communication des professions de santé au Cameroun, reportez-vous à{' '}
          <a href="/blog/marketing-digital-clinique-cameroun">
            notre guide du marketing digital pour une clinique au Cameroun
          </a>
          . En cas de doute sur une action précise, l’Ordre National des Chirurgiens-Dentistes du
          Cameroun reste l’autorité à consulter.
        </p>

        <h2 id="ia">Ce que ChatGPT a besoin de lire pour recommander un dentiste</h2>

        <p>
          ChatGPT et les autres assistants d’IA recommandent un cabinet dentaire quand ils trouvent, en
          texte, des informations précises et concordantes : les soins, les tarifs, les horaires
          d’urgence, le quartier et le numéro. Un patient qui demande « un dentiste ouvert le dimanche
          à Douala » obtiendra le nom d’un cabinet qui a écrit qu’il est ouvert le dimanche, pas de
          celui qui l’a écrit sur sa porte.
        </p>

        <ul>
          <li>
            <strong>Du texte, pas des affiches.</strong> Les horaires et les tarifs publiés en image
            sur Instagram ne se lisent pas aussi bien qu’une phrase sur le site.
          </li>
          <li>
            <strong>Les mêmes informations partout.</strong> Site, fiche Google, annuaires : le même
            nom, la même adresse, le même tarif de consultation.
          </li>
          <li>
            <strong>Le balisage Dentist.</strong> Schema.org prévoit un type Dentist. Un bloc de
            données structurées avec le nom, l’adresse, le téléphone et les horaires décrit le cabinet
            dans un format que les moteurs lisent directement.
          </li>
          <li>
            <strong>Une page de questions fréquentes.</strong> « Recevez-vous sans rendez-vous ? »,
            « Êtes-vous ouverts le dimanche ? », « Combien coûte la consultation ? » : les vraies
            questions du téléphone, avec des réponses d’une ou deux phrases.
          </li>
        </ul>

        <p>
          Personne ne peut garantir qu’un assistant d’IA citera un cabinet donné. Nos études sur la
          façon dont les assistants présentent les entreprises africaines, dont{' '}
          <a href="/blog/indice-visibilite-ia-opticiens-cameroun-2026">
            l’indice de visibilité IA des opticiens au Cameroun
          </a>
          , sont regroupées sur la page <Link href="/research">AfriShield Research</Link>. Le même
          travail, appliqué à un autre métier de santé de la ville, est détaillé dans{' '}
          <a href="/blog/visibilite-google-opticien-douala">
            notre guide de la visibilité Google pour un opticien à Douala
          </a>
          . Pour les cabinets de la capitale, où les annuaires comparent déjà les tarifs quartier par
          quartier, voyez{' '}
          <a href="/blog/visibilite-google-cabinet-dentaire-yaounde">
            notre guide pour un cabinet dentaire à Yaoundé
          </a>
          .
        </p>

        <h2 id="decider">Avant de vous décider : coûts, options et qui devrait attendre</h2>

        <p>
          Avant de lancer ce travail, un cabinet dentaire de Douala doit savoir que l’essentiel ne
          coûte rien d’autre que du temps : la fiche Google est gratuite, et les pages urgences et
          soins peuvent être écrites par le praticien lui-même. Ce qui coûte, c’est le site, sa
          maintenance et le suivi régulier, si le cabinet les confie à un prestataire.
        </p>

        <p>
          <strong>Les trois options.</strong> Faire soi-même, ce qui suffit à un cabinet qui a un site
          modifiable et une heure par semaine. Compter seulement sur les annuaires, ce qui apporte
          des rendez-vous mais laisse la plateforme fixer l’ordre d’affichage. Ou confier le travail
          à un prestataire, qui doit pouvoir dire exactement ce qu’il fera chaque mois. Les formules
          d’AfriShield sont sur la <Link href="/pricing">page des tarifs</Link> ; nous ne publions
          pas ici de prix que nous n’avons pas fixés.
        </p>

        <p>
          <strong>Qui devrait attendre.</strong> Un cabinet dont l’agenda est déjà plein trois semaines
          à l’avance n’a pas besoin de plus de visibilité, mais d’un deuxième fauteuil. Un cabinet où
          personne ne répond au téléphone après 18 heures ne devrait pas publier d’horaires
          d’urgence. Et un praticien qui n’est pas inscrit au tableau de son Ordre doit régler cette
          question avant toute autre. Nous vendons de la visibilité, et nous venons de conseiller à
          une partie de nos lecteurs de ne pas en acheter ; notre service commercial a été prévenu.
        </p>

        <p>
          <strong>Les risques.</strong> Promettre un résultat médical, publier des avant-après sans
          précaution ou annoncer une permanence fictive expose le cabinet, auprès des patients comme
          de l’Ordre. Trier les patients pour ne demander un avis qu’aux plus satisfaits enfreint les
          règles de Google sur les avis.
        </p>

        <p>
          <strong>Les questions à poser à un prestataire.</strong> Qui écrira les pages de soins, et
          qui validera les informations médicales ? Le cabinet reste-t-il propriétaire de sa fiche
          Google et de son site ? Que se passe-t-il au bout de trois mois si rien ne bouge ? Un
          prestataire qui garantit la première place sur Google promet une chose que Google dit
          lui-même impossible à acheter.
        </p>

        <h2 id="etapes">Dans quel ordre tout faire</h2>

        <p>
          Un cabinet dentaire de Douala commence par sa fiche Google et ses horaires, parce que c’est
          ce qui sert dès le premier soir, puis écrit sa page urgences, puis ses pages de soins. Le
          reste vient ensuite.
        </p>

        <ol>
          {STEPS.map((step) => (
            <li key={step.name}>
              <strong>{step.name}.</strong> {step.text}
            </li>
          ))}
        </ol>

        <p>
          Les trois premières étapes tiennent en une semaine. Pour confier le site, les pages et le
          suivi, notre <Link href="/ai-seo/douala">service de référencement à Douala</Link> couvre ce
          travail. Pour savoir d’abord où en est votre cabinet, la{' '}
          <Link href="/ai-visibility-check">vérification gratuite de visibilité dans l’IA</Link>{' '}
          vous le dit.
        </p>

        <p>
          Le Dr Ebanda a corrigé le dimanche sur sa fiche Google, écrit une page urgences avec son
          numéro WhatsApp, et publié le tarif de sa consultation, le même que sur l’annuaire. La
          feuille est toujours scotchée à la porte. Elle a désormais une version que l’on peut lire
          depuis Makepe.
        </p>
      </PostShell>
    </>
  );
}
