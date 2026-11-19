import { createFileRoute } from "@tanstack/react-router";
import { JournalBrowser } from "@/components/journal";
import { journalHead } from "@/data/journal";
export const Route = createFileRoute("/timeline")({head:()=>journalHead("Timeline", "Follow Kristina’s travels, memories and reflections in chronological order."),component:Timeline});
function Timeline(){return <><div className="page-intro"><span className="eyebrow">ONE JOURNEY AT A TIME</span><h1>A timeline of memories.</h1></div><JournalBrowser heading="Through the years" initialMode="timeline"/></>;}