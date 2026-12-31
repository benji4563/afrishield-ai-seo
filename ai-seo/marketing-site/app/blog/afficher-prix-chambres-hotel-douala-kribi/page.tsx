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

const post = getPost('afficher-prix-chambres-hotel-douala-kribi')!;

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
  { id: 'recherche', label: 'Les voyageurs cherchent-ils vraiment « hôtel douala prix » ?' },
  { id: 'loi', label: 'Que dit la loi au Cameroun ?' },
  { id: 'formule', label: 'Prix fixe, « à partir de » ou rien ?' },
  { id: 'ou', label: 'Où afficher le prix : Google, site, WhatsApp ?' },
  { id: 'booking', label: 'Et si Booking affiche un autre prix ?' },
  { id: 'meuble', label: 'Chambre meublée à 5 000 F ou hôtel ?' },
  { id: 'decider', label: 'Avant de vous décider' },
  { id: 'etapes', label: 'Par quoi commencer cette semaine' },
];

const FAQ = [
  {
    q: 'Un hôtel au Cameroun est-il obligé d’afficher ses prix ?',
    a: 'Oui, envers ses clients. L’article 22 de la loi n° 2016/006 du 18 avril 2016 demande aux exploitants d’établissements de tourisme d’assurer à leurs clients la publicité des prix de leurs prestations, et précise que les prix affichés comprennent toutes les taxes. Cet article ne cite ni le site web ni Google. Pour un cas précis, interrogez l’administration du tourisme ou un juriste.',
  },
  {
    q: 'Où un hôtel doit-il afficher ses tarifs ?',
    a: 'À la réception, puis sur la page « chambres et tarifs » de son site et dans sa réponse WhatsApp, avec le même prix partout. Sur Google, le prix d’une chambre s’affiche quand l’hôtel partage ses tarifs par un partenaire de connectivité, par exemple un moteur de réservation ou un channel manager.',
  },
  {
    q: 'Vaut-il mieux un prix fixe ou un prix « à partir de » ?',
    a: 'Un prix fixe par type de chambre convient à un hôtel dont les tarifs bougent peu. « À partir de » convient à un hôtel qui a des saisons, à condition d’indiquer la chambre concernée, la période et ce qui est compris. Dans les deux cas, le client doit pouvoir réellement obtenir le prix annoncé.',
  },
  {
    q: 'Que faire si Booking affiche un prix différent du mien ?',
    a: 'Comparez d’abord la même chambre, les mêmes dates, le même nombre de personnes, les taxes et le petit-déjeuner. Corrigez ensuite le tarif dans l’extranet s’il est ancien. Avant de publier un prix direct plus bas, relisez votre contrat : la fin des clauses de parité annoncée par la Commission européenne concerne l’Espace économique européen, dont le Cameroun ne fait pas partie.',
  },
  {
    q: 'Combien coûte une nuit d’hôtel à Douala ?',
    a: 'Le 21 décembre 2026, une annonce de Booking.com sur Google montrait 20 hébergements de Douala, de 13 600 à 176 808 FCFA. Le prix dépend de la catégorie, du quartier, des dates et de ce qui est compris. C’est un relevé d’un jour, pas une moyenne du marché.',
  },
  {
    q: 'Montrer son prix fait-il fuir les clients ?',
    a: 'Il écarte surtout ceux dont le budget ne correspond pas, et qui auraient posé la question avant de renoncer. Nous n’avons pas de chiffre fiable pour les hôtels camerounais. Le plus sûr est de tester pendant un mois : comptez les demandes de prix, les réservations et les refus, avant et après.',
  },
];

