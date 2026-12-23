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

const post = getPost('coworking-space-marketing-in-kampala')!;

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
  { id: 'search', label: 'What three Kampala searches showed' },
  { id: 'price', label: 'When a directory gets your price wrong' },
  { id: 'button', label: 'Where your Google profile sends people' },
  { id: 'address', label: 'One operator, three addresses' },
  { id: 'publish', label: 'What to publish on your own page' },
  { id: 'efris', label: 'The receipt a company member needs' },
  { id: 'ai', label: 'What ChatGPT needs to name a Kampala space' },
  { id: 'order', label: 'The order of work for a Kampala space' },
  { id: 'compare', label: 'What directories showed against what to publish' },
  { id: 'decide', label: 'Before you decide' },
];

const FAQ = [
  {
    q: 'How much does a coworking space cost in Kampala?',
    a: 'On 23 December 2026, two Kampala operators, one in Bugolobi and one in Kamwokya, each published a day rate of UGX 25,000 on their own websites. The Bugolobi space also published UGX 100,000 a week and UGX 350,000 a month. These are two published examples and not a city average, so confirm the current rate with the space before you travel.',
  },
  {
    q: 'How do I market a coworking space in Kampala?',
    a: 'Publish one page on your own website with the neighbourhood, plot number, UGX rates, backup power, internet and meeting-room sizes. Link your Google Business Profile to that page and not to a directory. Then open every directory that ranks for coworking in Kampala and correct your price, currency, address and phone number so they all agree with your page.',
  },
  {
    q: 'Should a Kampala coworking space be listed on office directories?',
    a: 'Yes, provided someone checks the listing. Directories and office brokers held six of the first ten Google results for “coworking space Kampala” on 23 December 2026, so a missing listing costs visibility. A wrong listing costs more, because it can show an old address, another space’s price or the wrong currency. Read each one as a customer would, every quarter.',
  },
  {
    q: 'Can my Google Business Profile link to a directory page?',
    a: 'It should link to your own website. Google’s guidelines for Business Profiles say not to provide phone numbers or URLs that refer users to landing pages or numbers other than those of the actual business. If you have no website, a phone number that connects to your own space meets the contact requirement until you have a page to link.',
  },
  {
    q: 'Can a company claim a coworking membership as an expense in Uganda?',
    a: 'Section 22 of Uganda’s Income Tax Act allows no deduction for purchases from a supplier designated to use the e-invoicing system unless they are supported by an e-invoice or e-receipt. A corporate member will therefore ask whether you issue EFRIS documents. Confirm your own status with the Uganda Revenue Authority or a tax adviser, then state the answer on your page.',
  },
  {
    q: 'How does a coworking space in Kampala get named by ChatGPT?',
    a: 'ChatGPT needs a readable page that answers the whole request: neighbourhood, desk type, UGX price, opening hours, power and internet. Allow OAI-SearchBot in robots.txt, because OpenAI says sites that opt out of it are not shown in ChatGPT search answers. Then test with a customer’s question that does not include your name, and repeat it monthly.',
  },
];

