import { createFileRoute } from "@tanstack/react-router";
import { JournalBrowser } from "@/components/journal";
import { journalHead } from "@/data/journal";

export const Route = createFileRoute("/reflections")({
  head: () => journalHead("Reflections", "Kristina’s original end-of-year reflections, memories and personal milestones."),
  component: Reflections,
});

function Reflections() {
  return <><div className="page-intro"><span className="eyebrow">LOOKING BACK</span><h1>Personal reflections.</h1></div><JournalBrowser reflections heading="The years in my words" /></>;
}