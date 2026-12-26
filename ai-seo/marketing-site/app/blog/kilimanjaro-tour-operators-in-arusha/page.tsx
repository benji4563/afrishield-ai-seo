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

const post = getPost('kilimanjaro-tour-operators-in-arusha')!;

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
  { id: 'search', label: 'What a climber finds before finding you' },
  { id: 'licence', label: 'Publish a licence that is valid in January' },
  { id: 'summit', label: 'State a summit rate with its method' },
  { id: 'porters', label: 'Give the porter load and pay in figures' },
  { id: 'descent', label: 'Write down what happens when a climber is ill' },
  { id: 'price', label: 'Itemise the price against the current tariff' },
  { id: 'compare', label: 'What the climber asks, and what proves it' },
  { id: 'order', label: 'The order of work, ending with a ChatGPT test' },
  { id: 'decide', label: 'Before you decide' },
];

const FAQ = [
  {
    q: 'How can I check that a Kilimanjaro operator in Arusha is licensed?',
    a: 'Search the company name in the tour operator register on the website of the Ministry of Natural Resources and Tourism, which shows an activity, a location and a licence number for each entry. Then ask for a copy of the licence and read the expiry date. The licence form in the 2015 regulations is valid until 31 December, so a climb in January needs the new one.',
  },
  {
    q: 'What is a good Kilimanjaro summit success rate?',
    a: 'There is no audited public figure to compare against. A study of the Marangu route published in 2009 found that 111 of 181 trekkers with complete data, or 61 percent, reached the summit. An operator rate is only meaningful with its period, its route, the number of climbers who started and the point counted as the summit.',
  },
  {
    q: 'How much are the Kilimanjaro park fees for 2026 and 2027?',
    a: 'The Tanzania National Parks tariff valid from 1 July 2026 to 30 June 2027 lists TZS 178,850 entrance for a non-resident adult, TZS 127,750 a night for public camping, TZS 153,300 a night for huts and TZS 51,100 for rescue. Guide and porter fees are listed separately.',
  },
  {
    q: 'Should I book a Kilimanjaro climb in Arusha or in Moshi?',
    a: 'Either can work, because the company matters more than the town. Moshi is closer to the mountain: the park brochure puts its headquarters at Marangu gate 41 km from Moshi. Ask an Arusha operator which gate the climb starts from, how long the drive takes, where you sleep the night before and whether the transfer is included.',
  },
  {
    q: 'How much weight can a Kilimanjaro porter carry?',
    a: 'Official documents differ. Licensing guidelines from the tourism ministry say no more than 20 kg at any one time, the 2003 mountain park regulations say 18 to 25 kg, and a 2019 park brochure says 25 kg including personal belongings. The Kilimanjaro Porters Assistance Project asks for 20 kg of company gear, not counting the porter’s own kit.',
  },
  {
    q: 'How does an Arusha climbing company get recommended by ChatGPT?',
    a: 'Give ChatGPT statements it can confirm somewhere else: a current licence number, one page per route with days and camps, a summit rate with its method, the porter load limit and an itemised price. Check that robots.txt allows OAI-SearchBot. Reviews that name the route and the guide add outside evidence. No company can buy or guarantee the recommendation.',
  },
];

