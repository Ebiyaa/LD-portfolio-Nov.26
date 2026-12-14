/* eslint-disable @next/next/no-img-element */
import type { Metadata } from "next";
import CaseStudyLayout from "@/components/case-study/CaseStudyLayout";
import CaseStudyHeader from "@/components/case-study/CaseStudyHeader";
import CaseStudySection from "@/components/case-study/CaseStudySection";
import CaseStudyVideo from "@/components/case-study/CaseStudyVideo";
import ImageSlot from "@/components/trade-finance/ImageSlot";
import Lifecycle from "@/components/trade-finance/Lifecycle";
import "@/components/trade-finance/trade-finance.css";

export const metadata: Metadata = {
  title: "Tokenized Trade Finance",
  description:
    "Designing WeWire Invest: how businesses raise working capital against real trade deals, and how everyday investors fund them, inside SEC Ghana's Virtual Asset Sandbox.",
};

const TOC = [
  { id: "overview", label: "Overview" },
  { id: "the-problem", label: "The problem" },
  { id: "the-challenge", label: "The challenge" },
  { id: "trust", label: "Trust is the product" },
  { id: "design-solution", label: "Design solution" },
  { id: "outcomes", label: "Launch & outcomes" },
  { id: "learnings", label: "What I learned" },
];

const IMG = "/assets/trade-finance";

/* WeWire mobile app screens (Figma 319:38925), exported at 3x. */
const PHONES = [
  { file: "mobile-deals.jpg", w: 440, h: 1000, alt: "Invest tab: investment value chart, the Trade Finance Now Tokenized banner and available deals with target raise and progress" },
  { file: "mobile-deal-detail.jpg", w: 440, h: 1009, alt: "Deal details: target raise and funding progress, target yield, tenor, minimum and maximum per investor, closing and maturity dates, and about the issuer" },
  { file: "mobile-subscribe.jpg", w: 440, h: 1000, alt: "Subscribe: amount entry from the wallet balance with quick amounts, projected return and total at maturity, and the terms checkbox" },
  { file: "mobile-portfolio.jpg", w: 440, h: 1009, alt: "Expanded investment overview: total invested, value at maturity, interest earned, positions and distribution by deal" },
];

