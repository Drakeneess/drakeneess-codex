import test from "node:test";
import assert from "node:assert/strict";
import { normalizeStoryCardDesign, normalizeStoryVisuals, getStoryVisualStyle } from "./story-profile.ts";
test("card design is bounded and defaults safely",()=>{const d=normalizeStoryCardDesign({composition:"poster",radius:999,imageOpacity:-2,showLogo:false,alignment:"bad"});assert.equal(d.composition,"poster");assert.equal(d.radius,40);assert.equal(d.imageOpacity,0);assert.equal(d.showLogo,false);assert.equal(d.alignment,"start")});
test("writer owns colors, invalid CSS falls back to neutral",()=>{const s=getStoryVisualStyle(normalizeStoryVisuals({background:"#123456",text:"#ffffff",accent:"url(bad)",readerWidth:"wide"}));assert.equal(s["--story-bg"],"#123456");assert.equal(s["--story-text"],"#ffffff");assert.equal(s["--story-accent"],"#a4a6b2");assert.equal(s["--story-reader-width"],"68rem")});

test("custom card grid is bounded and never duplicates slots",()=>{const d=normalizeStoryCardDesign({composition:"custom",grid:{minHeight:5000,slots:[{key:"title",x:12,y:12,w:99,h:99,color:"url(evil)"},{key:"title"},{key:"unknown"}]}});assert.equal(d.composition,"custom");assert.equal(d.grid.minHeight,720);assert.equal(d.grid.slots.length,1);assert.equal(d.grid.slots[0].w,1);assert.equal(d.grid.slots[0].h,1);assert.equal(d.grid.slots[0].color,null);});
