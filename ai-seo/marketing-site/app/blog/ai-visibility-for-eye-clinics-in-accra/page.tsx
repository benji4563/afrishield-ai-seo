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

const post = getPost('ai-visibility-for-eye-clinics-in-accra')!;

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
  { id: 'search', label: 'What five Accra searches showed on 27 December 2026' },
  { id: 'captions', label: 'Instagram tells ChatGPT’s search crawler to stay out' },
  { id: 'branches', label: 'One page per branch, with the days and the tests' },
  { id: 'dvla', label: 'The driver’s licence eye test deserves its own page' },
  { id: 'price', label: 'Cedi prices, NHIS and private insurance' },
  { id: 'licence', label: 'Publish your current licence: the public list is old' },
  { id: 'profile', label: 'The Google profile, and an address people can find' },
  { id: 'decide', label: 'Before you decide: costs, options and who should wait' },
  { id: 'order', label: 'The order of work for an Accra eye clinic' },
  { id: 'compare', label: 'What the caption says against what the patient asks' },
];

const FAQ = [
  {
    q: 'How does an eye clinic in Accra get recommended by ChatGPT?',
    a: 'It needs a website that states, in text, what a patient asks for: the neighbourhood and landmark, the days the optometrist is in, the tests offered at each branch, cedi prices, insurers and the current licence. The site’s robots.txt should allow OAI-SearchBot, the crawler OpenAI uses for ChatGPT search. This makes a recommendation possible, not certain.',
  },
  {
    q: 'Can ChatGPT read my clinic’s Instagram captions?',
    a: 'Instagram asks OpenAI’s crawlers not to. On 27 December 2026 its robots.txt file blocked GPTBot by name and blocked every crawler it does not list, and OAI-SearchBot was not on the list. Google’s crawler is allowed, so captions can still appear in Google results. ChatGPT may learn the same facts from other sites, which is a reason to publish them on yours.',
  },
  {
    q: 'How much is an eye test in Accra?',
    a: 'One Accra optical group listed GH₵200 for an eye test on its website on 27 December 2026, with GH₵100 for the eye test for a new driver’s licence and GH₵80 for a renewal. That is one provider’s list, not a city average. Ask what the test includes, because a check for glasses and a full examination are different services.',
  },
  {
    q: 'Do I need an eye test to renew a driver’s licence in Ghana?',
    a: 'Yes. The Driver and Vehicle Licensing Authority lists an eye test among the requirements for a new licence, a renewal and a replacement. Some eye clinics in Accra say on their websites that they are DVLA-accredited test centres. Confirm the accreditation and the branch before you travel, because a clinic may offer the test at only some of its locations.',
  },
  {
    q: 'Does NHIS cover eye tests and glasses in Ghana?',
    a: 'The National Health Insurance Authority’s benefits page lists refraction, visual fields, cataract removal and eyelid surgery under eye care services. It lists optical aids among the exclusions, so spectacles are not covered. A clinic must also accept NHIS for you to use the card there, and not every private clinic does, so call first.',
  },
  {
    q: 'How do I check that an eye clinic in Ghana is licensed?',
    a: 'Ask to see the licence from the Health Facilities Regulatory Agency, HeFRA, which must be displayed in a prominent place. HeFRA also publishes a list of facilities with valid licences, but the copy online in December 2026 dates from October 2025. Optometrists register with the Allied Health Professions Council and renew their PIN each December.',
  },
];

