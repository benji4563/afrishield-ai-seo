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

const post = getPost('tour-operator-marketing-in-zanzibar')!;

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
  { id: 'search', label: 'What Google shows for Zanzibar tour operators' },
  { id: 'address', label: 'No office: use a service-area profile' },
  { id: 'verify', label: 'How to verify from home' },
  { id: 'excursions', label: 'One page per excursion, with the tide' },
  { id: 'fees', label: 'Name the marine fee and who pays it' },
  { id: 'licence', label: 'Show the Zanzibar licence' },
  { id: 'compare', label: 'What the guest asks, and where the answer goes' },
  { id: 'order', label: 'The order of work' },
  { id: 'decide', label: 'Before you decide' },
];

const FAQ = [
  {
    q: 'Can I hide my address on my Google Business Profile?',
    a: 'Yes, if you are a service-area business, meaning you go to customers and do not serve them at your address. In the profile, choose Edit profile, then Location, and turn off the public address. Google still needs an address to verify the business, but guests see only the areas you serve.',
  },
  {
    q: 'Do you need a location to have a Google Business Profile?',
    a: 'You need a real place you work from, but not a shop or office that guests can visit. Google says a business qualifies if it makes in-person contact with customers during its stated hours. Online-only businesses, lead generation companies and P.O. box addresses do not qualify.',
  },
  {
    q: 'Can I get a Google Business Profile for free?',
    a: 'Yes. Google describes the Business Profile as free, and that includes appearing on Google Maps and Search. Paid products such as Google Ads are separate and are not needed to create or verify a profile.',
  },
  {
    q: 'Can a Zanzibar tour operator have one profile per beach?',
    a: 'Not for beaches where you only collect guests. Google allows one profile for the whole area a service-area business serves, and that profile can list up to 20 areas, such as Nungwi, Paje and Jambiani. A second profile needs a second location with its own separate staff.',
  },
  {
    q: 'How much is the marine conservation fee at Mnemba?',
    a: 'The Citizen reported in September 2025 that visitors from outside East Africa pay US$25 per adult and US$10 per child in the Mnemba special area, and US$10 per adult and US$5 per child per day in the other marine conservation areas. Check the current notice before quoting it.',
  },
  {
    q: 'How does a Zanzibar tour operator get recommended by ChatGPT?',
    a: 'Publish each excursion as text on your own website, with pick-up areas, duration, tide, group size, price and marine fee, and keep the same facts on your Google profile. Check that robots.txt allows OAI-SearchBot, which ChatGPT search uses. No company can buy or guarantee the recommendation.',
  },
];

