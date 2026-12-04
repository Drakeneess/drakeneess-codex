import type { Metadata } from "next";
import { CodexReturnLink } from "@/components/layout/CodexReturnLink";
import { notFound } from "next/navigation";
import { getStoryBySlug } from "@/lib/stories";
import "@/styles/components/story-profile.css";
import "@/styles/components/custom-story.css";
import "@/styles/components/codex-brand.css";
import {
  getStoryTextureClass,
  getStoryVisualStyle,
  getStoryLandingVisualStyle,
  usesArchiveLandingIdentity,
} from "@/lib/story-profile";
import {
  hasCustomStoryLayout,
} from "@/lib/story-layout";
import {
  buildCustomStoryLayoutDocument,
} from "@/lib/story-layout-document";
import { CustomStoryLayoutFrame } from "@/components/story/CustomStoryLayoutFrame";
import { StoryPresentation } from "@/components/story/presentations/StoryPresentation";
import { StoryChapterIndex } from "@/components/story/presentations/StoryChapterIndex";
import styles from "@/components/story/presentations/StoryPresentation.module.css";
import { LibraryShell } from "@/components/layout/LibraryShell";
import { EngravedRule } from "@/components/home/HeroEngravings";
import { CODEX_BRAND } from "@/lib/codex-brand";

export const dynamic = "force-dynamic";

type StoryPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

function getStoryDescription(
  title: string,
  description: string,
  subtitle: string,
) {
  return (
    description.trim() ||
    subtitle.trim() ||
    `${title} en ${CODEX_BRAND}.`
  );
}

export async function generateMetadata({
  params,
}: StoryPageProps): Promise<Metadata> {
  const { slug } = await params;
  const story = await getStoryBySlug(slug);

  if (!story) {
    return {
      title: `Historia no encontrada | ${CODEX_BRAND}`,
      robots: {
        index: false,
        follow: false,
      },
    };
  }

  const description = getStoryDescription(
    story.title,
    story.description,
    story.profile.subtitle,
  );
  const socialImage =
    story.assets.heroImageUrl ??
    story.assets.coverImageUrl;
  const keywords = Array.from(
    new Set([
      ...story.profile.genres,
      ...story.profile.tags,
    ]),
  );
  const canonical = `/stories/${story.slug}`;

  return {
    title: `${story.title} | ${CODEX_BRAND}`,
    description,
    alternates: {
      canonical,
    },
    keywords: keywords.length > 0 ? keywords : undefined,
    authors: story.profile.authorName
      ? [
          {
            name: story.profile.authorName,
          },
        ]
      : undefined,
    openGraph: {
      type: "article",
      url: canonical,
      siteName: CODEX_BRAND,
      title: story.title,
      description,
      publishedTime: story.publishedAt,
      modifiedTime: story.updatedAt,
      authors: story.profile.authorName
        ? [story.profile.authorName]
        : undefined,
      tags: keywords.length > 0 ? keywords : undefined,
      images: socialImage
        ? [
            {
              url: socialImage,
              alt: `${story.title} — imagen editorial`,
            },
          ]
        : undefined,
    },
    twitter: {
      card: socialImage ? "summary_large_image" : "summary",
      title: story.title,
      description,
      images: socialImage ? [socialImage] : undefined,
    },
  };
}

export default async function StoryPage({ params }: StoryPageProps) {
  const { slug } = await params;
  const story = await getStoryBySlug(slug);

  if (!story) {
    notFound();
  }


  let customDocument: string | null = null;

  if (hasCustomStoryLayout(story.layout)) {
    try {
      customDocument =
        buildCustomStoryLayoutDocument(story);
    } catch (error) {
      console.error(
        "[codex] Custom story layout failed; falling back to preset presentation.",
        error,
      );
    }
  }

  if (customDocument) {
    return (
      <>

        <main className="custom-story-layout-host">
          <CodexReturnLink
            variant="floating"
            style={getStoryVisualStyle(story.visuals)}
          />
          <CustomStoryLayoutFrame
            title={`${story.title} — presentación personalizada`}
            srcDoc={customDocument}
          />
        </main>
      </>
    );
  }

  const visualStyle = getStoryLandingVisualStyle(story.visuals);
  const textureClass = getStoryTextureClass(story.visuals.textureKey);

  const institutional = usesArchiveLandingIdentity(story.visuals);
  const content = (
    <main className={`story-page story-visual-scope ${textureClass} ${styles.landing}`} style={visualStyle} data-story-presentation="default" data-story-identity={institutional?"archive":"writer"}>
      <div className={styles.container}>
        <div className={styles.topline}><CodexReturnLink variant="reader"/><span className={styles.topmark}>THE CODEX <span aria-hidden="true">/</span> ÍNDICE NARRATIVO</span></div>
        <StoryPresentation story={story}/>
        <StoryChapterIndex story={story}/>
        {institutional&&<div className={styles.colophon} aria-hidden="true"><EngravedRule className={styles.colophonRule}/><span>THE DARKEST ADVANCE · THE CODEX</span></div>}
      </div>
    </main>
  );
  return institutional ? <LibraryShell>{content}</LibraryShell> : content;
}
