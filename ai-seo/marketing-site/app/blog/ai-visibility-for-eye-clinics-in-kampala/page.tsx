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

const post = getPost('ai-visibility-for-eye-clinics-in-kampala')!;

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
  { id: 'search', label: 'What four Kampala searches showed on 21 December 2026' },
  { id: 'insurance', label: 'Which insurers you accept is the page to write first' },
  { id: 'rules', label: 'What Uganda’s medical council says about clinic advertising' },
  { id: 'price', label: 'The free eye test and the missing price' },
  { id: 'profile', label: 'The Google profile, and the hours it shows for Christmas' },
  { id: 'ai', label: 'What ChatGPT needs to name a Kampala eye clinic' },
  { id: 'register', label: 'Let the patient check your licence' },
  { id: 'decide', label: 'Before you decide: costs, options and who should wait' },
  { id: 'order', label: 'The order of work for a Kampala eye clinic' },
  { id: 'compare', label: 'What the Facebook post says against what the patient asks' },
];

const FAQ = [
  {
    q: 'How does an eye clinic in Kampala get recommended by ChatGPT?',
    a: 'It publishes, on its own website, the facts a patient’s question contains: the area and building, opening hours, services, the medical insurers it accepts and the registration of its clinicians. The site must allow OpenAI’s OAI-SearchBot crawler, because opted-out sites are not shown in ChatGPT search answers. No one can guarantee that an assistant will name a clinic.',
  },
  {
    q: 'Which eye clinics in Kampala accept medical insurance?',
    a: 'Check the insurer’s own provider list first. CIC Uganda’s 2026 list and Jubilee Health Insurance Uganda’s 2025 panel both name optical and ophthalmology providers in Kampala, with addresses and phone numbers. Lists change, so call the clinic to confirm that your insurer and your specific plan cover the eye test, the glasses or both before you travel.',
  },
  {
    q: 'How much is an eye test in Kampala?',
    a: 'Eight of the ten results on Google’s first page for this question on 21 December 2026 mentioned a free eye test, all of them social media posts, and none was a clinic’s own price page. Ask what the test covers: a quick check for glasses and a full examination by an ophthalmologist are different services.',
  },
  {
    q: 'Can a clinic in Uganda advertise free eye tests?',
    a: 'The Uganda Medical and Dental Practitioners Council’s advertising guidelines of February 2019 say hospitals and clinics must not encourage the public to use them through free services, discounts, bonuses or limited-time offers, and that free services should be in consultation with the Council. They apply to licensed medical and dental practitioners and their institutions. Ask the Registrar before running an offer.',
  },
  {
    q: 'How do I check that an eye clinic or optometrist in Uganda is licensed?',
    a: 'Use the public register on the eHealth licence portal, ehealthlicense.go.ug, and choose the council. The Uganda Medical and Dental Practitioners Council covers doctors, including ophthalmologists. The Allied Health Professionals Council registers optometrists and ophthalmic clinical officers. The portal covers practitioners and health facilities.',
  },
  {
    q: 'Is a Facebook page enough for an eye clinic in Kampala?',
    a: 'It is enough to be seen and not enough to be checked. Facebook pages and posts held six of Google’s first ten results for eye clinics in Kampala on 21 December 2026, so the page is worth keeping. A post cannot replace a page on your own site that states your insurers, hours, services and registration in text and stays correct.',
  },
];

