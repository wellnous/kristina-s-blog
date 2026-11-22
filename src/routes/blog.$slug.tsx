import { createFileRoute, notFound, redirect } from "@tanstack/react-router";
import { StoryPage } from "@/components/journal";
import { journalStories, journalHead } from "@/data/journal";

export const Route = createFileRoute("/blog/$slug")({
  loader: ({params}) => {
    const merged = journalStories.find(e => e.aliases?.some(alias => alias.slug === params.slug));
    const alias = merged?.aliases?.find(alias => alias.slug === params.slug);
    if (merged && alias) throw redirect({ to: "/blog/$slug", params: { slug: merged.slug }, hash: alias.anchor });
    const entry = journalStories.find(e => e.slug === params.slug);
    if (!entry) throw notFound();
    return entry;
  },
  head: ({loaderData}) => journalHead(loaderData?.title ?? "Story unavailable", loaderData?.excerpt ?? "Travel stories from Kristina’s Blog."),
  component: TravelStory,
});
function TravelStory() { return <StoryPage entry={Route.useLoaderData()}/>; }