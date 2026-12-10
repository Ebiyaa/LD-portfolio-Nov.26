import type { Metadata } from "next";
import CaseStudyLayout from "@/components/case-study/CaseStudyLayout";
import CaseStudyHeader from "@/components/case-study/CaseStudyHeader";
import CaseStudySection from "@/components/case-study/CaseStudySection";
import CaseStudyVideo from "@/components/case-study/CaseStudyVideo";
import DestinationsBanner from "@/components/wewire-platform/DestinationsBanner";
import InvestDeals from "@/components/wewire-platform/mockups/InvestDeals";
import DealCard from "@/components/wewire-platform/mockups/DealCard";
import InvoiceDrawer from "@/components/wewire-platform/mockups/InvoiceDrawer";
import FundAccount from "@/components/wewire-platform/mockups/FundAccount";
import PaymentSummary from "@/components/wewire-platform/mockups/PaymentSummary";
import FundWallet from "@/components/wewire-platform/mockups/FundWallet";
import "@/components/wewire-platform/wewire-platform.css";

export const metadata: Metadata = {
  title: "WeWire Customer Platform",
  description:
    "Turning an OTC trading desk into a digital payments platform that hit $3 billion in transaction volumes, by making FX and stablecoins feel familiar.",
};

const TOC = [
  { id: "overview", label: "Overview" },
  { id: "the-problem", label: "The problem" },
  { id: "role-and-contributions", label: "Role & contributions" },
  { id: "design-solution", label: "Design solution" },
  { id: "outcomes-and-impact", label: "Outcomes & impact" },
  { id: "admin-dashboard", label: "Admin dashboard" },
  { id: "wewire-website", label: "WeWire website" },
];

const V = "/assets/wewire-platform";

