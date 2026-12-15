import { Head } from "vite-react-ssg";
import Section from "@/components/Section.jsx";
import { contact } from "@/data/contact";
import {
  Block,
  InShort,
  InlineLink,
  List,
  MailLink,
  Todo,
} from "@/components/LegalBits.jsx";

const EFFECTIVE_DATE = "December 15, 2026";
const TITLE = "Caret Terms - console.log(ic)";
const DESCRIPTION =
  "The terms for Caret, the website assistant from ConsoleLogic LLC: what Caret does, what you are responsible for, the AI disclaimer, fees, who owns what, and what happens if you leave.";

export default function Terms() {
  return (
    <>
      <Head>
        <title>{TITLE}</title>
        <meta name="description" content={DESCRIPTION} />
        <link rel="canonical" href="https://consolelogic.net/terms" />
        <meta property="og:title" content={TITLE} />
        <meta property="og:description" content={DESCRIPTION} />
        <meta property="og:url" content="https://consolelogic.net/terms" />
        <meta name="twitter:title" content={TITLE} />
        <meta name="twitter:description" content={DESCRIPTION} />
      </Head>

      <Section>
        <article className="max-w-3xl">
          <p className="section-kicker">Legal</p>
          <h1 className="section-heading">Caret Terms</h1>
          <p className="mt-4 font-mono text-sm text-muted-foreground">
            Effective date: {EFFECTIVE_DATE}
          </p>
          <p className="mt-4">
            <Todo>
              DRAFT: not yet reviewed by a lawyer. Remove this note, and every
              other bracketed note on this page, before the page is final
            </Todo>
          </p>
          <p className="mt-6 text-base leading-relaxed text-muted-foreground">
            These terms are for businesses that use Caret. The boxes marked
            &quot;In short&quot; are plain-language summaries. They help, and
            they do not replace the numbered terms under them. How we handle
            your information is explained on our{" "}
            <InlineLink to="/privacy#caret">Privacy Policy</InlineLink>.
          </p>

          <Block id="who" title="1. Who this is between">
            <p>
              This agreement is between {contact.legalName}, an Arizona limited
              liability company doing business as console.log(ic) (&quot;we&quot;,
              &quot;us&quot;), and the business that signs up for Caret
              (&quot;you&quot;). It covers the Caret website assistant
              (&quot;Caret&quot;) and the website we host and look after for you
              (&quot;your site&quot;).
            </p>
          </Block>

          <Block id="what-caret-does" title="2. What Caret does">
            <InShort>
              you ask for a change in plain English. Caret drafts it. We check
              it. You see a preview and say yes or no. Only then does it go
              live.
            </InShort>
            <List>
              <li>
                You send Caret a request, with photos if you like. An AI model
                reads it, looks at your site&apos;s files and drafts the change
                as a proposed edit to your site&apos;s code. It never publishes
                by itself.
              </li>
              <li>
                Unless we have agreed a different setting for your site in
                writing, console.log(ic) reviews each draft before you see it.
              </li>
              <li>
                You get a preview.{" "}
                <strong className="text-foreground">
                  Nothing goes live until you approve it.
                </strong>{" "}
                You can ask for changes, say no, or undo a change that is live.
              </li>
              <li>
                Some requests are not suitable for Caret (for example changes
                to payments, legal pages or site structure). Caret will say so
                and pass them to a person.
              </li>
            </List>
          </Block>

          <Block id="your-responsibilities" title="3. What you are responsible for">
            <List>
              <li>
                Everything you ask Caret to publish must be accurate and yours
                to use. That includes prices, hours, licences, claims, awards
                and reviews, and every photo you send in. Only send photos you
                took or have the right to use.
              </li>
              <li>
                Check each preview before you approve it.{" "}
                <strong className="text-foreground">
                  Your approval is what publishes the change.
                </strong>
              </li>
              <li>
                Keep your sign-in private. Anyone who can sign in as you can
                ask for changes in your name.
              </li>
            </List>
          </Block>

          <Block id="ai" title="4. The AI disclaimer">
            <InShort>
              the AI can be wrong. That is why a person checks and you approve.
            </InShort>
            <p>
              Caret uses artificial intelligence to draft changes. AI can
              misread a request, make a mistake, or write something that sounds
              right and is not. Caret is designed so a person reviews its work
              and you approve it before it goes live, but we do not promise that
              a draft is correct, complete, or free of errors. Do not rely on
              Caret for legal, medical, financial or safety advice, and do not
              use it to publish claims you have not checked.
            </p>
            <p>
              Your requests and your site&apos;s content are sent to our AI
              provider so it can draft the change. We do not allow them to be
              used to train the provider&apos;s general models.{" "}
              <Todo>
                CONFIRM this against the provider&apos;s current commercial
                terms before publishing
              </Todo>
            </p>
          </Block>

          <Block id="liability" title="5. Limits on our responsibility">
            <p>
              <Todo>
                LAWYER TO WRITE. Typical points: we take reasonable care but
                cannot promise the site or Caret will always be available or
                error free; we are not responsible for loss from an approved
                change that was wrong; the most we owe is limited to the fees
                you paid in the last 3 or 12 months; nothing here limits a
                liability the law does not allow to be limited
              </Todo>
            </p>
          </Block>

          <Block id="fees" title="6. Fees, the trial and plans">
            <InShort>
              you try Caret free first. Then you pick one of three monthly
              plans. Each plan has a set number of requests a month. If you
              stop, your site stays live and unchanged.
            </InShort>
            <p>
              <strong className="text-foreground">The plans.</strong> Caret has
              three monthly plans: Essentials, Standard and Plus. The price,
              the requests a month, and what else each plan includes are shown
              on the Your plan page in the app and on the payment page when you
              subscribe. Payment is taken through Stripe.{" "}
              <Todo>
                LAWYER TO CHECK: the disclosures a recurring subscription needs,
                and sales tax
              </Todo>
            </p>
            <p>
              <strong className="text-foreground">The free trial.</strong> The
              first businesses to use Caret get a 60 day trial. Everyone after
              gets 30 days. We will tell you which one you have when we invite
              you. The trial has what Standard has, including 10 requests a
              month. We may extend a trial once, by up to 30 days, at our
              choice. We will email you before it ends. When a trial or a paid
              plan ends, your site stays live and unchanged. You lose the
              assistant, not the site. You will not be able to send new requests
              until you choose a plan, and everything you have sent stays in
              your list.
            </p>
            <p>
              <strong className="text-foreground">
                What counts as a request.
              </strong>{" "}
              One clearly described change counts as one request. A message with
              several changes counts as one if Caret can do them together as one
              reviewable draft. If not, Caret asks you to split it, and the
              first message does not count. Our questions and your answers, and
              rounds of changes to the same request, are free. A request does
              not count against your month if Caret could not do it or you did
              not get what you asked for: one that fails, one we turn down, and
              one Caret passes to us as a bigger project without making a draft
              are all given back. Sending exactly the same words twice within
              ten minutes is treated as one request. The count starts again on
              the 1st of each month and does not carry over.
            </p>
            <p>
              <strong className="text-foreground">More requests.</strong> If you
              use your requests, you can buy a pack of five more. The price is
              shown when you buy. The five are added to your monthly requests for
              30 days from the day you pay, and then come off again. Bigger jobs
              (new pages, new features, redesigns, forms, bookings, shops,
              connecting other services) are not requests: we quote them
              separately.
            </p>
            <p>
              <strong className="text-foreground">A founding price.</strong> A
              business that starts early may be offered a lower price for its
              first 12 months from the day its first payment starts. We will
              not change it during those 12 months. After that the usual price
              for the plan applies, and we will tell you well before.
            </p>
            <p>
              <strong className="text-foreground">If a payment fails.</strong>{" "}
              We will tell you and give you 7 days to fix it. After that, new
              requests are turned off until it is paid. Your site is not
              touched.
            </p>
            <p>
              <strong className="text-foreground">
                Cancelling and refunds.
              </strong>{" "}
              You can cancel at any time and the plan ends at the end of the
              period you have paid for.{" "}
              <Todo>
                NICK AND LAWYER TO DECIDE: refunds, notice of renewal, and
                anything else the law requires for a recurring charge. There is
                no refund policy yet
              </Todo>
            </p>
            <p>
              <strong className="text-foreground">
                What the subscription does not cover.
              </strong>{" "}
              Hosting and your domain name, keeping your site secure and up to
              date, urgent repairs, new pages, features and redesigns, forms,
              bookings and shops, work to make your site easier to use for
              people with disabilities, and connecting other services. We can
              quote any of these as separate work. Support is by email on our
              normal working days. We do not promise a response time.
            </p>
          </Block>

          <Block id="ownership" title="7. Who owns what">
            <InShort>
              your domain, your words and your photos are yours. The
              site&apos;s code and hosting are ours while you are a client, and
              we hand them over if you leave.
            </InShort>
            <List>
              <li>
                Your domain name is registered in your name, with your login.
              </li>
              <li>
                Your content (your text, your photos, your business details,
                your requests) belongs to you. You give us permission to use it
                to build, host and update your site and to run Caret for you.
              </li>
              <li>
                Your site&apos;s code and hosting are held by console.log(ic)
                while you are a client, and handed over as set out in section 8.
              </li>
              <li>
                We keep the tools, templates and software that make Caret work.
              </li>
            </List>
          </Block>

          <Block id="leaving" title="8. If you leave">
            <InShort>you can take your site and go.</InShort>
            <p>
              You may end this agreement at any time by writing to us with 30
              days&apos; notice. When you do, we will:
            </p>
            <ol className="list-decimal space-y-2 pl-6">
              <li>stop new requests, but keep your site running;</li>
              <li>
                give you a folder with every request you made, your business
                details, and your photos;
              </li>
              <li>
                hand over your site&apos;s code and hosting (or a complete copy
                with instructions), and help point your domain wherever you
                choose;
              </li>
              <li>
                remove Caret&apos;s access to your accounts and repositories.
              </li>
            </ol>
            <p>
              We will delete your information from our live systems when you ask
              us in writing, after you have confirmed you received your export.
              Our weekly backups are a safety copy, kept so we can restore the
              service if something goes wrong. They are private, we use them for
              nothing else, and they are not changed one client at a time.
            </p>
          </Block>

          <Block id="privacy" title="9. Privacy">
            <p>
              How we collect, use and keep your information is explained in the
              Caret section of our{" "}
              <InlineLink to="/privacy#caret">Privacy Policy</InlineLink>.
            </p>
          </Block>

          <Block id="safe" title="10. Keeping the service safe">
            <p>
              We may pause Caret for your site if we see misuse, a security
              problem, or a request to publish something unlawful or
              misleading. Your live site is not taken down by a pause.
            </p>
          </Block>

          <Block id="changes" title="11. Changes to these terms">
            <p>
              If we change these terms we will tell you by email before they
              apply, and you may end the agreement if you do not accept them.
            </p>
          </Block>

          <Block id="law" title="12. Governing law">
            <p>
              This agreement is governed by the laws of the State of Arizona.{" "}
              <Todo>LAWYER TO COMPLETE: disputes, venue, notices</Todo>
            </p>
          </Block>

          <Block id="contact" title="Contact us">
            <p>
              {contact.legalName}
              <br />
              {contact.location}
              <br />
              <MailLink />
            </p>
          </Block>
        </article>
      </Section>
    </>
  );
}
