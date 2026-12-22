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

const post = getPost('hotel-marketing-in-accra')!;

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
  { id: 'search', label: 'What three guest searches showed on 22 December 2026' },
  { id: 'map', label: 'Osu hotels are on the map, but their websites are not on page one' },
  { id: 'cedis', label: 'Publish the rate in cedis: what the Bank of Ghana says' },
  { id: 'airport', label: 'Write both names of the airport' },
  { id: 'neighbourhood', label: 'One page for the neighbourhood you are really in' },
  { id: 'december', label: 'December in GH needs its own page' },
  { id: 'ai', label: 'What ChatGPT needs to name an Accra hotel' },
  { id: 'decide', label: 'Before you decide: costs, options and who should wait' },
  { id: 'order', label: 'The order of work' },
  { id: 'compare', label: 'What guests ask against what hotels publish' },
];

const FAQ = [
  {
    q: 'How can an Accra hotel get found on Google?',
    a: 'Start with a verified Google Business Profile, then give your own website pages that answer guest searches: the neighbourhood, airport pickup, and the room rate in cedis. On 22 December 2026, 18 of the 20 hotels and lodgings we saw on the map for Osu had a website, but no hotel website appeared in the three guest searches we ran.',
  },
  {
    q: 'Can a hotel in Ghana advertise its rates in US dollars?',
    a: 'Not without a licence or authorisation from the Bank of Ghana. Its notice of 27 August 2025 says no resident of Ghana may price, advertise or invoice in foreign currency unless authorised, and it lists hotel accommodation by name. The notice allows foreign currency invoices only to foreign nationals or non-residents. Publish cedi rates and ask your bank or lawyer about your own case.',
  },
  {
    q: 'How do I get my Accra hotel recommended by ChatGPT?',
    a: 'Put the facts a guest asks for in plain text on your own website: neighbourhood, airport pickup and its price, cedi room rates, backup power, payment methods. Then check that robots.txt allows OAI-SearchBot, the crawler OpenAI uses for ChatGPT search. No one can guarantee a recommendation, so test monthly with questions that do not mention your hotel name.',
  },
  {
    q: 'Should my hotel website say Kotoka or Accra International Airport?',
    a: 'Use both names in the same sentence. The Ministry of Transport announced the return to Accra International Airport on 23 February 2026, while the Attorney-General told the Supreme Court, as reported on 3 November 2026, that Kotoka remains the legal name until Parliament passes a bill. Guests may type either name, and the airport code ACC has not changed.',
  },
  {
    q: 'Does a guest house or holiday apartment in Accra need a tourism licence?',
    a: 'The Ghana Tourism Authority says it licenses and grades hotels from one to five stars, guest houses and budget facilities, and it lists hostels, homestays and serviced or holiday apartments, including Airbnb facilities, among the accommodation it covers. Its website asks owners to register their facilities and get licensed. Confirm the current requirements and fees with the Authority directly.',
  },
  {
    q: 'When should an Accra hotel prepare for December in GH?',
    a: 'Publish the December page as soon as next season’s rates and minimum stay are set, and keep the same web address every year. December 2025 brought 141,186 international arrivals to Ghana, about 11 percent of the year’s total, according to the 2025 Ghana Tourism Report. A page created in December has little time to be found.',
  },
];