/** Tokenized Trade Finance (WeWire Invest) case study. Figma: 319:38384. */
export default function TokenizedTradeFinancePage() {
  return (
    <CaseStudyLayout toc={TOC} tocWidth={170} className="tf-page">
      <CaseStudyHeader
        title="Tokenized Trade Finance"
        intro={
          <>
            <p>
              A business can have a willing buyer, a ready supplier and goods waiting to ship, and still lose the deal
              because the money to buy the goods isn&rsquo;t there yet.
            </p>
            <p>
              WeWire Invest lets businesses raise working capital against a real trade deal, and lets everyday people
              fund it. Each deal is minted as its own token and backed by goods held in a bonded warehouse.{" "}
              <strong>Our first deal was fully funded by 46 investors in 7 days.</strong>
            </p>
          </>
        }
        tags={["Fintech", "Tokenization", "Trade Finance", "Mobile App", "B2B Web Platform", "Regulated Products"]}
        meta={[
          { label: "Project type", value: "Fintech - Mobile Web App" },
          { label: "Year", value: "Sep - Oct 2026" },
          { label: "My role", value: "Senior UX Designer" },
          { label: "Team", value: "17 members - Business, Product, Design, Engineering, QA, Compliance & legal" },
          { label: "Client", value: "Wewire Technologies" },
        ]}
      />

      <CaseStudyVideo
        src={`${IMG}/invest.mp4`}
        poster={`${IMG}/invest.jpg`}
        label="Walkthrough of WeWire Invest"
        width={1600}
        height={900}
      />

      {/* ---------------------------------------------------------------- */}
      <CaseStudySection id="overview" title="Overview">
        <p>
          In October 2026 WeWire launched WeWire Invest, its first step from moving money to moving trade. A business
          that needs working capital becomes an <strong>issuer</strong> and raises money against one specific trade
          deal. WeWire mints the deal as its own token and holds the goods in a bonded warehouse. Eligible{" "}
          <strong>investors</strong> subscribe from their WeWire wallet and are paid principal plus interest when the
          issuer repays.
        </p>
        <p>
          I designed the customer-facing experience: <strong>individuals</strong> invest through the WeWire mobile app,
          and <strong>businesses</strong> invest, raise money as issuers, or both, on the WeWire customer platform. It
          all runs inside the SEC Ghana Virtual Asset Sandbox.
        </p>
      </CaseStudySection>

      {/* ---------------------------------------------------------------- */}
      <CaseStudySection id="the-problem" title="The problem: Payments were the last mile">
        <p>
          WeWire had processed more than $3 billion in cross-border payments for over 4,000 businesses. We had mostly
          solved speed and cost, but our merchants were still stuck. Before a business can send a payment, it has to
          find the money to buy the goods.
        </p>
        <dl className="tf-stats">
          <div className="tf-stat">
            <dt>Africa&rsquo;s annual trade finance gap (Afreximbank, 2026)</dt>
            <dd>$80–120 billion</dd>
          </div>
          <div className="tf-stat">
            <dt>of trade finance applications from African businesses get approved, against 60–70% globally</dt>
            <dd>40%</dd>
          </div>
          <div className="tf-stat">
            <dt>of African businesses are SMEs, the group hit hardest</dt>
            <dd>80–90%</dd>
          </div>
        </dl>
      </CaseStudySection>

      <div className="tf-posts tf-posts--problem">
        <ImageSlot
          src={`${IMG}/post-pkay-gap.webp`}
          width={1028}
          height={688}
          alt="Post on X by PKay (@_Iampkay), 26/10/2026: The more cross-border trade I see, the clearer it gets. Most businesses aren't short of buyers or goods. They're short of cash while the deal sits waiting to settle. That's the gap we're building trade tokenisation and trade finance at WeWire to close."
        />
        <ImageSlot
          src={`${IMG}/post-desmond.webp`}
          width={1028}
          height={430}
          alt="Post on X by Desmond (@desmondnyamador), 16/10/2026: we'd mostly solved speed and cost for payments. our merchants were still stuck on working capital. the customers were there. the suppliers were there. the goods had real value. there just wasn't money to move them."
        />
      </div>

      {/* ---------------------------------------------------------------- */}
      <CaseStudySection id="the-challenge" title="The challenge">
        <p className="tf-hmw">
          How might we connect businesses that have viable trade deals with people willing to finance them, in a way
          both sides can trust?
        </p>
        <p>
          This was a securities product built inside a regulatory sandbox. It started in early September and phase one
          went live on 16 October. Each user segment asked a different question:
        </p>
        <ul className="tf-users">
          <li className="tf-user">
            <h3 className="tf-user__name">Issuers</h3>
            <div className="tf-user__text">
              <p className="tf-user__question">&ldquo;How fast can I get the money, and what will I owe?&rdquo;</p>
              <p>A business with a trade to fund, used to bank facilities that usually take 30 to 90 days.</p>
            </div>
          </li>
          <li className="tf-user">
            <h3 className="tf-user__name">Investors</h3>
            <div className="tf-user__text">
              <p className="tf-user__question">&ldquo;What am I funding, is it real, and when do I get paid?&rdquo;</p>
              <p>
                An individual on the mobile app or a business on the customer platform, putting their funds to work.
              </p>
            </div>
          </li>
        </ul>
        <Lifecycle />
      </CaseStudySection>

      {/* ---------------------------------------------------------------- */}
      <CaseStudySection id="trust" title="Trust is the product">
        <p>
          For many people, &ldquo;Token&rdquo; meant speculation, and we were asking users to hand over real money for
          something abstract. When outsiders saw the idea, their first questions weren&rsquo;t about blockchains. They
          were interested in the risks involved: what backs the deal, who checks it, and what happens if currencies
          fluctuate.
        </p>
        <div className="tf-posts">
          <ImageSlot
            src={`${IMG}/post-yinka-thread.webp`}
            width={1028}
            height={807}
            alt="Thread on X, 26/10/2026. Yinka (@waleyinks): very much agree with you. Trade finance is an interesting asset class, curious on your take underwriting and affordability, currency mismatch. Happy to dm you btw (if this is trade secrets). PKay (@_Iampkay) replies: Appreciate it, Yinka. Underwriting and currency mismatch are exactly where the hard questions sit, and no trade secrets here. Each deal is backed by physical goods held in a bonded warehouse, and we're running this inside the SEC Ghana Virtual Asset Regulatory Sandbox."
          />
          <ImageSlot
            src={`${IMG}/post-pkay-rule.webp`}
            width={1028}
            height={524}
            alt="Post on X by PKay (@_Iampkay): One rule we hold on tokenised trade finance: the token has to point to something you can go and look at. For us that's physical goods in a bonded warehouse. If there's no real cargo behind it, it's just a nicer spreadsheet 😅"
          />
        </div>
        <div className="tf-principles">
          <p>I designed the feature to reflect these four principles:</p>
          <ol>
            <li>
              <strong>Every token points to something real.</strong> Investors see details about the issuer and the
              goods involved.
            </li>
            <li>
              <strong>Speak simple payment terms, not crypto.</strong> Subscribing uses payment flows that customers
              already trust from WeWire, while the minting and burning part stays in the background.
            </li>
            <li>
              <strong>Show the whole journey to the investor before they make the commitment</strong>
            </li>
            <li>
              <strong>Each deal should match one real holding</strong>
            </li>
          </ol>
        </div>
      </CaseStudySection>

      {/* ---------------------------------------------------------------- */}
      <CaseStudySection id="design-solution" title="Design solution">
        <p className="tf-sub">
          <strong>Individuals access WeWire Invest through the WeWire mobile app.</strong> Users browse, subscribe and
          track all their funded deals.
        </p>
        <ul className="tf-phones" aria-label="WeWire Invest on the mobile app">
          {PHONES.map((p) => (
            <li key={p.file} className="tf-phone">
              <img
                src={`${IMG}/${p.file}`}
                alt={p.alt}
                width={p.w}
                height={p.h}
                loading="lazy"
                decoding="async"
              />
            </li>
          ))}
        </ul>
        <p className="tf-sub tf-sub--narrow">
          <strong>Businesses on the WeWire customer platform.</strong> As <strong>investors</strong>, business teams
          subscribe to deals and follow their issued deals in one place.
        </p>
        <div className="tf-posts">
          <ImageSlot
            src={`${IMG}/platform-deal.webp`}
            width={1002}
            height={800}
            alt="WeWire customer platform, Invest: a single deal page for Accra Solar Note with the deal breakdown, total raised and an Invest now button"
          />
          <ImageSlot
            src={`${IMG}/platform-marketplace.webp`}
            width={1002}
            height={800}
            alt="WeWire customer platform, Invest marketplace: the Trade Finance Now Tokenized banner, total invested, value at maturity, interest earned and a grid of deals with their funding progress"
          />
        </div>
      </CaseStudySection>

      {/* ---------------------------------------------------------------- */}
      <CaseStudySection id="outcomes" title="Launch & outcomes">
        <p>
          WeWire Invest went live in <strong>October 2026</strong>. Its first deal opened to our existing audience with a
          two-week window. We expected a slow build for the first listed deal. However, it was fully funded with more
          than a week to spare.
        </p>
        <dl className="tf-stats tf-stats--outcomes">
          <div className="tf-stat">
            <dt>investors funded the first deal</dt>
            <dd>46</dd>
          </div>
          <div className="tf-stat">
            <dt>the full target of the deal was raised</dt>
            <dd>
              <small>GHS </small>1.25M
            </dd>
          </div>
          <div className="tf-stat">
            <dt>to fully fund, against 30–90 days for a typical bank facility</dt>
            <dd>
              7<small> days</small>
            </dd>
          </div>
        </dl>
      </CaseStudySection>

      <div className="tf-posts">
        <ImageSlot
          src={`${IMG}/post-pkay-first-deal-1.webp`}
          width={1028}
          height={586}
          alt="Post on X by PKay (@_Iampkay): I refreshed the WeWire Invest dashboard more times last week than I'd like to admit. On 15 October, we opened our first tokenised trade deal to our existing audience and gave it two weeks. I expected a slow build: people reading the questions, maybe waiting to see who went first."
        />
        <ImageSlot
          src={`${IMG}/post-pkay-first-deal-2.webp`}
          width={1028}
          height={367}
          alt="The same post continues: What moves me isn't the speed. It's who showed up. Almost every one of those investors already knew us. They had trusted WeWire with their payments, and they chose to trust us with something new. As a founder, you don't get a better vote of confidence than that."
        />
      </div>

      <CaseStudySection title="The part I’m proud of">
        <p>
          Investors were not won over by the new technology. They already trusted the way money moved in WeWire, and
          the existing product let them carry that trust into something new. On 6 November, the Bank of Ghana also
          listed WeWire Technologies Inc. among 46 registered International Money Transfer Operators, another layer of
          assurance for money moving into Ghana through WeWire.
        </p>
      </CaseStudySection>

      {/* ---------------------------------------------------------------- */}
      <CaseStudySection id="learnings" title="What I learned">
        <ol className="tf-learned">
          <li>
            <strong>Ask every question during scoping.</strong> In a domain this new, being in the scoping and asking
            early saved back-and-forth and spared us from reworking the flows many times.
          </li>
          <li>
            <strong>Regulation becomes design considerations.</strong> Working inside the sandbox pushed us to think
            harder about investor protection and transparency, and the product stated that clearly for users.
          </li>
          <li>
            <strong>Familiarity is borrowed trust.</strong> The fastest way to make something new feel safe was to build
            it from things people already trusted.
          </li>
        </ol>
      </CaseStudySection>
    </CaseStudyLayout>
  );
}
