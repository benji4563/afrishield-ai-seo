import Link from 'next/link';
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

const post = getPost('ai-visibility-for-fertility-clinics-in-lagos')!;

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
  { id: 'answers', label: 'What Google’s AI said about Lagos clinics' },
  { id: 'pages', label: 'What ten clinic pages tell a patient' },
  { id: 'rate', label: 'Publish the success rate with its method' },
  { id: 'price', label: 'An itemised price in naira' },
  { id: 'registration', label: 'Name the HEFAMAA registration' },
  { id: 'private', label: 'Explain how a first visit stays private' },
  { id: 'ads', label: 'Google Ads for fertility in Nigeria' },
  { id: 'order', label: 'The order of work' },
  { id: 'decide', label: 'Before you decide' },
];

const FAQ = [
  {
    q: 'How can a fertility clinic in Lagos get named by ChatGPT or Google’s AI answers?',
    a: 'A fertility clinic in Lagos improves its chances by publishing facts an assistant can quote: its HEFAMAA registration, an itemised IVF price in naira, a success rate with the method behind it, its doctors and embryologists by name, and a complete Google Business Profile. No method guarantees a mention.',
  },
  {
    q: 'Which IVF clinic in Lagos has the highest success rate?',
    a: 'We found no public figures that answer this fairly. Of ten pages we read on 31 December 2026, three gave percentages and none said whether success meant a positive test, a pregnancy or a birth. Rates also depend on the age and diagnosis of the patients treated, so two percentages from two clinics may measure different things.',
  },
  {
    q: 'How much is one round of IVF in Lagos?',
    a: 'On 31 December 2026, one Lagos clinic’s home page listed ₦2,900,000 for one cycle with the patient’s own eggs, medication excluded, and another listed cycles from ₦3 million. The first put medication at about ₦1,600,000 and above. These are two published prices, not an average, so ask the clinic for a written quotation.',
  },
  {
    q: 'How much is a fertility test in Lagos?',
    a: 'None of the nine Lagos pages we read on 31 December 2026 gave a price for fertility testing. One gave ₦20,000 for a 30-minute online consultation. A clinic that publishes its test prices in naira would be answering a question that Google itself lists under People also ask.',
  },
  {
    q: 'Does a fertility clinic in Lagos need its own HEFAMAA category?',
    a: 'Yes. HEFAMAA, the Lagos State health facility regulator, lists Assisted Reproductive Therapy among its registration schedules and ART/IVF Centre in its fee table, at ₦300,000 to register and ₦200,000 to renew when we read it on 31 December 2026. It also states that operating outside the registered category is a monitoring offence.',
  },
  {
    q: 'Can a fertility clinic advertise on Google in Nigeria?',
    a: 'Nigeria is not on the list of places where Google bans ads for fertility products and services, as read on 31 December 2026. Infertility treatment is a health category in Google’s personalised advertising rules, so a clinic cannot target its own visitor or customer lists. Google can change these rules, so check them before a campaign.',
  },
];

