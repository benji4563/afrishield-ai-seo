import type { Metadata } from 'next';
import { PostShell, ShortAnswer, Scene } from '@/components/blog/PostLayout';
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

const post = getPost('coworking-space-marketing-in-nairobi')!;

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
  { id: 'search', label: 'What a Nairobi coworking search shows today' },
  { id: 'neighbourhood', label: 'Market the neighbourhood, not the city' },
  { id: 'members', label: 'Four kinds of member, four different searches' },
  { id: 'listings', label: 'Listing sites are a channel, not a home' },
  { id: 'facts', label: 'The facts a Nairobi member checks before visiting' },
  { id: 'ai', label: 'What ChatGPT needs before it names a space' },
  { id: 'reviews', label: 'Reviews, asked for the right way' },
  { id: 'order', label: 'The order of work for a Nairobi space' },
  { id: 'compare', label: 'Usual spending against what the searches show' },
  { id: 'not-yet', label: 'When marketing is not the problem' },
];

const FAQ = [
  {
    q: 'How do I market a coworking space in Nairobi?',
    a: 'Start with the searches your members make: the space type plus a neighbourhood such as Westlands, Kilimani or Upper Hill. Complete the Google Business Profile, publish day-pass and monthly prices in KES on your own website, and state backup power, internet and meeting-room capacity in text. Then ask every new member for an honest Google review and track which channel each membership came from.',
  },
  {
    q: 'How much does a coworking space cost in Nairobi?',
    a: 'Prices quoted on Google’s first page on 30 November 2026 ranged from about KES 1,900 to KES 2,580 for a Westlands day pass on booking and roundup sites, and from KES 11,000 a month for a hot desk in the CBD on one roundup. Operators set their own prices, so check the space’s own page. A space that publishes its prices is easier for searchers and AI assistants to recommend.',
  },
  {
    q: 'Should a Nairobi coworking space list on booking platforms?',
    a: 'Yes, as one channel. In AfriShield’s Nairobi searches on 30 November 2026, listing and booking sites held three of the ten first-page results for the city-wide search and four of ten for a Westlands day-pass search. The aim is to be listed there and also to win searches with your own website, so that members who already know your name book with you directly.',
  },
  {
    q: 'How can a coworking space in Nairobi get recommended by ChatGPT?',
    a: 'Publish the facts an assistant is asked for on your own website in plain text: neighbourhood, opening hours, day and monthly prices in KES, backup power, internet speed and meeting-room sizes. Make sure robots.txt allows OAI-SearchBot, because OpenAI states that sites opted out of it will not be shown in ChatGPT search answers. Test monthly by asking without your space’s name.',
  },
  {
    q: 'How do coworking spaces get more Google reviews?',
    a: 'Ask every member for a review after their first week or month, by WhatsApp or email, with the direct review link. Google’s policy forbids offering incentives such as discounts or free days for reviews, forbids asking only happy members, and says businesses should not pressure people to leave reviews while on the premises. Reply to every review, including the critical ones.',
  },
  {
    q: 'Can you pay Google to rank a coworking space higher on Maps?',
    a: 'No. Google Business Profile Help states that there is no way to request or pay for a better local ranking. Local results are based mainly on relevance, distance and popularity, so the work is a complete profile, an accurate pin, a website that describes the space and genuine reviews. Google Ads can buy a labelled ad slot, which is a separate product.',
  },
];

