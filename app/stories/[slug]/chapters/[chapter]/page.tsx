import { notFound } from "next/navigation";
import { getChapterBySlug } from "@/lib/stories";
import "@/styles/components/story-profile.css";
import "@/styles/components/reader.css";
import "@/styles/components/codex-brand.css";
import { getStoryReaderVisualStyle, usesArchiveLandingIdentity, getStoryTextureClass } from "@/lib/story-profile";
import { RemoteMdx } from "@/components/mdx/RemoteMdx";
import { StoryChapterLayout } from "@/components/story/readers/StoryChapterLayout";

export const dynamic = "force-dynamic";

type ChapterPageProps = {
  params: Promise<{
    slug: string;
    chapter: string;
  }>;
};

export default async function ChapterPage({ params }: ChapterPageProps) {
  const { slug, chapter } = await params;
  const result = await getChapterBySlug(slug, chapter);

  if (!result) {
    notFound();
  }

  const visualStyle = getStoryReaderVisualStyle(result.story.visuals);

  const institutional = usesArchiveLandingIdentity(result.story.visuals);
  return (
      <main
        className={`story-page story-visual-scope chapter-reading-page reader-priority-zone ${getStoryTextureClass(result.story.visuals.textureKey)}`}
        data-reader-identity={institutional?"archive":"writer"} data-reader-width={result.story.visuals.readerWidth}
        style={visualStyle}
      >
        <StoryChapterLayout story={result.story} chapter={result.chapter}>
          <RemoteMdx source={result.chapter.content} />
        </StoryChapterLayout>
      </main>
  );
}
