import { useEffect, useState } from "react";
import { ArrowUp, Images, List } from "lucide-react";
import { Button } from "@/components/ui/button";
import { storySections, type JournalEntry } from "@/data/journal";

export function StoryNavigation({ entry }: { entry: JournalEntry }) {
  const sections = storySections(entry);
  const firstPhoto = sections.find(section => section.photo);
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    const update = () => {
      const article = document.getElementById("story-top");
      if (!article) return;
      const top = article.getBoundingClientRect().top + window.scrollY;
      setProgress(Math.min(100, Math.max(0, (window.scrollY - top) / Math.max(1, article.offsetHeight - window.innerHeight) * 100)));
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => { window.removeEventListener("scroll", update); window.removeEventListener("resize", update); };
  }, [entry.id]);
  return <>
    <nav className="reading-jump-bar" aria-label="Story shortcuts">
      <span className="jump-title">{entry.title}</span>
      <Button asChild variant="ghost" size="sm"><a href="#story-contents"><List />Contents</a></Button>
      {firstPhoto && <Button asChild variant="ghost" size="sm"><a href={`#${firstPhoto.id}`}><Images />Photos</a></Button>}
      <Button asChild variant="ghost" size="icon" title="Back to top"><a href="#story-top" aria-label="Back to top"><ArrowUp /></a></Button>
      <progress value={progress} max={100} aria-label="Reading progress" />
    </nav>
    <details className="story-contents" id="story-contents" open>
      <summary>In this story <List size={17} /></summary>
      <nav aria-label="Table of contents"><ol>{sections.map(section => <li key={section.id}><a href={`#${section.id}`}>{section.photo && <Images size={14} />}{section.label}</a></li>)}</ol></nav>
    </details>
  </>;
}