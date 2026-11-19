import { createFileRoute, notFound } from "@tanstack/react-router";
import { StoryPage } from "@/components/journal";
import { travelEntries, journalHead } from "@/data/journal";

export const Route = createFileRoute("/blog/$slug")({
  loader: ({params}) => {
    const entry = travelEntries.find(e => e.slug === params.slug);
    if (!entry) throw notFound();
    return entry;
  },
  head: ({loaderData}) => journalHead(loaderData?.title ?? "Story unavailable", loaderData?.excerpt ?? "Travel stories from Kristina’s Blog."),
  component: TravelStory,
});
function TravelStory() { return <StoryPage entry={Route.useLoaderData()}/>; }