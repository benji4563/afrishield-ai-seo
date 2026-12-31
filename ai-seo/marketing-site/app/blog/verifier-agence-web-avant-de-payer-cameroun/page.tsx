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

const post = getPost('verifier-agence-web-avant-de-payer-cameroun')!;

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
  { id: 'arnaque', label: 'Un message non sollicité est-il forcément une arnaque ?' },
  { id: 'identite', label: 'Qui est vraiment derrière le numéro ?' },
  { id: 'clients', label: 'Les clients cités existent-ils ?' },
  { id: 'proposition', label: 'Que doit contenir la proposition écrite ?' },
  { id: 'payer', label: 'Comment payer sans tout risquer ?' },
  { id: 'acces', label: 'Quels accès ne faut-il jamais donner ?' },
  { id: 'decider', label: 'Avant de vous décider' },
  { id: 'controle', label: 'Dix minutes de contrôle, dans l’ordre' },
];

const FAQ = [
  { q: 'Comment savoir si une agence web est sérieuse au Cameroun ?', a: 'Demandez le nom du responsable et le statut de l’agence, ouvrez les sites de ses clients et appelez-en deux avec des numéros trouvés par vous-même. Exigez une proposition écrite avec des livrables et des dates. Une agence sérieuse accepte ces contrôles avant tout paiement.' },
  { q: 'Peut-on vérifier un numéro RCCM en ligne ?', a: 'On peut contrôler sa structure : pays, ville, année et forme juridique. Pour confirmer qu’il est authentique, demandez l’extrait à l’agence, puis faites-le vérifier par le greffe qui tient le registre. Une information électronique non certifiée ne vaut que comme renseignement.' },
  { q: 'Faut-il payer une agence web avant le début du travail ?', a: 'Un acompte est courant pour démarrer, mais évitez de payer la totalité d’avance. Liez les paiements suivants à des livrables visibles, et gardez le solde pour le moment où vous recevez tous les accès.' },
  { q: 'Une agence peut-elle garantir la première place sur Google ?', a: 'Non. Google écrit que personne ne peut garantir la première position dans ses résultats. Une agence peut s’engager sur un travail, des dates et des mesures, pas sur un rang.' },
  { q: 'Quels accès donner à une agence web ?', a: 'Donnez un accès délégué : administrateur sur la fiche Google, lecture seule sur la Search Console pour un audit. Ne donnez pas votre mot de passe Google. Gardez le nom de domaine au nom de votre entreprise.' },
  { q: 'Que faire si j’ai déjà payé et que l’agence ne répond plus ?', a: 'Rassemblez les messages, les reçus et la proposition, puis envoyez une demande écrite avec une date limite. Reprenez vos accès au domaine et à la fiche Google. Si vous pensez à une fraude, contactez vite votre opérateur Mobile Money et portez plainte.' },
];