const STEPS = [
  {
    name: 'Complete the Google Business Profile',
    text: 'Choose the coworking category, set the pin on the building entrance, add real opening hours, the website link, and photographs of the space on a working weekday.',
  },
  {
    name: 'Name the neighbourhood on the website',
    text: 'State the neighbourhood, the building, landmarks and parking in text, and give each location its own page if you run more than one.',
  },
  {
    name: 'Publish prices in KES',
    text: 'List the day pass, hot desk, dedicated desk, private office and meeting-room rates in KES on a page of their own, with what each includes.',
  },
  {
    name: 'Answer the practical questions in text',
    text: 'Write a page that states backup power, internet speed and redundancy, access hours, weekend opening, invoicing for companies and how to book a tour.',
  },
  {
    name: 'Allow AI crawlers to read the site',
    text: 'Check that robots.txt does not refuse OAI-SearchBot or other AI crawlers, and add a short llms.txt that names the space, its area and its prices.',
  },
  {
    name: 'Ask every member for a review and record the source of each membership',
    text: 'Send the direct review link to every member after their first week without incentives, and log which channel each new member came from.',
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
        data={howToJsonLd(STEPS, 'Coworking space marketing in Nairobi: the order of work')}
      />

      <PostShell post={post} toc={TOC} faq={FAQ}>
        <ShortAnswer>
          Coworking space marketing in Nairobi means being found, on Google and in AI assistants, by people
          searching for a desk in a specific neighbourhood, before they reach a listing site. In the Nairobi
          searches we ran on 30 November 2026, <strong>listing and booking sites held three of the ten
          first-page results for &ldquo;coworking space Nairobi&rdquo; and four of ten for a Westlands
          day-pass search, and not one independent space showed a price in its search snippet</strong>. The
          work that changes this: a complete Google Business Profile, the neighbourhood named in text, prices
          in KES on your own site, backup power and internet stated plainly, and honest reviews.
        </ShortAnswer>

        <EditorialImage src={post.image!.src} alt={post.image!.alt} priority className="my-10" />

        <Scene>
          <p>
            A programme lead flies into Nairobi with a team of five for a two-week workshop. From the hotel in
            Westlands, she asks ChatGPT for a quiet coworking space nearby with a meeting room for six and
            reliable power. The answer names an international serviced-office brand and a listing site.
          </p>
          <p>
            Four hundred metres away, an independent space has a meeting room for eight, a generator, two
            internet lines and nobody booked in it for the fortnight. None of that is written anywhere an
            assistant could read it. The owner finds out on day nine, when the team walks past the door on the
            way to lunch.
          </p>
          <p>
            This is roughly the moment every coworking owner in Westlands starts drafting a strongly worded
            email to nobody in particular.
          </p>
        </Scene>

        <h2 id="search">What a Nairobi coworking search shows today</h2>

        <p>
          A Nairobi coworking search today shows operators&rsquo; own sites alongside listing sites and global
          brands, and the listing sites are the ones showing prices. On 30 November 2026 we ran three searches
          a member might make, through a search tool set to Kenya, and sorted the first ten results by who
          published them. Results move with location, device and time, so treat this as one dated reading.
        </p>

        <ul>
          <li>
            <strong>&ldquo;coworking space Nairobi&rdquo;</strong>: five operators&rsquo; own websites, one
            international serviced-office chain, three listing or brokerage sites and one Instagram profile.
            Two snippets showed a price, both on listing sites, both in US dollars.
          </li>
          <li>
            <strong>&ldquo;coworking space Westlands day pass&rdquo;</strong>: four independent
            operators&rsquo; own pages, one international brand, four listing, booking or property sites and
            one blog roundup. Four snippets showed a price: two booking sites and the roundup in KES, and the
            international brand in dollars. None of the four independent operators did.
          </li>
          <li>
            <strong>&ldquo;how much does a coworking space cost in Nairobi per month&rdquo;</strong>: the first
            result was a single operator&rsquo;s own price page, with its day and monthly rates in KES. The
            rest were roundups and listing sites quoting ranges.
          </li>
        </ul>

        <p>
          The third search is the lesson. The one operator that published its prices as plain text on its own
          page took first place for the price question, ahead of every listing site. The query this post
          targets, &ldquo;coworking space marketing in Nairobi&rdquo;, returned no marketing guide at all: the
          page was spaces, one space&rsquo;s list of its rivals, and two forum threads of people asking
          strangers where to work. Those threads exist because the answers are not on the spaces&rsquo; own
          sites.
        </p>

        <h2 id="neighbourhood">Market the neighbourhood, not the city</h2>

        <p>
          A Nairobi coworking space should market itself to its neighbourhood, because members search by area
          and Google ranks local results partly on distance. Google Business Profile Help states that local
          results are based mainly on relevance, distance and popularity. A space in Kilimani is not
          competing for a member who lives in Karen and works in the CBD, however good its coffee is.
        </p>

        <p>
          The neighbourhoods behave differently in search. In Westlands, the global brands and the booking
          sites are out in force: our day-pass search there returned as many listing and property sites as
          independent spaces. Upper Hill sits among head offices and hospitals, so a space there
          sells meeting rooms and short-term team offices as much as hot desks. The CBD is where one roundup
          quoted hot desks from KES 11,000 a month, and where price-sensitive members compare hardest. And
          the city-wide search is not only Westlands: one of the five operators on page one sits off Thika
          Road, well outside the usual cluster, because it describes its area on its own pages.
        </p>

        <p>
          In practice, this means one page per location, each naming the neighbourhood, the building, the
          nearest landmark and the parking. &ldquo;Centrally located in Nairobi&rdquo; gives a search engine
          nothing it can match to what a member types.
        </p>

        <h2 id="members">Four kinds of member, four different searches</h2>

        <p>
          A Nairobi coworking space serves at least four kinds of member, and each one searches for a
          different thing, so one generic homepage cannot answer all of them.
        </p>

        <ul>
          <li>
            <strong>Freelancers and solo founders</strong> search for a day pass or a hot desk near home, and
            compare on price, internet and power. They are the members most likely to read a listing
            site&rsquo;s price table first.
          </li>
          <li>
            <strong>Remote staff of foreign companies</strong> may expense the desk. They search for a
            dedicated desk with a contract and a company invoice, and ask colleagues or an AI assistant for a
            shortlist.
          </li>
          <li>
            <strong>Visiting teams</strong>, from NGOs, development agencies and regional head offices, need a
            meeting room for a fixed number of people for a fixed number of days. They search from a hotel,
            usually in Westlands or Upper Hill, with dates fixed before they start looking.
          </li>
          <li>
            <strong>Small firms of three to ten people</strong> want a private office without a lease. They
            compare monthly cost against a conventional office and care about access hours and parking.
          </li>
        </ul>

        <p>
          The same building can serve all four, but each needs its own page or section that answers its own
          question in its own words. Our French-language guide to{' '}
          <a href="/blog/visibilite-ia-coworking-yaounde">AI visibility for a coworking space in Yaound&eacute;</a>{' '}
          covers a market where the buyers are different, mostly local consultants and civil-service
          contractors, which is why the two guides are not interchangeable. Lagos differs again: our guide to{' '}
          <a href="/blog/coworking-space-marketing-in-lagos">coworking space marketing in Lagos</a> found
          independent spaces winning on Google Maps but missing from the price searches.
        </p>

        <h2 id="listings">Listing sites are a channel, not a home</h2>

        <p>
          A Nairobi space should stay on listing and booking sites, because they hold a large share of page
          one, and it should not rely on them, because they sell its rivals on the same page. In our two
          searches, listing, booking and brokerage sites took three of ten and four of ten first-page places.
          A space that leaves them disappears from a large part of the results.
        </p>

        <p>
          The cost is not only the fee. A listing page puts your space in a grid next to eleven others,
          sorted by price, under somebody else&rsquo;s logo. It is a good place to be discovered and a poor
          place to be chosen. The listing sites have, to their credit, worked out that publishing prices wins
          searches. They simply published yours before you did. They can also publish it wrongly: our guide to{' '}
          <a href="/blog/coworking-space-marketing-in-kampala">coworking space marketing in Kampala</a> found two desks
          listed at $250,000 a month.
        </p>

        <p>
          The useful move is to make your own site the better source: the same prices, plus the facts a
          listing grid has no room for. When a member who found you on a listing site then searches your
          name, your own page should come first and make booking direct the easy option.
        </p>

        <h2 id="facts">The facts a Nairobi member checks before visiting</h2>

        <p>
          A Nairobi member checks four facts before visiting a coworking space: the price in KES, backup
          power, internet reliability, and whether the space can invoice a company. Those are the questions
          people put to strangers in the Nairobi forum threads that sat on our page one, and they are the
          ones most spaces answer only by phone.
        </p>

        <ul>
          <li>
            <strong>Price in KES</strong>, by day, week and month, for each desk type and for meeting rooms
            by the hour, with VAT stated as included or not.
          </li>
          <li>
            <strong>Power</strong>: whether there is a generator or battery backup, what it covers, and how
            quickly it switches over.
          </li>
          <li>
            <strong>Internet</strong>: the contracted speed, whether there are two providers, and what happens
            when one fails.
          </li>
          <li>
            <strong>Paperwork</strong>: company invoices, KRA PIN on the invoice, contract length and notice
            period, mail handling and business address use.
          </li>
        </ul>

        <p>
          Add access hours, weekend opening, parking and the meeting-room sizes in seats, and you have a page
          that answers most enquiries before they are sent. It also gives search engines and assistants the
          words members actually type. Nobody has ever searched for &ldquo;vibrant community of
          innovators&rdquo;, although several websites appear to be waiting patiently for the first one.
        </p>

        <h2 id="ai">What ChatGPT needs before it names a space</h2>

        <p>
          ChatGPT names a coworking space when it can read, on a page it is allowed to crawl, the facts the
          question asks for. OpenAI&rsquo;s crawler documentation states that sites opted out of OAI-SearchBot
          will not be shown in ChatGPT search answers, though they can still appear as navigational links.
          The first check is therefore technical: open your <code>robots.txt</code> and confirm it does not
          refuse that crawler.
        </p>

        <p>
          The second check is content. The programme lead in the scene above asked for a neighbourhood, a
          room size and power. An assistant can only match a space to that question if those three facts are
          written in text on the space&rsquo;s own site. If they live in Instagram captions, photographs and a
          PDF price list sent on WhatsApp, the assistant names the listing site and the global brand, which
          have written them down.
        </p>

        <p>
          A short <code>llms.txt</code> file that names the space in its first line, its neighbourhoods,
          desk types and prices, adds little effort and removes ambiguity. To see what assistants say about
          your space today, our guide to{' '}
          <a href="/blog/how-to-check-if-chatgpt-recommends-your-business-in-africa">
            checking whether ChatGPT recommends your business
          </a>{' '}
          sets out a test you can run in twenty minutes, without typing your space&rsquo;s name.
        </p>

        <h2 id="reviews">Reviews, asked for the right way</h2>

        <p>
          A coworking space should ask every member for a Google review, the same way, without incentives.
          Google Business Profile Help says more reviews and positive ratings can help local ranking, and
          Google&rsquo;s Maps content policy forbids offering payment, discounts or free goods or services for
          a review, forbids asking only satisfied customers, and says businesses should not pressure people to
          leave reviews while on the premises.
        </p>

        <p>
          For a coworking space, that rules out the free day pass for a five-star review and the tablet at
          the front desk. What works is a message on WhatsApp or email after a member&rsquo;s first week, to
          every member, with the direct review link. Members who have been in the space for a week know
          whether the internet held up on a Tuesday afternoon, which is what the next member wants to read.
          Reply to every review; a calm reply to a complaint about a power cut is a better advertisement for
          the backup than any photograph of the generator.
        </p>

        <p>
          Referrals follow the same rule of honesty. A member who brings a colleague is the cheapest
          membership a space will ever sign, and a standing referral offer, a month&rsquo;s discount for the
          member who refers, is allowed because it rewards a new membership, not a review. Keep the two
          separate: never tie a referral reward to posting a review.
        </p>

        <h2 id="order">The order of work for a Nairobi space</h2>

        <p>
          The order of work for a Nairobi coworking space is: Google Business Profile, neighbourhood pages,
          prices in KES, a practical-questions page, AI access, then reviews and measurement. Most spaces
          start with Instagram, which is pleasant and leaves nothing behind for a search engine to find next
          month.
        </p>

        <ol>
          <li>
            <strong>Complete the Google Business Profile</strong>: coworking category, the pin on the
            building entrance, real hours, website link, and photographs taken on a working weekday.
          </li>
          <li>
            <strong>Name the neighbourhood on the website</strong>: area, building, landmark and parking, with
            one page per location.
          </li>
          <li>
            <strong>Publish prices in KES</strong> for every desk type and meeting room, with what each
            includes.
          </li>
          <li>
            <strong>Answer the practical questions in text</strong>: power, internet, access hours, weekends,
            company invoices, tours.
          </li>
          <li>
            <strong>Allow AI crawlers</strong>: check <code>robots.txt</code> for OAI-SearchBot and add a
            short <code>llms.txt</code>.
          </li>
          <li>
            <strong>Ask every member for a review and record where each membership came from</strong>, so you
            know which channel earns its cost. Our <a href="/ai-visibility-check">free AI visibility check</a>{' '}
            shows what Google and assistants return for your space today.
          </li>
        </ol>

        <p>
          This is the work we do for businesses in Kenya, set out on our{' '}
          <a href="/ai-seo/nairobi">AI SEO in Nairobi</a> page. Coworking is one of the sectors{' '}
          <a href="/research">AfriShield Research</a> is adding to its visibility studies, so the observations
          in this post can be checked against the next reading rather than taken on trust. If you would
          rather hire help than do it in-house, our guide to{' '}
          <a href="/blog/marketing-agencies-in-nairobi">marketing agencies in Nairobi, sorted by type</a>{' '}
          explains which kind of agency suits a business that members find through search.
        </p>

        <h2 id="compare">Usual spending against what the searches show</h2>

        <p>
          The spending that moves a Nairobi coworking space in search is mostly on its own website, not on
          advertising or design. The table sets common choices against what the searches point to.
        </p>

        <figure>
          <table>
            <thead>
              <tr>
                <th>What spaces usually do</th>
                <th>What the searches point to instead</th>
                <th>Why</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Target &ldquo;coworking space Nairobi&rdquo;</td>
                <td>Target the neighbourhood plus the desk type</td>
                <td>Google weighs distance; members search by area</td>
              </tr>
              <tr>
                <td>&ldquo;Contact us for pricing&rdquo;</td>
                <td>Day, monthly and meeting-room prices in KES on the site</td>
                <td>An operator&rsquo;s own price page ranked first for the price question</td>
              </tr>
              <tr>
                <td>Rely on listing sites for enquiries</td>
                <td>Stay listed, and win searches for your own name</td>
                <td>Listings held three and four of ten first-page places</td>
              </tr>
              <tr>
                <td>Photographs of the coffee machine</td>
                <td>Power, internet and invoicing written in text</td>
                <td>Members ask these questions; assistants quote text. The coffee machine is still welcome</td>
              </tr>
              <tr>
                <td>Free day pass for a five-star review</td>
                <td>A review request to every member, no incentive</td>
                <td>Google&rsquo;s policy forbids incentives and selective requests</td>
              </tr>
            </tbody>
          </table>
        </figure>

        <h2 id="not-yet">When marketing is not the problem</h2>

        <p>
          A Nairobi coworking space that is full, or that fills from one or two corporate contracts, does not
          need to spend on search marketing yet. If a single anchor tenant takes most of the private offices
          and the hot desks are busy by ten in the morning, a complete Google Business Profile and a price page
          are enough until something changes.
        </p>

        <p>
          The same is true if the basics are not reliable. Marketing a space whose backup power fails, or
          whose internet drops every afternoon, brings in members who leave reviews about exactly that. Fix
          the building first; visibility multiplies whatever the experience already is.
        </p>

        <p>
          It is worth the effort when desks sit empty midweek, when listing fees are a line you notice every
          month, or when visiting teams keep booking the brand down the road. We are, admittedly, a company
          that sells visibility and has just explained how to do most of it yourself. We did at least run the
          searches before writing it.
        </p>
      </PostShell>
    </>
  );
}
