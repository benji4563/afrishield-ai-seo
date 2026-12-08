/**
 * Visibility score ("Score de visibilité"): questions, points, segments and
 * all on-screen text, in French and English. Used by /score (FR) and
 * /visibility-score (EN) through components/score/ScoreQuiz.tsx.
 *
 * Source of the wording and points: Afrishield Business Operations/04 Marketing/
 * strategy-2027/01-december-engine.md (section A2, approved by Ben before any
 * push). Points follow the approved plan exactly: 100 points, 5 dimensions.
 *
 * It is a self-assessment. The result page says so and offers our real,
 * dated test as the next step. Nothing here claims an audit.
 */

export type Lang = 'fr' | 'en';

export type BusinessKind = 'food' | 'beauty' | 'other';

export type Dimension = 'google' | 'ai' | 'reputation' | 'website' | 'response';

export type Choice = { value: string; points: number; label: Record<Lang, string> };

export type Question = {
  id: string;
  dimension: Dimension;
  max: number;
  /** Question text by business kind; `{city}` and `{type}` are filled in. */
  text: Record<Lang, Record<BusinessKind, string>>;
  help?: Record<Lang, string>;
  choices: Choice[];
  /** The fix shown when the answer scored below max. */
  fix: Record<Lang, Record<BusinessKind, string>>;
};

export const CAMPAIGN = 'dec-2026';

export const BUSINESS_TYPES: { value: string; kind: BusinessKind; label: Record<Lang, string>; search: Record<Lang, string> }[] = [
  { value: 'restaurant', kind: 'food', label: { fr: 'Restaurant', en: 'Restaurant' }, search: { fr: 'restaurant', en: 'restaurant' } },
  { value: 'lounge', kind: 'food', label: { fr: 'Café, lounge, snack-bar', en: 'Café, lounge, snack bar' }, search: { fr: 'lounge', en: 'lounge' } },
  { value: 'traiteur', kind: 'food', label: { fr: 'Traiteur, pâtisserie', en: 'Caterer, pastry shop' }, search: { fr: 'traiteur', en: 'caterer' } },
  { value: 'coiffure', kind: 'beauty', label: { fr: 'Salon de coiffure, tresses', en: 'Hair salon, braiding' }, search: { fr: 'salon de coiffure', en: 'hair salon' } },
  { value: 'institut', kind: 'beauty', label: { fr: 'Institut de beauté, spa, massage', en: 'Beauty salon, spa, massage' }, search: { fr: 'institut de beauté', en: 'beauty salon' } },
  { value: 'ongles', kind: 'beauty', label: { fr: 'Onglerie, maquillage', en: 'Nails, make-up' }, search: { fr: 'onglerie', en: 'nail salon' } },
  { value: 'barbier', kind: 'beauty', label: { fr: 'Barbier', en: 'Barber' }, search: { fr: 'barbier', en: 'barber' } },
  { value: 'autre', kind: 'other', label: { fr: 'Autre commerce', en: 'Other business' }, search: { fr: 'commerce', en: 'business' } },
];

export const CITIES = ['Douala', 'Yaoundé', 'Buea', 'Limbé', 'Bamenda', 'Kribi', 'Bafoussam'];

const YES_NO_DK = (yes: number): Choice[] => [
  { value: 'yes', points: yes, label: { fr: 'Oui', en: 'Yes' } },
  { value: 'no', points: 0, label: { fr: 'Non', en: 'No' } },
  { value: 'dk', points: 0, label: { fr: 'Je ne sais pas', en: 'I don’t know' } },
];