const STEPS = [
  { name: 'Cherchez votre entreprise sur Google.', text: 'Le problème annoncé existe-t-il vraiment ?' },
  { name: 'Demandez un nom complet, un site et le statut de l’agence,', text: 'avec son numéro RCCM si elle est immatriculée.' },
  { name: 'Ouvrez le site de l’agence', text: 'et ceux de deux clients cités.' },
  { name: 'Appelez un client', text: 'avec un numéro trouvé par vous.' },
  { name: 'Demandez la proposition écrite :', text: 'livrables, dates, prix, exclusions.' },
  { name: 'Vérifiez les accès :', text: 'domaine, site et fiche Google à votre nom.' },
  { name: 'Payez la première étape seulement,', text: 'contre un reçu.' },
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
      <StructuredData data={howToJsonLd(STEPS, 'Vérifier une agence web avant de la payer')} />

      <PostShell post={post} toc={TOC} faq={FAQ}>
        <ShortAnswer>Pour vérifier une agence web avant de payer au Cameroun, demandez trois preuves : le nom complet du responsable, deux clients que vous choisissez et appelez vous-même, et une proposition écrite avec des dates. Ouvrez les sites qu’elle cite. Payez ensuite par étape, jamais tout d’avance. Une agence sérieuse répond sans se vexer.</ShortAnswer>

        <NextStep href="/case-studies" label="Voir ce que nous avons livré">Nous démarchons aussi sur WhatsApp, alors commencez par nous (page en anglais).</NextStep>

        <EditorialImage src={post.image!.src} alt={post.image!.alt} priority className="my-10" />

        <div className="my-10 border-y border-ink/10 py-8">
          <div className="space-y-5 text-lead text-slate">
<p>Imaginez Clarisse. Elle tient un cabinet dentaire à Bonapriso, à Douala. Un mardi, entre deux patients, son téléphone vibre.</p>

<p>« Bonjour Docteur, votre cabinet est invisible sur Google. »</p>

<p>La photo de profil est un logo. Le message est poli. Il contient même une capture d’écran avec une flèche rouge, ce qui fait toujours sérieux. Clarisse se pose deux questions. Est-ce vrai ? Et qui est cette personne ?</p>

<p>La première se vérifie en trente secondes : elle cherche son cabinet sur Google. La seconde demande dix minutes. Ce sont ces dix minutes que nous détaillons ici.</p>
          </div>
          <p className="mt-6 font-mono text-[11px] uppercase tracking-[0.1em] text-mute">
            Cas illustratif composite — ni un client, ni un témoignage
          </p>
        </div>



<h2 id="arnaque">Un message non sollicité est-il forcément une arnaque ?</h2>

<p>Non, mais il inverse la charge de la preuve : c’est à l’agence de prouver qu’elle est sérieuse, pas à vous de deviner. Google conseille de <a href="https://developers.google.com/search/docs/fundamentals/do-i-need-seo?hl=fr" target="_blank" rel="noopener noreferrer">se méfier des agences qui vous contactent par e-mail sans que vous l’ayez demandé</a>, et compare ces messages aux promesses de « perdre 20 kilos en 15 jours ».</p>

<p>Soyons francs : AfriShield contacte aussi des entreprises qui ne lui ont rien demandé, sur WhatsApp. Le conseil de Google s’applique donc à nous. Nous aurions préféré que Google cite les autres.</p>

<p>Un premier message acceptable donne un nom, une entreprise, un site et une observation que vous pouvez contrôler vous-même. S’il commence par l’urgence, « offre valable ce soir », le reste de l’examen devient inutile.</p>

<h2 id="identite">Qui est vraiment derrière le numéro ?</h2>

<p>Demandez d’abord le nom complet du responsable, sa ville et le site de l’agence. Cherchez ensuite ce nom vous-même : une personne qui assume son travail laisse des traces publiques.</p>

<p>Si l’agence se présente comme une société immatriculée, demandez aussi son numéro RCCM, celui du Registre du commerce et du crédit mobilier. L’<a href="https://faolex.fao.org/docs/pdf/oha195620.pdf" target="_blank" rel="noopener noreferrer">Acte uniforme OHADA sur le droit commercial général</a> oblige toute personne immatriculée à indiquer ce numéro sur ses factures, ses bons de commande et toute sa correspondance (article 59). Le demander n’a donc rien d’impoli.</p>

<p>Un numéro camerounais se lit de gauche à droite. La <a href="https://e-rccm.ohada.org/pdf/Nomenclature-des-Codes-RCCM-OHADA.pdf" target="_blank" rel="noopener noreferrer">nomenclature officielle de l’OHADA</a> donne cet exemple : CM-YDE-01-2015-A10-00001.</p>

<ul>
<li><strong>CM</strong> : le pays, le Cameroun.</li>
<li><strong>YDE</strong> : la ville du registre, ici Yaoundé. Pour Douala, c’est DLA.</li>
<li><strong>2015</strong> : l’année.</li>
<li><strong>A10</strong> : une personne physique commerçante. B12 désigne une SARL, B13 une SARL à associé unique.</li>
</ul>

<p>Une agence qui se présente comme une SARL avec un code A10 a une explication à vous donner. Les numéros plus anciens peuvent s’écrire autrement : un format inattendu est une question à poser, pas une condamnation.</p>

<p>Lire un numéro ne prouve pas qu’il est vrai. Demandez l’extrait, puis faites-le confirmer par le greffe si le montant le justifie. Le même texte précise qu’une information électronique non certifiée ne vaut que comme simple renseignement. Et un RCCM en règle prouve qu’une entreprise existe. Il ne prouve pas qu’elle travaille bien.</p>

<p>Une petite agence ou un indépendant peut aussi être compétent sans être une société. Dans ce cas, demandez-lui clairement son statut, appuyez-vous davantage sur ses clients, et gardez la première dépense petite.</p>

<h2 id="clients">Les clients cités existent-ils ?</h2>

<p>Ouvrez chaque site cité depuis votre téléphone, puis choisissez vous-même deux entreprises à appeler. Prenez leur numéro sur leur site ou leur fiche Google, pas dans le message de l’agence. Google conseille aussi de demander aux anciens clients si le service était de qualité.</p>

<p>Posez-leur trois questions simples :</p>

<ol>
<li>Avez-vous reçu ce qui était prévu, à la date prévue ?</li>
<li>Qui est propriétaire du nom de domaine et de la fiche Google aujourd’hui ?</li>
<li>Referiez-vous le même choix ?</li>
</ol>

<p>La deuxième est la plus utile. Un client content peut découvrir, en vous répondant, qu’il n’a pas ses propres accès. Vous lui aurez rendu service.</p>

<p>Une capture d’écran, elle, ne prouve pas grand-chose. Elle se recadre. Un logo sur une page « ils nous font confiance » aussi.</p>

<h2 id="proposition">Que doit contenir la proposition écrite ?</h2>

<p>Elle doit dire ce qui sera livré, à quelle date, à quel prix, et ce qui n’est pas compris. Si vous ne pouvez pas cocher une ligne à la fin du mois, cette ligne est une intention, pas un livrable.</p>

<figure><table><thead><tr><th>L’agence dit</th><th>Demandez</th><th>Une réponse sérieuse</th></tr></thead><tbody>
<tr><td>« Nous allons booster votre visibilité »</td><td>Que verrai-je de nouveau dans 30 jours ?</td><td>Une liste : telle page, telle correction, telle date</td></tr>
<tr><td>« Première page garantie »</td><td>Garantie par qui ?</td><td>« Personne ne peut le garantir »</td></tr>
<tr><td>« Nous avons beaucoup de clients »</td><td>Lesquels puis-je appeler ?</td><td>Des noms, des sites, des numéros</td></tr>
<tr><td>« Le prix dépend »</td><td>De quoi exactement ?</td><td>Le nombre de pages, les langues, les photos, l’entretien</td></tr>
<tr><td>« Faites-nous confiance »</td><td>Avec plaisir. Et le contrat ?</td><td>Le contrat</td></tr>
</tbody></table><figcaption>Exemples de phrases commerciales, écrits par AfriShield pour ce guide.</figcaption></figure>

<p>Sur la deuxième ligne, Google est net : <a href="https://developers.google.com/search/docs/fundamentals/do-i-need-seo?hl=fr" target="_blank" rel="noopener noreferrer">personne ne peut garantir la première position</a>. Pour comparer plusieurs propositions de référencement, notre guide pour <Link href="/blog/agence-seo-cameroun">choisir une agence SEO au Cameroun</Link> détaille les questions à poser et les prix publiés.</p>

<h2 id="payer">Comment payer sans tout risquer ?</h2>

<p>Liez chaque paiement à une chose que vous pouvez voir : un acompte pour démarrer, une partie quand le site est visible, le solde quand vous avez les accès. La répartition se négocie. Le principe, non.</p>

<ul>
<li><strong>Payez l’entreprise, pas un inconnu.</strong> Le nom affiché par Mobile Money avant la validation doit correspondre à celui de la proposition. S’il est différent, demandez pourquoi avant d’envoyer.</li>
<li><strong>Exigez un reçu</strong> avec le nom de l’entreprise, l’objet et la date.</li>
<li><strong>Pour un service mensuel,</strong> demandez la durée d’engagement et le préavis avant le premier versement.</li>
<li><strong>Ne donnez jamais votre code secret Mobile Money.</strong> Aucun prestataire n’en a besoin pour recevoir de l’argent.</li>
</ul>

<h2 id="acces">Quels accès ne faut-il jamais donner ?</h2>

<p>Ne donnez jamais le mot de passe de votre compte Google, ni la propriété de votre nom de domaine. Ajoutez l’agence comme administratrice de votre fiche Google, avec son propre compte : elle peut travailler, et vous pouvez la retirer.</p>

<p>Le nom de domaine se réserve au nom de votre entreprise, avec une adresse e-mail que vous contrôlez. C’est le terrain sous la maison. Le peintre n’a pas besoin du titre foncier.</p>

<p>Si l’agence propose un simple audit, un accès en lecture seule à la Search Console suffit. C’est aussi ce que recommande Google.</p>

<h2 id="decider">Avant de vous décider</h2>

<p>Le bon choix dépend de ce que vous risquez et de ce dont vous avez vraiment besoin.</p>

<ul>
<li><strong>Vous pouvez attendre</strong> si votre agenda est plein ou si vos clients viennent tous par recommandation. Une agence honnête vous le dira aussi.</li>
<li><strong>Vous pouvez commencer seul.</strong> Google écrit qu’une petite entreprise locale peut faire elle-même une grande partie du travail. <Link href="/blog/creer-sa-fiche-etablissement-google-au-cameroun">Créer sa fiche Google</Link> est un bon premier pas.</li>
<li><strong>Vous hésitez entre deux agences ?</strong> Commandez à l’une une petite tâche payée et datée. Une correction livrée à l’heure vous apprend plus que trois réunions.</li>
<li><strong>Le risque principal</strong> n’est pas toujours l’arnaque. C’est aussi l’agence gentille qui ne livre rien de vérifiable.</li>
</ul>

<p><strong>Le même examen, appliqué à nous.</strong> Deux de nos clients sont nommés sur notre page de réalisations, avec leurs sites : Jackson Eye Clinic à Douala et Niss Optique Médical à Yaoundé. Les deux sites s’ouvraient le 31 décembre 2026. Nos <Link href="/pricing">tarifs sont publics</Link>, au mois, avec trente jours de préavis.</p>

<p>Notre point faible : cette page ne montre pas encore de résultats chiffrés, parce que les sites sont récents et que ces chiffres appartiennent aux clients. Si vous voulez une agence avec des années de courbes à montrer, ce n’est pas encore nous.</p>

<h2 id="controle">Dix minutes de contrôle, dans l’ordre</h2>

<ol>
{STEPS.map((step) => (
<li key={step.name}>
<strong>{step.name}</strong> {step.text}
</li>
))}
</ol>

<p>Si l’agence disparaît à l’étape deux, vous avez économisé les cinq autres. Clarisse, elle, a au moins appris une chose gratuite : sa fiche Google affichait encore son ancien numéro. La flèche rouge avait raison.</p>
      </PostShell>
    </>
  );
}