const STEPS = [
  {
    name: 'Écrire la grille',
    text: 'Une ligne par type de chambre : prix en FCFA toutes taxes comprises, nombre de personnes, ce qui est compris, période de validité.',
  },
  {
    name: 'La faire relire par la réception',
    text: 'Le prix écrit doit être celui que la réception applique ce soir. Si deux employés donnent deux prix, réglez cela avant de publier.',
  },
  {
    name: 'Publier la page « chambres et tarifs »',
    text: 'En texte, pas seulement en image, avec la date de mise à jour et le numéro WhatsApp.',
  },
  {
    name: 'Préparer la réponse WhatsApp',
    text: 'Un message court avec les prix, ce qui est compris et le lien vers la page, prêt à envoyer à toute heure.',
  },
  {
    name: 'Vérifier les plateformes',
    text: 'Comparer la même chambre et les mêmes dates sur chaque plateforme, puis corriger les tarifs anciens.',
  },
  {
    name: 'Fixer un jour de contrôle',
    text: 'Le premier lundi du mois, et avant chaque période de forte demande, une personne nommée relit tous les prix publiés.',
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
        data={howToJsonLd(STEPS, 'Publier les prix des chambres d’un hôtel à Douala ou Kribi')}
      />

      <PostShell post={post} toc={TOC} faq={FAQ}>
        <ShortAnswer>
          Oui. Au Cameroun, l’article 22 de la loi n° 2016/006 du 18 avril 2016 demande déjà aux
          hôtels d’assurer à leurs clients la <strong>publicité de leurs prix</strong>, taxes
          comprises. À Douala comme à Kribi, publiez donc en ligne un prix en FCFA{' '}
          <strong>par type de chambre</strong>, avec sa période de validité et ce qu’il comprend.
        </ShortAnswer>

        <NextStep href="/score#src=blog" label="Faire le test gratuit en 60 secondes">
          Vos clients trouvent-ils vos prix et votre numéro sans vous appeler ? Pour un hôtel,
          choisissez « Autre commerce ».
        </NextStep>

        <EditorialImage src={post.image!.src} alt={post.image!.alt} priority className="my-10" />

        <div className="my-10 border-y border-ink/10 py-8">
          <div className="space-y-5 text-lead text-slate">
            <p>
              Imaginez un hôtel de vingt chambres à Kribi. Il est 22 h 10. Un client de Douala
              écrit sur WhatsApp : « Bonsoir, c’est combien la nuit ? » Le réceptionniste sert
              des clients au bar. La gérante, Mme Ngo, dort.
            </p>
            <p>
              À 7 h 30, elle répond : « Bonjour, cela dépend de la chambre. » C’est exact. Le
              client a réservé ailleurs à 22 h 25, dans un hôtel dont il a pu lire le prix.
            </p>
            <p>
              Sa grille de tarifs existe pourtant. Elle est plastifiée, très bien tenue, et rangée
              dans le tiroir de la réception.
            </p>
          </div>
          <p className="mt-6 font-mono text-[11px] uppercase tracking-[0.1em] text-mute">
            Cas illustratif composite — ni un client, ni un témoignage
          </p>
        </div>

        <h2 id="recherche">Les voyageurs cherchent-ils vraiment « hôtel douala prix » ?</h2>

        <p>
          Oui : « hotel douala prix » compte environ 30 recherches par mois sur Google au Cameroun,
          et « hôtel douala » environ 210, selon une mesure Serpstat du 16 décembre 2026. Pour
          Kribi, nous n’avons pas de volume mesuré, et nous préférons l’écrire plutôt que d’en
          inventer un.
        </p>

        <p>
          Trente recherches, c’est peu. Mais ces personnes ont déjà choisi la ville et demandent le
          prix : elles sont proches de réserver. Google propose aussi des recherches plus précises,
          comme « hôtel lagon kribi prix des chambres » ou « onomo hotel douala prix chambre ».
          Le voyageur connaît parfois déjà l’hôtel. Il ne lui manque que le chiffre.
        </p>

        <p>
          Qui lui répond ? Le 21 décembre 2026, les huit premiers résultats web que nous avons lus
          pour « hôtel douala prix » étaient des plateformes et des comparateurs : Expedia,
          Tripadvisor, Hotels.com, Wego et d’autres. Aucun site d’hôtel. Le 16 décembre, la même
          recherche pour Kribi donnait sept plateformes et une publication Facebook qui annonçait
          une chambre à 12 000 FCFA. Même Facebook avait donné un prix.
        </p>

        <h2 id="loi">Que dit la loi au Cameroun sur le prix des chambres ?</h2>

        <p>
          La loi n° 2016/006 du 18 avril 2016 sur l’activité touristique et de loisirs demande aux
          exploitants d’établissements de tourisme d’assurer à leurs clients la publicité des prix
          de leurs prestations. C’est l’article 22, qui ajoute que les prix affichés comprennent
          toutes les taxes.
        </p>

        <p>
          L’article 7 de la même loi cite les hôtels, les appartements meublés et les motels parmi
          ces établissements. L’article 47 renvoie les infractions sur les prix à la législation sur
          les prix. Vous pouvez lire le texte sur{' '}
          <a
            href="https://lex.cameroun.cc/fr/cm/loi-n-2016-006-du-18-avr-2016"
            target="_blank"
            rel="noopener noreferrer"
          >
            Lex Cameroun
          </a>
          , qui précise que sa transcription n’a pas encore été relue.
        </p>

        <p>
          Deux limites. L’article 22 ne parle ni de site web ni de Google : il ne dit pas que votre
          prix doit être en ligne. Et nous sommes une agence de visibilité, pas un cabinet
          d’avocats, ce dont les avocats se réjouissent autant que nous. Pour les détails,
          interrogez l’administration du tourisme de votre région. Retenez l’essentiel : si le
          client a droit au prix à la réception, il n’y a pas grand-chose à protéger en le cachant
          sur votre site.
        </p>

        <h2 id="formule">Prix fixe, « à partir de » ou rien du tout ?</h2>

        <p>
          Un prix fixe par type de chambre est la formule la plus claire ; « à partir de » convient
          si vos prix changent selon la saison ; ne rien afficher est la formule la moins utile au
          client. Le choix dépend surtout de la régularité de vos tarifs.
        </p>

        <figure>
          <table>
            <thead>
              <tr>
                <th>Formule</th>
                <th>Pour qui</th>
                <th>Ce qu’il faut écrire</th>
                <th>Le risque</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Prix fixe</td>
                <td>Tarifs stables toute l’année</td>
                <td>Chambre, prix, taxes, ce qui est compris</td>
                <td>Oublier de le mettre à jour</td>
              </tr>
              <tr>
                <td>Deux prix, semaine et week-end</td>
                <td>Hôtel de plage ou d’affaires, demande inégale</td>
                <td>Les jours exacts de chaque prix</td>
                <td>Un vendredi soir mal défini</td>
              </tr>
              <tr>
                <td>« À partir de »</td>
                <td>Plusieurs saisons ou catégories</td>
                <td>La chambre concernée et la période</td>
                <td>Un prix d’appel que personne n’obtient</td>
              </tr>
              <tr>
                <td>« Prix sur demande »</td>
                <td>Groupes, mariages, longs séjours</td>
                <td>Le délai de réponse et le numéro</td>
                <td>Le client n’attend pas</td>
              </tr>
            </tbody>
          </table>
          <figcaption>
            Synthèse AfriShield. Les formules peuvent se combiner : prix fixe pour les chambres, sur
            demande pour les groupes.
          </figcaption>
        </figure>

        <p>
          Une ligne complète tient en une phrase. Par exemple : « Chambre standard, 2 personnes :
          [votre prix] FCFA la nuit, taxes et petit-déjeuner compris, valable jusqu’au 31 mars
          2027. » À Kribi, ajoutez vos week-ends et vos jours fériés s’ils coûtent plus cher. Le
          client accepte plus facilement un supplément annoncé qu’un supplément découvert devant le
          comptoir, valise à la main.
        </p>

        <h2 id="ou">Où afficher le prix : fiche Google, site ou WhatsApp ?</h2>

        <p>
          Commencez par votre site et votre réponse WhatsApp, que vous contrôlez vous-même ; le prix
          sur Google vient ensuite, car il passe par un prestataire technique. Les trois doivent
          donner le même chiffre.
        </p>

        <ul>
          <li>
            <strong>Votre site.</strong> Une page « Chambres et tarifs », avec les prix écrits en
            texte. Une photo de la grille ne suffit pas : un moteur de recherche ou un assistant
            d’IA lit plus sûrement du texte qu’une image prise de travers. Pas encore de site ? Voyez{' '}
            <Link href="/blog/hotel-avis-google-sans-site-web">
              ce que perd un hôtel bien noté mais sans site
            </Link>
            .
          </li>
          <li>
            <strong>WhatsApp.</strong> Un message prêt à envoyer, avec les prix et le lien vers la
            page. La personne de garde n’a plus à réveiller Mme Ngo.
          </li>
          <li>
            <strong>Google.</strong> Une fiche complète apparaît sur Maps et dans la recherche, mais
            sans prix, indique{' '}
            <a
              href="https://support.google.com/hotelprices/answer/11946931"
              target="_blank"
              rel="noopener noreferrer"
            >
              l’aide de Google pour les hôteliers
            </a>
            . Pour afficher vos prix, vous les partagez par un partenaire de connectivité : moteur
            de réservation, channel manager ou logiciel hôtelier relié à Google.
          </li>
        </ul>

        <p>
          Une fois ce partenaire en place, les{' '}
          <a
            href="https://support.google.com/hotelprices/answer/10472393?hl=fr"
            target="_blank"
            rel="noopener noreferrer"
          >
            liens de réservation gratuits
          </a>{' '}
          ne coûtent rien au clic, et Google tient compte de la précision passée de vos prix pour les
          classer. Si votre fiche n’existe pas encore, suivez d’abord{' '}
          <Link href="/blog/creer-sa-fiche-etablissement-google-au-cameroun">
            notre guide pour créer sa fiche Google au Cameroun
          </Link>
          .
        </p>

        <h2 id="booking">Et si Booking affiche un autre prix que le mien ?</h2>

        <p>
          Comparez d’abord la même chambre, aux mêmes dates, pour le même nombre de personnes, avec
          les taxes et le petit-déjeuner : l’écart vient parfois de là. S’il reste une différence,
          corrigez le tarif ancien dans l’extranet, ou sur votre site.
        </p>

        <p>
          Le client, lui, voit les deux. Le 21 décembre 2026, un même hôtel de Douala apparaissait
          deux fois sur la même page de Google : 52 380 FCFA dans une annonce, 40 932 FCFA dans le
          module hôtels pour la nuit du 26 décembre. L’annonce ne précisait pas ses dates, donc les
          deux prix étaient peut-être justes. Le voyageur, lui, se demande simplement lequel vous
          allez lui réclamer.
        </p>

        <p>
          Puis-je afficher moins cher chez moi ? Relisez votre contrat avant de le faire. La
          Commission européenne indique que{' '}
          <a
            href="https://digital-markets-act.ec.europa.eu/factsheet-how-dma-ensures-businesses-using-bookingcom-are-free-set-their-prices-and-bookingcom-2026-09-28_en"
            target="_blank"
            rel="noopener noreferrer"
          >
            Booking.com a retiré ses clauses de parité
          </a>{' '}
          dans l’Espace économique européen en juillet 2024. Le Cameroun n’en fait pas partie, et
          nous n’avons pas trouvé de règle publique équivalente pour lui. En cas de doute, gardez le
          même prix et ajoutez un avantage : arrivée plus souple, petit-déjeuner, navette. Vérifiez
          que votre contrat le permet aussi. Pour la commission elle-même, voyez{' '}
          <Link href="/blog/how-to-reduce-ota-commission">
            notre guide pour réduire la commission des plateformes
          </Link>
          , en anglais.
        </p>

        <h2 id="meuble">Chambre meublée à 5 000 F ou hôtel : comment montrer la différence ?</h2>

        <p>
          Montrez ce que votre prix comprend, ligne par ligne, au lieu d’essayer d’égaler le prix
          d’un meublé. « Chambre meublée 5000 Douala » fait partie des recherches que Google
          associait à « hôtel douala réservation » le 16 décembre 2026 : ce voyageur compare déjà.
        </p>

        <p>
          Sur la page de résultats, rien ne l’aide à comprendre l’écart. L’annonce relevée le
          21 décembre alignait 20 hébergements, d’un meublé à 13 600 FCFA à un cinq étoiles à
          176 808 FCFA, avec une photo, une note et un prix. À vous d’écrire le reste, si c’est vrai
          chez vous :
        </p>

        <ul>
          <li>réception ouverte la nuit, avec l’heure limite d’arrivée ;</li>
          <li>groupe électrogène et réserve d’eau, et ce qu’ils alimentent vraiment ;</li>
          <li>ménage, linge et petit-déjeuner, compris ou non ;</li>
          <li>parking et gardien ;</li>
          <li>facture au nom de l’entreprise.</li>
        </ul>

        <p>
          Ne critiquez pas les meublés : pour un long séjour avec cuisine, ils sont parfois le bon
          choix. Et pour celui qui cherche 5 000 FCFA, un hôtel à 30 000 FCFA n’a pas perdu un
          client. Il a gagné un quart d’heure de conversation.
        </p>

        <h2 id="decider">Avant de vous décider : coûts, options et qui devrait attendre</h2>

        <p>
          Afficher ses prix demande surtout de la discipline : écrire la grille, l’appliquer et la
          tenir à jour. La dépense dépend de ce que vous avez déjà : un site modifiable, un moteur de
          réservation, une personne disponible chaque mois.
        </p>

        <p>
          <strong>Les options.</strong> Le minimum est une grille à la réception et un message
          WhatsApp. L’étape suivante est une page de tarifs sur votre site. La plus complète ajoute un
          moteur de réservation relié à Google, utile si vous pouvez tenir vos disponibilités à
          jour. Demandez un devis écrit : le coût varie avec le nombre de chambres, l’abonnement et
          la commission éventuelle.
        </p>

        <p>
          <strong>Qui devrait attendre.</strong> Un hôtel dont le prix change selon la personne qui
          répond doit d’abord fixer sa grille. Un hôtel en travaux attend de connaître ses nouvelles
          chambres. Et si vos chambres sont déjà vendues par contrats d’entreprise, un moteur de
          réservation n’est pas votre première dépense, même si une agence comme la nôtre serait
          ravie d’en parler.
        </p>

        <p>
          <strong>Les risques.</strong> Un prix ancien laissé en ligne crée une dispute à l’arrivée,
          puis peut-être un avis. Un concurrent verra aussi vos tarifs ; il pouvait déjà les
          demander par téléphone.
        </p>

        <p>
          <strong>Les questions à poser à un prestataire.</strong> Puis-je changer un prix moi-même,
          depuis mon téléphone ? Votre outil est-il relié à Google ? Prenez-vous une commission, un
          abonnement, ou les deux ? Le site et les données restent-ils à moi si j’arrête ?
        </p>

        <h2 id="etapes">Par quoi commencer cette semaine</h2>

        <p>
          Commencez par écrire une seule grille de prix, toutes taxes comprises, que toute l’équipe
          applique ; publiez-la ensuite. Voici l’ordre que nous conseillons.
        </p>

        <ol>
          {STEPS.map((step) => (
            <li key={step.name}>
              <strong>{step.name}.</strong> {step.text}
            </li>
          ))}
        </ol>

        <p>
          Le prix n’est qu’une des informations que Google et les assistants d’IA cherchent sur un
          hôtel. Pour les autres, comme l’accès, les salles et les conditions, lisez{' '}
          <Link href="/blog/visibilite-google-ia-hotel-yaounde">
            notre guide de la visibilité d’un hôtel à Yaoundé
          </Link>
          .
        </p>

        <p>
          Si vous préférez confier la page de tarifs et la fiche Google, voyez notre{' '}
          <Link href="/ai-seo/douala">service de référencement à Douala</Link>, ce que nous faisons{' '}
          <Link href="/for-lodges-hotels">pour les hôtels et lodges</Link>, et{' '}
          <Link href="/pricing">nos tarifs</Link>. Ils sont affichés. Après un article pareil, le
          contraire aurait été difficile à défendre.
        </p>

        <p>
          Quant à la grille plastifiée de Mme Ngo, elle peut rester dans son tiroir. Il suffit que
          son contenu, lui, en sorte.
        </p>
      </PostShell>
    </>
  );
}
