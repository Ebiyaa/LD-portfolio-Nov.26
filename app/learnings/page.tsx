import type { Metadata } from "next";
import CaseStudyLayout from "@/components/case-study/CaseStudyLayout";
import ArticleHeader from "@/components/learnings/ArticleHeader";
import ArticleBody from "@/components/learnings/ArticleBody";

export const metadata: Metadata = {
  title:
    "What the $6.3 billion Binance hack says about letting software act for you",
  description:
    "On 29 October 2026, about $6.3 billion was taken from Binance in roughly twenty minutes. What it says about letting software act for you.",
};

/* Sidebar contents (Figma 299:37619): Summary + the four section headings. */
const TOC = [
  { id: "ln-summary", label: "Summary" },
  { id: "ln-building-blocks", label: "The building blocks behind the study" },
  { id: "ln-what-happened", label: "Binance’s post-mortem" },
  { id: "ln-mechanism", label: "A closer look at the mechanism" },
  { id: "ln-extends", label: "How my project extends into the Binance hack" },
];

/**
 * Learnings article (Figma 271:42762; dark 279:41524): the case-study shell with a 227px contents
 * list on the left (no "Back to home") and the article in a 1000px column at x=429.
 * Nav and Connect footer come from the root layout.
 */
export default function LearningsPage() {
  return (
    <CaseStudyLayout
      toc={TOC}
      tocWidth={227}
      showBack={false}
      className="ln-page"
    >
      <ArticleHeader />
      <ArticleBody />
    </CaseStudyLayout>
  );
}
