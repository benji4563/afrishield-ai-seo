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

const post = getPost('gorilla-trekking-tour-operators-in-kampala')!;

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
  { id: 'search', label: 'What a traveller finds before finding you' },
  { id: 'licence', label: 'Publish the licence as the register shows it' },
  { id: 'permit', label: 'Say how the permit is secured, and if it is not' },
  { id: 'price', label: 'Date the permit price before 1 January 2027' },
  { id: 'trips', label: 'Give each trip one costed page' },
  { id: 'reviews', label: 'Collect reviews that describe the trek' },
  { id: 'compare', label: 'What the traveller asks, and where to answer' },
  { id: 'order', label: 'The order of work, ending with a ChatGPT test' },
  { id: 'decide', label: 'Before you decide' },
];

const FAQ = [
  {
    q: 'Can a tourist book a gorilla permit in Uganda without a tour company?',
    a: 'A foreign non-resident cannot. The Uganda Wildlife Authority guidelines effective July 2024 say that all foreign non-resident tracking permits have to be purchased through a tour operator licensed by the Uganda Tourism Board. Foreign residents may buy up to five permits for resident family members, and East African Community citizens may buy for their own families.',
  },
  {
    q: 'How much is a gorilla permit in Uganda in 2027?',
    a: 'A Uganda Wildlife Authority letter dated 26 February 2026 sets gorilla tracking at US$800 for foreign non-residents, US$700 for foreign residents, US$500 for citizens of other African countries and UGX 300,000 for East African citizens. In April, May and November the rate is US$600 for non-residents and US$500 for foreign residents. The habituation experience is US$1,800 for non-residents from 1 January 2027.',
  },
  {
    q: 'How do I verify a gorilla trekking tour operator in Uganda?',
    a: 'Search the company name in the licensed tour companies list on the Uganda Tourism Board website, which shows a licence number for each entry. Then check membership with the Association of Uganda Tour Operators. If a company is missing from the list, ask for its licence number and confirm it with the board before paying.',
  },
  {
    q: 'Can an operator hold a gorilla permit without paying?',
    a: 'No. The Uganda Wildlife Authority suspended its seven-day reservation window from 1 March 2026. Before that date an operator could reserve a permit for up to seven days without payment. The booking system now secures a permit only when it is paid in full, so an operator needs the money from the client before it can guarantee a date.',
  },
  {
    q: 'Is a Uganda gorilla permit refundable?',
    a: 'Partly, depending on notice. The July 2024 guidelines of the Uganda Wildlife Authority give 75 percent back at 61 days or more before tracking, 50 percent at 46 to 60 days, 25 percent at 15 to 45 days and nothing within 14 days, less costs already incurred. A permit that has been rescheduled cannot be refunded, and low season permits cannot be rescheduled.',
  },
  {
    q: 'How does a Kampala gorilla trekking company get recommended by ChatGPT?',
    a: 'Publish facts that ChatGPT can read and confirm elsewhere: the licence number as the Uganda Tourism Board lists it, permit and refund terms, and one page per trip with the sector, days and an itemised price. Allow OAI-SearchBot in robots.txt, since sites opted out of it are not shown in ChatGPT search answers. No operator can buy or guarantee a recommendation.',
  },
];