const STEPS = [
  {
    name: 'Complete the Google Business Profile',
    text: 'Verify it, choose the category that fits the property, set the pin on the entrance drivers use, and link to your own website rather than to a social page.',
  },
  {
    name: 'Publish cedi rates with a date',
    text: 'List each room type with its cedi rate, what is included, whether taxes and levies are included, and the date the rate was set.',
  },
  {
    name: 'Write the arrival page',
    text: 'Name the airport both ways, say whether pickup is included or what it costs in cedis, how the driver is recognised, and what happens when a flight lands late.',
  },
  {
    name: 'Write the neighbourhood page',
    text: 'Name the area you are in, the streets and venues within walking distance, and how noisy it is at night.',
  },
  {
    name: 'Build one December page and keep it',
    text: 'Give the season’s dates, rates, minimum stay, deposit and cancellation terms at a web address that stays the same each year.',
  },
  {
    name: 'Open the site to search and measure',
    text: 'Allow OAI-SearchBot in robots.txt, ask your reservation system about Google free booking links, ask every guest for a review, and record where each booking came from.',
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
      <StructuredData data={howToJsonLd(STEPS, 'Hotel marketing in Accra: the order of work')} />

      <PostShell post={post} toc={TOC} faq={FAQ}>
        <ShortAnswer>
          Hotel marketing in Accra starts with a gap: on 22 December 2026, 18 of 20 Osu lodgings on the map had a
          website, yet <strong>no hotel&rsquo;s own site appeared in three guest searches</strong>. To be found on
          Google and named by ChatGPT, publish cedi rates, airport pickup, your neighbourhood and December terms in
          plain text on your own site.
        </ShortAnswer>

        <NextStep href="/ai-visibility-check" label="Run the free AI visibility check">
          Want to know whether Google and ChatGPT already name your hotel?
        </NextStep>

        <EditorialImage src={post.image!.src} alt={post.image!.alt} priority className="my-10" />

        <Scene>
          <p>
            Abena lives in south London and has not spent a Christmas in Accra for six years. Her mother&rsquo;s
            house in Madina already has eleven people in it, so she wants a hotel in Osu, with someone to meet her at
            the airport and a price she can plan around. She asks ChatGPT on the bus home. It gives her two large
            hotels, a booking site and a friendly paragraph about jollof.
          </p>
          <p>
            Off Oxford Street, a 22-room hotel has exactly what she asked for. Its driver has been meeting flights
            with a hand-lettered sign for nine years. None of this is on the website, which opens with the words
            &ldquo;Welcome to our website&rdquo;.
          </p>
        </Scene>

        <h2 id="search">What three guest searches showed on 22 December 2026</h2>

        <p>
          Booking and travel platforms filled most of the results in our two Accra hotel searches, and no
          hotel&rsquo;s own website appeared in any of the three we ran. We used a search tool set to Accra for the
          first two and to London for the third, because many December guests plan from abroad. It is one
          day&rsquo;s snapshot, and your phone will show a slightly different order.
        </p>

        <ul>
          <li>
            <strong>&ldquo;hotel in Osu Accra near airport with airport pickup price&rdquo;</strong>: seven of the
            ten results were booking or travel platforms. The others were a Ghanaian travel company, an airport
            transfer company and one hotel&rsquo;s Facebook post. That post held the only cedi room rate we saw on
            the page.
          </li>
          <li>
            <strong>&ldquo;boutique hotel East Legon Accra price per night in cedis&rdquo;</strong>: eight of ten were
            booking platforms. We asked for cedis and the excerpts offered US dollars, Philippine pesos and
            Vietnamese dong. Nobody can say the internet did not try.
          </li>
          <li>
            <strong>&ldquo;where to stay in Accra for Detty December, East Legon or Osu or Cantonments
            hotel&rdquo;</strong>, from London: the tool returned four results, namely a Reddit thread, an Instagram
            reel, a travel blog and a travel agency&rsquo;s itinerary.
          </li>
        </ul>

        <p>
          This is not new. In our{' '}
          <a href="/blog/ai-search-visibility-study-october-2026">October 2026 search study</a>, only one of the ten
          results for the best hotel in Accra was a hotel&rsquo;s own site.
        </p>

        <h2 id="map">Osu hotels are on the map, but their websites are not on page one</h2>

        <p>
          An Accra hotel&rsquo;s Google profile and its website do different jobs, and in Osu the profile is ahead.
          The same day, a map search for hotels in Osu returned 20 places to stay: 18 carried a website link, and
          their review counts ran from 12 to 3,689. Six had fewer than 100 reviews.
        </p>

        <p>
          So the sites exist. They are missing from page one for the questions guests ask, which is the pattern our{' '}
          <a href="/blog/africa-safari-hotel-ai-visibility-index-2026">Safari and Hotel AI Visibility Index</a> found
          in other African markets: a business ranks when you type its name and vanishes when you type what you need.
        </p>

        <p>
          For the profile itself, Google&rsquo;s help page says local results are mainly based on relevance, distance
          and popularity, and that more reviews and positive ratings can help. It also says nobody can pay for a
          better local ranking.
          Discounts or free drinks in exchange for reviews are strictly prohibited, so ask every guest the same way
          and offer nothing.
        </p>

        <h2 id="cedis">Publish the rate in cedis: what the Bank of Ghana says</h2>

        <p>
          An Accra hotel should publish its rates in cedis, because the Bank of Ghana prohibits unlicensed pricing
          and advertising in foreign currency and names hotel accommodation in the list. The{' '}
          <a
            href="https://www.bog.gov.gh/wp-content/uploads/2025/08/NOTICE-NO.-BG-GOV-SEC-2025-26-NOTICE-ON-UNAUTHORISED-FOREIGN-EXCHANGE-TRANSACTIONS.pdf"
            rel="noopener"
            target="_blank"
          >
            notice, BG/GOV/SEC/2025/26 of 27 August 2025
          </a>
          , rests on the Foreign Exchange Act, 2006, Act 723, and covers online sales as well.
        </p>

        <p>
          There is one opening. Foreign currency invoices may be issued to foreign nationals or non-residents, with
          the proceeds paid into a foreign exchange account at a licensed bank, at an exchange rate that reflects the
          market. That is about the invoice, not the price on your website. The notice does not say how it treats an
          approximate dollar figure beside a cedi rate, so ask your bank or lawyer before adding one. This is
          not legal advice.
        </p>

        <p>
          The rule is also good marketing. A cedi rate with a date, the room type, breakfast, taxes and levies is
          something Google can show and a guest can convert on their own phone. In our East Legon search, a guest who
          asked for cedis was not given any.
        </p>

        <h2 id="airport">Write both names of the airport</h2>

        <p>
          Accra&rsquo;s airport currently has two names in use, so a hotel&rsquo;s arrival page should carry both. The{' '}
          <a
            href="https://www.mot.gov.gh/10/16/1/328/government-reverts-kotoka-international-airport-to-accra-international-airport"
            rel="noopener"
            target="_blank"
          >
            Ministry of Transport
          </a>{' '}
          announced on 23 February 2026 that Kotoka International Airport was reverting to Accra International Airport.
          On 3 November 2026,{' '}
          <a
            href="https://3news.com/news/kotoka-international-airport-remains-legal-name-until-parliament-passes-renaming-bill-a-g"
            rel="noopener"
            target="_blank"
          >
            3News reported
          </a>{' '}
          that the Attorney-General had told the Supreme Court that Kotoka remains the legal name until Parliament
          passes a bill.
        </p>

        <p>
          Your guest is not following the court case. One will type the old name from habit and another will copy the
          new one, so write &ldquo;Accra International Airport, also known as Kotoka, code ACC&rdquo; and move on to
          what they want to know: whether pickup is included, its price in cedis if not, how to recognise the driver,
          and what happens if the flight lands at midnight instead of eight.
        </p>

        <h2 id="neighbourhood">One page for the neighbourhood you are really in</h2>

        <p>
          Accra guests choose an area before they choose a hotel, so your site needs a page that names yours and says
          who it suits. The people answering that question in our London search were strangers on Reddit and a reel
          listing Osu, Cantonments, Labone, East Legon and Airport Residential.
        </p>

        <p>
          Describe the area as you would to a cousin: what is within walking distance, how a guest gets around after
          dark, and whether Saturday music reaches the back rooms. If you are in Osu and it is loud, say so. The guest
          who wants Oxford Street will book faster, and the guest who wants sleep will not leave you two stars. Do not
          write five pages for five areas you are not in; a hotel has one address, and Google has the pin.
        </p>

        <h2 id="december">December in GH needs its own page</h2>

        <p>
          December brought 141,186 international arrivals to Ghana in 2025, up 11.35 percent on December 2024,
          according to the 2025 Ghana Tourism Report as{' '}
          <a
            href="https://www.myjoyonline.com/ghana-records-11-35-rise-in-december-2025-international-arrivals/"
            rel="noopener"
            target="_blank"
          >
            reported by MyJoyOnline
          </a>
          . That is about 11 percent of the year&rsquo;s 1,306,962 arrivals in one month. The same article describes the
          season&rsquo;s visitors as particularly members of the African diaspora.
        </p>

        <p>
          A useful December page gives the dates your season rate covers, the cedi rate per room type, the minimum
          stay, the deposit and how to pay it from abroad, and the cancellation terms. Keep one web address and update
          it each year, so that it is not born every November and forgotten every January. If you are reading this in
          the last week of December with a full house, write down every question guests asked this month. That list is
          next year&rsquo;s page.
        </p>

        <p>
          Do not build the whole site around it. A{' '}
          <a
            href="https://thenewcrusadingguideonline.com/an-overview-of-ghanas-2025-tourism-report/"
            rel="noopener"
            target="_blank"
          >
            summary of the same report
          </a>{' '}
          puts business as the leading purpose of
          international visits in 2025, at 31 percent, with an average stay of about 13 nights. The guest in March
          with a laptop also needs a desk, a quiet room and a weekly rate.
        </p>

        <h2 id="ai">What ChatGPT needs to name an Accra hotel</h2>

        <p>
          ChatGPT search can only show an Accra hotel&rsquo;s site in its answers if OpenAI&rsquo;s search crawler is
          allowed to read it. OpenAI&rsquo;s documentation says that sites opted out of <code>OAI-SearchBot</code> will
          not be shown in ChatGPT search answers, though they can still appear as navigational links. The setting lives
          in a small file called <code>robots.txt</code>, and your web person can check it in a minute.
        </p>

        <p>
          After that, it is a matter of text. Abena asked for Osu, airport pickup and a price. A hotel whose site
          states all three gives the assistant something to match. A rate card saved as an image, or a &ldquo;DM for
          price&rdquo; on Instagram, does not. Our guide on{' '}
          <a href="/blog/how-to-get-hotel-cited-by-chatgpt">how to get a hotel cited by ChatGPT</a> covers the
          structured data behind the page.
        </p>

        <h2 id="decide">Before you decide: costs, options and who should wait</h2>

        <p>
          Most of this work costs staff time rather than money, and some Accra hotels should not spend on marketing
          yet. We found no dated, verifiable market price for hotel marketing in Accra, so these are the factors that
          move the cost.
        </p>

        <ul>
          <li>
            <strong>Costs.</strong> The number of pages to write, photographs, whether your site can be edited at all,
            a booking engine, and platform commission, which is in your own contract. Google charges nothing for clicks
            on free booking links, though your reservation provider may charge for the connection.
          </li>
          <li>
            <strong>Options.</strong> Do the six steps below yourself; stay with the booking platforms and accept that
            they own the search; pay someone to do it; or run ads for a slow month. The platforms are not the enemy.
            They are a shop window you rent, and you should also own a door.
          </li>
          <li>
            <strong>Who should wait.</strong> A property that is not yet licensed by the Ghana Tourism Authority should
            sort that out first. So should one whose generator, water or Wi-Fi is unreliable, because new guests will
            review precisely that. A hotel already full from long-stay contracts needs an accurate profile and little
            more.
          </li>
          <li>
            <strong>Risks.</strong> A dollar price on a page you forgot about; a cedi rate nobody has updated since
            Easter; a pickup promise the night shift does not know about.
          </li>
          <li>
            <strong>Questions to ask anyone you hire.</strong> Which guest searches will you track, and from which
            countries? Do we own the site and the profile login? How will you count bookings that arrive by WhatsApp?
            Our guide to <a href="/blog/seo-company-accra-ghana">choosing an SEO company in Accra</a> has the longer
            list.
          </li>
          <li>
            <strong>What to expect.</strong> Weeks for a corrected profile to settle and months for new pages to earn a
            place. Nobody can guarantee either.
          </li>
        </ul>

        <h2 id="order">The order of work</h2>

        <p>
          The order for an independent Accra hotel is the Google profile, cedi rates, the arrival page, the
          neighbourhood page, the December page, then crawler access and measurement. Each step is useful even if you
          stop after it.
        </p>

        <ol>
          <li>
            <strong>Complete the Google Business Profile</strong>: verified, right category, pin on the entrance drivers
            use, link to your own site.
          </li>
          <li>
            <strong>Publish cedi rates with a date</strong> for every room type, saying what is included.
          </li>
          <li>
            <strong>Write the arrival page</strong>: both airport names, pickup, price, late flights.
          </li>
          <li>
            <strong>Write the neighbourhood page</strong> for the one area you are in.
          </li>
          <li>
            <strong>Build one December page and keep it</strong> at the same address every year.
          </li>
          <li>
            <strong>Open the site to search and measure</strong>: allow <code>OAI-SearchBot</code>, ask your reservation
            system about{' '}
            <a href="https://support.google.com/hotelprices/answer/10472393" rel="noopener" target="_blank">
              Google free booking links
            </a>
            , ask every guest for a review, and note where each booking came from.
          </li>
        </ol>

        <p>
          If you would rather hand it over, this is what we do on our{' '}
          <a href="/for-lodges-hotels">AI visibility for lodges and hotels</a> page and, for Ghana, on{' '}
          <a href="/ai-seo/accra">AI SEO in Accra</a>. Running a property in Nigeria too? The buyer there is different,
          and so is our <a href="/blog/hotel-marketing-in-lagos">guide to hotel marketing in Lagos</a>. Our other
          dated search readings are collected at <a href="/research">AfriShield Research</a>.
        </p>

        <h2 id="compare">What guests ask against what hotels publish</h2>

        <p>
          Five guest questions decide most of the pages an Accra hotel needs. The table pairs each one with a weak
          answer and the line that would serve better.
        </p>

        <figure>
          <table>
            <thead>
              <tr>
                <th>The guest asks</th>
                <th>A weak answer</th>
                <th>Publish instead</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>How much is a room?</td>
                <td>&ldquo;DM for price&rdquo;, or a dollar figure</td>
                <td>A dated cedi rate per room type, with what it includes</td>
              </tr>
              <tr>
                <td>Will someone meet me at the airport?</td>
                <td>&ldquo;Airport shuttle available&rdquo;</td>
                <td>Included or priced in cedis, how to spot the driver, late flights, both airport names</td>
              </tr>
              <tr>
                <td>Is Osu right for me?</td>
                <td>&ldquo;Prime location&rdquo;</td>
                <td>What is within a walk, and how loud a Saturday is</td>
              </tr>
              <tr>
                <td>Can I book for Christmas from abroad?</td>
                <td>A flyer posted in November</td>
                <td>One permanent page: dates, minimum stay, deposit, cancellation</td>
              </tr>
              <tr>
                <td>Can I trust the reviews?</td>
                <td>A free drink for five stars</td>
                <td>The same request to every guest, with nothing offered</td>
              </tr>
            </tbody>
          </table>
        </figure>

        <p>
          As for the driver with the hand-lettered sign: put him on the website. He is the best marketing in the
          building, and he has been standing at arrivals for nine years waiting for somebody to notice.
        </p>

        <NextStep href="/ai-visibility-check" label="Run the free AI visibility check">
          See what Google and ChatGPT say today when a guest asks for a hotel in your part of Accra.
        </NextStep>
      </PostShell>
    </>
  );
}
