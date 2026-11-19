import { createFileRoute } from "@tanstack/react-router";
import { JournalBrowser } from "@/components/journal";
import { journalHead } from "@/data/journal";
export const Route = createFileRoute("/places")({head:()=>journalHead("Places", "Explore Kristina’s original travel stories by country and destination."),component:Places});
function Places(){return <><div className="page-intro"><span className="eyebrow">NEAR & FAR</span><h1>The places I’ve been.</h1></div><JournalBrowser heading="Explore by destination" placesOnly/></>;}