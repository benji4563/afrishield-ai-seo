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

const post = getPost('ai-visibility-for-dental-clinics-in-arusha')!;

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
  { id: 'search', label: 'What Google showed for Arusha dentists on 18 December 2026' },
  { id: 'emergency', label: 'The emergency question your website does not answer' },
  { id: 'prices', label: 'Prices: no Arusha clinic had published one' },
  { id: 'register', label: 'The registers an assistant can check you against' },
  { id: 'profile', label: 'The Google Business Profile for an Arusha dental clinic' },
  { id: 'ai', label: 'What ChatGPT needs to name an Arusha dental clinic' },
  { id: 'decide', label: 'Before you decide: costs, options and who should wait' },
  { id: 'order', label: 'The order of work for an Arusha dental clinic' },
  { id: 'compare', label: 'What Arusha dental sites say against what a visitor asks' },
];

const FAQ = [
  {
    q: 'How can a dental clinic in Arusha get recommended by ChatGPT?',
    a: 'ChatGPT can only recommend a clinic for a question such as an emergency dentist in Njiro open on Sunday if those facts are written in text on pages its search crawler may read. Publish the area, the real hours including out-of-hours cover, the services, prices with what they include and the dentists’ registration on the clinic’s own website, and allow OAI-SearchBot in robots.txt. No method guarantees a recommendation.',
  },
  {
    q: 'How do I get my dental clinic on Google Maps in Arusha?',
    a: 'Create or claim a Google Business Profile on a Google account the clinic owns, choose the dentist category, put the pin on the entrance and verify the profile. Add the street or landmark, true opening hours, a phone and WhatsApp number and a link to the clinic’s website. Google says local results are mainly based on relevance, distance and prominence, and that no one can pay for a better local ranking.',
  },
  {
    q: 'What should an emergency dentist page in Arusha say?',
    a: 'It should say which problems the clinic treats as emergencies, the hours it covers them, the number that answers outside those hours and what happens when no dentist is available, for example referral to a hospital dental unit. A sentence such as we offer emergency care, with no hours and no number, does not answer the question a patient asks.',
  },
  {
    q: 'How much does a dentist cost in Arusha?',
    a: 'We found no dated Arusha dental price list on Google’s first page on 18 December 2026. A search for root canal and crown prices in Tanzanian shillings returned only Dar es Salaam social media posts, and one international directory quoted an Arusha clinic’s prices from 7 euros. Ask the clinic for its own price list, and check what each price includes.',
  },
  {
    q: 'Who registers dentists in Tanzania?',
    a: 'On the mainland, the Medical Council of Tanganyika registers and licenses dental practitioners under the Medical, Dental and Allied Health Professionals Act, 2017. Section 6(i) of the Act requires the Council to publish the names, addresses and qualifications of newly registered and licensed dental professionals in the Gazette and on its website. Dental facilities are listed separately in the Ministry of Health’s Health Facility Registry.',
  },
  {
    q: 'Should an Arusha dental clinic publish prices in US dollars?',
    a: 'Publish prices in Tanzanian shillings for residents, and add US dollars only for the treatments visitors actually buy and only if the clinic accepts dollars at the counter. State the date the list was updated and what each price includes, and review the dollar figures whenever the exchange rate moves.',
  },
];