const STEPS = [
  {
    name: 'Renew, then write down the dates',
    text: 'Complete the Allied Health Professions Council renewal for each optometrist, check the expiry date on the HeFRA licence and keep both dates in one place.',
  },
  {
    name: 'Empty the captions into one document',
    text: 'Go through the last year of Instagram and Facebook posts and copy out every fact: days, hours, tests, insurers, branch phone numbers, directions and prices.',
  },
  {
    name: 'Publish one page per branch',
    text: 'Give each branch its own page with the landmark, opening days, the days an optometrist or ophthalmologist is in, the tests done there and the phone number.',
  },
  {
    name: 'Add the price and insurance page',
    text: 'List each test with its price in cedis and what it includes, name each insurer, say whether you accept NHIS, and date the page.',
  },
  {
    name: 'Match the Google Business Profile',
    text: 'Use the same address, hours and phone number as the branch page, link to that page, and set special hours for public holidays.',
  },
  {
    name: 'Allow the crawlers and test every month',
    text: 'Confirm that robots.txt allows OAI-SearchBot and Googlebot, then ask ChatGPT and Google for an eye clinic in your neighbourhood without typing your name, and keep the answers.',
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
        data={howToJsonLd(STEPS, 'AI visibility for an eye clinic in Accra: the order of work')}
      />

      <PostShell post={post} toc={TOC} faq={FAQ}>
        <ShortAnswer>
          AI visibility for eye clinics in Accra depends on facts published outside Instagram, because{' '}
          <strong>on 27 December 2026 Instagram&rsquo;s robots.txt blocked every crawler it does not list,
          including OAI-SearchBot, which feeds ChatGPT search</strong>. Put your opening days, branches, tests,
          cedi prices, insurers and current licence in text on your own website, then match them on Google.
        </ShortAnswer>

        <NextStep href="/ai-visibility-check" label="Run the free AI visibility check">
          Want to know whether ChatGPT and Google already name your clinic?
        </NextStep>

        <EditorialImage src={post.image!.src} alt={post.image!.alt} priority className="my-10" />

        <Scene>
          <p>
            A teacher in Labone notices on a Saturday morning that the bus signs have gone soft at the edges. She
            asks ChatGPT for an eye clinic nearby that is open today. It suggests two hospitals across town and
            advises her to call ahead.
          </p>
          <p>
            There is a clinic four streets away. It is open. It said so on Thursday, in an Instagram caption,
            under a photograph of a very handsome pair of frames, between a pin emoji and eleven hashtags.
          </p>
        </Scene>

        <h2 id="search">What five Accra searches showed on 27 December 2026</h2>

        <p>
          Clinics, opticians and hospitals held 29 of the 50 results we read across five Accra eye-care searches
          on 27 December 2026 with their own websites, and Instagram and Facebook held 11. We used a search tool
          set to Accra and sorted the first ten results of each search by publisher. Your phone will show a
          slightly different order.
        </p>

        <ul>
          <li>
            <strong>&ldquo;eye clinic Accra opening hours eye test price optometrist&rdquo;</strong>: eight clinic
            and hospital websites, one Facebook post and a job page.
          </li>
          <li>
            <strong>&ldquo;how much is an eye test in Accra cedis&rdquo;</strong>: five clinic websites. In the
            excerpts, only one of them gave a price for a standard test.
          </li>
          <li>
            <strong>&ldquo;eye clinic near me Labone Accra open Saturday&rdquo;</strong>: the results that
            mentioned Labone were an Instagram profile and a Facebook page. The websites belonged to clinics in
            other areas.
          </li>
          <li>
            <strong>&ldquo;optician Spintex Accra glasses insurance accepted eye test&rdquo;</strong>: two of the
            first three results were Instagram reels, with the insurance answer in the caption.
          </li>
          <li>
            <strong>&ldquo;ai visibility for eye clinics in accra&rdquo;</strong>, the query this post targets:
            eye hospitals, social posts, an air-quality page and our own Nairobi guide. Nothing for the person who
            runs an Accra clinic.
          </li>
        </ul>

        <p>
          This is a harder market than Kampala, where no clinic&rsquo;s own website reached page one in the
          searches behind our guide to{' '}
          <a href="/blog/ai-visibility-for-eye-clinics-in-kampala">AI visibility for eye clinics in Kampala</a>.
          In Accra some of your competitors have already done the work. One optical group appeared in three of the
          four patient searches, and its site lists prices in cedis, twelve insurers by name and each
          branch&rsquo;s hours. We cannot prove that is why it ranks. We can say it had the answers written down.
        </p>

        <h2 id="captions">Instagram tells ChatGPT&rsquo;s search crawler to stay out</h2>

        <p>
          Instagram&rsquo;s robots.txt file, the page that tells crawlers what they may read, blocks OpenAI&rsquo;s
          GPTBot by name and ends with a rule that blocks every crawler it has not listed. OAI-SearchBot, the
          crawler behind ChatGPT search, is not listed. Google&rsquo;s and Bing&rsquo;s crawlers are listed and may
          read most of the site, which is how those reels reached page one.
        </p>

        <p>
          Facebook is slightly different. Its file names OAI-SearchBot and lets it read the{' '}
          <code>/business/</code> section, then blocks the rest. Your clinic&rsquo;s page is in the rest. Both
          files can change without notice, so check them yourself: add <code>/robots.txt</code> to either address.
        </p>

        <p>
          OpenAI&rsquo;s documentation says sites that opt out of OAI-SearchBot will not be shown in ChatGPT search
          answers. So a clinic that keeps its facts only in captions has let Instagram opt out on its behalf. This
          does not mean ChatGPT knows nothing about you. It may find you through a directory, an insurer or a news
          item. It means that the version you wrote is the one it was asked not to read.
        </p>

        <p>
          The captions themselves are often good. One reel we opened packed daily testing, private insurance,
          walk-in service and four branch phone numbers into a few lines. That is half a website. It simply lives in
          a place that locks the door behind it. Lagos opticians have the same habit, and the{' '}
          <a href="/blog/ai-visibility-for-opticians-in-lagos">AI visibility guide for opticians in Lagos</a> covers
          the premises and practitioner registrations to publish there.
        </p>

        <h2 id="branches">One page per branch, with the days and the tests</h2>

        <p>
          An Accra eye clinic with several branches needs one page per branch, because opening days, staff and
          equipment differ between them. The searches showed it twice. One Facebook post advertised Sunday service
          at a single branch only. One website explained that two of its six branches do the driver&rsquo;s licence
          test. A patient in Spintex who reads &ldquo;we are open Sundays&rdquo; and arrives at the wrong branch
          has been misinformed by a true statement.
        </p>

        <p>Each branch page should state, in sentences:</p>

        <ul>
          <li>the neighbourhood, the street, the building and the landmark a driver would recognise;</li>
          <li>opening hours for weekdays, Saturday, Sunday and public holidays;</li>
          <li>the days the optometrist is in, and the ophthalmologist, if those differ from opening hours;</li>
          <li>the tests done there, and the tests that mean a trip to another branch;</li>
          <li>how long lenses and frames usually take at that branch, if you can keep the promise.</li>
        </ul>

        <p>
          A single-branch clinic needs one such page. It should name its neighbourhood in a sentence, not only on
          a map, since the Labone search shows how little competition there is for one.
        </p>

        <h2 id="dvla">The driver&rsquo;s licence eye test deserves its own page</h2>

        <p>
          Ghana&rsquo;s Driver and Vehicle Licensing Authority requires an eye test for a new licence, a renewal and
          a replacement, so an accredited clinic has a service people must buy on a deadline. DVLA&rsquo;s services
          page lists the test for each. When we searched for it, one Accra clinic&rsquo;s own page on the DVLA test
          appeared among DVLA&rsquo;s pages.
        </p>

        <p>
          If you are accredited, publish a page that says so and answers what a driver asks: which branch, which
          days, what to bring, the fee in cedis, and how the result reaches DVLA. If you are not accredited, do not
          write the page. If you stopped being accredited, find the old caption that says otherwise. It is still
          recruiting drivers on your behalf.
        </p>

        <h2 id="price">Cedi prices, NHIS and private insurance</h2>

        <p>
          Publish each test with its price in cedis and what it includes, because only one of
          the five clinic sites in our price search showed one, and because the Bank of Ghana prohibits unlicensed pricing in foreign currency. Its notice of 27 August 2025, BG/GOV/SEC/2025/26,
          covers pricing and advertising of goods and services by residents, and lists online sales among its
          examples.
        </p>

        <p>
          The one dated example we can give comes from a single Accra optical group, which on 27 December 2026
          listed GH₵200 for an eye test, GH₵100 for a new driver&rsquo;s licence test and GH₵80 for a renewal. It is
          not an average, and it is not advice on what to charge.
        </p>

        <p>Insurance needs two separate answers:</p>

        <ul>
          <li>
            <strong>NHIS.</strong> The National Health Insurance Authority lists refraction, visual fields and
            cataract removal as covered, and optical aids as excluded. Say plainly whether you accept NHIS. A
            &ldquo;no&rdquo; in text saves both sides a trip.
          </li>
          <li>
            <strong>Private insurers.</strong> &ldquo;Private health insurance accepted&rdquo; does not match a
            question that names one insurer. List each by name, with the date you last checked.
          </li>
        </ul>

        <h2 id="licence">Publish your current licence: the public list is old</h2>

        <p>
          An Accra eye clinic should show its current licence dates on its own website, because the public list a
          patient or an assistant can find dates from October 2025. The Health Facilities Regulatory Agency, HeFRA,
          publishes a PDF of facilities with valid licences. We counted 48 lines in Greater Accra for eye clinics,
          optometry centres and optical centres. Fifteen carry an expiry date that has already passed, and seven
          more expire on 31 December 2026.
        </p>

        <p>
          That says nothing about whether those clinics have renewed. Many may have. The point is that the file
          cannot tell anyone, and your website can.
        </p>

        <p>
          The second date is this week. The Allied Health Professions Council, which registers optometrists, issued
          a notice on 9 December 2026 asking professionals to complete their licence renewal by 31 December. HeFRA&rsquo;s
          own requirements for an optometry centre say the practitioner in charge must be in good standing with
          that council. So once the renewals are through, write one line per clinician: name, qualification,
          council, and the year the PIN covers. Add the HeFRA licence type and its expiry date.
        </p>

        <p>
          We looked for a published rule from either body on how optometrists in Ghana may advertise and did not
          find one online. That is not proof there is none. Ask the Council before running discounts, patient
          stories or &ldquo;best in Accra&rdquo;. This post is not legal advice.
        </p>

        <h2 id="profile">The Google profile, and an address people can find</h2>

        <p>
          The Google Business Profile puts a clinic on the map, but it needs an address a stranger can follow, and
          some Accra listings do not have one. We read the first 20 map listings for &ldquo;eye clinic in
          Accra&rdquo; on 27 December 2026. One gave its address as &ldquo;Accra&rdquo;. This is correct. Another
          gave only a GhanaPostGPS code, and a third only a map code.
        </p>

        <ul>
          <li>
            <strong>Address:</strong> street, building and landmark first, digital address after it, spelled the
            same way as on the branch page.
          </li>
          <li>
            <strong>Website link:</strong> six of the 20 listings had none, so the caption problem reaches the map
            as well. Link each profile to its own branch page.
          </li>
          <li>
            <strong>Holiday hours:</strong> 14 of the 20 showed opening hours for Friday 1 January and five showed
            closed. Google advises confirming hours for official holidays even when they do not change.
          </li>
          <li>
            <strong>Reviews:</strong> counts ran from none to 1,577. Google says local results rest mainly on
            relevance, distance and popularity. Ask every patient, whatever you expect them to write, and offer
            nothing in return.
          </li>
        </ul>

        <p>
          Being visible is still not the same as being recommended. When{' '}
          <a href="/research">AfriShield Research</a> tested 31 eye-care practices in Douala and Yaoundé in November
          2026, ChatGPT could describe all of them by name and recommended two. We have not run that test in Accra.
        </p>

        <h2 id="decide">Before you decide: costs, options and who should wait</h2>

        <p>
          Most of the cost is staff time, and a clinic whose licences are not yet renewed should finish that before
          it spends anything on visibility. We have no verified price for this work in Accra, so here are the
          factors that move it.
        </p>

        <ul>
          <li>
            <strong>Costs.</strong> The Google profile and the copying-out of captions are free. A website, its
            hosting and photography are not. The number of branches matters most, since each needs its own page,
            its own profile and someone who updates both.
          </li>
          <li>
            <strong>Options.</strong> Stay on Instagram and accept that it serves people who already follow you;
            add a small site with a page per branch, which suits most clinics; or hire help for the pages, reviews
            and monthly tests. Our <a href="/ai-seo/accra">AI SEO service in Accra</a> is the third option, and the
            second one does not need us.
          </li>
          <li>
            <strong>Who should wait.</strong> A clinic moving premises in the next few months. A clinic with no one
            to answer the phone it is about to publish. And a clinic booked out for weeks, whose next hire should
            be an optometrist.
          </li>
          <li>
            <strong>Risks.</strong> A price nobody updates becomes an argument at reception. An insurer named after
            the contract ends does the same, with paperwork. And clinics that already rank here have a head start,
            so expect months, not weeks, on city-wide searches.
          </li>
          <li>
            <strong>Questions to ask an agency.</strong> Who owns the domain and the Google profile? Who changes
            the hours when we change them? Which questions will you test each month, and may we see the raw
            answers? The longer list is in our guide to{' '}
            <a href="/blog/seo-company-accra-ghana">choosing an SEO company in Accra</a>.
          </li>
        </ul>

        <h2 id="order">The order of work for an Accra eye clinic</h2>

        <p>
          Start with the renewals due on 31 December, then move facts out of captions and into branch pages, then
          match Google to them. The pages come before the profile so that the profile has something to link to.
        </p>

        <ol>
          <li>
            <strong>Renew, then write down the dates</strong> for each optometrist and for the facility.
          </li>
          <li>
            <strong>Empty the captions into one document.</strong> A year of posts is an afternoon, plus some
            surprise at what you once promised.
          </li>
          <li>
            <strong>Publish one page per branch</strong>, in text.
          </li>
          <li>
            <strong>Add the price and insurance page</strong>, in cedis and dated, with NHIS answered.
          </li>
          <li>
            <strong>Match the Google Business Profile</strong> to each page, public holidays included.
          </li>
          <li>
            <strong>Allow the crawlers and test every month</strong>: &ldquo;eye clinic in Labone open on
            Saturday&rdquo;, without your name in the question.
          </li>
        </ol>

        <h2 id="compare">What the caption says against what the patient asks</h2>

        <p>
          A caption announces the clinic to followers, while a patient asks about one branch, one day, one price
          and one insurer. The table pairs them.
        </p>

        <figure>
          <table>
            <thead>
              <tr>
                <th>What the caption says</th>
                <th>What the patient asks</th>
                <th>What to put on your website</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>&ldquo;Testing available every day&rdquo;</td>
                <td>Is the Spintex branch open on Sunday?</td>
                <td>Hours for each branch, and the days the optometrist is in</td>
              </tr>
              <tr>
                <td>&ldquo;Private health insurance accepted&rdquo;</td>
                <td>Do you take mine? Do you take NHIS?</td>
                <td>Each insurer by name, a clear answer on NHIS, a date</td>
              </tr>
              <tr>
                <td>&ldquo;DM for price&rdquo;</td>
                <td>How much is the test?</td>
                <td>Price in cedis, and what the test includes</td>
              </tr>
              <tr>
                <td>&ldquo;DVLA eye test done here&rdquo;</td>
                <td>Which branch, and what do I bring?</td>
                <td>Accreditation, branch, days, documents, fee</td>
              </tr>
              <tr>
                <td>&ldquo;Qualified professionals&rdquo;</td>
                <td>Are you licensed for 2027?</td>
                <td>Names, council, PIN year, HeFRA expiry date</td>
              </tr>
            </tbody>
          </table>
        </figure>

        <p>
          Keep the Instagram account. The frames are handsome and your followers like them. Just let the website
          say the clinic is open on Saturday, so that somebody can tell the teacher in Labone.
        </p>

        <NextStep href="/ai-visibility-check" label="Run the free AI visibility check">
          See what ChatGPT and Google say about your Accra clinic today.
        </NextStep>
      </PostShell>
    </>
  );
}