/** WeWire Customer Platform case study (Figma 293:37712, "Final" section). */
export default function WeWirePlatformPage() {
  return (
    <CaseStudyLayout toc={TOC} tocWidth={170} className="wp-page">
      <CaseStudyHeader
        title="WeWire Customer Platform"
        intro={
          <p>
            Turning an OTC trading desk into a digital payments platform that hit $3 billion in transaction volumes,
            trading across 80+ countries, by making FX and stablecoins feel familiar.
          </p>
        }
        tags={["Fintech", "B2B Web Platform", "Internal Trading Platform", "Stablecoin", "Cross-border Payments"]}
        meta={[
          { label: "Project type", value: "Fintech - web platform" },
          { label: "Year", value: "2023–2025" },
          { label: "My role", value: "Sole UX Designer" },
          { label: "Team", value: "5 Engineers, 1 Product Manager, 1 UX Designer" },
          { label: "Client", value: "Wewire Technologies" },
        ]}
      />

      {/* Screen recording of the platform (also the Home WeWire card). Figma hero: 1019 × 573, 16:9. */}
      <CaseStudyVideo
        src="/assets/shared/platform.mp4"
        poster="/assets/shared/platform.jpg"
        label="Walkthrough of the WeWire customer platform"
        width={1600}
        height={900}
      />

      <CaseStudySection id="overview" title="Overview">
        <p>
          Wewire is a fintech company enabling cross-border payments and multi-currency wallets for businesses operating
          across African and global markets. As a UX Designer, I worked on designing the platform and a component library
          for core wallet, payments, and transaction experiences that supported business growth, regulatory compliance,
          and high-volume financial transactions.
        </p>
      </CaseStudySection>

      <CaseStudySection id="the-problem" title="The problem">
        <p>
          As WeWire scaled rapidly in 2022, the startup needed to support high-volume transactions without friction by
          migrating customers from a simple OTC desk to a fully digitalized payment platform. The new customer dashboard
          did not only seek to make foreign exchange accessible but also maintain an equal level of trust, clarity and
          speed that existing customers experienced with Wewire&apos;s OTC desk transactions, while operating within a
          highly regulated financial environment.
        </p>
      </CaseStudySection>

      <CaseStudySection id="role-and-contributions" title="My role & contributions">
        <p>
          I led the end-to-end design of customer dashboards, onboarding and payment flows, transaction states and banking
          integrations that required regulatory compliance. This shapes how balances were displayed for currencies in
          each market, how deposits and withdrawals were executed, and how transaction history communicated status and
          transparency.
        </p>
        <p>
          A large part of my work involved translating complex financial logic, foreign exchange mechanics and stable coin
          infrastructure into patterns users already understood from traditional banking products. I worked closely with
          trade-desk operators to map-out the existing transaction workflows that WeWire runs with their customers. Then,
          I partnered with the product manager, engineers, and compliance stakeholders to ensure that every interface
          balanced clarity with regulatory requirements for each market it operated in.
        </p>
      </CaseStudySection>

      <div className="cs-grid">
        <InvestDeals />
        <DealCard />
        <InvoiceDrawer />
      </div>

      <CaseStudySection id="design-solution" title="Design solution">
        <p>
          The first version of the product featured virtual wallets in local and foreign currencies with conversion
          functionalities. Users could make payouts through bank and mobile financial service integrations as well as
          deposits in their local currencies across Ghana, Nigeria and Kenya.
        </p>
        <p>
          During these stages, I focused on grounding the product in trust with clarity, feedback, clear information
          hierarchy, confirmation states, error prevention, and micro-interactions that reassured users during deposits,
          withdrawals, and transfers. While transitioning customers to the new platform, we repurposed the existing OTC
          Desk into the Admin Panel that ran back-office operations for customers.
        </p>
        <p>
          Subsequent updates included features like virtual cards, invoicing for businesses, crypto checkout flows for
          merchants and virtual bank accounts by third-party banking providers. With these concepts introduced, I had to
          integrate unfamiliar stable coin, transaction and FX concepts into familiar account and banking patterns. I
          focused on designing around mental models users already trusted, helping them balance stablecoin transactions
          with banking integrations on one platform.
        </p>
        <p>
          As the product expanded, I prioritized scalability by building the Orange Component Library and Design System,
          consisting of reusable components that could extend across new features and additional markets. This system
          lives on Claude, maintained in Figma, deployed across the organization and is used across one customer facing
          platform and three internal dashboards.
        </p>
      </CaseStudySection>

      <div className="cs-grid">
        <FundAccount />
        <PaymentSummary />
        <FundWallet />
      </div>

      <CaseStudySection id="outcomes-and-impact" title="Outcomes & impact">
        <p>
          Today, Wewire trades across 80+ countries, regulated in Canada, Mauritius, Ghana, Cameroon and the UAE. It
          offers customers access to 11 currency wallets, including USDC and USDT while integrating virtual bank accounts
          with 3rd party providers in GBP, EURO and USD.
        </p>
        <p>
          During peak trading periods, including a major Black Friday milestone, the platform achieved a 10x increase in
          average daily trading volume and recorded the highest daily trading volume in the company&apos;s history. While
          product growth is always cross-functional, the clarity and reliability of transaction flows played a key role in
          enabling this scale without introducing usability breakdowns.
        </p>
        <p>
          The experiences I designed supported the successful rollout of Wewire&apos;s stable coin-powered cross-border
          payment rails across its licensed entities, allowing businesses to move funds with speed, while maintaining
          regulatory compliance and seamless tailored onboarding for each market.
        </p>
      </CaseStudySection>

      <CaseStudySection id="admin-dashboard" title="Admin dashboard">
        <CaseStudyVideo
          src={`${V}/customer-admin.mp4`}
          poster={`${V}/customer-admin.jpg`}
          label="Walkthrough of the WeWire admin dashboard"
        />
      </CaseStudySection>

      <DestinationsBanner />

      <CaseStudySection id="wewire-website" title="WeWire website">
        <CaseStudyVideo
          src={`${V}/website-demo.mp4`}
          poster={`${V}/website-demo.jpg`}
          label="Scroll-through of the WeWire marketing website"
          width={1600}
          height={1066}
        />
      </CaseStudySection>
    </CaseStudyLayout>
  );
}
