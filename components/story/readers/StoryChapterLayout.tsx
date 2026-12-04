import type { StorySummary, StoryChapter } from "@/lib/stories";
import { DefaultChapterLayout } from "./DefaultChapterLayout";
export function StoryChapterLayout({ story, chapter, children }: { story: StorySummary; chapter: StoryChapter; children: React.ReactNode }) {
  return <DefaultChapterLayout story={story} chapter={chapter}>{children}</DefaultChapterLayout>;
}
