import { useId } from "react";

export const RUNE_PATHS = [
  "M50 10 L55 22 L53 73 L50 89 L47 73 L45 22 Z",
  "M17 43 L39 39 L50 44 L39 48 L28 51 L15 45 Z",
  "M54 38 L63 27 L68 38 Z",
  "M50 44 L82 44 L72 49 L61 50 L50 47 Z",
  "M57 51 L68 64 L61 73 L56 61 Z",
  "M41 82 L50 88 L57 82 L50 97 Z"
] as const;

export function DarkestAdvanceRune({variant="mini"}:{variant?:"mini"|"ceremonial"}){
 const id=useId();
 const ceremonial=variant==="ceremonial";
 return <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" aria-hidden="true" focusable="false" data-codex-rune={variant} style={{display:"block",width:"100%",height:"100%",overflow:"visible"}}>
 {ceremonial&&<>
  <defs><linearGradient id={id+"-metal"} x1="0" y1="0" x2="0.25" y2="1"><stop stopColor="#e35753"/><stop offset=".43" stopColor="#b82d39"/><stop offset="1" stopColor="#731523"/></linearGradient></defs>
  <g fill="none" stroke="#a9a5a5" strokeWidth=".65" opacity=".52">
   <path d="M50 2L91 21V62L50 99L9 62V21Z"/>
   <path d="M50 6L86 24V60L50 93L14 60V24Z" opacity=".62"/>
   <path d="M9 21H23M77 21H91M9 62H23M77 62H91"/>
  </g>
 </>}
 <g data-rune-paths="" fill={ceremonial?`url(#${id}-metal)`:"#dc3c40"} stroke={ceremonial?"#e5b2ad":"none"} strokeOpacity=".52" strokeWidth=".65" strokeLinejoin="round">
  {RUNE_PATHS.map(d=><path key={d} d={d}/>)}
 </g>
 </svg>;
}
