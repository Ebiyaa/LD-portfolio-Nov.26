import Link from "next/link";
import CaseStudyVideo from "@/components/case-study/CaseStudyVideo";
import CaseStudyCursor from "./CaseStudyCursor";
import "./projects.css";

type Project = {
  title: string;
  description: string;
  tags: string[];
  href: string;
  label: string;
  /** Visual stage modifier: sets the stage height (projects.css). */
  stage: "wewire" | "trade" | "delegated";
  visual: React.ReactNode;
};

/* Figma 271:38231. Each visual is laid out on an 856px-wide Figma stage and scaled to the column width (projects.css). */
const PROJECTS: Project[] = [
  {
    title: "WeWire Customer Platform",
    description:
      "Turning an OTC trading desk into a digital payments platform that hit $3 billion in transaction volumes, trading across 80+ countries, by making FX and stablecoins feel familiar.",
    tags: ["Fintech", "B2B Web Platform", "Internal Trading Platform", "Stablecoin", "Cross-border Payments"],
    href: "/wewire-platform",
    label: "Walkthrough of the WeWire customer platform dashboard on a sand background",
    stage: "wewire",
    visual: (
      // Screen recording of the platform (public/assets/shared/platform.mp4, also the WeWire page hero).
      // No play/pause button here: the whole row is a link, so it just plays while on screen.
      <CaseStudyVideo
        src="/assets/shared/platform.mp4"
        poster="/assets/shared/platform.jpg"
        label="Walkthrough of the WeWire customer platform"
        width={1600}
        height={900}
        controls={false}
        className="home-projects__video"
      />
    ),
  },
  {
    title: "The Delegated Self",
    description:
      "Speculating on AI Agents, Digital Identity & Financial Agency. Extrapolating from the x402 and World ID integration, this work was produced as part of my Masters Thesis Project and displayed at the Dawn Exhibition 2026.",
    tags: [
      "Speculative Design",
      "AI & Automation",
      "Design Research",
      "Permission & Trust",
      "Interaction Design",
      "Exhibition",
      "Fictional Film",
      "Physical Computing",
      "Systems Design",
    ],
    href: "/delegated-self",
    label: "Film still: a data centre corridor captioned Decentralized Compliance Registry Protocol Data Center",
    stage: "delegated",
    visual: (
      <>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="home-projects__bg" src="/assets/home/project-delegated-bg.jpg" alt="" loading="lazy" />
        <span className="home-projects__photo">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/assets/home/project-delegated-self.jpg" alt="" loading="lazy" />
        </span>
      </>
    ),
  },
  {
    title: "Tokenized Trade Finance",
    description:
      "Designing WeWire Invest, where businesses raise working capital against real trade deals and everyday people fund them. Our first deal was fully funded by 46 investors in 7 days.",
    tags: ["Fintech", "Tokenization", "Trade Finance", "Mobile App", "B2B Web Platform", "Regulated Products"],
    href: "/tokenized-trade-finance",
    label: "Walkthrough of WeWire Invest",
    stage: "trade",
    visual: (
      // The WeWire Invest demo (public/assets/trade-finance/invest.mp4, also on the case study page).
      // No play/pause button: the whole row is a link, so it just plays while on screen.
      <CaseStudyVideo
        src="/assets/trade-finance/invest.mp4"
        poster="/assets/trade-finance/invest.jpg"
        label="Walkthrough of WeWire Invest"
        width={1600}
        height={900}
        controls={false}
        className="home-projects__video"
      />
    ),
  },
];

function ProjectBody({ project }: { project: Project }) {
  return (
    <div className={`home-projects__content home-projects__content--${project.stage}`}>
      <div className="home-projects__text">
        <h3 className="home-projects__title">{project.title}</h3>
        <p className="home-projects__description">{project.description}</p>
        <ul className="home-projects__tags">
          {project.tags.map((tag) => (
            <li key={tag} className="chip home-projects__chip">
              {tag}
            </li>
          ))}
        </ul>
      </div>
      <div
        className={`home-projects__visual home-projects__visual--${project.stage}`}
        role="img"
        aria-label={project.label}
        data-case-study-cursor
      >
        <div className="home-projects__media" aria-hidden="true">
          <div className="home-projects__stage">{project.visual}</div>
        </div>
      </div>
    </div>
  );
}

/** Home projects list (Figma 271:38231): linked case-study rows; over a project's video or card the cursor becomes a "Read Case Study" pill. */
export default function Projects() {
  return (
    <section className="home-projects container" aria-labelledby="home-projects-heading">
      <h2 id="home-projects-heading" className="sr-only">
        Projects
      </h2>
      {PROJECTS.map((project) => (
        <Link key={project.title} href={project.href} className="home-projects__row">
          <ProjectBody project={project} />
        </Link>
      ))}
      <CaseStudyCursor />
    </section>
  );
}
