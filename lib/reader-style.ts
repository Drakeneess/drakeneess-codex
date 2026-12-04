import type {CSSProperties} from "react";
import {getStoryReaderVisualStyle} from "./story-profile";
import type {StoryVisuals} from "./story-profile";
import type {ReaderDesign} from "./reader-design";
const FONTS={serif:'Georgia, "Times New Roman", serif',sans:'system-ui, sans-serif',mono:'ui-monospace, monospace'};
export function resolveReaderStyle(visuals:StoryVisuals,design?:ReaderDesign){
 const style=getStoryReaderVisualStyle(visuals) as CSSProperties & Record<string,string>;
 if(!design)return style;
 const names={background:"bg",panel:"panel",accent:"accent",accentSoft:"accent-soft",text:"text",muted:"muted"} as const;
 for(const key of Object.keys(names) as (keyof typeof names)[]){const c=design.colors[key];if(c)style["--story-"+names[key]]=c}
 if(design.font!=="inherit")style["--story-body-font"]=FONTS[design.font];
 style["--reader-font-size"]=design.fontSize+"px";style["--reader-line-height"]=String(design.lineHeight);style["--reader-paragraph-spacing"]=design.paragraphSpacing+"em";style["--reader-line-width"]=design.width+"ch";style["--story-reader-width"]=design.width+"ch";
 return style;
}
