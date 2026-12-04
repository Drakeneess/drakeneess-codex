import type {StorySummary,StoryChapter} from "@/lib/stories";
import type {ReaderDesign} from "@/lib/reader-design";
import {DefaultChapterLayout} from "./DefaultChapterLayout";
export function StoryChapterLayout({story,chapter,design,children}:{story:StorySummary;chapter:StoryChapter;design?:ReaderDesign;children:React.ReactNode}){return <DefaultChapterLayout story={story} chapter={chapter} design={design}>{children}</DefaultChapterLayout>}