const STEPS = [
  {
    name: 'Confirm licences and register entries',
    text: 'Check that the clinic and each clinician appear correctly on the public register of the eHealth licence portal, under the right council.',
  },
  {
    name: 'Collect your insurer listings',
    text: 'List every insurer you hold a contract with, open its current provider list and correct any wrong address, phone number or opening hours through your provider contact.',
  },
  {
    name: 'Complete the Google Business Profile',
    text: 'Choose the category that matches the licence, pin the entrance, name the building and floor, link the website and set special hours for public holidays.',
  },
  {
    name: 'Publish the insurance page',
    text: 'Name each insurer in text, say what is usually covered and what the patient must bring, and date the page.',
  },
  {
    name: 'Clean up the wording',
    text: 'Compare the website, Facebook page and signboard with section 10 of the Council’s advertising guidelines and remove superlatives, testimonials and discount offers.',
  },
  {
    name: 'Allow AI crawlers and test every month',
    text: 'Confirm that robots.txt allows OAI-SearchBot, then ask ChatGPT and Google which eye clinic near your area accepts a named insurer, without typing your clinic’s name, and keep the answers.',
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
        data={howToJsonLd(STEPS, 'AI visibility for an eye clinic in Kampala: the order of work')}
      />

      <PostShell post={post} toc={TOC} faq={FAQ}>
        <ShortAnswer>
          AI visibility for eye clinics in Kampala depends on facts Google and ChatGPT can check, and on 21
          December 2026 <strong>six of Google&rsquo;s first ten results for &ldquo;eye clinics in
          Kampala&rdquo; were Facebook pages and posts, and none was a clinic&rsquo;s own website</strong>. A
          clinic gets named by publishing its insurers, hours, services and registration on its own site, with
          a matching Google profile and steady reviews.
        </ShortAnswer>

        <NextStep href="/ai-visibility-check" label="Run the free AI visibility check">
          Want to know whether Google and ChatGPT already name your clinic?
        </NextStep>

        <EditorialImage src={post.image!.src} alt={post.image!.alt} priority className="my-10" />

        <Scene>
          <p>
            An accounts assistant in Ntinda sits on his glasses on a Monday, four days before Christmas. His
            employer pays for medical cover, and the card in his wallet says so. He asks ChatGPT which eye
            clinic near him takes that insurer. The answer is polite, names two large providers and suggests he
            call to confirm.
          </p>
          <p>
            So he calls. The third number he tries belongs to a clinic nine minutes away that has accepted his
            insurer for years. This is recorded in two places: a PDF on the insurer&rsquo;s website, and the
            memory of the receptionist, who is at lunch.
          </p>
        </Scene>

        <h2 id="search">What four Kampala searches showed on 21 December 2026</h2>

        <p>
          Facebook held most of Google&rsquo;s first page for three of the four Kampala eye-care searches we ran
          on 21 December 2026, and no clinic&rsquo;s own website appeared in any of them. We used a search tool
          set to Kampala and sorted the first ten results by publisher. A phone in Bugolobi tomorrow will see a
          slightly different order.
        </p>

        <ul>
          <li>
            <strong>&ldquo;eye clinics in kampala&rdquo;</strong>: six Facebook pages and posts, three pages of a
            medical directory and one street directory.
          </li>
          <li>
            <strong>&ldquo;how much is an eye test in Kampala&rdquo;</strong>: eight Facebook posts, one
            Instagram post and one YouTube video. No price page.
          </li>
          <li>
            <strong>&ldquo;optician near me Kampala that accepts insurance&rdquo;</strong>: nine Facebook results
            and the same street directory. No page listing insurers.
          </li>
          <li>
            <strong>&ldquo;ai visibility for eye clinics in kampala&rdquo;</strong>, the query this post targets:
            social posts, health-technology projects and a Ministry of Health news item. Nothing for the person
            who runs the clinic.
          </li>
        </ul>

        <p>
          The clinics are not offline. Of the first 20 listings Google Maps returned for &ldquo;eye clinic in
          Kampala&rdquo; the same morning, 16 linked to a website. Those websites exist, are paid for, and were
          absent from every page we read. In Nairobi, by comparison, clinics and eye hospitals reached page one
          with their own sites, as our guide to{' '}
          <a href="/blog/ai-visibility-for-eye-clinics-in-nairobi">AI visibility for eye clinics in Nairobi</a>{' '}
          records.
        </p>

        <h2 id="insurance">Which insurers you accept is the page to write first</h2>

        <p>
          A Kampala eye clinic should first publish a page naming every medical insurer it accepts, because
          patients ask that question and page one does not answer it. One Facebook result carried a follower&rsquo;s
          comment, about a year old, asking whether the clinic took insurance and naming the insurer. That
          comment is a better content brief than most agencies will send you.
        </p>

        <p>
          The answer is already public, only not on the clinic&rsquo;s side. CIC Uganda publishes a 2026
          provider list with separate sections for optical centres, giving each one&rsquo;s area, address, tier
          and phone number. Jubilee Health Insurance Uganda&rsquo;s 2025 panel goes further and prints opening
          times and a contact person. An assistant that finds those files can confirm a clinic from a third
          party. An assistant that finds only the clinic&rsquo;s Facebook page cannot.
        </p>

        <p>Two things follow, and neither needs an agency:</p>

        <ul>
          <li>
            <strong>Write the page.</strong> Name each insurer in text, not as a strip of logos. Say whether the
            cover usually applies to the test, the lenses, the frame or surgery, what the patient must bring, and
            the date you last checked.
          </li>
          <li>
            <strong>Correct the lists.</strong> When we compared the 2025 panel with Google Maps, one eye
            clinic&rsquo;s branch had a different plot number on the same road, and one mall optician closed an
            hour later on the panel than on the map. The panel is older, so the map may be right. An assistant
            has no way of knowing that, and neither does a patient standing outside a closed shop.
          </li>
        </ul>

        <h2 id="rules">What Uganda&rsquo;s medical council says about clinic advertising</h2>

        <p>
          The Uganda Medical and Dental Practitioners Council&rsquo;s advertising guidelines, dated February
          2019, let a clinic inform the public about its services but forbid claims that it is better than
          others. They apply to licensed medical and dental practitioners and their institutions, and their
          definition of an advertisement includes websites and social media.
        </p>

        <p>Section 10, on hospitals and clinics, rules out among other things:</p>

        <ul>
          <li>words such as &ldquo;best&rdquo;, &ldquo;modern&rdquo;, &ldquo;first&rdquo; and &ldquo;the only one&rdquo;;</li>
          <li>testimonials from past or current users;</li>
          <li>photographs of a person performing a medical procedure, or of a celebrity;</li>
          <li>a photograph of a doctor larger than passport size;</li>
          <li>free services, discounts and limited-time offers used to draw patients from other facilities.</li>
        </ul>

        <p>
          That is, with some precision, a description of a typical marketing plan. What remains is plain
          information: names, registered qualifications, specialty, address, opening hours, telephone numbers and
          services. It is also what an
          assistant needs to match a clinic to a question. The rules and the machine want the same page.
        </p>

        <p>
          The guidelines allow warnings, fines, suspension from advertising and conditions on a facility&rsquo;s
          licence. They also say the Council charges a fee to approve advertisements and invite anyone in doubt
          to contact the Registrar. Optometrists are registered by a different body, the Allied Health
          Professionals Council, so an optical shop with no doctor should ask that council which rules apply.
          This post is not legal advice.
        </p>

        <h2 id="price">The free eye test and the missing price</h2>

        <p>
          Eight of the ten results for &ldquo;how much is an eye test in Kampala&rdquo; mentioned a free test,
          so a clinic that charges for a full examination has to explain what the fee buys. We do not know which
          of those advertisers are registered medical facilities, or which consulted the Council, and an optical
          shop may fall outside its guidelines. The patient does not know either. The patient sees
          &ldquo;free&rdquo; eight times and then sees your fee.
        </p>

        <p>
          Explain the difference in text. A short check to choose lenses is one service. An examination that
          includes eye pressure and the back of the eye, by an eye specialist, is another. Write what each includes, how long it takes and who performs it.
        </p>

        <p>
          The Council&rsquo;s list of information a practitioner may give does not mention fees, and section 10 bars promotional prices, so ask the
          Registrar before publishing a price list in shillings. We found no dated Kampala price list we could
          verify, which is why there is no figure here.
        </p>

        <h2 id="profile">The Google profile, and the hours it shows for Christmas</h2>

        <p>
          The Google Business Profile decides whether a Kampala eye clinic appears on the map, and on 21 December
          2026 it was also telling patients whether to turn up on Christmas Day. Of the 20 map listings we read,
          14 displayed opening hours for Friday 25 December and six displayed &ldquo;Closed&rdquo;. Some of the 14 may truly
          open. The rest are inviting someone to cross town for a locked door.
        </p>

        <p>
          Google&rsquo;s help page on special hours advises confirming hours for official holidays even when they
          do not change. It takes about as long as reading this paragraph. The rest of the profile takes an
          afternoon:
        </p>

        <ul>
          <li>the category that matches the licence: optician, optometrist, ophthalmologist or eye care centre;</li>
          <li>
            the building, floor and shop number. Kampala clinics sit inside malls, arcades and plazas, and
            &ldquo;Kampala Road&rdquo; alone is a walk, not an address;
          </li>
          <li>the taxi stage or landmark patients already use to describe where you are;</li>
          <li>your website as the link, and a phone number answered through lunch.</li>
        </ul>

        <p>
          Reviews are the open field. Twelve of those 20 listings had fewer than 30 Google reviews, one of them
          none, while the leader had 1,548. Google says local results rest mainly on relevance, distance and
          popularity, and that more reviews and positive ratings can help. Ask every patient, whatever you expect
          them to write, and offer nothing for it: Google&rsquo;s Maps policy lists rating manipulation as
          prohibited. Leave the reviews on Google. Copying them into your own advert turns them into
          testimonials.
        </p>

        <h2 id="ai">What ChatGPT needs to name a Kampala eye clinic</h2>

        <p>
          ChatGPT needs a readable page that contains the same facts as the patient&rsquo;s question: an area, a
          day, a service and an insurer. OpenAI&rsquo;s documentation says sites that opt out of its
          OAI-SearchBot crawler will not be shown in ChatGPT search answers and recommends allowing it in{' '}
          <code>robots.txt</code>. Whoever built your site can check this in a minute.
        </p>

        <p>
          Then look at how the facts are stored. Hours in a poster image, insurers as logos and services in a
          video are clear to a person and close to blank for a crawler. Type them out. If patients ask in Luganda
          at the desk, add a short Luganda version of the hours, insurers and directions, written by someone who
          speaks it.
        </p>

        <p>
          Presence on its own does not earn a recommendation. <a href="/research">AfriShield Research</a>{' '}
          measured 31 optical and eye-care practices in Douala and Yaoundé in November 2026: ChatGPT could
          describe every one by name, recommended two, and warned of too few reviews in 29 answers. The full
          method is in the{' '}
          <a href="/blog/indice-visibilite-ia-opticiens-cameroun-2026">Cameroon opticians&rsquo; AI visibility
          index</a>, in French. We have not measured Kampala, so read it as a test to run, not a result to
          quote.
        </p>

        <h2 id="register">Let the patient check your licence</h2>

        <p>
          Uganda has one public search page for both councils: the register on the eHealth licence portal at{' '}
          <code>ehealthlicense.go.ug</code>, where anyone can verify that a health practitioner or facility is
          registered and currently licensed. Pick the Uganda Medical and Dental Practitioners Council for
          doctors, and the Allied Health Professionals Council for optometrists and ophthalmic clinical officers.
        </p>

        <p>
          Give each clinician a line on your website with their name, profession, registered qualification and
          council, spelled exactly as the register spells it, and link to the register. A claim a patient can
          check is worth more than an adjective, and unlike the adjective it is allowed.
        </p>

        <h2 id="decide">Before you decide: costs, options and who should wait</h2>

        <p>
          Most of this is staff time, and a clinic that lacks current licences or insurer contracts should fix
          those before spending on visibility. We found no verified price for this work in Kampala, so these are
          the cost factors.
        </p>

        <ul>
          <li>
            <strong>Costs.</strong> The profile, holiday hours, insurer list and register check are free to do
            yourself. Money goes on the website, photography, any Council approval fee and outside help. The
            number of branches moves the bill most, because each needs its own profile and page.
          </li>
          <li>
            <strong>Options.</strong> Stay with Facebook only, and accept that the insurance question goes
            unanswered; fix the Google profile and add one insurance page, which suits most single-branch
            clinics; or build a full site with a page per service and branch.
          </li>
          <li>
            <strong>Who should wait.</strong> A clinic about to change premises. A clinic renegotiating its
            insurer contracts, since the page would be wrong within weeks. And a clinic already booked out, which
            needs another optometrist more than another web page.
          </li>
          <li>
            <strong>Risks.</strong> An insurer named after the contract has lapsed produces an argument at the
            till. A superlative on the homepage can become a Council matter, and the guidelines make the doctor
            answerable for what others publish on the clinic&rsquo;s behalf.
          </li>
          <li>
            <strong>Questions for anyone you hire.</strong> Have you read the Council&rsquo;s 2019 guidelines?
            Who updates the insurer page, and how often? Will the Google profile and the domain stay in our name?
            Our own answers are on the <a href="/geo-services">GEO services</a> page.
          </li>
        </ul>

        <h2 id="order">The order of work for a Kampala eye clinic</h2>

        <p>
          Start with licences and insurer listings, then the Google profile, then the insurance page, the wording
          and the monthly test. The first two cost nothing and make everything after them true.
        </p>

        <ol>
          <li>
            <strong>Confirm licences and register entries</strong> for the clinic and each clinician.
          </li>
          <li>
            <strong>Collect your insurer listings</strong> and have wrong addresses, numbers and hours corrected.
          </li>
          <li>
            <strong>Complete the Google Business Profile</strong>, holiday hours included.
          </li>
          <li>
            <strong>Publish the insurance page</strong>, in text and dated.
          </li>
          <li>
            <strong>Clean up the wording</strong> on the site, Facebook and the signboard against section 10.
          </li>
          <li>
            <strong>Allow AI crawlers and test every month</strong>: &ldquo;which eye clinic in Ntinda accepts
            this insurer?&rdquo;, with your name left out.
          </li>
        </ol>

        <h2 id="compare">What the Facebook post says against what the patient asks</h2>

        <p>
          The usual Facebook advert announces the clinic, while the patient is asking about cover, cost, hours
          and trust. The table pairs them.
        </p>

        <figure>
          <table>
            <thead>
              <tr>
                <th>What the post says</th>
                <th>What the patient asks</th>
                <th>What to publish on your own site</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>&ldquo;We accept medical insurance&rdquo;</td>
                <td>Do you accept mine?</td>
                <td>Each insurer by name, what is covered, date checked</td>
              </tr>
              <tr>
                <td>&ldquo;Free eye check-up&rdquo;</td>
                <td>What does the full examination involve?</td>
                <td>Each test, what it includes, who performs it</td>
              </tr>
              <tr>
                <td>&ldquo;The best eye care in Kampala&rdquo;</td>
                <td>Is this person licensed?</td>
                <td>Name, qualification, council and a link to the register</td>
              </tr>
              <tr>
                <td>&ldquo;Visit us today&rdquo;</td>
                <td>Are you open on Friday?</td>
                <td>Regular and holiday hours, matching the Google profile</td>
              </tr>
              <tr>
                <td>A mall name and a phone number</td>
                <td>Which floor, and near which stage?</td>
                <td>Building, floor, shop number, landmark</td>
              </tr>
            </tbody>
          </table>
        </figure>

        <p>
          You can do all of this without us, starting with the Christmas hours, which cannot wait for a proposal
          anyway. The man with the broken glasses would like a word with the receptionist, when she is back.
        </p>

        <NextStep href="/ai-visibility-check" label="Run the free AI visibility check">
          See whether Google and ChatGPT name your Kampala clinic today.
        </NextStep>
      </PostShell>
    </>
  );
}
