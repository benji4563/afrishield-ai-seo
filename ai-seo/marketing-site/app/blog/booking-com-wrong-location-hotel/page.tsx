import Link from 'next/link';
import type { Metadata } from 'next';
import { NextStep, PostShell, Scene, ShortAnswer } from '@/components/blog/PostLayout';
import { StructuredData } from '@/components/seo/StructuredData';
import {
  blogPostingJsonLd,
  breadcrumbJsonLd,
  faqPageJsonLd,
  howToJsonLd,
} from '@/lib/structured-data';
import { EditorialImage } from '@/components/ui/EditorialImage';
import { getPost, postOgImages } from '@/lib/posts';
import { SITE_URL } from '@/lib/site';

const post = getPost('booking-com-wrong-location-hotel')!;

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
  { id: 'fix-first', label: 'What to fix first, in order' },
  { id: 'why-different', label: 'Why Google Maps and Booking.com disagree' },
  { id: 'google-pin', label: 'How to move your pin on Google' },
  { id: 'breakfast', label: 'How to correct the wrong breakfast' },
  { id: 'trust', label: 'Which listing guests trust' },
  { id: 'google-hotels', label: 'How to check your hotel on Google Hotels' },
  { id: 'match', label: 'What should match everywhere' },
  { id: 'before-you-decide', label: 'Before you decide' },
];

const FAQ = [
  {
    q: 'How do I change my hotel’s location on Booking.com?',
    a: 'Sign in to the Extranet, open Inbox, then Booking.com messages, and compose a new message. Choose Property details, then Adjust your location on the map. Click Update map location, drag the red pin to your entrance and save. Booking.com says it reviews map changes within 48 hours.',
  },
  {
    q: 'Why does Google Maps show a different place from Booking.com?',
    a: 'Because each platform keeps its own pin. Moving one does not move the other. The usual suspects are a pin placed roughly at registration, an address without a street number, or booking software that sent the coordinates once and never updated them.',
  },
  {
    q: 'How do I move my hotel’s pin on Google Maps?',
    a: 'Open your Business Profile, select Edit profile, then Location, then Edit next to Business location. Select Adjust, move the map until the pin points at your hotel, then select Done and Save. Google says changes usually take about 10 minutes to show, and can take up to 30 days.',
  },
  {
    q: 'How do I remove “breakfast included” on Booking.com?',
    a: 'Check two places. If breakfast is included in a rate, open Rates & Availability, then Rate plans, and edit the Meals row of that rate plan. If breakfast is sold as an extra, open Property, then Facilities & Services. Guests who already booked should receive what their confirmation promises.',
  },
  {
    q: 'How do I check if my hotel is on Google Hotels?',
    a: 'Go to google.com/travel, open Hotels and search your hotel’s name with your town and a date. A hotel can appear without a price. Google says a complete Business Profile appears on Maps and Search without prices, and that rates normally reach Google through a connectivity partner.',
  },
  {
    q: 'What should match on Google, Booking.com and my hotel website?',
    a: 'Seven things: the hotel name, the map pin, the written address, the phone number, the check-in time, what the room price includes, and the room names. Prices can differ by date or condition, but a guest should always be able to see why.',
  },
];