const STEPS = [
  {
    name: 'Match the clinic to its registry entries',
    text: 'Find the clinic in the Ministry of Health Health Facility Registry, note its facility code and type, and confirm each dentist’s registration with the Medical Council of Tanganyika. Use the same clinic name on the signboard, the Google profile and the website.',
  },
  {
    name: 'Complete and verify the Google Business Profile',
    text: 'Choose the dentist category, pin the entrance, add the landmark, true hours, phone and WhatsApp, the website link and photographs of the entrance and the treatment room.',
  },
  {
    name: 'Write the emergency page',
    text: 'State which problems count as emergencies, the hours covered, the number that answers out of hours and where patients are referred when no dentist is available.',
  },
  {
    name: 'Publish services and prices in text',
    text: 'One page per treatment, each price in Tanzanian shillings with what it includes, US dollars only where visitors pay in dollars, and the date the list was updated.',
  },
  {
    name: 'Allow AI crawlers and test monthly',
    text: 'Confirm robots.txt does not block OAI-SearchBot, then ask ChatGPT and Google for an emergency dentist in your area in English and Kiswahili, without the clinic name, and record who is named.',
  },
  {
    name: 'Ask every patient for a Google review',
    text: 'Send the review link to every patient after treatment, offer nothing in exchange, and reply to each review without mentioning the treatment.',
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
        data={howToJsonLd(STEPS, 'AI visibility for a dental clinic in Arusha: the order of work')}
      />

      <PostShell post={post} toc={TOC} faq={FAQ}>
        <ShortAnswer>
          AI visibility for a dental clinic in Arusha means being named by Google Maps and ChatGPT when a patient
          asks for a dentist, often in an emergency: on 18 December 2026, <strong>a Google search for Arusha dental
          prices returned no Arusha clinic at all, and the emergency results were led by hospitals and Ministry of
          Health registry files</strong>. The work: a complete Google profile, a website stating hours, emergency
          cover, prices and registration, and steady reviews.
        </ShortAnswer>

        <NextStep href="/ai-visibility-check" label="Run the free AI visibility check">
          Want to see whether Google and ChatGPT name your clinic today?
        </NextStep>

        <EditorialImage src={post.image!.src} alt={post.image!.alt} priority className="my-10" />

        <Scene>
          <p>
            A conference delegate staying near the town centre bites into a sandwich on a Saturday evening and
            feels a crown come away. Her flight home leaves on Tuesday. She types &ldquo;emergency dentist Arusha
            open Sunday&rdquo; into ChatGPT, in English, because that is the language she panics in.
          </p>
          <p>
            The answer suggests a hospital emergency department and advises her to call ahead. Fifteen minutes
            away in Njiro, a dentist who sees emergencies on Sunday mornings by appointment has a good website. It
            lists cosmetic dentistry, implants, whitening and orthodontics, each with a pleasant photograph. It
            does not mention Sunday. The crown, meanwhile, is in a napkin.
          </p>
        </Scene>

        <h2 id="search">What Google showed for Arusha dentists on 18 December 2026</h2>

        <p>
          On 18 December 2026, Arusha dental clinics did well on Google for the plain search &ldquo;dentist
          Arusha&rdquo; and almost disappeared for the searches that carry an urgent need or a price. We ran four
          searches through a search tool set to Arusha and sorted the first ten results by who published them.
          Another day or another phone will shuffle some places, which is why the date is written down.
        </p>

        <ul>
          <li>
            <strong>&ldquo;dentist Arusha&rdquo;</strong>: five clinics&rsquo; own websites, one clinic&rsquo;s
            Instagram account in first place, one Facebook page, an international clinic directory, a medical
            directory and two hospital dental pages. A healthy first page, by Arusha standards.
          </li>
          <li>
            <strong>&ldquo;emergency dentist Arusha&rdquo;</strong>: one clinic website that lists emergency
            dentistry, a hospital dental page with a 24-hour emergency line, a second hospital, a polyclinic, two
            Ministry of Health registry files that list &ldquo;Emergency Dental Services&rdquo; among a
            clinic&rsquo;s services (one of them served from a bare government IP address), and the same Facebook
            and Instagram pages.
          </li>
          <li>
            <strong>&ldquo;dental clinic Arusha price root canal crown TZS&rdquo;</strong>: no Arusha result.
            Instagram and Facebook posts from dental clinics in Dar es Salaam and a medical-travel page.
          </li>
          <li>
            <strong>&ldquo;ai visibility for dental clinics in arusha&rdquo;</strong>, the query this post
            targets: a Tanzanian business directory headed &ldquo;Top 1 Dentists in Arusha&rdquo;, health
            directories, Instagram posts and a medical directory. Nothing written for the person who runs the
            clinic.
          </li>
        </ul>

        <p>
          So the Arusha problem is not the one we described for the town&rsquo;s eye clinics, where no
          independent clinic website reached the first page at all. Dentists in Arusha have websites. The
          websites answer &ldquo;who are you&rdquo; and stay quiet on &ldquo;can you see me now&rdquo; and
          &ldquo;what will it cost&rdquo;.
        </p>

        <h2 id="emergency">The emergency question your website does not answer</h2>

        <p>
          An Arusha dental clinic that treats emergencies should publish when it does, how to reach it out of
          hours and what it does when no dentist is free, because those are the facts an assistant needs to name
          it for an urgent question. &ldquo;We offer emergency dental care&rdquo; tells a search engine the topic
          and tells the patient nothing they can act on at nine on a Saturday night.
        </p>

        <p>
          Arusha has more of these patients than its size suggests. Residents search in Kiswahili and English;
          the NGO, expatriate and conference community mostly in English; and visitors on safari and climbing
          itineraries search in English, from a lodge or a hotel, with a departure date that does not move. A
          broken tooth on day three of a seven-day safari is a logistics problem as much as a dental one. The
          clinic that writes down its weekend cover is the one the lodge manager, the tour guide and the
          assistant can all send the patient to.
        </p>

        <p>An emergency page that works states, in text:</p>

        <ul>
          <li>which problems you treat as emergencies: severe pain, swelling, a knocked-out tooth, a lost crown;</li>
          <li>the days and hours you cover them, including whether Sunday is by appointment only;</li>
          <li>a phone and WhatsApp number that a person answers outside opening hours;</li>
          <li>
            what happens when no dentist is available, such as referral to a named hospital dental unit with
            24-hour cover.
          </li>
        </ul>

        <p>
          If the clinic does not cover evenings or weekends, say that too. An honest &ldquo;closed on Sunday,
          call the hospital&rdquo; earns more trust than a vague promise, and a lot less shouting at reception.
        </p>

        <h2 id="prices">Prices: no Arusha clinic had published one</h2>

        <p>
          On 18 December 2026, a Google search for Arusha dental prices in Tanzanian shillings returned no Arusha
          clinic, which leaves the price question to whoever else answers it. The one Arusha figure we found came
          from an international clinic directory, which listed an Arusha practice&rsquo;s prices &ldquo;from 7
          €&rdquo;. A directory in Europe is quoting an Arusha dentist in euros, and the dentist&rsquo;s own site
          says nothing. That is the information gap in one line.
        </p>

        <p>
          A price list does not have to cover every case. Publish the treatments people search for, such as a
          consultation, an extraction, a filling, scaling, a root canal and a crown, each with what the price
          includes (the X-ray, the number of visits, the material) and a range where the clinical case changes
          the cost. Shillings for residents. Add US dollars only for the treatments visitors buy and only if the
          counter accepts dollars, and write the date the list was last updated. Every figure on that page must
          come from the clinic&rsquo;s own list; we have not published one here because we did not find one we
          could verify.
        </p>

        <p>
          Our French guide to{' '}
          <a href="/blog/visibilite-google-cabinet-dentaire-douala">Google visibility for a dental practice in
          Douala</a>{' '}
          works through the same services-and-prices page for Cameroon, under a different regulator and a different
          currency.
        </p>

        <h2 id="register">The registers an assistant can check you against</h2>

        <p>
          Two public records describe an Arusha dental clinic: the Medical Council of Tanganyika&rsquo;s register
          of dentists, and the Ministry of Health&rsquo;s Health Facility Registry for the premises. Both can be
          checked by a careful patient or an assistant, so the clinic&rsquo;s website should agree with them.
        </p>

        <p>
          The Medical, Dental and Allied Health Professionals Act, 2017 (Act No. 11 of 2017) makes the Council
          responsible for registering and licensing dentists on the mainland. Section 6(i) requires it to publish
          the names, addresses and qualifications of newly registered and licensed dental professionals in the
          Gazette and on its website. Section 23 allows a registered practitioner to use only the title shown on
          the certificate of registration. Section 57 sets a Code of Ethics for Professional Conduct and makes a
          breach misconduct. Read the Council&rsquo;s Code of Ethics before you write any advertising; this post
          is not legal advice.
        </p>

        <p>
          The Health Facility Registry entry for one Arusha dental clinic, opened on 18 December 2026, showed the
          facility type (&ldquo;Basic Dental Clinic&rdquo;), the ownership, the address down to the ward and
          street, an official phone number, the services offered including &ldquo;Emergency Dental
          Services&rdquo;, the equipment and an empty Website field. That file ranked on Google&rsquo;s first page
          for &ldquo;emergency dentist Arusha&rdquo;. Check your own entry, make sure the name matches your
          signboard and Google profile letter for letter, and write the facility code on your website.
        </p>

        <h2 id="profile">The Google Business Profile for an Arusha dental clinic</h2>

        <p>
          The Google Business Profile is the first job, because it is the listing that appears on the map when a
          patient searches nearby. Google Business Profile Help says local results are mainly based on relevance,
          distance and prominence, that prominence draws on links and reviews, and that there is no way to pay for
          a better local ranking.
        </p>

        <p>
          Claim or create the profile on a Google account the clinic owns, not the account of the person who
          built the website. Choose the dentist category. Arusha directions run on landmarks as much as streets,
          so pin the entrance and describe the way in: the building, the floor, the shop beside it. In Njiro, the
          PPF area and the road name both help; near the clock tower, the building name does more work than the
          street. Add true opening hours, special hours for public holidays, a phone and WhatsApp number, the
          website link, and photographs of the entrance and the treatment room with no patients in them.
        </p>

        <p>
          Arusha&rsquo;s hotels and lodges face the same map with booking sites in the way, which our guide to{' '}
          <a href="/blog/hotel-marketing-in-arusha">hotel marketing in Arusha</a> covers. Their front desks are
          also where many visiting patients will ask for a dentist first.
        </p>

        <h2 id="ai">What ChatGPT needs to name an Arusha dental clinic</h2>

        <p>
          ChatGPT can name an Arusha dental clinic for a specific question only if the answer is written on pages
          its search crawler may read. OpenAI&rsquo;s crawler documentation says sites opted out of OAI-SearchBot
          will not be shown in ChatGPT search answers, and recommends allowing it in <code>robots.txt</code>.
          Check that your file, or your website builder&rsquo;s default, does not block it.
        </p>

        <p>
          Being known is not the same as being recommended. When <a href="/research">AfriShield Research</a>{' '}
          measured 31 optical and ophthalmology practices in Douala and Yaoundé on 24 November 2026, ChatGPT could
          describe them by name but recommended only 2. That study is Cameroon and eye care, not Arusha dentistry,
          and we have not run it here. It shows the failure to test for: an assistant that knows your clinic
          exists and still sends the patient with the loose crown to the hospital.
        </p>

        <p>
          Test it once a month. Ask ChatGPT and Google, in English and Kiswahili, for an emergency dentist in your
          area and for the price of a filling, without typing the clinic&rsquo;s name, and note who is named. Our
          guide to{' '}
          <a href="/blog/ai-visibility-for-eye-clinics-in-arusha">AI visibility for eye clinics in Arusha</a>{' '}
          sets out the same test for the town&rsquo;s opticians, and our{' '}
          <a href="/ai-visibility-check">free AI visibility check</a> runs a version of it for you.
        </p>

        <h2 id="decide">Before you decide: costs, options and who should wait</h2>

        <p>
          Most of this work costs the clinic&rsquo;s time rather than money, and some clinics should not spend on
          it yet. We found no verified price for marketing a dental clinic in Arusha, so here are the cost factors
          rather than an invented range.
        </p>

        <ul>
          <li>
            <strong>Costs.</strong> The registry check, the Google profile, the emergency page and the reviews
            routine are staff time. A website, photography and any outside help are the cash costs, and the price
            depends mainly on how many treatment pages you need and whether a dentist writes them.
          </li>
          <li>
            <strong>Options.</strong> Do it yourself in the order below; rely on directories and Instagram and
            accept that the price and emergency questions go to someone else; hire help for the website and the
            monthly test; or run ads, which stop the day the budget does.
          </li>
          <li>
            <strong>Who should wait.</strong> A clinic whose dentists&rsquo; registration or facility entry is not
            in order should fix that first, because the website will state it. A clinic moving premises within six
            months should wait for the new address. A clinic with no out-of-hours cover should not publish an
            emergency page at all; a clear &ldquo;we do not see emergencies&rdquo; is the honest version.
          </li>
          <li>
            <strong>Risks.</strong> Titles beyond the certificate of registration (&ldquo;specialist&rdquo;,
            &ldquo;implant expert&rdquo;) can breach section 23 of the 2017 Act, and the clinic, not the agency,
            answers to the Council. Google&rsquo;s Maps content policy lists rating manipulation as prohibited
            content, so the free whitening for five stars goes too. Dollar prices left unchanged for a year become an argument.
          </li>
          <li>
            <strong>Questions to ask anyone you hire.</strong> Have you read the 2017 Act and the Council&rsquo;s
            Code of Ethics? Will every price come from our own list? Will the website and the Google profile be in
            the clinic&rsquo;s name and under its control?
          </li>
        </ul>

        <h2 id="order">The order of work for an Arusha dental clinic</h2>

        <p>
          The order of work is: registry check, Google profile, the emergency page, services and prices, AI
          crawler access and testing, then reviews. Most clinics start with a new smile gallery, which no patient
          with a toothache has ever searched for.
        </p>

        <ol>
          <li>
            <strong>Match the clinic to its registry entries</strong>: HFR facility code and type, each
            dentist&rsquo;s registration, one clinic name everywhere.
          </li>
          <li>
            <strong>Complete and verify the Google Business Profile</strong>: dentist category, pin on the entrance,
            landmark, true hours, WhatsApp, the website link.
          </li>
          <li>
            <strong>Write the emergency page</strong>: what counts, the hours, the out-of-hours number, the
            referral when no dentist is free.
          </li>
          <li>
            <strong>Publish services and prices in text</strong>, in shillings, dollars only where visitors pay
            them, with the date updated.
          </li>
          <li>
            <strong>Allow AI crawlers and test monthly</strong>, in English and Kiswahili, without your name.
          </li>
          <li>
            <strong>Ask every patient for a Google review</strong>, offer nothing for it, and reply without
            mentioning the treatment.
          </li>
        </ol>

        <h2 id="compare">What Arusha dental sites say against what a visitor asks</h2>

        <p>
          What Arusha dental websites commonly lead with and what an urgent or price-checking patient asks are
          different things. The table sets them side by side.
        </p>

        <figure>
          <table>
            <thead>
              <tr>
                <th>What the site leads with</th>
                <th>What the patient asks</th>
                <th>What to add</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>&ldquo;We offer emergency dental care&rdquo;</td>
                <td>Can someone see me on Sunday?</td>
                <td>Emergency hours, out-of-hours number, referral</td>
              </tr>
              <tr>
                <td>A gallery of whitening results</td>
                <td>What does a crown cost here?</td>
                <td>Prices in TZS with what each includes, dated</td>
              </tr>
              <tr>
                <td>&ldquo;Experienced, certified dentists&rdquo;</td>
                <td>Is this dentist registered?</td>
                <td>Names, titles as registered, HFR facility code</td>
              </tr>
              <tr>
                <td>A street name</td>
                <td>How far is it from my hotel?</td>
                <td>Landmark, floor, a pin on the entrance</td>
              </tr>
              <tr>
                <td>An Instagram link as the contact</td>
                <td>Who answers at nine at night?</td>
                <td>A phone and WhatsApp number a person answers</td>
              </tr>
            </tbody>
          </table>
        </figure>

        <p>
          If you do all six steps yourself, the only casualty is our sales pipeline, and it has survived worse.
          The visitor with the crown in a napkin, at least, will know where to go.
        </p>

        <NextStep href="/ai-visibility-check" label="Run the free AI visibility check">
          Find out whether Google and ChatGPT name your Arusha clinic today.
        </NextStep>
      </PostShell>
    </>
  );
}