export const QUESTIONS: Question[] = [
  {
    id: 'q2_listing',
    dimension: 'google',
    max: 15,
    text: {
      fr: {
        food: 'Votre fiche Google (Maps) est-elle à votre nom, et pouvez-vous la modifier vous-même ?',
        beauty: 'Votre fiche Google (Maps) est-elle à votre nom, et pouvez-vous la modifier vous-même ?',
        other: 'Votre fiche Google (Maps) est-elle à votre nom, et pouvez-vous la modifier vous-même ?',
      },
      en: {
        food: 'Is your Google (Maps) listing in your name, and can you edit it yourself?',
        beauty: 'Is your Google (Maps) listing in your name, and can you edit it yourself?',
        other: 'Is your Google (Maps) listing in your name, and can you edit it yourself?',
      },
    },
    help: {
      fr: 'Si un ancien employé ou un inconnu l’a créée, la réponse est non.',
      en: 'If a former employee or a stranger created it, the answer is no.',
    },
    choices: YES_NO_DK(15),
    fix: {
      fr: {
        food: 'Récupérez votre fiche Google. Sans elle, vous ne pouvez ni corriger vos horaires ni répondre aux avis.',
        beauty: 'Récupérez votre fiche Google. Sans elle, vous ne pouvez ni corriger vos horaires ni répondre aux avis.',
        other: 'Récupérez votre fiche Google. Sans elle, vous ne pouvez ni corriger vos horaires ni répondre aux avis.',
      },
      en: {
        food: 'Claim your Google listing. Without it you cannot fix your hours or reply to reviews.',
        beauty: 'Claim your Google listing. Without it you cannot fix your hours or reply to reviews.',
        other: 'Claim your Google listing. Without it you cannot fix your hours or reply to reviews.',
      },
    },
  },
  {
    id: 'q3_photos_hours',
    dimension: 'google',
    max: 10,
    text: {
      fr: {
        food: 'Sur Google, vos photos (plats, salle) et vos horaires sont-ils à jour, fêtes comprises ?',
        beauty: 'Sur Google, vos photos (réalisations, salon) et vos horaires sont-ils à jour, fêtes comprises ?',
        other: 'Sur Google, vos photos et vos horaires sont-ils à jour, fêtes comprises ?',
      },
      en: {
        food: 'On Google, are your photos (dishes, dining room) and opening hours up to date, holidays included?',
        beauty: 'On Google, are your photos (your work, the salon) and opening hours up to date, holidays included?',
        other: 'On Google, are your photos and opening hours up to date, holidays included?',
      },
    },
    choices: YES_NO_DK(10),
    fix: {
      fr: {
        food: 'Mettez vos horaires du 24 et du 31 sur Google, et 5 photos récentes de vos plats. Un client qui arrive devant une porte fermée ne revient pas.',
        beauty: 'Mettez vos horaires des fêtes sur Google, et 5 photos récentes de vos réalisations. Une cliente choisit sur les photos.',
        other: 'Mettez vos horaires des fêtes sur Google, et 5 photos récentes.',
      },
      en: {
        food: 'Put your 24 and 31 December hours on Google, plus 5 recent photos of your dishes. A customer who finds the door shut does not come back.',
        beauty: 'Put your holiday hours on Google, plus 5 recent photos of your work. Clients choose from the photos.',
        other: 'Put your holiday hours on Google, plus 5 recent photos.',
      },
    },
  },
  {
    id: 'q4_ai',
    dimension: 'ai',
    max: 20,
    text: {
      fr: {
        food: 'Demandez à Google ou à ChatGPT « meilleur {type} à {city} ». Votre nom sort-il ?',
        beauty: 'Demandez à Google ou à ChatGPT « meilleur {type} à {city} ». Votre nom sort-il ?',
        other: 'Demandez à Google ou à ChatGPT « meilleur {type} à {city} ». Votre nom sort-il ?',
      },
      en: {
        food: 'Ask Google or ChatGPT “best {type} in {city}”. Does your name come up?',
        beauty: 'Ask Google or ChatGPT “best {type} in {city}”. Does your name come up?',
        other: 'Ask Google or ChatGPT “best {type} in {city}”. Does your name come up?',
      },
    },
    help: {
      fr: 'Vous n’avez pas vérifié ? Répondez « je ne sais pas ». Nous pouvons faire le vrai test pour vous.',
      en: 'Not checked? Answer “I don’t know”. We can run the real test for you.',
    },
    choices: YES_NO_DK(20),
    fix: {
      fr: {
        food: 'Faites le vrai test : nous posons la question depuis {city} et vous envoyons la capture, avec les noms cités à votre place.',
        beauty: 'Faites le vrai test : nous posons la question depuis {city} et vous envoyons la capture, avec les noms cités à votre place.',
        other: 'Faites le vrai test : nous posons la question depuis {city} et vous envoyons la capture, avec les noms cités à votre place.',
      },
      en: {
        food: 'Get the real test: we ask the question from {city} and send you the screenshot, with the names given instead of yours.',
        beauty: 'Get the real test: we ask the question from {city} and send you the screenshot, with the names given instead of yours.',
        other: 'Get the real test: we ask the question from {city} and send you the screenshot, with the names given instead of yours.',
      },
    },
  },
  {
    id: 'q5_reviews',
    dimension: 'reputation',
    max: 15,
    text: {
      fr: {
        food: 'Combien d’avis avez-vous sur Google ?',
        beauty: 'Combien d’avis avez-vous sur Google ?',
        other: 'Combien d’avis avez-vous sur Google ?',
      },
      en: {
        food: 'How many Google reviews do you have?',
        beauty: 'How many Google reviews do you have?',
        other: 'How many Google reviews do you have?',
      },
    },
    choices: [
      { value: '20plus', points: 15, label: { fr: '20 ou plus', en: '20 or more' } },
      { value: '10to19', points: 8, label: { fr: 'Entre 10 et 19', en: '10 to 19' } },
      { value: 'under10', points: 0, label: { fr: 'Moins de 10, ou je ne sais pas', en: 'Under 10, or I don’t know' } },
    ],
    fix: {
      fr: {
        food: 'Demandez un avis à chaque client, avec une carte QR sur la table. À tous les clients, pas seulement aux contents : c’est la règle de Google. Et répondez aux avis, même aux mauvais.',
        beauty: 'Demandez un avis à chaque cliente après la prestation, avec une carte QR à l’accueil. À toutes, pas seulement aux contentes : c’est la règle de Google. Et répondez aux avis.',
        other: 'Demandez un avis à chaque client, avec une carte QR. À tous, pas seulement aux contents : c’est la règle de Google. Et répondez aux avis.',
      },
      en: {
        food: 'Ask every customer for a review, with a QR card on the table. Every customer, not only the happy ones: that is Google’s rule. And reply to reviews, bad ones included.',
        beauty: 'Ask every client for a review after the appointment, with a QR card at the desk. Every client, not only the happy ones: that is Google’s rule. And reply to reviews.',
        other: 'Ask every customer for a review, with a QR card. Every customer, not only the happy ones: that is Google’s rule. And reply to reviews.',
      },
    },
  },
  {
    id: 'q6_website',
    dimension: 'website',
    max: 15,
    text: {
      fr: {
        food: 'Avez-vous votre propre site internet (pas seulement Facebook ou Instagram) ?',
        beauty: 'Avez-vous votre propre site internet (pas seulement Facebook ou Instagram) ?',
        other: 'Avez-vous votre propre site internet (pas seulement Facebook ou Instagram) ?',
      },
      en: {
        food: 'Do you have your own website (not just Facebook or Instagram)?',
        beauty: 'Do you have your own website (not just Facebook or Instagram)?',
        other: 'Do you have your own website (not just Facebook or Instagram)?',
      },
    },
    choices: [
      { value: 'own', points: 15, label: { fr: 'Oui, notre propre site', en: 'Yes, our own site' } },
      { value: 'social', points: 0, label: { fr: 'Seulement Facebook / Instagram / TikTok', en: 'Only Facebook / Instagram / TikTok' } },
      { value: 'none', points: 0, label: { fr: 'Non', en: 'No' } },
    ],
    fix: {
      fr: {
        food: 'Un site simple, lié à votre fiche Google : menu, prix, horaires, bouton WhatsApp. C’est ce que Google et les IA savent lire.',
        beauty: 'Un site simple, lié à votre fiche Google : prestations, tarifs, photos, bouton WhatsApp. C’est ce que Google et les IA savent lire.',
        other: 'Un site simple, lié à votre fiche Google : services, prix, horaires, bouton WhatsApp. C’est ce que Google et les IA savent lire.',
      },
      en: {
        food: 'A simple site linked to your Google listing: menu, prices, hours, WhatsApp button. That is what Google and AI assistants can read.',
        beauty: 'A simple site linked to your Google listing: services, prices, photos, WhatsApp button. That is what Google and AI assistants can read.',
        other: 'A simple site linked to your Google listing: services, prices, hours, WhatsApp button. That is what Google and AI assistants can read.',
      },
    },
  },
  {
    id: 'q7_menu_prices',
    dimension: 'website',
    max: 10,
    text: {
      fr: {
        food: 'Un client peut-il voir votre menu et vos prix en ligne avant de venir ?',
        beauty: 'Une cliente peut-elle voir vos prestations et vos tarifs en ligne avant de venir ?',
        other: 'Un client peut-il voir vos services et vos prix en ligne avant de venir ?',
      },
      en: {
        food: 'Can a customer see your menu and prices online before coming?',
        beauty: 'Can a client see your services and prices online before coming?',
        other: 'Can a customer see your services and prices online before coming?',
      },
    },
    choices: [
      { value: 'yes', points: 10, label: { fr: 'Oui, à jour', en: 'Yes, up to date' } },
      { value: 'old', points: 0, label: { fr: 'Oui, mais pas à jour', en: 'Yes, but out of date' } },
      { value: 'no', points: 0, label: { fr: 'Non', en: 'No' } },
    ],
    fix: {
      fr: {
        food: 'Mettez le menu du réveillon et vos prix en ligne. Le client veut savoir combien il va payer avant de se déplacer.',
        beauty: 'Mettez vos prestations et vos tarifs en ligne. « C’est combien les tresses ? » est l’une des questions qu’on vous pose le plus sur WhatsApp.',
        other: 'Mettez vos services et vos prix en ligne. Le client veut savoir avant de se déplacer.',
      },
      en: {
        food: 'Put your New Year’s Eve menu and your prices online. Customers want to know what they will pay before they travel.',
        beauty: 'Put your services and prices online. “How much for braids?” is the question you get most on WhatsApp.',
        other: 'Put your services and prices online. Customers want to know before they travel.',
      },
    },
  },
  {
    id: 'q8_whatsapp',
    dimension: 'response',
    max: 15,
    text: {
      fr: {
        food: 'Pendant le service, en combien de temps répondez-vous à un message WhatsApp ?',
        beauty: 'Pendant que vous êtes avec une cliente, en combien de temps répondez-vous à un message WhatsApp ?',
        other: 'Pendant vos heures d’ouverture, en combien de temps répondez-vous à un message WhatsApp ?',
      },
      en: {
        food: 'During service, how fast do you answer a WhatsApp message?',
        beauty: 'While you are with a client, how fast do you answer a WhatsApp message?',
        other: 'During opening hours, how fast do you answer a WhatsApp message?',
      },
    },
    choices: [
      { value: 'under1h', points: 15, label: { fr: 'En moins d’une heure', en: 'Within an hour' } },
      { value: 'sameday', points: 7, label: { fr: 'Dans la journée', en: 'The same day' } },
      { value: 'later', points: 0, label: { fr: 'Plus tard, ou ça dépend', en: 'Later, or it depends' } },
    ],
    fix: {
      fr: {
        food: 'Préparez des réponses rapides WhatsApp Business : menu, prix, réservation. Le 24 et le 31, le client qui attend réserve ailleurs.',
        beauty: 'Préparez des réponses rapides WhatsApp Business : tarifs, disponibilités, adresse. La cliente qui attend réserve chez la voisine.',
        other: 'Préparez des réponses rapides WhatsApp Business : prix, horaires, adresse. Le client qui attend va ailleurs.',
      },
      en: {
        food: 'Set up WhatsApp Business quick replies: menu, prices, booking. On the 24th and 31st, the customer who waits books elsewhere.',
        beauty: 'Set up WhatsApp Business quick replies: prices, free slots, address. The client who waits books next door.',
        other: 'Set up WhatsApp Business quick replies: prices, hours, address. The customer who waits goes elsewhere.',
      },
    },
  },
];

