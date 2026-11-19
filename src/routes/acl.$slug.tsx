import { createFileRoute, notFound } from "@tanstack/react-router";
import { StoryPage } from "@/components/journal";
import { recoveryEntries, journalHead } from "@/data/journal";

export const Route = createFileRoute("/acl/$slug")({
  loader: ({params}) => {
    const entry = recoveryEntries.find(e => e.slug === params.slug);
    if (!entry) throw notFound();
    return entry;
  },
  head: ({loaderData}) => journalHead(loaderData?.title ?? "Recovery entry unavailable", loaderData?.excerpt || "Kristina’s journal of bilateral ACL surgery and rehabilitation."),
  component: RecoveryStory,
});
function RecoveryStory() { return <StoryPage entry={Route.useLoaderData()}/>; }