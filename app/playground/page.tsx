import type { Metadata } from "next";
import PlaygroundGrid from "@/components/playground/PlaygroundGrid";

export const metadata: Metadata = {
  title: "Playground",
};

/** Playground (Figma 294:42386): interaction experiments. Nav and Connect footer come from the root layout. */
export default function PlaygroundPage() {
  return <PlaygroundGrid />;
}