export const DIMENSIONS: { id: Dimension; max: number; label: Record<Lang, string>; selfReported?: boolean }[] = [
  { id: 'google', max: 25, label: { fr: 'Google et Maps', en: 'Google and Maps' } },
  { id: 'ai', max: 20, label: { fr: 'Recherche IA (déclaré)', en: 'AI search (self-reported)' }, selfReported: true },
  { id: 'reputation', max: 15, label: { fr: 'Avis et confiance', en: 'Reviews and trust' } },
  { id: 'website', max: 25, label: { fr: 'Site, menu et prix', en: 'Website, menu and prices' } },
  { id: 'response', max: 15, label: { fr: 'Réponse WhatsApp', en: 'WhatsApp response' } },
];

export type Segment = 'invisible' | 'fragile' | 'visible';

export function segmentFor(score: number): Segment {
  if (score >= 70) return 'visible';
  if (score >= 40) return 'fragile';
  return 'invisible';
}

export function computeScore(answers: Record<string, string>) {
  const byDimension: Record<Dimension, number> = { google: 0, ai: 0, reputation: 0, website: 0, response: 0 };
  const lost: { question: Question; lost: number }[] = [];
  let total = 0;
  for (const q of QUESTIONS) {
    const choice = q.choices.find((c) => c.value === answers[q.id]);
    const points = choice?.points ?? 0;
    total += points;
    byDimension[q.dimension] += points;
    if (points < q.max) lost.push({ question: q, lost: q.max - points });
  }
  // Biggest losses first; ties keep question order.
  const fixes = lost.sort((a, b) => b.lost - a.lost).slice(0, 3).map((l) => l.question);
  return { total, byDimension, segment: segmentFor(total), fixes };
}