const STEPS = [
  {
    name: 'Check the licence',
    text: 'Confirm that the Zanzibar Commission for Tourism licence is current and that the company name on it matches the name on your website and Google profile.',
  },
  {
    name: 'Set the profile type',
    text: 'If guests cannot visit a staffed office with a permanent sign, remove the public address and list the areas you collect guests from.',
  },
  {
    name: 'Verify the profile',
    text: 'If Google offers video, record landmarks near your base, your branded equipment and a document in the business name, in one take from your phone.',
  },
  {
    name: 'Write one page per excursion',
    text: 'State pick-up areas, departure point, duration, tide, group size, price, inclusions, marine fee and cancellation terms in text.',
  },
  {
    name: 'Correct the hours',
    text: 'Set the hours when a person answers, and keep them the same on the website, WhatsApp and the profile.',
  },
  {
    name: 'Ask every guest for a review',
    text: 'Ask each guest, without offering anything in return, to mention the excursion, the pick-up area and the guide.',
  },
  {
    name: 'Test the answers every month',
    text: 'Ask Google and an AI assistant for your excursion from a named beach, without your company name, and record who is named and which facts are quoted.',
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
        data={howToJsonLd(STEPS, 'Tour operator marketing in Zanzibar: the order of work')}
      />

      <PostShell post={post} toc={TOC} faq={FAQ}>
        <ShortAnswer>
          Tour operator marketing in Zanzibar starts with a Google Business Profile, which a firm with no
          staffed office can run without a public address, listing up to 20 areas such as Nungwi and Paje.{' '}
          <strong>
            Then give each excursion its own page with pick-up areas, tide, duration, group size, price and
            marine fee
          </strong>
          , so Google and ChatGPT have facts to quote.
        </ShortAnswer>

        <NextStep href="/ai-visibility-check" label="Run the free AI visibility check">
          Want to know whether AI assistants already name your company?
        </NextStep>

        {post.image ? (
          <EditorialImage src={post.image.src} alt={post.image.alt} priority className="my-10" />
        ) : null}

        <Scene>
          <p>
            Imagine an operator in Jambiani with a van, a share in a boat and a phone that never sleeps. He
            has run day trips for nine years. His office is wherever he is standing.
          </p>
          <p>
            He opens Google on a quiet afternoon to add his business. The form asks for a street address. He
            looks at the street. It has a mango tree, a shop that sells phone credit and no name. He types
            &ldquo;Zanzibar&rdquo;, which is true, and drops the pin near the tree.
          </p>
          <p>
            That evening a couple in Paje ask Google who can collect them for snorkelling on Thursday. They
            get five names. None is his, though at that moment he is parked outside their hotel.
          </p>
        </Scene>

        <h2 id="search">What Google shows for Zanzibar tour operators</h2>

        <p>
          Google&rsquo;s answers for Zanzibar tours lean on Business Profile data, so the profile is the
          first thing to fix. On 30 December 2026 we opened the first 20 Google Maps results for
          &ldquo;tour operator Zanzibar&rdquo;, searching from Cameroon in English. Results change with place
          and day, so this is one dated reading:
        </p>

        <ul>
          <li>
            <strong>six</strong> addresses say no more than &ldquo;Zanzibar&rdquo;, a postcode or a number,
            and a seventh profile shows no address at all;
          </li>
          <li>
            <strong>16 of 20</strong> say they are open 24 hours, which must be exhausting;
          </li>
          <li>
            <strong>three</strong> have no website link, and two more link to Instagram instead.
          </li>
        </ul>

        <p>
          Then we searched for &ldquo;zanzibar day trip tour operator&rdquo; with the region set to Tanzania.
          Google put an AI Overview above the results. It named five local firms and described four of them
          by their Google rating and number of reviews. For the fourth it had little else: the area column
          said &ldquo;Zanzibar&rdquo;, exactly as vague as the address on the firm&rsquo;s own profile.
        </p>

        <p>
          The same answer finished by asking the traveller for their hotel area, so that it could work out
          who offers the best pick-up. That question is the opening. Few things are easier to publish than
          the list of beaches you drive to.
        </p>

        <h2 id="address">No office: use a service-area profile</h2>

        <p>
          A Zanzibar operator who collects guests and has no staffed office should set up a service-area
          profile, which shows the places served and hides the address. Google&rsquo;s{' '}
          <a href="https://support.google.com/business/answer/9157481?hl=en" rel="noopener">
            service-area help page
          </a>{' '}
          defines it as a business that visits customers and does not serve them at its own address. Its
          examples are plumbers and cleaners, not dhow captains; applying it to hotel pick-ups is our
          reading. The rules that matter on the island:
        </p>

        <ul>
          <li>
            <strong>Up to 20 areas</strong>, named by town or postcode, not drawn as a circle. Nungwi,
            Kendwa, Matemwe, Paje, Jambiani and Stone Town use six.
          </li>
          <li>
            <strong>About two hours&rsquo; drive</strong> from your base is the outer limit Google suggests.
          </li>
          <li>
            <strong>One profile</strong> for the whole area. A profile per beach breaks the rules unless
            each has its own location and staff.
          </li>
          <li>
            <strong>No borrowed address.</strong> Google&rsquo;s{' '}
            <a href="https://support.google.com/business/answer/3038177?hl=en" rel="noopener">
              guidelines
            </a>{' '}
            rule out P.O. boxes and virtual offices, and its{' '}
            <a href="https://support.google.com/business/answer/13763036?hl=en" rel="noopener">
              eligibility page
            </a>{' '}
            rules out a service held at a location you neither own nor represent. A friendly hotel lobby is
            not your office.
          </li>
        </ul>

        <p>
          If you do have an office with a permanent sign and staff, show it, even when the lane has no name.
          Google lets you{' '}
          <a href="https://support.google.com/business/answer/2853879?hl=en" rel="noopener">
            place the pin on the map yourself
          </a>{' '}
          when there is no street number, and accepts a nearby landmark where the official address does not
          lead to the door. An office in Shangani and pick-ups across the island make you a hybrid: show the
          address and list the areas too.
        </p>

        <h2 id="verify">How to verify from home</h2>

        <p>
          A service-area operator can verify with a phone video that shows the neighbourhood, the equipment
          and proof of control, if Google offers that method. Google picks the options, and you cannot change
          them. Where video is offered,{' '}
          <a href="https://support.google.com/business/answer/14271705?hl=en" rel="noopener">
            its instructions
          </a>{' '}
          suit an island with few street signs:
        </p>

        <ul>
          <li>
            <strong>Where you work:</strong> street signs or nearby landmarks. Working from home, you may
            film what stands around it. The mango tree finally has a job.
          </li>
          <li>
            <strong>That you exist:</strong> snorkels, life jackets, branded shirts or business cards.
          </li>
          <li>
            <strong>That you are in charge:</strong> unlock the branded van, or show a permit or invoice
            whose name matches the profile.
          </li>
        </ul>

        <p>
          Film live, in one take of at least 30 seconds, without other people&rsquo;s faces, bank details or
          ID numbers. Google says the review can take up to five business days. Until it passes, the profile
          is a form you have filled in.
        </p>

        <h2 id="excursions">One page per excursion, with the tide</h2>

        <p>
          Every excursion needs its own page that states pick-up areas, departure point, duration, tide,
          group size, price, inclusions and cancellation terms in text. We opened four sites that sell
          Mnemba snorkelling and appear on the first page for that trip. All four show a price, starting
          between $40 and $60 a person. The gaps are elsewhere:
        </p>

        <ul>
          <li>
            One describes a &ldquo;full-day trip&rdquo;, gives its duration as six hours, then sells a shared
            version of half a day, all on one page. A guest can ask which is which. An assistant may simply
            choose.
          </li>
          <li>
            Three say hotel pick-up is extra or priced by zone. None of the pages we read lists the price per
            zone, so a couple in Paje cannot add it up.
          </li>
          <li>
            Two say that the sandbank stop depends on the tide, which is the sentence that prevents a bad
            review. We did not find it on the other two.
          </li>
        </ul>

        <p>Here is a paragraph an assistant could use. The brackets are yours to fill:</p>

        <p>
          &ldquo;Shared snorkelling trip off Mnemba, [number] guests at most. We collect from Paje and
          Jambiani at [time] for [price] a person and leave by boat from [beach]. The trip takes [hours]
          hours. The sandbank shows only at low tide, so departure moves with the tide and we confirm the
          time the evening before.&rdquo;
        </p>

        <p>
          Then write the honest line for the wrong day: what you do if the wind is up, and whether the money
          comes back.
        </p>

        <h2 id="fees">Name the marine fee and who pays it</h2>

        <p>
          A sea excursion page should give the marine conservation fee in figures, because Mnemba has two of
          them and one is two and a half times the other. Zanzibar&rsquo;s Ministry of Blue Economy and
          Fisheries published the charges in force from 1 September 2025, and{' '}
          <a
            href="https://www.thecitizen.co.tz/tanzania/zanzibar/zanzibar-revises-marine-conservation-entry-fees-10751160"
            rel="noopener"
          >
            The Citizen reported them
          </a>
          . Visitors from outside East Africa pay:
        </p>

        <ul>
          <li>
            <strong>US$25</strong> per adult and US$10 per child in the Mnemba special area;
          </li>
          <li>
            <strong>US$10</strong> per adult and US$5 per child, per day, in the other marine conservation
            areas, including the wider Mnemba area and Menai Bay.
          </li>
        </ul>

        <p>
          East African citizens pay TZS 5,000 per adult in those other areas, and residents of Tanzania have
          a rate of their own. For a visiting couple, the difference between the two Mnemba charges is US$30.
        </p>

        <p>
          Three of the four pages say that conservation, entrance or government fees are included. We found
          the amount, or the zone it covers, on none of them. Google&rsquo;s AI Overview was warning
          travellers the same day about marine fees of &ldquo;$10&ndash;$25 depending on area&rdquo;. The
          machine had the range. The operators had the boats. We worked from a press report,
          so confirm the figures with the ministry, then publish them with the date.
        </p>

        <h2 id="licence">Show the Zanzibar licence</h2>

        <p>
          Your site should show the licence issued by the Zanzibar Commission for Tourism, with its number
          and expiry date, because a mainland licence does not answer the same question. Since March 2025 the
          Commission has issued licences only online, and holders must{' '}
          <a
            href="https://www.thecitizen.co.tz/tanzania/zanzibar/zanzibar-moves-to-online-only-licensing-for-tourism-operators-10750160"
            rel="noopener"
          >
            print and display them at their premises
          </a>
          . If your premises are a van, the website is where a guest will look.
        </p>

        <p>
          It matters more this year. In January 2026 the Commission{' '}
          <a
            href="https://www.thecitizen.co.tz/tanzania/zanzibar/zanzibar-warns-against-illegal-registration-of-tourism-businesses-10751780"
            rel="noopener"
          >
            warned against firms fronted by proxies
          </a>
          ; the same report says the Tourism Act of 2009 reserves tour companies and guiding for Zanzibaris.
          A properly licensed local firm holds something a rival cannot simply copy, and should say so. One of the
          four Mnemba sites describes itself as licensed. We saw no number beside the word on any of them.
        </p>

        <p>
          The Commission&rsquo;s own website did not open for us on 30 December, so we rely on newspaper
          reports here. This is general information, not legal advice.
        </p>

        <h2 id="compare">What the guest asks, and where the answer goes</h2>

        <p>
          Each question a guest asks before a day trip has one right place for its answer: the profile, the
          excursion page or both. The table sorts them.
        </p>

        <figure>
          <table>
            <thead>
              <tr>
                <th>What the guest asks</th>
                <th>What to publish</th>
                <th>Where</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Do you collect from my beach?</td>
                <td>Each area, with the pick-up price</td>
                <td>Profile service areas and every page</td>
              </tr>
              <tr>
                <td>How long are we out?</td>
                <td>One duration, door to door</td>
                <td>Excursion page</td>
              </tr>
              <tr>
                <td>Will we see the sandbank?</td>
                <td>The tide it needs, and what happens without it</td>
                <td>Excursion page</td>
              </tr>
              <tr>
                <td>What is the total?</td>
                <td>Trip, transfer and marine fee, added up</td>
                <td>Excursion page</td>
              </tr>
              <tr>
                <td>Are you licensed?</td>
                <td>Number and expiry date</td>
                <td>Website footer and About page</td>
              </tr>
              <tr>
                <td>Will someone answer tonight?</td>
                <td>The hours a person replies</td>
                <td>Profile and WhatsApp</td>
              </tr>
            </tbody>
          </table>
        </figure>

        <h2 id="order">The order of work</h2>

        <p>
          The order of work is licence, profile type, verification, excursion pages, hours, reviews and a
          monthly test. The profile comes before the pages because it is what Google repeated in our search.
        </p>

        <ol>
          <li>
            <strong>Check the licence</strong>: current, and in the same name as everything else.
          </li>
          <li>
            <strong>Set the profile type</strong>: service area without an office, hybrid with one.
          </li>
          <li>
            <strong>Verify the profile</strong>, by video if Google offers it.
          </li>
          <li>
            <strong>Write one page per excursion</strong>, starting with the trip you sell most.
          </li>
          <li>
            <strong>Correct the hours</strong> to the ones when somebody answers.
          </li>
          <li>
            <strong>Ask every guest for a review</strong> naming the trip, the pick-up area and the guide,
            with nothing offered in return.
          </li>
          <li>
            <strong>Test the answers every month</strong> with one excursion and one beach.
          </li>
        </ol>

        <p>
          Two technical checks go with the pages. Your robots.txt should allow OAI-SearchBot, because{' '}
          <a href="https://developers.openai.com/api/docs/bots" rel="noopener">
            OpenAI
          </a>{' '}
          uses it to surface sites in ChatGPT search. And if you use booking software, ask whether it connects
          to{' '}
          <a
            href="https://developers.google.com/actions-center/verticals/things-to-do/overview"
            rel="noopener"
          >
            Google&rsquo;s Things to do
          </a>
          , since Google tells tour operators to try a connectivity partner first.
        </p>

        <p>
          We tested Google for this post, not ChatGPT. Our earlier evidence on assistants is in{' '}
          <a href="/research">AfriShield Research</a>. For structured data and crawler settings, see{' '}
          <a href="/blog/how-to-get-a-safari-company-recommended-by-ai">
            how to get a safari company recommended by AI
          </a>
          ; if you also sell mainland trips, see{' '}
          <a href="/blog/seo-for-safari-companies-in-tanzania">SEO for safari companies in Tanzania</a>; and
          if a hotel sends you guests, its side of the story is in{' '}
          <a href="/blog/hotel-marketing-in-zanzibar">hotel marketing in Zanzibar</a>.
        </p>

        <h2 id="decide">Before you decide</h2>

        <p>
          Before paying anyone, a Zanzibar operator should verify the profile and write one excursion page,
          because both can be done from a phone and neither needs an agency.
        </p>

        <p>
          <strong>Cost factors.</strong> The profile is free. Money goes on the website if you have none, on
          photographs of your own boat and guides, and on translation: Italy and Poland were the largest
          visitor markets in November 2026, at 10.0 and 8.9 percent of{' '}
          <a
            href="http://ocgs.go.tz/news/monthly-tourism-statistical-release-november-2026"
            rel="noopener"
          >
            80,167 arrivals
          </a>
          . We did not research what agencies on the island charge, so we will not guess. Our own rates are on
          the <a href="/pricing">pricing page</a>.
        </p>

        <p>
          <strong>Options.</strong> Do it yourself, in the order above. Stay with booking platforms and hotel
          desks, which bring guests now and keep a share of each one. Or hire help for the pages and the
          monthly test; our work{' '}
          <a href="/for-tourism-hospitality">for tourism and hospitality</a> describes what that includes.
        </p>

        <p>
          <strong>Who should wait.</strong> A firm whose licence is not in order. A firm that passes its
          guests to another boat and does not want to say whose. And a firm already full through two hotels
          it trusts, which needs a complete profile and a good night&rsquo;s sleep more than it needs us.
        </p>

        <p>
          <strong>Risks.</strong> An invented address can get a profile suspended. A printed
          marine fee goes stale when the ministry changes it. And &ldquo;open 24 hours&rdquo; is a promise
          somebody will test at three in the morning.
        </p>

        <p>
          <strong>Questions to ask an agency.</strong> Will the profile stay in my own Google account? Which
          excursions and beaches will you test, and will I see the raw answers? Who checks the tide, fee and
          safety lines before they go live? What do I keep if I leave?
        </p>

        <p>
          Expect service-area changes to show within about 48 hours of approval, as Google puts it.
          Recommendations take longer, because they also depend on reviews, and nobody can promise the month.
        </p>

        <NextStep href="/ai-visibility-check" label="Run the free AI visibility check">
          See what AI assistants say about your company before the next guest asks from their hotel.
        </NextStep>
      </PostShell>
    </>
  );
}
