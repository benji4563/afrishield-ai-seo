import type { Metadata } from 'next';
import { NextStep, PostShell, ShortAnswer, Scene } from '@/components/blog/PostLayout';
import { EditorialImage } from '@/components/ui/EditorialImage';
import { StructuredData } from '@/components/seo/StructuredData';
import {
  blogPostingJsonLd,
  breadcrumbJsonLd,
  faqPageJsonLd,
  howToJsonLd,
} from '@/lib/structured-data';
import { getPost, postOgImages } from '@/lib/posts';
import { SITE_URL } from '@/lib/site';

const post = getPost('ai-visibility-for-eye-clinics-in-nairobi')!;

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
  { id: 'search', label: 'What four Nairobi searches showed on 13 December 2026' },
  { id: 'map', label: 'Hospitals hold the web results; the map is open' },
  { id: 'kmpdc', label: 'What the KMPDC Advertising Rules let a clinic publish' },
  { id: 'profile', label: 'The Google Business Profile for a Nairobi eye clinic' },
  { id: 'website', label: 'Put the clinic’s facts in text on its own website' },
  { id: 'prices', label: 'The price question is where independents get in' },
  { id: 'ai', label: 'What ChatGPT needs to name a Nairobi eye clinic' },
  { id: 'reviews', label: 'Reviews, without testimonials' },
  { id: 'decide', label: 'Before you decide: costs, options and who should wait' },
  { id: 'order', label: 'The order of work for a Nairobi eye clinic' },
  { id: 'compare', label: 'Common habits against what the rules and searches point to' },
];

const FAQ = [
  {
    q: 'How can an eye clinic in Nairobi get recommended by ChatGPT?',
    a: 'ChatGPT can only recommend a clinic for a question such as an eye clinic in Kilimani open on Saturday if those facts are written in text on pages its search crawler may read. Publish the area, address, opening hours, services and the qualifications of the clinicians on the clinic website, allow OAI-SearchBot in robots.txt, and keep the Google Business Profile complete. No method guarantees a recommendation.',
  },
  {
    q: 'Can a clinic in Kenya advertise on Google and social media?',
    a: 'Yes, within the Medical Practitioners and Dentists (Practitioners and Health Facilities) (Advertising) Rules, 2016, which cover the internet and directory listings. Advertisements must be objective, true and dignified, and may contain listed facts such as the clinic identity, address, hours, language, specialisation, registration year and number, and qualifications. They may not promise outcomes or name or show patients.',
  },
  {
    q: 'How much does an eye test cost in Nairobi?',
    a: 'Snippets on Google’s first page on 13 December 2026 showed a national optical chain offering free eye tests with a one-time KES 100 registration, and two independent clinics’ cost guides quoting KSh 500 to 3,500 for an optician eye test and KSh 3,500 to 8,000 for a hospital or specialist assessment. Prices change, so check the clinic’s own page and its date.',
  },
  {
    q: 'How do I get my eye clinic on Google Maps in Nairobi?',
    a: 'Create or claim a Google Business Profile on an account the clinic owns, choose the eye care category that matches what the premises are registered as, place the pin on the building entrance and verify the profile. Add the floor and building name, opening hours, phone and WhatsApp numbers and the website link. Google says local results depend on relevance, distance and prominence.',
  },
  {
    q: 'Can a Kenyan clinic post patient testimonials or before-and-after photos?',
    a: 'Not in its own advertising. The 2016 Advertising Rules bar a registered practitioner or health institution from including the names or identities of patients and pictures of patients in an advertisement, and from information likely to create unrealistic expectations. Reviews a patient writes on Google are the patient’s own words; reply to them without mentioning the patient’s condition.',
  },
  {
    q: 'Can a small eye clinic compete with eye hospitals online in Nairobi?',
    a: 'On the map, yes. Hospital groups held most of the web results for eye clinic Nairobi on 13 December 2026, but the map results included independent clinics with between 6 and 325 reviews. Google weighs distance, so a complete profile and steady reviews give an independent clinic a chance with patients searching near it, while hospitals keep the city-wide searches.',
  },
];