export function kindOf(businessType: string): BusinessKind {
  return BUSINESS_TYPES.find((b) => b.value === businessType)?.kind ?? 'other';
}

export function fill(text: string, vars: { city?: string; type?: string }): string {
  return text.replace(/\{city\}/g, vars.city || '…').replace(/\{type\}/g, vars.type || '…');
}

/** Text of every screen, by language. */
export const COPY = {
  fr: {
    eyebrow: 'Score de visibilité · gratuit · 60 secondes',
    h1: 'Vos clients vous trouvent-ils, puis réservent-ils ?',
    lead:
      '8 questions, 60 secondes. Vous recevez votre score sur 100 et les 3 corrections qui comptent le plus, pour un restaurant, un salon ou un institut au Cameroun.',
    start: 'Commencer le test',
    selfNote:
      'C’est une auto-évaluation : le score vient de vos réponses. Si vous voulez la vérification réelle, nous la faisons ensuite, gratuitement.',
    step: 'Question',
    of: 'sur',
    back: 'Retour',
    next: 'Suivant',
    q1: 'Votre commerce',
    q1Type: 'Quel type de commerce ?',
    q1City: 'Dans quelle ville ?',
    q1Other: 'Autre ville',
    q1Name: 'Nom du commerce (facultatif)',
    resultEyebrow: 'Votre score',
    resultSelf: 'Auto-évaluation, d’après vos réponses. Non vérifié par AfriShield.',
    segments: {
      invisible: {
        title: 'Invisible',
        text:
          'Aujourd’hui, un client qui cherche un {type} à {city} sur Google ou sur ChatGPT a peu de chances de tomber sur vous. Ceux qui vous trouvent quand même n’ont pas votre {offer} ni de réponse rapide. La bonne nouvelle : les 3 corrections ci-dessous sont simples, et la plupart se font en quelques jours.',
      },
      fragile: {
        title: 'Fragile',
        text:
          'On vous trouve, mais une partie des clients décroche entre la recherche et la réservation : {offer} introuvable, horaires pas sûrs, message WhatsApp sans réponse. En décembre, c’est là que partent les réservations. Commencez par les 3 corrections ci-dessous.',
      },
      visible: {
        title: 'Visible',
        text:
          'Votre base est solide : fiche, avis et réponses. Le prochain cap est de vérifier que Google et les IA vous citent vraiment quand on demande le meilleur {type} à {city}. Demandez le test réel pour en être sûr.',
      },
    },
    offerFood: 'menu et prix',
    offerBeauty: 'tarifs',
    offerOther: 'prix',
    fixesTitle: 'Vos 3 corrections prioritaires',
    optinTitle: 'Recevez votre rapport complet et le Kit Fêtes sur WhatsApp',
    optinLead:
      'Le rapport d’une page reprend votre score et les corrections. Le Kit Fêtes contient des messages WhatsApp prêts à envoyer à vos clients, 5 publications Google pour décembre et une carte QR « Laissez-nous un avis » à votre nom.',
    name: 'Votre nom',
    business: 'Nom du commerce',
    whatsapp: 'Votre numéro WhatsApp',
    email: 'Email (facultatif)',
    needLabel: 'Qu’est-ce qui vous aiderait le plus ce mois-ci ? (facultatif)',
    needs: {
      bookings: 'Plus de réservations',
      whatsapp: 'Répondre plus vite sur WhatsApp',
      google: 'Être trouvé sur Google',
      unsure: 'Je ne sais pas encore',
    },
    timingLabel: 'Quand voulez-vous que ce soit réglé ? (facultatif)',
    timings: {
      holidays: 'Avant les fêtes',
      january: 'En janvier',
      curious: 'Je regarde seulement',
    },
    consent:
      'J’accepte de recevoir de AfriShield, sur WhatsApp (et par email si je l’ai donné), mon rapport, le Kit Fêtes et une astuce par semaine. Je peux répondre STOP à tout moment.',
    consentRequired: 'Cochez la case pour recevoir le rapport sur WhatsApp.',
    submit: 'Recevoir mon rapport',
    sending: 'Envoi…',
    doneTitle: 'C’est noté. Dernière étape : ouvrez WhatsApp.',
    doneLead:
      'Envoyez-nous le message pré-rempli. Il démarre la conversation : nous vous répondons avec votre rapport et le Kit Fêtes, le jour même pendant nos heures d’ouverture.',
    openWhatsApp: 'Ouvrir WhatsApp',
    waMessage: 'Bonjour AfriShield, SCORE {score} – {business} – {city}. Je voudrais mon rapport et le Kit Fêtes.',
    privacy: 'Vos réponses servent à vous envoyer le rapport. Pas de revente, pas de spam.',
    errorGeneric: 'L’envoi n’a pas marché. Réessayez, ou écrivez-nous directement sur WhatsApp.',
    retake: 'Refaire le test',
    shareBadge: 'Score de 70 ou plus : nous vous enverrons aussi le badge « Visible sur Google et l’IA » à partager.',
  },
  en: {
    eyebrow: 'Visibility score · free · 60 seconds',
    h1: 'Do customers find you, and then book?',
    lead:
      '8 questions, 60 seconds. You get your score out of 100 and the 3 fixes that matter most, for a restaurant, salon or spa in Cameroon.',
    start: 'Start the test',
    selfNote:
      'This is a self-assessment: the score comes from your answers. If you want the real check, we run it afterwards, for free.',
    step: 'Question',
    of: 'of',
    back: 'Back',
    next: 'Next',
    q1: 'Your business',
    q1Type: 'What kind of business?',
    q1City: 'Which city?',
    q1Other: 'Another city',
    q1Name: 'Business name (optional)',
    resultEyebrow: 'Your score',
    resultSelf: 'Self-assessment, based on your answers. Not verified by AfriShield.',
    segments: {
      invisible: {
        title: 'Invisible',
        text:
          'Today, a customer searching for a {type} in {city} on Google or ChatGPT is unlikely to land on you. Those who find you anyway cannot see your {offer} or get a quick reply. The good news: the 3 fixes below are simple, and most take only a few days.',
      },
      fragile: {
        title: 'Fragile',
        text:
          'People find you, but some drop off between the search and the booking: no {offer} to read, hours they cannot trust, a WhatsApp message with no reply. In December, that is where bookings leak. Start with the 3 fixes below.',
      },
      visible: {
        title: 'Visible',
        text:
          'Your base is solid: listing, reviews and replies. The next step is to check that Google and AI assistants really name you when someone asks for the best {type} in {city}. Ask for the real test to be sure.',
      },
    },
    offerFood: 'menu and prices',
    offerBeauty: 'prices',
    offerOther: 'prices',
    fixesTitle: 'Your 3 priority fixes',
    optinTitle: 'Get your full report and the Holiday Kit on WhatsApp',
    optinLead:
      'The one-page report covers your score and the fixes. The Holiday Kit has ready-to-send WhatsApp messages for your customers, 5 Google posts for December and a “Review us on Google” QR card with your name on it.',
    name: 'Your name',
    business: 'Business name',
    whatsapp: 'Your WhatsApp number',
    email: 'Email (optional)',
    needLabel: 'What would help you most this month? (optional)',
    needs: {
      bookings: 'More bookings',
      whatsapp: 'Answer WhatsApp faster',
      google: 'Be found on Google',
      unsure: 'Not sure yet',
    },
    timingLabel: 'When do you want it solved? (optional)',
    timings: {
      holidays: 'Before the holidays',
      january: 'In January',
      curious: 'Just curious',
    },
    consent:
      'I agree to receive from AfriShield, on WhatsApp (and by email if I gave one), my report, the Holiday Kit and one tip a week. I can reply STOP at any time.',
    consentRequired: 'Tick the box to receive the report on WhatsApp.',
    submit: 'Get my report',
    sending: 'Sending…',
    doneTitle: 'Got it. Last step: open WhatsApp.',
    doneLead:
      'Send us the pre-filled message. It starts the conversation: we reply with your report and the Holiday Kit the same day, during our opening hours.',
    openWhatsApp: 'Open WhatsApp',
    waMessage: 'Hello AfriShield, SCORE {score} – {business} – {city}. I would like my report and the Holiday Kit.',
    privacy: 'Your answers are used to send you the report. No resale, no spam.',
    errorGeneric: 'That did not send. Try again, or message us directly on WhatsApp.',
    retake: 'Take the test again',
    shareBadge: 'Score of 70 or more: we will also send you the “Visible on Google and AI” badge to share.',
  },
} as const;
