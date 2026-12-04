import {notFound} from "next/navigation";
import {getChapterBySlug} from "@/lib/stories";
import "@/styles/components/story-profile.css";
import "@/styles/components/reader.css";
import "@/styles/components/codex-brand.css";
import {usesArchiveLandingIdentity,getStoryTextureClass} from "@/lib/story-profile";
import {resolveReaderStyle} from "@/lib/reader-style";
import {buildReaderDocument} from "@/lib/reader-document";
import {RemoteMdx} from "@/components/mdx/RemoteMdx";
import {StoryChapterLayout} from "@/components/story/readers/StoryChapterLayout";
import {CustomReaderFrame} from "@/components/story/readers/CustomReaderFrame";
export const dynamic="force-dynamic";
export default async function ChapterPage({params}:{params:Promise<{slug:string;chapter:string}>}){
 const {slug,chapter}=await params;const result=await getChapterBySlug(slug,chapter);if(!result)notFound();
 const {story,chapter:entry,readerDesign:design}=result;
 const visualStyle=resolveReaderStyle(story.visuals,design);
 const institutional=!design&&usesArchiveLandingIdentity(story.visuals);
 const content=<RemoteMdx source={entry.content}/>;
 const standard=<main className={`story-page story-visual-scope chapter-reading-page reader-priority-zone ${getStoryTextureClass(story.visuals.textureKey)}`} data-reader-identity={institutional?"archive":"writer"} data-reader-width={story.visuals.readerWidth} data-reader-configured={design?"true":undefined} data-reader-rail={design?.rail} data-reader-drop-cap={design?.dropCap?"true":undefined} style={visualStyle}><StoryChapterLayout story={story} chapter={entry} design={design}>{content}</StoryChapterLayout></main>;
 const srcDoc=design?buildReaderDocument(design,{slug:story.slug,title:story.title,language:story.profile.language},entry,visualStyle):null;
 return srcDoc?<CustomReaderFrame key={story.slug+"/"+entry.slug} title={entry.title+" — lector personalizado"} srcDoc={srcDoc} storyUrl={`/stories/${encodeURIComponent(story.slug)}`} fallback={standard}>{content}</CustomReaderFrame>:standard;
}