const STEPS = [
  {
    name: 'Send the right pin to tonight’s guests',
    text: 'Check that your Google Maps pin sits on your gate, then share it on WhatsApp or by platform message with everyone arriving in the next few days.',
  },
  {
    name: 'Correct the Booking.com map pin',
    text: 'In the Extranet, open Inbox, then Booking.com messages, choose Property details, then Adjust your location on the map. Drag the red pin to the entrance and save.',
  },
  {
    name: 'Correct breakfast in the rate plan',
    text: 'Open Rates & Availability, then Rate plans, and check the Meals row of every rate you sell.',
  },
  {
    name: 'Correct Google if its pin is wrong too',
    text: 'Move the pin in your Business Profile to the entrance guests really use, not the junction. Until then, share your live location instead.',
  },
  {
    name: 'Compare the remaining details',
    text: 'Put Google, each booking platform and your website side by side, and correct name, phone, check-in time and inclusions.',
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
        data={howToJsonLd(STEPS, 'Fix a wrong hotel location or breakfast on Booking.com')}
      />

      <PostShell post={post} toc={TOC} faq={FAQ}>
        <ShortAnswer>
          If Booking.com shows the wrong location for your hotel, <strong>fix the map pin first</strong>:
          request the change from your Extranet inbox, which Booking.com says it reviews within 48
          hours. Meanwhile, send arriving guests your correct Google Maps pin. Then correct
          breakfast in each rate plan, and finish by comparing Google, Booking.com and your website.
        </ShortAnswer>

        <NextStep href="/visibility-score#src=blog" label="Take the free 60-second test">
          What does a traveller find when they look for your hotel? For a hotel, choose
          &ldquo;Other business&rdquo;.
        </NextStep>

        <EditorialImage src={post.image!.src} alt={post.image!.alt} priority className="my-10" />

        <Scene>
          <p>
            Imagine a twelve-room hotel in Buea. It is 9 p.m. and raining. A guest calls from a
            taxi: &ldquo;I am at your hotel. There is no hotel.&rdquo;
          </p>
          <p>
            The manager, Mrs Enow, asks what he can see. A closed shop, he says, and a goat. She
            knows the shop. She also knows the goat. Both are a long way from her gate.
          </p>
          <p>
            The guest followed the map on his booking. The map was wrong, politely and with great
            confidence. When he finally arrives, he asks about the breakfast included in his price.
            Mrs Enow did not know there was one.
          </p>
        </Scene>

        <p>
          The goat is ours, but the two problems are real. On 16 December 2026 we read 260 Google
          reviews of 14 hotels in Buea, Limbé, Douala, Yaoundé and Kribi. A guest in Buea praised
          the hotel, then warned other travellers: &ldquo;location on booking.com is wrong, on
          google maps is correct&rdquo;. In Douala, a guest who had booked on Booking.com expected
          breakfast in the price and was charged for it. That is a small sample and not a national
          statistic. It is enough to show who gets blamed: the hotel, not the map.
        </p>

        <h2 id="fix-first">What should you fix first?</h2>

        <p>
          Fix whatever can leave a guest stranded tonight, so the map pin comes before breakfast,
          and breakfast comes before everything else.
        </p>

        <ol>
          {STEPS.map((step) => (
            <li key={step.name}>
              <strong>{step.name}.</strong> {step.text}
            </li>
          ))}
        </ol>

        <p>The first step needs no Extranet at all. A message like this one is enough:</p>

        <blockquote>
          &ldquo;Hello [first name], we look forward to welcoming you on [date]. Please use this pin
          to find us: [Google Maps link]. The map on your booking is being corrected. When you reach
          [landmark], call [hotel number] and we will guide you in.&rdquo;
        </blockquote>

        <p>
          For step two, Booking.com describes the route in its guide to{' '}
          <a
            href="https://partner.booking.com/en-us/help/property-guest-experience/property-page/updating-your-property-location"
            target="_blank"
            rel="noopener noreferrer"
          >
            updating your property location
          </a>
          . Ask for a map change, not an address change, if only the pin is wrong. The difference
          matters. Booking.com accepts only minor address corrections, such as a missing part of a
          street name. For anything bigger, it says you need to register the property again.
        </p>

        <h2 id="why-different">Why does Google Maps show a different place from Booking.com?</h2>

        <p>
          Google Maps and Booking.com each store their own pin for your hotel, so correcting one
          leaves the other exactly where it was.
        </p>

        <p>Three causes are worth checking:</p>

        <ul>
          <li>
            <strong>The pin was placed roughly on day one.</strong> Somebody registered the hotel in
            a hurry, dropped the marker near the right junction and moved on. That was four managers
            ago.
          </li>
          <li>
            <strong>The address is hard for a computer to find.</strong> Where a street has no
            number, software has to guess. Booking.com&rsquo;s{' '}
            <a
              href="https://developers.booking.com/connectivity/docs/property-api/implementing-property-api-ga"
              target="_blank"
              rel="noopener noreferrer"
            >
              technical documentation
            </a>{' '}
            shows how much the written address counts: when booking software creates a property, a pin
            more than 500 metres from the point calculated from the address is refused.
          </li>
          <li>
            <strong>Your booking software sent the pin once.</strong> One provider, Hospitable,{' '}
            <a
              href="https://help.hospitable.com/en/articles/16983715-property-location-how-location-and-address-visibility-work-across-channels"
              target="_blank"
              rel="noopener noreferrer"
            >
              states this plainly
            </a>
            : it sends coordinates to Booking.com when the listing is created, and later changes do
            not follow. If you use another system, ask its support team the same question.
          </li>
        </ul>

        <h2 id="google-pin">How do you move your pin on Google?</h2>

        <p>
          Open your Business Profile, select Edit profile, then Location, then Edit, then Adjust, and
          move the map until the pin points at your hotel.
        </p>

        <p>
          Select Done, then Save. According to{' '}
          <a
            href="https://support.google.com/business/answer/2853879?hl=en"
            target="_blank"
            rel="noopener noreferrer"
          >
            Google&rsquo;s help page on addresses
          </a>
          , changes usually show in about 10 minutes but can take up to 30 days, and editing the
          address may mean verifying the business again. So if your Google pin is already right, as it
          was for the Buea hotel in our reviews, leave it alone. Not every problem needs a second
          problem.
        </p>

        <p>
          Put the pin on the gate guests use, not on the centre of the plot. In Buea that can be the
          difference between a tarred road in Molyko and a steep track behind it. Then test it: ask
          a friend who has never visited to follow the pin by taxi from Mile 17, without calling you.
          If they call, the pin has failed. In Limbé, run the same test from Down Beach.
        </p>

        <p>
          If you have not created or verified your profile yet, start with our{' '}
          <Link href="/blog/creer-sa-fiche-etablissement-google-au-cameroun">
            guide to creating a Google Business Profile in Cameroon
          </Link>
          , which is in French.
        </p>

        <h2 id="breakfast">How do you correct the wrong breakfast?</h2>

        <p>
          Correct breakfast in two places on Booking.com: the rate plan if it is included in the
          price, and Facilities &amp; Services if guests pay for it on arrival.
        </p>

        <p>
          Booking.com explains both in its guide to{' '}
          <a
            href="https://partner.booking.com/en-us/help/property-guest-experience/policies-services-amenities/managing-meal-plans"
            target="_blank"
            rel="noopener noreferrer"
          >
            managing meal plans
          </a>
          . For a paid breakfast, you enter the price per person per day and the serving hours. For
          an included breakfast, you edit the Meals row of each rate plan. Check every rate, because
          one hotel can sell the same room with and without breakfast.
        </p>

        <p>
          Then look at Google. In our search of 28 December 2026, some Buea hotels carried the label
          &ldquo;Breakfast ($)&rdquo; and another &ldquo;Free breakfast&rdquo;. That is a small
          symbol with a large effect on a hungry guest. If yours is wrong, a verified hotel can edit
          it under{' '}
          <a
            href="https://support.google.com/business/answer/9177958?hl=en"
            target="_blank"
            rel="noopener noreferrer"
          >
            Hotel details
          </a>{' '}
          in its Business Profile.
        </p>

        <p>
          And the guest already at the table? Open their confirmation. If it says breakfast is
          included, serve the breakfast and correct the listing afterwards. An omelette costs less
          than the review about the omelette. That is our opinion, not a platform rule.
        </p>

        <h2 id="trust">Which listing do guests trust?</h2>

        <p>
          Expect guests to rely on the page where they booked, because that is where the price, the
          map and the confirmation came from; we have no figures that rank one platform above another
          in Cameroon.
        </p>

        <p>
          What we can say is what happens when listings disagree. The Buea guest worked out which map
          was right and told everyone else in a public review. Another traveller in Buea wrote that
          they had paid for three nights through Agoda, and that the hotel then said it did not work
          with Agoda at all. We only have the guest&rsquo;s side of that story. The review is still
          there, and no reply was showing when we read it.
        </p>

        <p>
          So search your hotel&rsquo;s name together with Booking.com, Agoda and Expedia. If you find
          a page you did not create, contact that platform, ask who manages it and keep the answer in
          writing. If a complaint is already public, our{' '}
          <Link href="/blog/repondre-avis-negatif-google-hotel">
            templates for replying to a bad hotel review
          </Link>{' '}
          include one in English, on a page written in French.
        </p>

        <h2 id="google-hotels">How do you check that your hotel is on Google Hotels?</h2>

        <p>
          Go to google.com/travel, open Hotels, and search your hotel&rsquo;s name with your town and
          a date.
        </p>

        <p>
          We searched &ldquo;hotels in Buea Cameroon&rdquo; there on 28 December 2026. Google
          announced 297 results. Among the first 20, 13 showed a price and 7 did not. One guest house
          had three separate entries, two of them for single rooms. The list changes with the date
          and the person searching, so treat this as one photograph, not a ranking.
        </p>

        <p>
          Appearing without a price does not mean your profile is broken. Google{' '}
          <a
            href="https://support.google.com/hotelprices/answer/11946931?hl=en"
            target="_blank"
            rel="noopener noreferrer"
          >
            tells hotel owners
          </a>{' '}
          that a complete Business Profile appears on Maps and Search without prices. To show your own
          rates and a direct booking link, you share them through a connectivity partner, such as a
          booking engine or channel manager already linked to Google. A small hotel can live without
          this at first. It cannot live without the right pin.
        </p>

        <h2 id="match">What should match across Google, Booking.com and your site?</h2>

        <p>
          Seven details should match everywhere: name, pin, address, phone, check-in time, what the
          price includes, and room names.
        </p>

        <figure>
          <table>
            <thead>
              <tr>
                <th>Detail</th>
                <th>What to compare</th>
                <th>What goes wrong if it differs</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Name</td>
                <td>The name on your sign, with no phone number or slogan added</td>
                <td>The guest wonders if these are two hotels</td>
              </tr>
              <tr>
                <td>Map pin</td>
                <td>The gate, on each platform&rsquo;s own map</td>
                <td>The taxi goes elsewhere</td>
              </tr>
              <tr>
                <td>Written address</td>
                <td>Same quarter and same street wording</td>
                <td>The software guesses, and so does the driver</td>
              </tr>
              <tr>
                <td>Phone</td>
                <td>One number that somebody answers at night</td>
                <td>The lost guest stays lost</td>
              </tr>
              <tr>
                <td>Check-in time</td>
                <td>The hour the room is really ready</td>
                <td>Waiting in reception with luggage</td>
              </tr>
              <tr>
                <td>Price inclusions</td>
                <td>Breakfast, taxes, airport transfer</td>
                <td>An argument over the bill</td>
              </tr>
              <tr>
                <td>Room names</td>
                <td>The same room called the same thing</td>
                <td>&ldquo;This is not the room I booked&rdquo;</td>
              </tr>
            </tbody>
          </table>
          <figcaption>
            AfriShield checklist, built from the complaints we read on 16 December 2026 and the
            platforms&rsquo; own help pages.
          </figcaption>
        </figure>

        <p>
          The name row has a rule behind it. Google says that adding unnecessary information, such as
          a phone number, to a business name{' '}
          <a
            href="https://support.google.com/business/answer/3038177?hl=en"
            target="_blank"
            rel="noopener noreferrer"
          >
            is not permitted and can lead to suspension
          </a>
          . On check-in, the hour you publish has to be one your housekeeping can keep; we wrote in
          French about{' '}
          <Link href="/blog/chambre-pas-prete-arrivee-hotel">rooms that are not ready on arrival</Link>.
        </p>

        <h2 id="before-you-decide">Before you decide: do it yourself or pay someone?</h2>

        <p>
          Do it yourself if you run one hotel on two or three platforms: neither help page we read
          mentions a fee for moving a pin, and the work is mostly patience and passwords.
        </p>

        <p>
          <strong>When help is worth paying for.</strong> You have several properties, nobody can find
          the Extranet login, or a channel manager keeps overwriting your corrections. The price
          depends on the number of platforms, the number of rooms and rate plans, and whether anyone
          must recover lost access first.
        </p>

        <p>
          <strong>Who should wait.</strong> If you are about to move building, do not polish the old
          pin. If your channel manager controls rates, speak to its support before editing breakfast
          by hand. And if everything already matches, close this page and go and look after your
          guests. We would lose a reader and Buea would gain a good evening.
        </p>

        <p>
          <strong>The risks.</strong> Asking for a new address when only the pin is wrong can lead you
          towards a fresh registration. Before accepting one, ask Booking.com in writing what happens
          to your existing reviews and reservations. Changing breakfast on a rate also does not
          rewrite the promise made to people who have already booked it.
        </p>

        <p>
          <strong>Questions to ask a provider.</strong> Which platforms will you check? Will you work
          through my own accounts, with access I can remove? Will I get before and after screenshots?
          Who checks again in three months? If the answer begins with your password, end the
          conversation.
        </p>

        <p>
          Once your facts agree, the next question is who finds them. See how to{' '}
          <Link href="/blog/how-to-reduce-ota-commission">
            move some bookings from platforms to your own site
          </Link>
          , what we do for <Link href="/ai-seo/buea">businesses in Buea</Link> and for{' '}
          <Link href="/for-lodges-hotels">hotels and lodges</Link>, or request a{' '}
          <Link href="/ai-visibility-check">free AI visibility check</Link> to learn what ChatGPT,
          Perplexity and Gemini already say about your hotel.
        </p>

        <p>
          As for Mrs Enow, she moved the pin the next morning, and breakfast is now a line on the bill
          that everybody can see coming. The goat has not been informed.
        </p>
      </PostShell>
    </>
  );
}