const STEPS = [
  {
    name: 'Check the registration and the public details',
    text: 'Confirm that the HEFAMAA registration is current and covers the IVF category. Make the clinic name, address, phone number and hours identical on Google, the website and every directory.',
  },
  {
    name: 'Complete the Google Business Profile',
    text: 'Choose Fertility clinic as the category if it describes the main activity, add the website link, and give each branch its own profile at its own address.',
  },
  {
    name: 'Publish the price page',
    text: 'State the price of one cycle in naira, what it includes, what is billed separately and the date the prices were last checked.',
  },
  {
    name: 'Publish the results page, or say why there is none',
    text: 'Give the count, the measure, the age group and the period. If the records are not ready, publish how the clinic counts and leave the percentage out.',
  },
  {
    name: 'Publish the first-visit page',
    text: 'Explain who sees the file, how the clinic contacts the patient, what name is called in the waiting room and what the first appointment costs.',
  },
  {
    name: 'Ask the same questions every month',
    text: 'Ask Google and ChatGPT which fertility clinic in Lagos to consider and what IVF costs there. Record the date, who is named, the reason given and any wrong figure.',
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
        data={howToJsonLd(STEPS, 'Improve the AI visibility of a fertility clinic in Lagos')}
      />

      <PostShell post={post} toc={TOC} faq={FAQ}>
        <ShortAnswer>
          AI visibility for fertility clinics in Lagos depends on facts an assistant can quote: on 31 December
          2026, Google&rsquo;s AI answers described clinics by naira price, years in operation and Google rating. A
          clinic should publish its <strong>HEFAMAA registration</strong>, an <strong>itemised price</strong>,{' '}
          <strong>how its success rate is counted</strong> and <strong>how a first visit stays private</strong>. No
          method guarantees a mention.
        </ShortAnswer>

        <NextStep href="/ai-visibility-check" label="Run the free AI visibility check">
          Want to know whether AI assistants already name your clinic?
        </NextStep>

        <EditorialImage src={post.image!.src} alt={post.image!.alt} priority className="my-10" />

        <Scene>
          <p>
            It is past eleven in Surulere. Ngozi and Femi have the lights off and the phone brightness down. They
            have told nobody, including the aunt who asks every Sunday. Tonight they ask an assistant which
            fertility clinic in Lagos they should talk to, and what it will cost.
          </p>
          <p>
            It names a few. For one it gives a price. For another, a star rating. Femi asks what the success rates
            mean. The assistant suggests they ask the clinics. They were rather hoping not to ring anyone yet.
          </p>
        </Scene>

        <h2 id="answers">What Google&rsquo;s AI said about Lagos fertility clinics on 31 December 2026</h2>

        <p>
          Google&rsquo;s AI answer to &ldquo;which fertility clinic in lagos is best&rdquo; named three clinics, and
          they were the same three shown on the map above it. We ran two searches on 31 December 2026 with the
          region set to Nigeria. Your own results will differ, and one day proves little, but the pattern is useful.
        </p>

        <ul>
          <li>
            <strong>The map feeds the conversation.</strong> All three named clinics had a Google Business Profile
            in the local results. One had no website link on its listing.
          </li>
          <li>
            <strong>The reasons were ordinary facts.</strong> A longer answer under &ldquo;People also ask&rdquo;
            described six clinics. It gave a founding year and a cycle price for one, a 4.9 Google rating for two,
            and a list of services for most.
          </li>
          <li>
            <strong>Registration did not come up.</strong> None of the six descriptions mentioned it.
          </li>
          <li>
            <strong>It told the patient what to ask.</strong> The same answer advised asking for a written
            breakdown of all costs, and for live birth data by age group.
          </li>
        </ul>

        <p>
          That last point is the opening. Google&rsquo;s assistant is sending patients to look for two pages that
          hardly any clinic in our sample has written. We did not test ChatGPT for this post. Our guide on{' '}
          <a href="/blog/how-to-check-if-chatgpt-recommends-your-business-in-africa">
            how to check whether ChatGPT recommends your business
          </a>{' '}
          gives the method.
        </p>

        <h2 id="pages">What ten fertility clinic pages tell a patient today</h2>

        <p>
          Of the ten pages we read for &ldquo;best fertility clinic in Lagos IVF cost success rate&rdquo;, three gave
          an IVF price in naira and none said what it counts as a success. Nine are about Lagos clinics, and the
          tenth belongs to a clinic in Akure. We read each page itself, not every page on the site behind it.
        </p>

        <figure>
          <table>
            <thead>
              <tr>
                <th>What a couple wants to know</th>
                <th>Pages that say it</th>
                <th>What to write instead</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>What one IVF cycle costs in naira</td>
                <td>3 of 10</td>
                <td>Price, what it includes, what is extra, date checked</td>
              </tr>
              <tr>
                <td>A success rate as a percentage</td>
                <td>3 of 10</td>
                <td>The percentage with its count, age group and period</td>
              </tr>
              <tr>
                <td>Whether success means a test, a pregnancy or a birth</td>
                <td>0 of 10</td>
                <td>One sentence naming the measure</td>
              </tr>
              <tr>
                <td>HEFAMAA registration</td>
                <td>0 of 10</td>
                <td>Category, registered name and address, year</td>
              </tr>
              <tr>
                <td>That the visit is confidential</td>
                <td>5 of 10</td>
                <td>How, in practice. Only one page gave a detail</td>
              </tr>
            </tbody>
          </table>
        </figure>

        <p>
          Several of the pages call their own clinic the best in Lagos, or close to it. They cannot all be right,
          and an assistant has no way to settle the matter. The rest of this guide is about the things it can use.
        </p>

        <h2 id="rate">Publish the success rate with its method, or leave the number out</h2>

        <p>
          A success rate is usable only when it says what was counted, for which patients and over which months. The
          United Kingdom&rsquo;s fertility regulator, the HFEA, publishes two different birth rates for each clinic it
          licenses: births per egg collection and births per embryo transferred. So one clinic can have two success
          rates, and both can be right.
        </p>

        <p>
          The HFEA also says that comparing clinics fairly is{' '}
          <a href="https://www.hfea.gov.uk/choose-a-fertility-clinic/" rel="noopener">
            extremely difficult
          </a>
          , because rates depend on who is treated and why. It adds a reliability range, since a small clinic&rsquo;s
          rate can swing on a few cases. If a national regulator needs that many footnotes, a bare percentage on a
          home page is not carrying much.
        </p>

        <p>A Lagos clinic can write its own version in five lines:</p>

        <ul>
          <li>what counts as success: a positive test, a pregnancy confirmed by scan, or a live birth;</li>
          <li>what it is divided by: cycles started, egg collections or embryo transfers;</li>
          <li>the age groups, with own eggs and donor eggs kept apart;</li>
          <li>the period, and the number of patients behind each figure;</li>
          <li>who checked the count, and when it will be updated.</li>
        </ul>

        <p>
          Lagos State has its own guidelines for assisted reproduction, unveiled in 2019. We did not find the full
          text online. A{' '}
          <a href="https://www.lawjournals.net/assets/archives/2025/vol7issue2/7058.pdf" rel="noopener">
            2025 law journal article
          </a>{' '}
          summarises them: clinics must keep proper patient records, and they are strongly advised not to guarantee
          outcomes. So never write a promise. If your records cannot yet support a figure, say how you count and
          leave the figure for next year. That is still more use to a patient than a bare percentage.
        </p>

        <h2 id="price">Put an itemised IVF price in naira on its own page</h2>

        <p>
          Publish the price of one cycle in naira with its exclusions, because Google&rsquo;s AI answer repeated
          published prices and struggled where the extras were vague. For one Lagos clinic, the ₦2,900,000 cycle price
          in the answer matched the clinic&rsquo;s own home page.
        </p>

        <p>
          The medication figure did not travel so well. The home page says it starts from about ₦1,600,000. One AI
          answer gave ₦1,800,000 to ₦2,400,000 for that same clinic, and another gave ₦1,600,000 to ₦4,000,000. We
          cannot see why. A couple planning around the wrong one could be more than a million naira out.
        </p>

        <p>A price page that leaves less to guess has these lines, each with its own figure or range:</p>

        <ul>
          <li>first consultation, in person and online;</li>
          <li>tests before treatment, for both partners;</li>
          <li>one cycle, and exactly what it covers;</li>
          <li>medication, with the reason it varies;</li>
          <li>extras such as ICSI, freezing, storage and a later frozen transfer;</li>
          <li>payment stages, and what is refunded if a cycle stops early;</li>
          <li>the date you last checked the page.</li>
        </ul>

        <p>
          Then remove the old figures. A price from two years ago in a forgotten blog post is still on duty, answering
          questions on your behalf.
        </p>

        <h2 id="registration">Name the HEFAMAA registration and its category</h2>

        <p>
          A Lagos fertility clinic should state its HEFAMAA registration in a sentence, because the law requires the
          registration and none of the ten pages we read mentions it. HEFAMAA&rsquo;s{' '}
          <a href="https://hefamaa.lagosstate.gov.ng/registration/" rel="noopener">
            registration page
          </a>{' '}
          says no one may run a health facility in the state on premises that are not registered. It has a
          category for this work, listed as Assisted Reproductive Therapy and, in the fee table, as ART/IVF Centre.
        </p>

        <p>
          The category matters. The same page says that operating outside the registered one is a monitoring offence. A general
          hospital that has added an IVF unit should therefore check what its certificate covers before writing a
          line about it.
        </p>

        <p>
          Write the registered name, the category, the address and the year, for each branch. Add the medical director
          and the lead embryologist by name, with their qualifications. The premises-and-people principle is the same
          one we set out for{' '}
          <a href="/blog/ai-visibility-for-opticians-in-lagos">AI visibility for opticians in Lagos</a>, with
          different registers.
        </p>

        <h2 id="private">Explain how a first visit stays private</h2>

        <p>
          A page describing the privacy of a first visit answers what couples may hesitate to ask a person. Five of the ten pages
          promise confidentiality. Only one gives a detail: a discreet entrance. The word
          &ldquo;confidential&rdquo; is a claim. The entrance is a fact, and a fact can be quoted.
        </p>

        <p>Answer these, if the answers are true for your clinic:</p>

        <ul>
          <li>Can we come in without passing the general waiting room?</li>
          <li>What name is called, and can we choose it?</li>
          <li>Will messages show the clinic&rsquo;s name on a phone someone else may see?</li>
          <li>Who can open our file, and what happens to it if we stop?</li>
          <li>May one partner come alone the first time?</li>
          <li>What appears on the receipt or the bank alert?</li>
        </ul>

        <p>
          Reviews need the same care. Google&rsquo;s policy does not allow a business to select only happy customers
          when asking, so ask everyone or no one, and remind people that a review shows their account name. In a
          reply, never confirm that someone was a patient. The mechanics are in our guide to{' '}
          <a href="/blog/how-to-get-more-google-reviews-in-nigeria">getting more Google reviews in Nigeria</a>.
        </p>

        <h2 id="ads">Google Ads can show your clinic in Nigeria, but cannot follow the visitor</h2>

        <p>
          As we read its rules, Google allows fertility ads in Nigeria but does not let a clinic target people from its own visitor or
          customer lists. Google publishes a{' '}
          <a href="https://support.google.com/adspolicy/answer/15595719?hl=en" rel="noopener">
            list of places where fertility products and services cannot be advertised
          </a>
          , and Nigeria was not on it on 31 December 2026. Its{' '}
          <a href="https://support.google.com/adspolicy/answer/16701855?hl=en" rel="noopener">
            health rules for personalised advertising
          </a>{' '}
          name treatment for infertility as an example, and they rule out audiences the advertiser builds itself.
        </p>

        <p>
          In practice, a couple who reads your page at midnight and closes it cannot be reminded by a banner the next
          morning. Given who may be holding the phone by then, this is one of the kinder rules in advertising. It also
          means the page has to do its work on the first visit.
        </p>

        <h2 id="order">The order of work for a Lagos fertility clinic</h2>

        <p>
          Start with the registration and the Google profile, then publish prices, results and the first-visit page,
          in that order. The early steps take the least time, and the results page takes the longest because someone has to
          count.
        </p>

        <ol>
          {STEPS.map((step) => (
            <li key={step.name}>
              <strong>{step.name}.</strong> {step.text}
            </li>
          ))}
        </ol>

        <h2 id="decide">Before you decide: costs, options and who should wait</h2>

        <p>
          Most of this work needs your own records and an afternoon with your accountant more than it needs an
          agency. What you might pay for is writing, a website that machines can read, and monthly checks.
        </p>

        <ul>
          <li>
            <strong>What moves the cost.</strong> The number of branches, whether the website can be edited, whether
            outcome records already exist, and who will review every medical sentence. We have no market price to
            quote for Lagos; our own plans are on the <Link href="/pricing">pricing page</Link>.
          </li>
          <li>
            <strong>Your options.</strong> Do it with your own staff, ask whoever runs your website to add four
            pages, or hire help. The <Link href="/ai-seo/lagos">Lagos AI SEO service</Link> is ours.
          </li>
          <li>
            <strong>Who should wait.</strong> A clinic whose registration has lapsed or covers another category. A
            clinic with no reliable outcome records should publish everything except the rate. A clinic with a full
            list may need none of it.
          </li>
          <li>
            <strong>The risks.</strong> A percentage you cannot prove, a stale price, and a patient&rsquo;s story
            published without clear written consent. The third is the one you cannot take back.
          </li>
          <li>
            <strong>Questions for anyone you hire.</strong> Who approves the medical text? Where will the success
            rate come from? What will you do when an assistant gets our price wrong? Anyone who offers to supply the
            success rate themselves has answered all three.
          </li>
          <li>
            <strong>What to expect.</strong> No date and no guarantee. AI answers change from one day to the next, so
            compare several months before judging.
          </li>
        </ul>

        <p>
          If you would like a starting point, the <Link href="/ai-visibility-check">free AI visibility check</Link>{' '}
          shows what assistants say about your clinic now. The studies behind our method are at{' '}
          <Link href="/research">AfriShield Research</Link>. This post is about publishing information. It is not
          medical or legal advice.
        </p>

        <p>
          As for Ngozi and Femi, they closed the phone a little after midnight. They had shortlisted one clinic. It was
          not the one that called itself the best. It was the one that said what the first visit costs, and which door
          to use.
        </p>
      </PostShell>
    </>
  );
}