const STEPS = [
  {
    name: 'Read your listings as a customer',
    text: 'Search for coworking in Kampala and in your neighbourhood, open every directory on the first page, and write down the price, currency, address, hours and phone number each one gives for your space.',
  },
  {
    name: 'Publish your own page',
    text: 'Put the neighbourhood, plot number, landmark, UGX day, week and month rates, backup power, internet and meeting-room sizes in text on one page of your own website.',
  },
  {
    name: 'Fix the Google Business Profile',
    text: 'Set the category to coworking space, link to your own page, use a phone number that you answer, and check that the pin opens at your entrance.',
  },
  {
    name: 'Correct the directories',
    text: 'Claim each listing and send the same rate, currency, address and hours to all of them. Keep a dated list of what you asked to be changed.',
  },
  {
    name: 'Answer the invoice question',
    text: 'State whether you issue EFRIS e-invoices or e-receipts and which details a company must give you, after checking your status with a tax adviser.',
  },
  {
    name: 'Allow AI search and test it',
    text: 'Confirm that robots.txt does not refuse OAI-SearchBot, then ask ChatGPT for a desk in your neighbourhood without naming your space.',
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
        data={howToJsonLd(STEPS, 'Coworking space marketing in Kampala: the order of work')}
      />

      <PostShell post={post} toc={TOC} faq={FAQ}>
        <ShortAnswer>
          Coworking space marketing in Kampala starts with the directories: on 23 December 2026 they and
          office brokers held six of Google&rsquo;s first ten results for &ldquo;coworking space
          Kampala&rdquo;, and one showed two local desks from $250,000 a month. <strong>Publish your UGX
          rates, exact location and backup power on your own page, then make every listing match
          it</strong>, so Google and ChatGPT repeat your facts.
        </ShortAnswer>

        <NextStep href="/ai-visibility-check" label="Run the free AI visibility check">
          Want to know what Google and ChatGPT say about your Kampala space today?
        </NextStep>

        <EditorialImage src={post.image!.src} alt={post.image!.alt} priority className="my-10" />

        <Scene>
          <p>
            Imagine a programme manager in Nairobi who needs two desks in Kampala from the first week of
            January. Her colleagues will live in Bugolobi and want to walk to work. She opens a directory,
            because the directory is what Google gave her, and filters by price.
          </p>
          <p>
            An international chain is there from $139 a month. A local space five minutes from the
            apartment is there too, from $250,000 a month. She is a careful person. She checks the comma.
            Then she requests a quote from the chain.
          </p>
          <p>
            The local space has desks free all January. Its owner is wondering why the phone is quiet, and
            whether it might be time to post more on Instagram.
          </p>
        </Scene>

        <h2 id="search">What three Kampala searches showed</h2>

        <p>
          Three Kampala coworking searches on 23 December 2026 showed directories, brokers and international
          chains taking the general results, while independent spaces appeared where they had
          published a price. We ran them through a search tool set to Kampala and sorted the first ten
          results by who published them. Your phone will show a different order, so treat this as one dated
          reading.
        </p>

        <ul>
          <li>
            <strong>&ldquo;coworking space kampala&rdquo;</strong>: six directory or broker pages, one
            chain page, one roundup written by a coding school, one video, and one operator&rsquo;s own
            page, for a space in Kamwokya.
          </li>
          <li>
            <strong>&ldquo;coworking space Kampala day pass price UGX Kololo Ntinda Bugolobi&rdquo;</strong>:
            three chain pages priced in US dollars, one directory, one roundup, two social posts about
            office lets, and three pages from local operators. All three gave a day rate in shillings,
            although one of them was for Jinja.
          </li>
          <li>
            <strong>&ldquo;coworking space marketing in kampala ai and google visibility&rdquo;</strong>,
            the search this post answers: more directories, two copies of the same &ldquo;top 5&rdquo; list
            on Facebook, and a rule change from Australia&rsquo;s electricity market regulator. Nobody had
            written for the owner. The Australians were at least thorough.
          </li>
        </ul>

        <p>
          The second search is the encouraging one. The two Kampala operators in it had something in common:
          a page of their own with the word coworking, the neighbourhood and a rate in shillings. That is
          not proof of cause. It is a cheap thing to copy.
        </p>

        <h2 id="price">When a directory gets your price wrong</h2>

        <p>
          A directory can show a price you never set, and on 23 December 2026 we found it happening to
          Kampala spaces in two different ways. The first was currency. One global office broker listed ten
          Kampala locations, and two independent spaces appeared &ldquo;from $250,000&rdquo; a month for a
          desk. The page&rsquo;s hidden data, which is what machines read, said the same thing: 250000.00,
          currency USD.
        </p>

        <p>
          The obvious explanation is a figure in Uganda shillings wearing a dollar sign. We cannot confirm
          it from outside. On the same page, one chain&rsquo;s desks ran from $139 to $189. A visitor sorting
          by price would conclude that Kampala&rsquo;s independents include a view of the lake, and possibly
          the lake.
        </p>

        <p>
          The second was a neighbour&rsquo;s price. The search result
          returned for one well-known Kampala space, on another directory, displayed &ldquo;From UGX 30000&rdquo; per person per day under that
          space&rsquo;s name. We opened the page. Its own daily rate was &ldquo;price on request&rdquo;. The
          UGX 30,000 belonged to a different space, shown lower down under &ldquo;spaces near&rdquo;.
        </p>

        <p>
          That second case is the argument for publishing. Where your own price should have been, the page
          had nothing to offer, and the next number along was somebody else&rsquo;s.
        </p>

        <h2 id="button">Where your Google profile sends people</h2>

        <p>
          Your Google Business Profile should send people to your own page and your own phone, because that is
          the one listing you fully control. We read the first 20 Google Maps results for &ldquo;coworking
          space in Kampala&rdquo; on the same day. Sixteen had coworking space as the first category shown.
          Four had no website link. One sent its website button to a directory page, where the price was
          &ldquo;on request&rdquo; and three other spaces were suggested underneath.
        </p>

        <p>
          <a href="https://support.google.com/business/answer/3038177" rel="noopener">
            Google&rsquo;s guidelines for Business Profiles
          </a>{' '}
          say not to provide phone numbers or web addresses that refer people to pages or numbers other than
          those of the actual business. They also ask for a local number under your direct control. Compare
          that with the broker&rsquo;s page above: in its data, all ten Kampala locations carried the same
          telephone number, the broker&rsquo;s own. That is how a broker works, and it is a fair trade if you
          agreed to it. It is a poor trade if you never noticed.
        </p>

        <p>
          Check the category too. One Bugolobi space with a full coworking page and three published rates was
          shown on the map as a cafe. Nothing about that is untrue. It simply answers a different search.
        </p>

        <h2 id="address">One operator, three addresses</h2>

        <p>
          A Kampala space should give one address, word for word, everywhere it appears, because the map, the
          directories and the website are compared by both people and machines. For one established operator
          we found three: a shopping complex in Ntinda on a directory, Old Port Bell Road on Google Maps, and
          Fifth Street in Bugolobi in the data of its own workspace site.
        </p>

        <p>
          Perhaps it has moved, or runs more than one site. We could not tell, and neither can a visitor
          sitting on a boda boda with the engine running. The other case was smaller: a Kamwokya space gives
          Plot 17 in its text while the map button on the same page opens Plot 13.
        </p>

        <p>
          Write the address the way you would explain it on the phone: building, floor, plot and road,
          neighbourhood, then the landmark everybody uses. If you have two sites, give each its own page and
          its own profile. If you have moved, the old listing is the first thing to fix.{' '}
          <a href="https://support.google.com/business/answer/7091" rel="noopener">
            Google&rsquo;s local ranking advice
          </a>{' '}
          warns that a profile with inaccurate information might not show up for relevant searches in your
          area.
        </p>

        <h2 id="publish">What to publish on your own page</h2>

        <p>
          Your own page should answer in text what a Kampala member asks before visiting: the rate in
          shillings, the neighbourhood, the power, the internet and the rooms. Two operators already show how
          little it takes. On 23 December 2026 one in Bugolobi published UGX 25,000 a day, UGX 100,000 a week
          and UGX 350,000 a month. One in Kamwokya published UGX 25,000 a day for shared space and UGX 800,000
          a day for a hall of up to 50 people.
        </p>

        <ul>
          <li>
            <strong>Rates</strong> by day, week and month, with the currency written as UGX every time, and
            the date you last changed them.
          </li>
          <li>
            <strong>Power</strong>: what the generator or inverter covers, and whether that includes the
            sockets at the desks or only the lights.
          </li>
          <li>
            <strong>Internet</strong>: the provider, the speed you measured, and whether there is a second
            line.
          </li>
          <li>
            <strong>Meeting rooms</strong>: seats, hourly rate, screen, and how many hours a membership
            includes.
          </li>
          <li>
            <strong>Getting there</strong>: parking, the nearest taxi stage, and the last hour you let people
            in.
          </li>
        </ul>

        <p>
          Neighbourhoods deserve their own words. Somebody searching Ntinda is not comparing you with
          Nakasero. If you want to see how the same problem looks where independents compete with listing
          sites on price, our guide to{' '}
          <a href="/blog/coworking-space-marketing-in-nairobi">coworking space marketing in Nairobi</a> covers
          it, and the one on{' '}
          <a href="/blog/coworking-space-marketing-in-lagos">coworking space marketing in Lagos</a> looks at
          spaces whose prices live only on social media.
        </p>

        <h2 id="efris">The receipt a company member needs</h2>

        <p>
          A company renting desks in Kampala needs to know whether you issue an EFRIS e-invoice or e-receipt,
          because its tax deduction can depend on it.{' '}
          <a href="https://ulii.org/akn/ug/act/1997/11" rel="noopener">
            Section 22 of the Income Tax Act
          </a>{' '}
          allows no deduction for goods or services bought from a supplier designated to use the e-invoicing
          system, unless the expense is supported by an e-invoice or e-receipt.
        </p>

        <p>
          The{' '}
          <a href="https://ura.go.ug/en/efris/invoice-receipt-issuance/" rel="noopener">
            Uganda Revenue Authority
          </a>{' '}
          explains the difference: an e-invoice comes from a taxpayer registered for VAT, an e-receipt from
          one who is not, and both carry a fiscal document number, a verification code and a QR code. Whether
          your space is designated is a question for the URA or your accountant. This is general information,
          not tax advice.
        </p>

        <p>
          Neither of the two operators&rsquo; pages we read in full mentioned it. One sentence, such as &ldquo;we issue
          EFRIS receipts; please send your TIN when booking&rdquo;, answers a finance officer before the
          finance officer has to ask. Only write it if it is true.
        </p>

        <h2 id="ai">What ChatGPT needs to name a Kampala space</h2>

        <p>
          ChatGPT needs permission to read your site and a page that answers the full question, down to the
          neighbourhood and the rate in shillings. Permission is a line in your robots.txt file:{' '}
          <a href="https://platform.openai.com/docs/bots" rel="noopener">
            OpenAI&rsquo;s documentation
          </a>{' '}
          recommends allowing OAI-SearchBot, and says a change to that file can take about 24 hours to be
          picked up.
        </p>

        <p>
          The facts are the harder half. If your site is silent, the readable sources left are the ones
          described above: a $250,000 desk, a neighbour&rsquo;s day rate and an address in another part of
          town. An assistant is not lying when it repeats them. It is reading what is there. We did not test
          ChatGPT&rsquo;s Kampala answers for this post, so take this as a risk to check and not a result.
        </p>

        <p>
          Checking takes one question, asked without your name: &ldquo;I need a desk in Bugolobi for January,
          with backup power, under UGX 400,000 a month.&rdquo; Note who is named and which page is cited. Our
          guide to{' '}
          <a href="/blog/how-to-check-if-chatgpt-recommends-your-business-in-africa">
            checking whether ChatGPT recommends your business
          </a>{' '}
          gives the full method, and the{' '}
          <a href="/blog/ai-visibility-for-eye-clinics-in-kampala">Kampala eye clinic guide</a> shows the same
          gap between the map and the web in another trade.
        </p>

        <h2 id="order">The order of work for a Kampala space</h2>

        <p>
          The order of work for a Kampala space is to read your listings, publish your own page, fix the
          Google profile, correct the directories, answer the invoice question, then test ChatGPT. Your page
          comes before the directories so that there is something correct for them to copy.
        </p>

        <ol>
          <li>
            <strong>Read your listings as a customer</strong> and write down the price, currency, address,
            hours and phone number on each.
          </li>
          <li>
            <strong>Publish your own page</strong> with the neighbourhood, UGX rates, power, internet and
            rooms in text.
          </li>
          <li>
            <strong>Fix the Google Business Profile</strong>: category, website link, phone number and pin.
          </li>
          <li>
            <strong>Correct the directories</strong> with one identical set of facts, and keep a dated list of
            what you asked for.
          </li>
          <li>
            <strong>Answer the invoice question</strong> once you have confirmed your EFRIS status.
          </li>
          <li>
            <strong>Allow AI search and test it</strong> monthly with a customer&rsquo;s question.
          </li>
        </ol>

        <p>
          Our <a href="/ai-visibility-check">free AI visibility check</a> gives you a starting point, and{' '}
          <a href="/research">AfriShield Research</a> publishes our dated studies of how African businesses
          appear in AI answers.
        </p>

        <h2 id="compare">What directories showed against what to publish</h2>

        <p>
          Each problem we saw on 23 December 2026 has a correction that costs an email or an edit. The table
          pairs them.
        </p>

        <figure>
          <table>
            <thead>
              <tr>
                <th>What we saw</th>
                <th>What a customer concludes</th>
                <th>What to publish or correct</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Two Kampala desks &ldquo;from $250,000&rdquo; a month</td>
                <td>Too expensive, or a mistake. Either way, next</td>
                <td>UGX rates on your page, and the currency fixed on the listing</td>
              </tr>
              <tr>
                <td>A neighbour&rsquo;s UGX 30,000 under another space&rsquo;s name</td>
                <td>That is your day rate</td>
                <td>Your own day rate on every listing that accepts one</td>
              </tr>
              <tr>
                <td>A Google website button opening a directory</td>
                <td>Here are three other spaces to compare</td>
                <td>A link to your own page</td>
              </tr>
              <tr>
                <td>Three addresses for one operator</td>
                <td>Call first, or choose a space that is easier to find</td>
                <td>One address, word for word, on all of them</td>
              </tr>
              <tr>
                <td>A directory listing five Kampala spaces, three from one chain</td>
                <td>Kampala has five coworking spaces</td>
                <td>Your own listing, claimed and checked</td>
              </tr>
            </tbody>
          </table>
        </figure>

        <h2 id="decide">Before you decide</h2>

        <p>
          Before paying anyone to market a Kampala coworking space, spend an hour reading your own listings,
          because the corrections may be all you need this month.
        </p>

        <p>
          <strong>Cost factors.</strong> Correcting listings and writing one page cost staff time. Money comes
          in with a new website, photographs, paid placement on a directory or an agency. We found no published
          Kampala price for this work, so we will not guess; what we charge is on our{' '}
          <a href="/pricing">pricing page</a>.
        </p>

        <p>
          <strong>Options.</strong> You can stay with the directories and only correct them, which suits a
          small space with a full Google profile. You can add one page to a site you already own, which is
          where we would start. Or you can leave the directories, which we would not do while they hold six of
          ten results.
        </p>

        <p>
          <strong>Who should wait.</strong> A space with a waiting list needs a second floor, not a blog. A hub
          whose desks are reserved for a funded programme should say so on its listings and stop there. If you
          are about to move, move first, or you will be correcting the same listings twice. And if the
          generator does not reach the desks, begin with the electrician. We sell visibility, and we would
          still pay the electrician first.
        </p>

        <p>
          <strong>Risks.</strong> A published rate that is out of date will be quoted to you at reception, so
          put a date beside it. An EFRIS promise you cannot keep is worse than silence. Offers of a guaranteed
          first place on Google Maps are worth nothing: Google says there is no way to request or pay for a
          better local ranking.
        </p>

        <p>
          <strong>Questions to ask a directory or an agency.</strong> Whose phone number will customers see?
          What commission applies, and does it continue when the member renews? How do I change a price, and
          how long does it take? Which currency does the page display to a visitor from abroad? What will I
          still own if I leave?
        </p>

        <p>
          Expect edits to your own page and profile to appear before directory corrections do, since those wait
          on somebody else&rsquo;s inbox. Nobody can promise the week when Google or ChatGPT starts using them.
        </p>

        <NextStep href="/ai-visibility-check" label="Run the free AI visibility check">
          See which facts Google and ChatGPT find about your Kampala space before you pay to promote it.
        </NextStep>
      </PostShell>
    </>
  );
}