const STEPS = [
  {
    name: 'Complete and verify the Google Business Profile',
    text: 'Use the eye care category that matches the registration, set the pin on the entrance, add the building and floor, real opening hours, phone, WhatsApp and website, and photographs of the entrance and the examination room.',
  },
  {
    name: 'Check every public claim against the 2016 Advertising Rules',
    text: 'Remove patient names, patient photographs, outcome promises and speed promises from the website, signage and social accounts, and stop any paid referral arrangement.',
  },
  {
    name: 'Publish the permitted facts in text on the website',
    text: 'Write the clinic identity, area, building and floor, opening hours, languages, services, clinician qualifications and specialisations, and the registration year and number, on pages a crawler can read.',
  },
  {
    name: 'Answer the price question, after checking with the Council',
    text: 'Explain what an eye test includes and what moves the cost, and ask KMPDC before publishing a fee list if the clinic is a registered health institution.',
  },
  {
    name: 'Allow AI crawlers and test the answers monthly',
    text: 'Confirm robots.txt does not block OAI-SearchBot, then ask ChatGPT and Google for an eye clinic in your area without typing the clinic name, and record who is named.',
  },
  {
    name: 'Ask every patient for a Google review',
    text: 'Send the review link to every patient after the visit, offer nothing in exchange, and reply to each review without mentioning the patient’s condition.',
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
        data={howToJsonLd(STEPS, 'AI visibility for an eye clinic in Nairobi: the order of work')}
      />

      <PostShell post={post} toc={TOC} faq={FAQ}>
        <ShortAnswer>
          AI visibility for an eye clinic in Nairobi means being named by Google Maps and ChatGPT when a
          patient asks for eye care near them: on 13 December 2026, <strong>hospital groups held most of
          Google&rsquo;s web results for &ldquo;eye clinic Nairobi&rdquo;, while independent clinics still
          appeared on the map</strong>. The work: a complete Google profile, the facts the KMPDC Advertising
          Rules allow written on your own site, and steady reviews.
        </ShortAnswer>

        <NextStep href="/ai-visibility-check" label="Run the free AI visibility check">
          Want to see whether Google and ChatGPT name your clinic today?
        </NextStep>

        <EditorialImage src={post.image!.src} alt={post.image!.alt} priority className="my-10" />

        <Scene>
          <p>
            A secondary-school teacher in Kileleshwa realises she has been squinting at her own whiteboard for
            a month. On Friday evening she asks ChatGPT for an eye clinic near Kilimani that sees patients on
            Saturday morning. The answer names two eye hospitals, one on Ngong Road and one in Westlands, both
            excellent, both a matatu change away.
          </p>
          <p>
            Ten minutes&rsquo; walk from her flat, on the first floor of a small mall, an independent clinic
            with an optometrist and a visiting ophthalmologist opens at nine on Saturdays. Its Saturday hours
            are in an Instagram highlight, which is a perfectly good place for them, provided every future
            patient already follows the clinic.
          </p>
        </Scene>

        <h2 id="search">What four Nairobi searches showed on 13 December 2026</h2>

        <p>
          Four Nairobi eye-care searches on 13 December 2026 showed hospitals and hospital groups holding the
          general searches, and independent clinics reaching page one only where they had written a direct
          answer. We ran each search through a search tool set to Nairobi and sorted the first ten results by
          who published them. Another day, phone or neighbourhood will shuffle some places.
        </p>

        <ul>
          <li>
            <strong>&ldquo;eye clinic Nairobi&rdquo;</strong>: six of ten results were eye hospitals or hospital eye
            departments, in Upper Hill, on Ngong Road and Waiyaki Way, in Westlands and Karen; two were eye
            clinics&rsquo; own sites; the rest were a booking directory and a listicle. The map listings beside them ran from a hospital-group branch with 5,553 reviews
            down to independent clinics with 325, 231, 25 and 6.
          </li>
          <li>
            <strong>&ldquo;eye test price Nairobi&rdquo;</strong>: a national optical chain, then two
            independent clinics&rsquo; own cost-guide articles, each quoting shilling ranges. This is the one
            search where small clinics outranked most hospitals, because they had answered the question in
            writing.
          </li>
          <li>
            <strong>&ldquo;optician Kilimani Nairobi&rdquo;</strong>: an independent clinic&rsquo;s website
            first, then Facebook and Instagram posts, other opticians&rsquo; sites, a booking directory, a
            chain branch page, a listicle and a business directory.
          </li>
          <li>
            <strong>&ldquo;ai visibility for eye clinics in nairobi&rdquo;</strong>, the query this post
            targets: hospital and clinic pages, news items about AI in eye care and social posts. No page
            written for the person who runs the clinic.
          </li>
        </ul>

        <h2 id="map">Hospitals hold the web results; the map is open</h2>

        <p>
          An independent eye clinic in Nairobi competes on Google Maps, not in the web results, because the
          web results for the general search belong to hospitals with years of links and pages. That is not a
          reason for gloom. Google Business Profile Help states that local results depend mainly on relevance,
          distance and prominence, and distance favours the clinic nearest the patient.
        </p>

        <p>
          A hospital in Upper Hill will keep winning the patient who types &ldquo;eye clinic Nairobi&rdquo;
          from anywhere in the city. A clinic in Kilimani, Lavington or South B can win the patient searching
          from two streets away, if its profile is complete and its prominence, which includes reviews, is not
          zero. The gap between 5,553 reviews and 6 is large, but the patient in Kileleshwa is not comparing
          review counts across town. She is comparing what is near her and open on Saturday.
        </p>

        <h2 id="kmpdc">What the KMPDC Advertising Rules let a clinic publish</h2>

        <p>
          A clinic registered with the Kenya Medical Practitioners and Dentists Council may advertise only the
          facts listed in the Medical Practitioners and Dentists (Practitioners and Health Facilities)
          (Advertising) Rules, 2016, Legal Notice 130, which expressly cover the internet and directory
          listings. Rule 4 lists them: the identity of the practitioner and of the institution, the
          specialisation issued by the Board, the address and physical location with email and website, the
          language of business, opening hours, positions held, accreditation and affiliations, the year and
          number of registration, qualifications recognised by the Board, and publications or research.
        </p>

        <p>
          Read that list again as an AI assistant would. It is, almost line for line, what ChatGPT or Google
          needs to recommend a clinic for a specific question: who, where, when, in which language, with which
          qualifications. The regulator has written most of your Google profile for you, and it did so in 2016,
          long before anyone was optimising for anything with a chat window.
        </p>

        <p>
          Rule 5 lists what an advertisement may not contain: the names or identities of patients, pictures of
          patients, information likely to create unrealistic expectations, promises of a particular outcome,
          promises to finish treatment faster than others, and misleading information. Rule 7 forbids touting
          through intermediaries, unsolicited contact and paid referral arrangements. The Rules make a breach
          an act of professional misconduct. That removes the before-and-after carousel and the testimonial
          reel that much of the marketing industry would otherwise sell you.
        </p>

        <h2 id="profile">The Google Business Profile for a Nairobi eye clinic</h2>

        <p>
          The Google Business Profile is the first job, because it is what places the clinic on the map where
          independents compete. Claim or create it on a Google account the clinic owns, not a former
          receptionist&rsquo;s, and choose the eye care category that matches what the premises are registered
          as.
        </p>

        <p>
          Nairobi addresses need more than a street. Put the pin on the building entrance, then name the
          building, the floor and the room, the way patients will actually look for you: &ldquo;first floor,
          next to the pharmacy&rdquo; is worth more than a postal box number. Add the opening hours, including
          Saturday, a phone number that answers and a WhatsApp number, the website link, and photographs of the
          entrance, the signboard and the examination room. Leave patients out of the photographs.
        </p>

        <h2 id="website">Put the clinic&rsquo;s facts in text on its own website</h2>

        <p>
          An eye clinic&rsquo;s website should state its permitted facts as plain text on pages a search
          crawler can read, because AI assistants answer from text, not from Instagram highlights or posters
          inside images. One page per service, such as eye tests, glasses and lenses, contact lenses,
          children&rsquo;s eye care and referrals for surgery, each saying what happens and how long it takes.
        </p>

        <p>
          Add an About page with each clinician&rsquo;s name, Board-recognised qualifications and
          specialisation, and the clinic&rsquo;s registration year and number. These are exactly the items Rule
          4 permits, and they answer the question a careful patient asks before booking: is this clinic
          registered, and who will examine my eyes? Name the languages spoken. In Nairobi, &ldquo;English and
          Kiswahili&rdquo; is useful, and a third language may be the whole reason a family chooses you.
        </p>

        <h2 id="prices">The price question is where independents get in</h2>

        <p>
          The eye-test price question is the search where Nairobi&rsquo;s independent clinics reached page one,
          because two of them had published articles that answer it. Snippets on 13 December 2026 showed a
          national chain offering free tests with a one-time KES 100 registration, one independent quoting KSh
          1,500 to 3,000, and another quoting KSh 500 to 1,500 at a mid-range optician and KSh 3,500 to 8,000
          for a hospital or specialist assessment.
        </p>

        <p>
          One caution that no page on that list mentions. The 2016 Rules say a registered clinic may only
          provide the listed information, and fees are not on the list. The Rules govern medical and dental
          practitioners and health institutions registered with the Council, so an optical shop outside that
          registration is in a different position from an ophthalmology clinic. If your clinic is registered,
          ask KMPDC before publishing a fee list. Explaining what an eye test includes, and what makes a
          specialist assessment cost more, is factual information and answers the patient&rsquo;s real
          question.
        </p>

        <h2 id="ai">What ChatGPT needs to name a Nairobi eye clinic</h2>

        <p>
          ChatGPT can name a Nairobi eye clinic for a specific question only if the answer is written on pages
          its search crawler is allowed to read. OpenAI&rsquo;s crawler documentation says sites must allow
          OAI-SearchBot in <code>robots.txt</code> to appear in ChatGPT search results, separately from its
          training crawler. Check that your file does not block it.
        </p>

        <p>
          Being known is not the same as being recommended. When{' '}
          <a href="/research">AfriShield Research</a> measured 31 optical and ophthalmology practices in Douala
          and Yaoundé on 24 November 2026, ChatGPT described all 31 by name, recommended only 2, and flagged too
          few reviews for 29 of them, as our{' '}
          <a href="/blog/indice-visibilite-ia-opticiens-cameroun-2026">Cameroon optician AI visibility
          index</a> sets out. That study is Cameroon, not Kenya, and we have not yet run it in Nairobi. It shows
          the pattern to test for: an assistant that knows your address but names a hospital when asked for the
          best clinic.
        </p>

        <p>
          Test it yourself once a month: ask ChatGPT and Google for an eye clinic in your area, open on
          Saturday, without typing your clinic&rsquo;s name, and note who is named. Our{' '}
          <a href="/ai-visibility-check">free AI visibility check</a> runs a version of that test for you.
        </p>

        <h2 id="reviews">Reviews, without testimonials</h2>

        <p>
          A Nairobi eye clinic should ask every patient for a Google review and should not publish patient
          testimonials in its own advertising. The difference matters. A review is the patient&rsquo;s own
          words on Google; a testimonial on your website or Instagram is your advertisement, and the 2016 Rules
          bar patient names and pictures from it.
        </p>

        <p>
          Google&rsquo;s Maps content policy prohibits incentivised reviews, so the free cleaning cloth for five
          stars is out. Send the review link by WhatsApp after the visit, to every patient, whatever you guess
          they will write. Reply to every review without confirming that the reviewer is a patient or
          mentioning a condition: &ldquo;thank you, we are glad the Saturday slot worked&rdquo; says enough. Our
          guide to <a href="/blog/ai-visibility-for-opticians-in-lagos">AI visibility for opticians in Lagos</a>{' '}
          covers the same review routine under Nigerian registration rules, if you run clinics in both cities. Tanzania
          takes a different line on fees, set out in our guide to{' '}
          <a href="/blog/ai-visibility-for-eye-clinics-in-arusha">AI visibility for eye clinics in Arusha</a>, and
          Uganda&rsquo;s council has its own list of banned words, covered in{' '}
          <a href="/blog/ai-visibility-for-eye-clinics-in-kampala">AI visibility for eye clinics in Kampala</a>.
        </p>

        <h2 id="decide">Before you decide: costs, options and who should wait</h2>

        <p>
          Most of this work costs the clinic&rsquo;s time rather than money, and some clinics should not spend
          on it yet. We have no verified market price for marketing an eye clinic in Nairobi specifically, so
          here are the cost factors rather than an invented range.
        </p>

        <ul>
          <li>
            <strong>Costs.</strong> The profile, the service pages and the About page are owner and staff time
            plus website edits. Photography and any outside help are the cash costs. What Nairobi agencies
            publish as monthly prices is set out in our guide to{' '}
            <a href="/blog/seo-agency-nairobi-cost">what an SEO agency in Nairobi costs</a>.
          </li>
          <li>
            <strong>Options.</strong> Do it yourself in the order below; rely on booking directories and accept
            that they control the listing; hire help for the website and measurement; or run ads, which stop
            working the day the budget stops. If you hire, our guide to{' '}
            <a href="/blog/marketing-agencies-in-nairobi">marketing companies in Nairobi</a> sorts them by
            the job each type actually does, so a clinic whose patients search does not end up paying for a
            jingle.
          </li>
          <li>
            <strong>Who should wait.</strong> A clinic whose registration is not yet in order should fix that
            first, because the About page will state it. A clinic moving premises within six months should wait
            for the new address. A clinic fully booked through insurance referrals needs a complete profile and
            little else for now.
          </li>
          <li>
            <strong>Risks.</strong> Hiring anyone who proposes testimonials, before-and-after photos, outcome
            promises or paid referrers puts the clinic, not the agency, in front of the Council. Asking only
            happy patients for reviews breaks Google&rsquo;s rules too.
          </li>
          <li>
            <strong>Questions to ask anyone you hire.</strong> Have you read the 2016 Advertising Rules? Will
            you write patient testimonials (the right answer is no)? Which areas and searches will you track,
            and will the pages stay on our site, under our control?
          </li>
        </ul>

        <h2 id="order">The order of work for a Nairobi eye clinic</h2>

        <p>
          The order of work is: Google Business Profile, a rules check, the permitted facts on the website, the
          price question, AI crawler access and testing, then reviews. Most clinics start with a new logo,
          which patients rarely search for.
        </p>

        <ol>
          <li>
            <strong>Complete and verify the Google Business Profile</strong>: matching category, pin on the
            entrance, building and floor, hours, WhatsApp, photographs without patients.
          </li>
          <li>
            <strong>Check every public claim against the 2016 Advertising Rules</strong>: no patient names or
            photographs, no outcome or speed promises, no paid referrers.
          </li>
          <li>
            <strong>Publish the permitted facts in text</strong>: services, area, hours, languages,
            qualifications, registration year and number.
          </li>
          <li>
            <strong>Answer the price question</strong>: what a test includes and what moves the cost, with a fee
            list only after checking with KMPDC.
          </li>
          <li>
            <strong>Allow AI crawlers and test monthly</strong>: OAI-SearchBot allowed, questions asked without
            your name.
          </li>
          <li>
            <strong>Ask every patient for a Google review</strong> and reply without mentioning conditions.
          </li>
        </ol>

        <p>
          This is the work we do for Kenyan businesses, described on our{' '}
          <a href="/ai-seo/nairobi">AI SEO in Nairobi</a> page. AfriShield Research plans to repeat the four
          searches above and publish the readings with their dates, so anyone can rerun them.
        </p>

        <h2 id="compare">Common habits against what the rules and searches point to</h2>

        <p>
          What Nairobi eye clinics commonly publish and what the Rules and the searches point to are often
          different things. The table sets them side by side.
        </p>

        <figure>
          <table>
            <thead>
              <tr>
                <th>Common habit</th>
                <th>What to do instead</th>
                <th>Why</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Saturday hours in an Instagram highlight</td>
                <td>Hours on the Google profile and the website, in text</td>
                <td>Assistants match questions to text they can read</td>
              </tr>
              <tr>
                <td>Patient testimonials and before-and-after photos</td>
                <td>Google reviews from every patient, replies without details</td>
                <td>The 2016 Rules bar patient names and pictures in advertising</td>
              </tr>
              <tr>
                <td>&ldquo;Best eye care in Nairobi&rdquo;</td>
                <td>Qualifications, specialisation and registration number</td>
                <td>Rule 4 permits these; superlatives risk unrealistic expectations</td>
              </tr>
              <tr>
                <td>&ldquo;Located in Nairobi&rdquo;</td>
                <td>Area, building, floor and a pin on the entrance</td>
                <td>Google weighs distance; patients search near them</td>
              </tr>
              <tr>
                <td>Silence on cost</td>
                <td>What a test includes and what moves the price</td>
                <td>The price search is where independents reached page one</td>
              </tr>
            </tbody>
          </table>
        </figure>

        <p>
          If you do all six steps yourself, the only casualty is our pipeline. And unlike the superlatives on
          many clinic websites, the six steps are on the Council&rsquo;s list of things you are allowed to say.
        </p>

        <NextStep href="/ai-visibility-check" label="Run the free AI visibility check">
          Find out whether Google and ChatGPT name your Nairobi clinic today.
        </NextStep>
      </PostShell>
    </>
  );
}
