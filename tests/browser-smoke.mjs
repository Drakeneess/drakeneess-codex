import {createServer} from "node:http";
import {spawn} from "node:child_process";
import {mkdir} from "node:fs/promises";
import assert from "node:assert/strict";
import {chromium} from "playwright";
const date="2026-01-01T00:00:00Z";
const profile={subtitle:"A world of its own",authorName:"Test",status:"ongoing",language:"es",genres:["Test"],tags:["Fixture"],contentRating:null};
const assets={coverImageUrl:null,heroImageUrl:null,logoImageUrl:null};
const visuals={accent:"#55d6ff",accentSoft:"#aaffff",background:"#102030",panel:"#203040",text:"#fafafa",muted:"#b4c4d4",displayFontKey:"mono",bodyFontKey:"sans",ornamentKey:"none",textureKey:"none",readerWidth:"wide",cardDesign:{composition:"poster",alignment:"center",image:"none",imageOpacity:.7,radius:4,showDescription:true,showMetadata:true,showLogo:false,actionLabel:"Explorar universo"}};
const story={slug:"fixture",title:"Fixture azul",description:"A published story",themeKey:"fossil",profile,assets,visuals,chapterCount:1,publishedAt:date,updatedAt:date};
const other={...story,slug:"custom",title:"Fixture personalizada",visuals:{...visuals,background:"#351421",cardDesign:{...visuals.cardDesign,composition:"custom",grid:{minHeight:360,gap:8,padding:16,slots:[{key:"title",x:1,y:1,w:12,h:4,size:28,align:"center"},{key:"description",x:1,y:5,w:12,h:5},{key:"action",x:1,y:10,w:12,h:3}]}}}};
const bare={...story,slug:"bare",title:"Fixture sin diseño",description:"",visuals:{readerWidth:"standard"},chapterCount:0};
const chapter={slug:"one",title:"Capítulo uno",order:1,publishedAt:date,updatedAt:date};
const api=createServer((req,res)=>{let data;const path=req.url;
if(path==="/api/public/stories")data={stories:[story,other,bare]};
else if(path==="/api/public/stories/fixture")data={story:{...story,chapters:[chapter]}};
else if(path==="/api/public/stories/bare")data={story:{...bare,chapters:[]}};
else if(path==="/api/public/stories/custom")data={story:{...other,chapters:[chapter],layout:{mode:"custom",html:"<main><h1>{{story.title}}</h1>{{chapters}}</main>",css:"body { background:#351421; color:white; }"}}};
else if(path==="/api/public/stories/fixture/chapters/one"||path==="/api/public/stories/custom/chapters/one")data={story:path.includes("/custom/")?other:story,chapter:{...chapter,content:"# Capítulo uno\n\n"+Array.from({length:160},(_,i)=>"Párrafo "+i+" de lectura.").join("\n\n")}};
else {res.writeHead(404);res.end("{}");return}
res.writeHead(200,{"content-type":"application/json"});res.end(JSON.stringify(data))});
await new Promise(resolve=>api.listen(3101,"127.0.0.1",resolve));
const app=spawn("npm",["run","start","--","-p","3100","-H","127.0.0.1"],{env:{...process.env,CODEX_API_URL:"http://127.0.0.1:3101"},stdio:"inherit"});
let browser;
try{
 for(let i=0;i<60;i++){try{if((await fetch("http://127.0.0.1:3100/")).ok)break}catch{} if(i===59)throw Error("Codex did not start");await new Promise(r=>setTimeout(r,500))}
 browser=await chromium.launch({headless:true});await mkdir("test-results",{recursive:true});
 for(const viewport of [{width:1440,height:900},{width:390,height:844}]){
 const page=await browser.newPage({viewport,reducedMotion:"reduce"});const base="http://127.0.0.1:3100";
 await page.goto(base);await page.getByRole("heading",{name:"The Darkest Advance — The Codex"}).waitFor();assert.equal(await page.title(),"The Darkest Advance — The Codex");const rune=page.locator('[data-codex-rune="ceremonial"]');await rune.waitFor();assert.equal(await rune.locator("[data-rune-paths] path").count(),6);assert.ok((await rune.boundingBox()).width>40);assert.ok(await page.locator("header [data-codex-rune=mini]").isVisible());assert.ok(await page.locator("footer [data-codex-rune=mini]").isVisible());const iconHref=await page.locator('link[rel="icon"]').first().getAttribute("href");assert.ok(iconHref);const iconResponse=await page.request.get(new URL(iconHref,base).href);assert.ok(iconResponse.ok());assert.ok((await iconResponse.text()).includes("M50 10 L55 22 L53 73 L50 89 L47 73 L45 22 Z"));assert.equal(await page.getByText("OBRA DEL ARCHIVO",{exact:true}).count(),0);assert.ok(await page.getByRole("link",{name:"The Darkest Advance — The Codex",exact:true}).count());assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth+1));assert.equal(await page.getByRole("link",{name:"Abrir Fixture sin diseño"}).getAttribute("data-card-origin"),"archive");assert.ok((await page.getByRole("link",{name:"Abrir Fixture sin diseño"}).evaluate(e=>getComputedStyle(e).backgroundImage)).includes("rgb(8, 8, 11)"));assert.equal(await page.getByRole("link",{name:"Abrir Fixture personalizada"}).getAttribute("data-card-origin"),"writer");assert.equal(await page.getByRole("link",{name:"Abrir Fixture azul"}).getAttribute("data-card-origin"),"writer");assert.equal(await page.getByRole("link",{name:"Abrir Fixture azul"}).evaluate(e=>getComputedStyle(e).getPropertyValue("--story-bg").trim()),"#102030");assert.equal(await page.getByText("Abrir registro",{exact:true}).count(),0);assert.equal(await page.locator("[data-codex-emblem] button,[data-codex-emblem][role=button],#archive-register").count(),0);assert.ok(await page.getByRole("link",{name:/Entrar en la biblioteca/}).isVisible());await page.screenshot({path:`test-results/home-${viewport.width}.png`,fullPage:true});
 await page.getByRole("link",{name:"Historias",exact:true}).click();await page.waitForURL("**/stories");await page.getByRole("heading",{name:"Biblioteca de mundos"}).waitFor();
 await page.getByRole("searchbox").fill("Fixture azul");await page.getByRole("link",{name:"Abrir Fixture personalizada"}).waitFor({state:"hidden"});await page.getByRole("searchbox").fill("");await page.getByRole("link",{name:"Abrir Fixture personalizada"}).waitFor();assert.equal(await page.locator("[data-card-slot=title]").count(),1);
 assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth+1));await page.screenshot({path:`test-results/catalog-${viewport.width}.png`,fullPage:true});
 await page.getByRole("link",{name:"Abrir Fixture sin diseño"}).click();await page.waitForURL("**/stories/bare");await page.getByRole("heading",{name:"Fixture sin diseño",exact:true}).waitFor();assert.ok(await page.locator("[data-chapter-empty]").isVisible());assert.equal(await page.locator("[data-story-presentation=default]").getAttribute("data-story-identity"),"archive");assert.ok(await page.getByRole("navigation",{name:"Navegación principal"}).isVisible());assert.ok(await page.locator("footer").isVisible());assert.ok((await page.locator("[data-story-folio]").evaluate(e=>getComputedStyle(e).backgroundImage)).includes("rgb(87, 16, 33)"));assert.equal(await page.getByRole("link",{name:/Comenzar lectura/}).count(),0);assert.equal(await page.locator("[data-story-presentation=default]").evaluate(e=>getComputedStyle(e).getPropertyValue("--story-bg").trim()),"#08080b");assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth+1));await page.screenshot({path:`test-results/default-empty-${viewport.width}.png`,fullPage:true});await page.goto(base+"/stories");await page.getByRole("link",{name:"Abrir Fixture azul"}).click();await page.waitForURL("**/stories/fixture");await page.locator(".story-visual-scope").waitFor();assert.equal(await page.locator("[data-story-presentation=default]").getAttribute("data-story-identity"),"writer");
 await page.getByRole("navigation",{name:"Navegación principal"}).waitFor({state:"hidden"});
 assert.equal(await page.locator(".story-visual-scope").evaluate(e=>getComputedStyle(e).getPropertyValue("--story-bg").trim()),"#102030");
 assert.ok(await page.getByRole("link",{name:/Comenzar lectura/}).isVisible());assert.ok(await page.locator("[data-chapter-entry]").isVisible());await page.screenshot({path:`test-results/default-story-${viewport.width}.png`,fullPage:true});await page.getByRole("link",{name:/Capítulo 1/}).click();await page.locator(".reader-scroll").waitFor();assert.ok(await page.locator(".reader-codex-sigil [data-codex-rune=mini]").isVisible());
 const scroll=await page.locator(".reader-scroll").evaluate(e=>{e.scrollTop=400;return {height:e.scrollHeight,client:e.clientHeight,top:e.scrollTop}});assert.ok(scroll.height>scroll.client&&scroll.top>0);
 await page.screenshot({path:`test-results/reader-${viewport.width}.png`});
 await page.getByRole("link",{name:/Volver al inicio/}).click();await page.waitForURL(base+"/");await page.getByRole("heading",{name:"The Darkest Advance — The Codex"}).waitFor();
 await page.getByRole("link",{name:"Abrir Fixture personalizada"}).click();await page.locator("iframe").waitFor();await page.frameLocator("iframe").getByRole("heading",{name:"Fixture personalizada"}).waitFor();
 assert.equal(await page.getByRole("navigation",{name:"Navegación principal"}).count(),0);
 await page.screenshot({path:`test-results/custom-${viewport.width}.png`});await page.frameLocator("iframe").getByRole("link",{name:/Capítulo uno/}).click();await page.locator(".reader-scroll").waitFor();await page.close();
 }
 console.log("Browser navigation and identity smoke tests passed");
}finally{await browser?.close();app.kill();api.closeAllConnections();api.close()}
