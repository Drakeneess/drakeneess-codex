import type { Story } from "@/lib/stories";
import { DefaultStoryPresentation } from "./DefaultStoryPresentation";
export function StoryPresentation({ story }: { story: Story }) {
  return <DefaultStoryPresentation story={story} />;
}
