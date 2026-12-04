"use client";
import {useCallback,useEffect,useRef,useState,type ReactNode} from "react";
import {createPortal} from "react-dom";
import Link from "next/link";
import {bindStoryFrameNavigation} from "@/lib/story-frame-navigation";
export function CustomReaderFrame({title,srcDoc,storyUrl,children,fallback}:{title:string;srcDoc:string;storyUrl:string;children:ReactNode;fallback:ReactNode}){
 const frame=useRef<HTMLIFrameElement>(null);
 const cleanup=useRef<(()=>void)|null>(null);
 const [standard,setStandard]=useState(false);
 const [mount,setMount]=useState<HTMLElement|null>(null);
 const [failed,setFailed]=useState(false);
 const connect=useCallback(()=>{
   cleanup.current?.();cleanup.current=null;
   const doc=frame.current?.contentDocument;
   if(!doc||doc.URL!=="about:srcdoc")return;
   const slots=doc.querySelectorAll<HTMLElement>("[data-reader-mount]");
   if(slots.length!==1||!doc.body.contains(slots[0])){setFailed(true);setMount(null);return;}
   cleanup.current=bindStoryFrameNavigation(doc,window.location.href,(href,newTab)=>{if(newTab)window.open(href,"_blank","noopener,noreferrer");else window.location.assign(href)});
   setMount(slots[0]);setFailed(false);
 },[]);
 useEffect(()=>{const id=requestAnimationFrame(()=>{if(frame.current?.contentDocument?.readyState==="complete")connect()});return()=>{cancelAnimationFrame(id);cleanup.current?.();cleanup.current=null}},[connect,standard,srcDoc]);
 function toggle(){setMount(null);setFailed(false);setStandard(v=>!v)}
 return <div className="custom-reader-host" data-custom-reader="">
  <nav className="custom-reader-nav" aria-label="Controles del lector"><Link href="/">Volver al Códice</Link><Link href={storyUrl}>Volver a la obra</Link><button type="button" onClick={toggle}>{standard?"Diseño de la obra":"Lector estándar"}</button></nav>
  <div className="custom-reader-viewport">
   {!standard&&!failed&&<iframe ref={frame} onLoad={connect} srcDoc={srcDoc} title={title} sandbox="allow-same-origin allow-top-navigation-by-user-activation" style={{visibility:mount?"visible":"hidden",position:mount?"relative":"absolute"}}/>}
   {mount&&!standard&&!failed?createPortal(children,mount):fallback}
  </div>
 </div>;
}