const STEPS = [
  {
    name: 'Check your entry on the register',
    text: 'Find your company in the Uganda Tourism Board list of licensed tour companies and confirm that the trading name, email address, website link and licence number are correct.',
  },
  {
    name: 'Publish a licence and permit page',
    text: 'State the licence number, any association membership, how and when you buy the permit, what the client receives as proof, and the refund terms, with the date you last checked them.',
  },
  {
    name: 'Correct every old permit price',
    text: 'Search your own site for permit and habituation prices, the seven-day hold and old tariff years, then correct each page and add the date.',
  },
  {
    name: 'Build one page per trip',
    text: 'Give each trip its own page with the days, the tracking sector, the named lodge, the vehicle and a price split into permit, lodging, transport, meals and your service.',
  },
  {
    name: 'Ask every guest for a detailed review',
    text: 'Ask each guest, whatever they thought of the trip, to mention the sector, the length of the trek and the guide on the review platform they already use.',
  },
  {
    name: 'Test the assistants every month',
    text: 'Ask ChatGPT, Gemini and Perplexity the same traveller questions without your company name, and record who is named, which page is cited and which permit rules are repeated.',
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
          'How a Kampala gorilla trekking operator prepares to be recommended by AI assistants',
        )}
      />

      <PostShell post={post} toc={TOC} faq={FAQ}>
        <ShortAnswer>
          To get recommended by AI, gorilla trekking tour operators in Kampala should publish three
          things an assistant can check: a Uganda Tourism Board licence number, permit terms that match
          the Uganda Wildlife Authority rules in force since 1 March 2026, and one page per trip with the
          sector and an itemised price. <strong>Detailed reviews then confirm it.</strong> Nobody can
          guarantee a recommendation.
        </ShortAnswer>

        <NextStep href="/ai-visibility-check" label="Run the free AI visibility check">
          Want to know whether ChatGPT already names your company?
        </NextStep>

        {post.image ? (
          <EditorialImage src={post.image.src} alt={post.image.alt} priority className="my-10" />
        ) : null}

        <Scene>
          <p>
            Imagine a nurse in Toronto who has saved for four years to see a mountain gorilla. She has two
            weeks in July, a sister who is coming along, and a list of eleven Kampala companies. She has
            read seven articles called &ldquo;best gorilla trekking companies in Uganda&rdquo;. Each one has
            a different winner. By a remarkable coincidence, it is usually the company that wrote the
            article.
          </p>
          <p>
            So she asks ChatGPT: which licensed operator in Kampala can get two permits for Rushaga in July,
            and what happens to the money if we have to cancel?
          </p>
          <p>
            One of the eleven, a small firm in Ntinda, handles exactly that every week. Its website says it
            is passionate about gorillas. It does not say anything about permits, sectors or refunds, so
            there is nothing there to answer her with.
          </p>
        </Scene>

        <h2 id="search">What a traveller finds before finding you</h2>

        <p>
          A traveller looking for a Kampala gorilla operator finds rankings written by the companies being
          ranked, and almost nothing from the two bodies that could settle the question. On 24 December 2026
          we ran two searches through a search tool set to Uganda and read the first ten results of each. Your
          phone will show a different order, so treat this as one dated reading.
        </p>

        <ul>
          <li>
            <strong>Which company to book with, and is it licensed:</strong> at least six of the ten results
            were pages by companies that sell the trips. Neither the Uganda Tourism Board&rsquo;s register
            nor the Uganda Wildlife Authority appeared.
          </li>
          <li>
            <strong>Kampala gorilla operators recommended by ChatGPT:</strong> a traveller asking in a
            Facebook group, two booking and review platforms, and four sites with a national park&rsquo;s
            name in the address, none of them the wildlife authority&rsquo;s. The tenth result was the
            visitor page of the United Nations in Geneva, which does not offer gorillas.
          </li>
        </ul>

        <p>
          The good guides on those pages are written for the traveller. They say what to check: a licence, a
          permit in your own name, a lodge in the right sector, an itemised quote. None of them tells the
          operator to publish the answers. That gap is the opportunity, because the checklist your customers
          are given is also a fair list of what an assistant would need to find.
        </p>

        <h2 id="licence">Publish the licence as the register shows it</h2>

        <p>
          Your site should state your Uganda Tourism Board licence number in plain text, next to the exact
          company name that the board&rsquo;s register shows. The{' '}
          <a href="https://utb.go.ug/licensed-tour-companies/" rel="noopener">
            list of licensed tour companies
          </a>{' '}
          had 1,436 entries on 24 December 2026, each with a trading name, an email address and a licence
          number. It is the closest thing this market has to a neutral source, and it is searchable by name.
        </p>

        <p>
          Then look yourself up, because the register is only as tidy as what was typed into it. On the
          board&rsquo;s{' '}
          <a href="https://qasystem.utb.go.ug/display-licenced/tour-operators" rel="noopener">
            licensing system
          </a>{' '}
          we saw one operator whose name is recorded as a nine-digit number. It may run superb trips. No
          customer, and no machine, will ever connect it to them.
        </p>

        <p>
          Association membership is a second, separate fact. The{' '}
          <a href="https://ugandatouroperators.org/about-auto/" rel="noopener">
            Association of Uganda Tour Operators
          </a>{' '}
          (AUTO) says it has more than 425 members. Some travel guides say that only AUTO members can buy
          gorilla permits. The wildlife authority&rsquo;s own guidelines name the tourism board licence and do
          not mention AUTO. If you hold both, say both, each with a link to where it can be confirmed. If you
          hold only the licence, say that clearly too, since the traveller may have read otherwise.
        </p>

        <h2 id="permit">Say how the permit is secured, and if it is not</h2>

        <p>
          Your permit page should say that the permit is paid in full before it is secured, who pays it, and
          what the client receives as proof. Since 1 March 2026 there is no other way to do it. In a{' '}
          <a
            href="https://ugandawildlife.org/wp-content/uploads/2026/03/Tariff-changes-2026-2027.pdf"
            rel="noopener"
          >
            letter dated 26 February 2026
          </a>
          , the Uganda Wildlife Authority (UWA) suspended the window that let operators hold a permit for
          seven days without paying.
        </p>

        <p>
          Here is the difficulty. UWA&rsquo;s{' '}
          <a
            href="https://ugandawildlife.org/wp-content/uploads/2024/07/Guidelines-for-the-management-of-gorilla-and-chimpanzee-tracking-JULY-2024.pdf"
            rel="noopener"
          >
            July 2024 guidelines
          </a>{' '}
          are still online and still describe the seven-day hold. An assistant that reads the older document
          could tell your client, politely and with a source, that you are able to hold a permit you cannot
          hold. A dated sentence on your site is the correction.
        </p>

        <p>The same guidelines give you the rest of the page. In plain words:</p>

        <ul>
          <li>
            <strong>Who buys.</strong> Permits for foreign non-residents go through an operator licensed by
            the tourism board. UWA says it has no agents inside or outside Uganda.
          </li>
          <li>
            <strong>Where.</strong> Gorilla permits are paid for through UWA in Kampala, at its headquarters
            on Kira Road or the information centre at the Sheraton. Having an office in the same city is a
            fact worth stating.
          </li>
          <li>
            <strong>What is booked.</strong> A date and an entry point: Buhoma, Ruhija, Nkuringo or Rushaga in
            Bwindi, or Ntebeko in Mgahinga. The gorilla family is allocated on the day, so nobody should
            promise one.
          </li>
          <li>
            <strong>Changing the date.</strong> The first change is free and the second costs 25 percent of
            the permit, both subject to space. A request made less than 14 days before tracking also carries
            the 25 percent charge. Low season permits cannot be moved at all.
          </li>
          <li>
            <strong>Cancelling.</strong> UWA returns 75 percent at 61 days or more, 50 percent at 46 to 60
            days, 25 percent at 15 to 45 days and nothing within 14 days, less costs already incurred.
          </li>
        </ul>

        <p>
          Then write the sentence that is missing from most of this market: what you do if the date is
          already full. Offer another sector, another date, or the client&rsquo;s money back, and say within
          how many days. A traveller about to send a deposit abroad reads that line twice.
        </p>

        <h2 id="price">Date the permit price before 1 January 2027</h2>

        <p>
          Every permit price on your site needs a date beside it this week, because UWA&rsquo;s revised tariff
          takes effect on 1 January 2027. The standard tracking permit stays at US$800 for a foreign
          non-resident. The habituation experience, the longer visit of up to four hours, becomes US$1,800.
        </p>

        <p>
          Until then it is US$1,500, and that figure is going to be hard to kill. On 24 December
          2026 UWA&rsquo;s own homepage still linked to the{' '}
          <a
            href="https://ugandawildlife.org/wp-content/uploads/2024/03/UWA-Conservation-Tariff-July-2024-June-2026.pdf"
            rel="noopener"
          >
            tariff for July 2024 to June 2026
          </a>
          , which says US$1,500. So did two of the operator pages we opened, one of them inside a list of the
          top ten companies in Uganda. They are right today and wrong in eight days. A traveller who is quoted
          US$1,800 by you and US$1,500 by ChatGPT will not assume that the tariff changed. They will assume
          that you did.
        </p>

        <p>
          One sentence protects you: &ldquo;Gorilla habituation permit, foreign non-resident: US$1,800 from 1
          January 2027, set by the Uganda Wildlife Authority, checked on 24 December 2026.&rdquo; Do the same
          for the low season rate, which is US$600 for non-residents in April, May and November. Link to the
          UWA letter so that a reader, or an assistant, can confirm it.
        </p>

        <h2 id="trips">Give each trip one costed page</h2>

        <p>
          Each gorilla trip you sell should have its own page with the days, the sector, the named lodge and
          an itemised price in US dollars. This is not a marketing fashion. The tourism board&rsquo;s{' '}
          <a
            href="https://qasystem.utb.go.ug/operating-procedures/dwnMinReqTourOperator"
            rel="noopener"
          >
            minimum requirements for tour operators
          </a>{' '}
          ask for costed itineraries that describe the packages, their prices and the conditions, including
          accommodation, transport, meals and payment deadlines. They also ask for a commitment to compensate
          a client who does not receive what was promised.
        </p>

        <p>
          So &ldquo;contact us for a price&rdquo; falls short of the board&rsquo;s own standard. A page that
          works contains:
        </p>

        <ul>
          <li>the trip in one sentence: days, starting city, sector and number of treks;</li>
          <li>the permit as its own line, at UWA&rsquo;s price, separate from your service;</li>
          <li>the lodge by name, and whether it is in the same sector as the permit;</li>
          <li>the drive, honestly, and whether the vehicle is private or shared;</li>
          <li>what is not included, such as visa, insurance, porter and tips.</li>
        </ul>

        <p>
          The sector line matters more than it looks. A permit is valid for one entry point, and a lodge near
          the wrong one means a long drive in the dark before the briefing. When the page says
          &ldquo;Rushaga&rdquo;, it can answer a question about Rushaga. When it says &ldquo;Bwindi&rdquo;, it
          competes with everybody.
        </p>

        <h2 id="reviews">Collect reviews that describe the trek</h2>

        <p>
          A useful review for a gorilla operator names the sector, the guide and the moment something went
          wrong and was fixed. The independent guide we read tells travellers to look for precisely that, on
          more than one platform. &ldquo;Amazing experience, highly recommend&rdquo; is kind, but it gives
          the next traveller nothing to check.
        </p>

        <p>
          Ask every guest, not only the happy ones, and never offer something in return. Help them with a
          question: how long was the walk, which sector, who guided you? Reviews from other people are the
          part of this you cannot write yourself, which is why they carry weight. Our guide on{' '}
          <a href="/blog/how-to-get-a-safari-company-recommended-by-ai">
            getting a safari company recommended by AI
          </a>{' '}
          covers review platforms, structured data for itineraries and crawler access in more depth, using
          Kenya&rsquo;s licensing rules.
        </p>

        <h2 id="compare">What the traveller asks, and where to answer</h2>

        <p>
          Each question a gorilla traveller puts to an assistant has one page on your site where the answer
          should live, and usually one official page that confirms it. The table pairs them.
        </p>

        <figure>
          <table>
            <thead>
              <tr>
                <th>What the traveller asks</th>
                <th>What to publish</th>
                <th>What confirms it</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Is this Kampala company licensed?</td>
                <td>Licence number and registered name, in text</td>
                <td>The Uganda Tourism Board list</td>
              </tr>
              <tr>
                <td>Can they hold a permit while I book flights?</td>
                <td>No, and since when: 1 March 2026</td>
                <td>UWA letter of 26 February 2026</td>
              </tr>
              <tr>
                <td>Why is habituation US$1,800 and not US$1,500?</td>
                <td>The new price, its start date and the day you checked</td>
                <td>The same UWA letter</td>
              </tr>
              <tr>
                <td>What if we cancel two months before?</td>
                <td>UWA&rsquo;s refund scale, then your own terms</td>
                <td>UWA guidelines, July 2024</td>
              </tr>
              <tr>
                <td>Who can do three days in Rushaga for two people?</td>
                <td>One page for that trip, with an itemised price</td>
                <td>Guest reviews that mention Rushaga</td>
              </tr>
            </tbody>
          </table>
        </figure>

        <h2 id="order">The order of work, ending with a ChatGPT test</h2>

        <p>
          The order of work for a Kampala operator is to check the register, publish a licence and permit
          page, correct old prices, build trip pages, ask for reviews, then test the assistants. The first
          three are corrections, and they come first because a wrong fact costs more than a missing one.
        </p>

        <ol>
          <li>
            <strong>Check your entry on the register</strong>: name, email address, website link and licence
            number.
          </li>
          <li>
            <strong>Publish a licence and permit page</strong> with your number, how the permit is bought,
            the proof the client receives and the refund terms.
          </li>
          <li>
            <strong>Correct every old permit price</strong>, including the ones in older blog posts.
          </li>
          <li>
            <strong>Build one page per trip</strong>, starting with the trip you sell most.
          </li>
          <li>
            <strong>Ask every guest for a detailed review</strong> after the trek.
          </li>
          <li>
            <strong>Test the assistants every month</strong> with the same questions.
          </li>
        </ol>

        <p>
          Before the test, open your robots.txt file.{' '}
          <a href="https://developers.openai.com/api/docs/bots" rel="noopener">
            OpenAI&rsquo;s documentation
          </a>{' '}
          says that sites opted out of OAI-SearchBot are not shown in ChatGPT search answers, and that a change
          to the file can take about 24 hours to register. Then ask the way the nurse in Toronto asks:
          &ldquo;licensed Kampala operator, two gorilla permits for Rushaga in July, what is the cancellation
          policy?&rdquo; Write down who is named, which page is cited and whether the permit rules are the
          current ones. We did not test ChatGPT&rsquo;s Kampala answers for this post, so the old-price problem
          is a risk to check and not a result.
        </p>

        <p>
          If you are not named, you are in ordinary company. In our{' '}
          <a href="/blog/africa-safari-hotel-ai-visibility-index-2026">
            index of seven safari operators and hotels
          </a>
          , which includes one Ugandan property, five ranked first for their own name and five reached page one
          for none of the trips or rooms they sell. More of our dated studies are at{' '}
          <a href="/research">AfriShield Research</a>.
        </p>

        <h2 id="decide">Before you decide</h2>

        <p>
          Before paying anyone for AI visibility, a Kampala operator should correct its licence, permit and
          price facts, because that work costs staff time and no agency can do it without you.
        </p>

        <p>
          <strong>Cost factors.</strong> The corrections need a few quiet hours and somebody who knows the
          permits. Money comes in with a new website, photographs of your own vehicles and guides, the number
          of trip pages, and translation if you sell in German or French. We did not research what Kampala
          agencies charge, so we will not guess; our own rates are on the <a href="/pricing">pricing page</a>.
        </p>

        <p>
          <strong>Options.</strong> You can do the first three steps yourself, which is where we would start.
          You can pay for listings on booking platforms, which brings enquiries now and leaves the traveller
          comparing you with everybody else. Or you can hire help for the pages and the monthly test; our work{' '}
          <a href="/for-safari-operators">for safari operators</a> describes what that includes.
        </p>

        <p>
          <strong>Who should wait.</strong> An operator without a current tourism board licence should renew it
          first, since it is what UWA asks for before it sells you a permit. A firm that works only for overseas
          agencies, and never speaks to the traveller, will gain little from being named to one. And if
          enquiries already arrive faster than you answer them, fix the inbox. We sell visibility, and it is no
          use to an email nobody opens.
        </p>

        <p>
          <strong>Risks.</strong> A published price goes out of date, so give one person the job of checking it
          whenever UWA writes to operators. A licence number from an old year invites the question you were
          trying to answer. And anyone who guarantees a place in ChatGPT is selling a permit for a gorilla that
          does not exist.
        </p>

        <p>
          <strong>Questions to ask an agency.</strong> Which traveller questions will you test, and how often?
          Will you show me the raw answers? Who checks permit facts before a page goes live? What do I keep if I
          leave?
        </p>

        <p>
          Expect corrections on your own site to be visible quickly and recommendations to take longer, since
          those also depend on reviews and on pages that other people write. Nobody can promise the month.
        </p>

        <NextStep href="/ai-visibility-check" label="Run the free AI visibility check">
          See what AI assistants say about your company before the next traveller asks them.
        </NextStep>
      </PostShell>
    </>
  );
}