const STEPS = [
  {
    name: 'Renew the licence and update the site',
    text: 'Confirm that the licence for the new year has been issued, then replace the old number, activity and expiry date everywhere they appear on the site.',
  },
  {
    name: 'Correct the park fees',
    text: 'Search the site for old dollar park fees, compare each with the current Tanzania National Parks tariff and write the tariff period beside every figure.',
  },
  {
    name: 'Count your own summits',
    text: 'Take the climb records for a fixed period and count, for each route, how many climbers started and how many reached Uhuru Peak.',
  },
  {
    name: 'Publish a safety and crew page',
    text: 'State who guides, what is measured and carried, how a sick climber comes down, the porter load limit, the daily wage and how tips are shared.',
  },
  {
    name: 'Give each route its own page',
    text: 'List the days, the camp and altitude for each night, the starting gate, the drive from Arusha and an itemised price.',
  },
  {
    name: 'Ask every climber for a review',
    text: 'Ask each climber, whether they reached the summit or not, to mention the route, the number of days and the guide.',
  },
  {
    name: 'Test the assistants every month',
    text: 'Ask ChatGPT, Gemini and Perplexity the same climber questions without your company name, and record who is named and which page is cited.',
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
        data={howToJsonLd(
          STEPS,
          'How a Kilimanjaro operator in Arusha prepares to be recommended by AI assistants',
        )}
      />

      <PostShell post={post} toc={TOC} faq={FAQ}>
        <ShortAnswer>
          To get recommended by AI, Kilimanjaro tour operators in Arusha should publish facts an
          assistant can check: a tourism licence valid past 31 December, a summit rate with its method,
          the porter load limit, and park fees from the Tanzania National Parks tariff for July 2026 to
          June 2027. <strong>Reviews that name the route then confirm them.</strong> Nobody can guarantee
          a recommendation.
        </ShortAnswer>

        <NextStep href="/ai-visibility-check" label="Run the free AI visibility check">
          Want to know whether ChatGPT already names your company?
        </NextStep>

        {post.image ? (
          <EditorialImage src={post.image.src} alt={post.image.alt} priority className="my-10" />
        ) : null}

        <Scene>
          <p>
            Imagine a teacher in Leeds who turns fifty in August and has decided, in front of witnesses, to
            climb Kilimanjaro. She has fourteen quotes. The cheapest is less than half the dearest. All
            fourteen companies are passionate, experienced and number one.
          </p>
          <p>
            She is not worried about the view. She is worried about the fourth night, when her head hurts
            and somebody has to decide whether she goes up or down. So she asks ChatGPT: which licensed
            operator in Arusha runs an eight-day climb, how many of its climbers reach the top, and what
            happens if I get sick?
          </p>
          <p>
            One of the fourteen, a small firm near the Clock Tower, has a very good answer. Its head guide
            has turned people around for years and can explain exactly how. The website has a photograph of
            the summit sign.
          </p>
        </Scene>

        <h2 id="search">What a climber finds before finding you</h2>

        <p>
          A climber looking for an Arusha operator finds companies recommending themselves, booking
          platforms, and neither of the two official sources that could settle the question. On 26 December
          2026 we ran two searches through a search tool set to Tanzania and read the first ten results of
          each. Results vary by phone and by day, so treat this as one dated reading.
        </p>

        <ul>
          <li>
            <strong>Best Kilimanjaro tour operators in Arusha:</strong> four operators&rsquo; own sites, two
            booking and review platforms, an operator directory, one blogger&rsquo;s top five and the
            regional government of Kilimanjaro. One of the four operators answers its own question, &ldquo;who
            is the best tour operator in Arusha?&rdquo;, with its own name.
          </li>
          <li>
            <strong>The same search with &ldquo;recommended by ChatGPT&rdquo;:</strong> three operators&rsquo;
            sites, two travellers&rsquo; questions, two listings on travel platforms, a list of best companies and the pages of the Tanzania
            Association of Tour Operators.
          </li>
        </ul>

        <p>
          The ministry&rsquo;s licence register and the park authority&rsquo;s tariff appeared in neither.
          The tenth result in both was the Instagram account of a musician called Kilimanjaro, who is
          touring, but not in the sense required.
        </p>

        <p>
          The useful guides out there are written for climbers. They say what to verify: licence, guides,
          oxygen, evacuation, porter pay, days on the mountain. Read one of them as an operator and it
          becomes a list of the pages you have not written.
        </p>

        <h2 id="licence">Publish a licence that is valid in January</h2>

        <p>
          Your site should show a licence number, the activity it covers and an expiry date, and this week
          the date matters most. The{' '}
          <a
            href="https://procedures.tiseza.go.tz/media/Tourism-Agents-Registration-and-Licensing-Regulations-2015-1.pdf"
            rel="noopener"
          >
            2015 licensing regulations
          </a>{' '}
          make a tourism licence valid for one year, ask for the renewal application by November, and print
          &ldquo;valid until 31st December&rdquo; on the form itself. A page that proudly shows the 2026
          licence is about to be showing an expired one.
        </p>

        <p>
          The activity matters as well. Mountain climbing or trekking is listed separately from tour
          operation in the{' '}
          <a
            href="https://tatotz.org/wp-content/uploads/2025/12/Guidelines_on_Registration_Licensing_2019__31.pdf"
            rel="noopener"
          >
            ministry&rsquo;s licensing guidelines
          </a>
          , and the{' '}
          <a href="https://procedures.tiseza.go.tz/menu/420?l=en" rel="noopener">
            government&rsquo;s procedures site
          </a>{' '}
          says it is issued only to companies fully owned by Tanzanians. If your firm holds a different
          licence and a partner runs the climb, name the partner. The documents we read do not settle every
          arrangement, so take the question to the tourism office. A{' '}
          <a href="https://maliasili.go.tz/assets/pdfs/TANGAZOENGLISHVERSION.pdf" rel="noopener">
            2023 ministry notice
          </a>{' '}
          places one of its zonal offices inside the national parks headquarters in Arusha, which is a
          shorter trip than Dodoma.
        </p>

        <p>
          Then check your entry in the{' '}
          <a href="https://maliasili.go.tz/stakeholders/tour-operators" rel="noopener">
            ministry&rsquo;s register
          </a>
          . It has fields for name, location, activity, licence number, email, phone and website. On the
          first screen we opened, one Arusha operator&rsquo;s web address appears to have been typed with a
          q where the letter a belongs, twice. Nobody at that company has any reason to know.
        </p>

        <h2 id="summit">State a summit rate with its method</h2>

        <p>
          A summit success rate is worth publishing only with four things beside it: the period, the route
          and days, the number of climbers who started, and the point you count as the top. Without them it
          is decoration. In our searches we read operators&rsquo; claims of 95 percent, 98 to 99 percent and,
          from a third company, 98.5 percent, the decimal presumably there for safety.
        </p>

        <p>
          The published evidence is more modest. A{' '}
          <a href="https://pubmed.ncbi.nlm.nih.gov/20030437/" rel="noopener">
            study of the Marangu route
          </a>{' '}
          in <em>Wilderness &amp; Environmental Medicine</em> in 2009 had complete data for 181 trekkers: 111
          of them, or 61 percent, reached the summit, and 77 percent developed acute mountain sickness. They
          went up over four or five days, and the authors concluded that a more gradual ascent would be
          better. It is one route and it is old, so it does not disprove your figure. It does explain why a
          careful reader will ask how you got it.
        </p>

        <p>
          Many sites also repeat a table that starts at 27 percent for five days and rises to 85 percent for
          eight, credited to the park authority in 2006. We did not find the original. If you use it, say
          that.
        </p>

        <p>Your own sentence can be better than all of these. Fill in the blanks from your climb records:</p>

        <p>
          &ldquo;Between [month, year] and [month, year], [number] people started our eight-day Lemosho climb
          and [number] reached Uhuru Peak at 5,895 m. We count everyone who passed the gate, including those
          we brought down early.&rdquo;
        </p>

        <p>
          The last sentence is the one that sells. It tells the teacher in Leeds that you bring people down
          early.
        </p>

        <h2 id="porters">Give the porter load and pay in figures</h2>

        <p>
          Your crew page should state the maximum load per porter, what that load includes, the daily wage
          and how tips are shared. &ldquo;We treat our porters fairly&rdquo; cannot be checked. A number can,
          and here a number needs explaining, because the official documents do not agree:
        </p>

        <ul>
          <li>
            the ministry&rsquo;s licensing guidelines say no more than <strong>20 kg</strong> at any one
            time;
          </li>
          <li>
            the{' '}
            <a
              href="https://www.tanzaniaparks.go.tz/uploads/publications/en-1567153052-National_Parks_Mountain_Regulations.pdf"
              rel="noopener"
            >
              2003 mountain park regulations
            </a>{' '}
            say <strong>18 to 25 kg</strong>;
          </li>
          <li>
            a{' '}
            <a
              href="https://www.tanzaniaparks.go.tz/uploads/publications/en-1633027058-KI.pdf"
              rel="noopener"
            >
              2019 park brochure
            </a>{' '}
            says <strong>25 kg</strong>, including the porter&rsquo;s own belongings;
          </li>
          <li>
            the{' '}
            <a href="https://kiliporters.org/get-involved/tipping-recommendations/" rel="noopener">
              Kilimanjaro Porters Assistance Project
            </a>{' '}
            (KPAP) asks for <strong>20 kg of company gear</strong>, not counting personal kit.
          </li>
        </ul>

        <p>
          An assistant could quote any of the four and be able to cite it. Say which limit you follow, and
          who weighs the bags.
        </p>

        <p>
          Outside proof is available and free. KPAP&rsquo;s{' '}
          <a href="https://kiliporters.org/becoming-a-partner/" rel="noopener">
            partner programme
          </a>{' '}
          costs nothing to join, places a monitoring porter on climbs, and requires a score of at least 85
          percent. Partners agree to pay porters at least TZS 20,000 a day, cooks and assistant guides
          30,000, and guides 40,000. One warning if you are already a partner: when we followed that
          page&rsquo;s link to the current partner list on 26 December 2026, it led to an error page. State
          your status on your own site, with the season, and tell readers they can confirm it with KPAP by
          email.
        </p>

        <h2 id="descent">Write down what happens when a climber is ill</h2>

        <p>
          The most useful page a climbing operator can publish describes the descent: who decides, who goes
          down with the climber, how, to which clinic, and who pays. It is the question behind the
          teacher&rsquo;s question, and the word &ldquo;safety&rdquo; on its own does not answer it.
        </p>

        <p>
          The 2003 regulations give you the minimum. A guide must stay with the group and in sight of it,
          give first aid, bring a sick or injured member down and inform the park. The group must carry a
          working phone. The same document says that every climber climbs at their own risk. So describe what
          you do beyond the minimum:
        </p>

        <ul>
          <li>how many guides go with a group of two, six and ten, and what first aid training they hold;</li>
          <li>what is checked each evening, by whom, and whether the climber sees the reading;</li>
          <li>whether oxygen is carried, how much, and that it is for descent and not for the summit;</li>
          <li>
            what the park rescue fee pays for, whether a helicopter is included in anything, and which
            insurance the climber must bring.
          </li>
        </ul>

        <p>
          Publish only what is true on every climb. A promise about oxygen that depends on which store room
          was open is worse than silence.
        </p>

        <h2 id="price">Itemise the price against the current tariff</h2>

        <p>
          Your price page should separate park fees from your own service and name the tariff period, because
          the park now lists its fees in shillings and the operator fee pages we opened still quote dollars. The{' '}
          <a
            href="https://www.tanzaniaparks.go.tz/tourism/visitor-information/tariff/kilimanjaro"
            rel="noopener"
          >
            Kilimanjaro tariff
          </a>{' '}
          of Tanzania National Parks (TANAPA), valid from 1 July 2026 to 30 June 2027, gives these figures
          for a non-resident adult:
        </p>

        <ul>
          <li>entrance: TZS 178,850, and TANAPA counts conservation fees in periods of 24 hours;</li>
          <li>public camping: TZS 127,750 a night, or TZS 153,300 in the huts;</li>
          <li>rescue: TZS 51,100.</li>
        </ul>

        <p>
          By our arithmetic, eight entrance days, seven camping nights and one rescue fee come to TZS
          2,376,150 before crew fees. That is a large sum to leave under the words &ldquo;park fees
          included&rdquo;.
        </p>

        <p>
          The rescue line shows the problem. The park&rsquo;s older brochure put it at US$20. One operator
          page we opened says US$20 and another says US$60, on a page that promises no hidden costs. A
          climber comparing quotes through an assistant may be told either. VAT is unclear too: the older
          brochure says fees exclude it, while TANAPA&rsquo;s{' '}
          <a href="https://www.tanzaniaparks.go.tz/tourism/visitor-information/tariff" rel="noopener">
            main fees page
          </a>
          , still headed 2023/2024, says they include it. Ask the park, then publish the answer with the
          date.
        </p>

        <p>
          Currency needs care.{' '}
          <a href="https://tanzlii.org/en/akn/tz/act/gn/2025/198/swa@2025-03-28" rel="noopener">
            Government Notice 198 of 2025
          </a>{' '}
          requires prices for goods and services in Tanzania to be announced in shillings. An{' '}
          <a
            href="https://fbattorneys.co.tz/wp-content/uploads/2026/11/GN-NO-372.pdf.-stamped.pdf"
            rel="noopener"
          >
            amendment of 20 November 2026
          </a>{' '}
          takes out contracts whose transactions cross the border. Whether a public dollar price for a
          climber in Leeds falls under that is a question for your lawyer. We go through both notices in our
          guide to{' '}
          <a href="/blog/coworking-space-marketing-in-arusha">coworking space marketing in Arusha</a>. This
          is general information, not legal advice.
        </p>

        <h2 id="compare">What the climber asks, and what proves it</h2>

        <p>
          Every question a climber puts to an assistant needs one plain statement on your site and, where it
          exists, one source outside it. The table pairs them.
        </p>

        <figure>
          <table>
            <thead>
              <tr>
                <th>What the climber asks</th>
                <th>What to publish</th>
                <th>What confirms it</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Are they licensed for my dates?</td>
                <td>Number, activity and expiry date</td>
                <td>The ministry&rsquo;s register</td>
              </tr>
              <tr>
                <td>How many of their climbers reach the top?</td>
                <td>Starters, summits, route, period</td>
                <td>Reviews, including from those who turned back</td>
              </tr>
              <tr>
                <td>Are the porters treated properly?</td>
                <td>Load limit, daily wage, tip procedure</td>
                <td>KPAP, if you are a partner</td>
              </tr>
              <tr>
                <td>What happens if I get sick at 4,000 m?</td>
                <td>The descent, step by step, and who pays</td>
                <td>The 2003 regulations, for the minimum</td>
              </tr>
              <tr>
                <td>Why is this quote so much cheaper?</td>
                <td>Park fees apart from your service</td>
                <td>The TANAPA tariff, with its dates</td>
              </tr>
              <tr>
                <td>Arusha or Moshi?</td>
                <td>Gate, drive time, night before the climb</td>
                <td>Any map</td>
              </tr>
            </tbody>
          </table>
        </figure>

        <h2 id="order">The order of work, ending with a ChatGPT test</h2>

        <p>
          The order of work is licence, fees, summit count, safety and crew page, route pages, reviews, then
          a monthly test of the assistants. The first two come first because they are already going out of
          date.
        </p>

        <ol>
          <li>
            <strong>Renew the licence and update the site</strong> with the new number and date.
          </li>
          <li>
            <strong>Correct the park fees</strong>, including in old blog posts and PDF brochures.
          </li>
          <li>
            <strong>Count your own summits</strong> for one fixed period, route by route.
          </li>
          <li>
            <strong>Publish a safety and crew page</strong> with the descent, the load limit and the wage.
          </li>
          <li>
            <strong>Give each route its own page</strong>: days, camps, altitudes, gate, drive and price.
          </li>
          <li>
            <strong>Ask every climber for a review</strong>, summit or no summit, with nothing offered in
            return.
          </li>
          <li>
            <strong>Test the assistants every month</strong> with the same questions.
          </li>
        </ol>

        <p>
          Before the test, check robots.txt.{' '}
          <a href="https://developers.openai.com/api/docs/bots" rel="noopener">
            OpenAI
          </a>{' '}
          says a site that opts out of OAI-SearchBot will not be shown in ChatGPT search answers. Then ask
          the teacher&rsquo;s question, word for word, and write down who is named, which page is cited and
          which park fee is quoted. We did not run that test for this post, so wrong fees in AI answers are a
          risk to check and not a finding.
        </p>

        <p>
          Reputation alone may not do it. In our{' '}
          <a href="/blog/africa-safari-hotel-ai-visibility-index-2026">index of seven safari operators and hotels</a>
          , an operator in Moshi with more than 2,500 TripAdvisor reviews was named in 2 of 9 AI answers, and
          both were to the question that already contained its name. The rest of our dated studies are at{' '}
          <a href="/research">AfriShield Research</a>. For trip structured data and crawler settings, see{' '}
          <a href="/blog/how-to-get-a-safari-company-recommended-by-ai">
            how to get a safari company recommended by AI
          </a>
          ; for the searches worth targeting, see{' '}
          <a href="/blog/seo-for-safari-companies-in-tanzania">SEO for safari companies in Tanzania</a>.
        </p>

        <h2 id="decide">Before you decide</h2>

        <p>
          Before paying anyone for AI visibility, an Arusha climbing operator should renew its licence,
          correct its park fees and count its summits, because no agency can do those three without your
          records.
        </p>

        <p>
          <strong>Cost factors.</strong> The corrections cost staff time. Money comes in with the number of
          route pages, photographs of your own guides and camps, translation, and a new website if the
          current one cannot be edited. We did not research what Arusha agencies charge, so we will not
          guess; our own rates are on the <a href="/pricing">pricing page</a>.
        </p>

        <p>
          <strong>Options.</strong> Do the first four steps yourself, which is where we would start. Sell
          through booking platforms, which brings enquiries now and puts you in a list sorted by price. Or
          hire help for the pages and the monthly test; our work{' '}
          <a href="/for-safari-operators">for safari operators</a> describes what that includes.
        </p>

        <p>
          <strong>Who should wait.</strong> A company whose licence for the new year has not been issued. A
          company that passes its climbs to another operator and would rather not say so, since this whole
          approach consists of saying so. And a company working only for overseas agencies, whose climbers
          never choose it by name. We would be selling those three a very well-lit shop window with nothing
          behind it.
        </p>

        <p>
          <strong>Risks.</strong> An honest summit rate may be lower than the one next door, and some
          climbers will choose the bigger number. A published fee goes stale when the tariff changes, so note
          30 June 2027 in the calendar. And anyone who guarantees you a place in ChatGPT should be asked for
          their method, their period and their number of starters.
        </p>

        <p>
          <strong>Questions to ask an agency.</strong> Which climber questions will you test, and will I see
          the raw answers? Who checks safety statements before they go live? What do you do if my summit rate
          is lower than you hoped? What do I keep if I leave?
        </p>

        <p>
          Expect your own pages to be corrected in days and recommendations to take longer, because those
          also depend on reviews and on pages other people write. Nobody can promise the month.
        </p>

        <NextStep href="/ai-visibility-check" label="Run the free AI visibility check">
          See what AI assistants say about your company before the next climber asks them.
        </NextStep>
      </PostShell>
    </>
  );
}
