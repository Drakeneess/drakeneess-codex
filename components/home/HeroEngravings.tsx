import styles from "./Home.module.css";

function Tracery({transform}:{transform?:string}){
 return <g transform={transform} fill="none" stroke="currentColor" strokeWidth="1" strokeLinejoin="round">
  <path d="M5 140V5H140M13 118V13H118M21 92V21H92"/>
  <path d="M21 92V51Q21 32 40 21Q59 32 59 51V59M29 80V52Q29 38 40 30Q51 38 51 52V66M21 21L78 78M15 106L106 15"/>
  <path d="M39 21V16M39 55L46 62L39 69L32 62ZM62 39L69 46L62 53L55 46ZM80 21L80 35L94 21M21 80H35L21 94"/>
  <path d="M7 121L16 112L25 121L16 130ZM121 7L112 16L121 25L130 16Z"/>
  <path d="M7 7H32L7 32Z" fill="currentColor" fillOpacity=".14"/>
 </g>;
}
export function HeroEngravings(){
 return <div className={styles.engravedFrame} aria-hidden="true">
 {["nw","ne","sw","se"].map(corner=><svg key={corner} className={styles.corner} data-corner={corner} viewBox="0 0 150 150"><Tracery/></svg>)}
 <span className={styles.sideFlourish} data-side="left"/><span className={styles.sideFlourish} data-side="right"/>
 </div>;
}
export function EngravedRule({className=""}:{className?:string}){
 return <svg className={className} viewBox="0 0 360 38" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1" strokeLinejoin="round">
 <path d="M1 19H134L147 6L160 19L173 6L180 13L187 6L200 19L213 6L226 19H359M1 23H130L147 34L160 23L173 34L180 27L187 34L200 23L213 34L230 23H359"/>
 <path d="M180 13L187 20L180 27L173 20Z" fill="currentColor"/>
 </svg>;
}
export function HeraldicEngraving(){
 return <svg className={styles.heraldry} viewBox="0 0 440 490" aria-hidden="true" fill="none">
 <defs>
 <radialGradient id="medallion"><stop stopColor="#6d142b"/><stop offset=".62" stopColor="#350b19"/><stop offset="1" stopColor="#11070d"/></radialGradient>
 <linearGradient id="silverLine" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#c4c0bd"/><stop offset=".5" stopColor="#66626a"/><stop offset="1" stopColor="#a7a1a4"/></linearGradient>
 </defs>
 <g stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round">
 <path d="M48 387V196Q48 100 220 19Q392 100 392 196V387Z" fill="#10070e" fillOpacity=".58"/>
 <path d="M61 382V198Q61 109 220 34Q379 109 379 198V382M75 380V199Q75 117 220 50Q365 117 365 199V380" opacity=".72"/>
 <path d="M88 182Q88 123 155 95Q177 78 220 50Q263 78 285 95Q352 123 352 182M112 162Q112 124 155 105Q198 124 198 151M242 151Q242 124 285 105Q328 124 328 162"/>
 <path d="M185 109Q185 80 220 62Q255 80 255 109Q255 129 220 151Q185 129 185 109Z"/>
 <path d="M220 79L237 106L220 133L203 106Z M220 91L229 106L220 121L211 106Z"/>
 {[-1,1].map(s=><g key={s} transform={s===-1?"translate(440 0) scale(-1 1)":undefined}>
 <path d="M48 387H96M51 379H93M58 366V204L72 182L86 204V366M65 366V208L72 197L79 208V366M50 366H95M50 357H95"/>
 <path d="M43 387L34 399H101L93 387M56 201L48 184L72 148L96 184L88 201M72 154V179M64 179H80"/>
 <path d="M90 146L113 119L136 146M90 154L113 127L136 154" opacity=".6"/>
 </g>)}
 </g>
 <path d="M220 111C191 132 149 142 103 141L112 281C119 342 168 381 220 410C272 381 321 342 328 281L337 141C291 142 249 132 220 111Z" fill="url(#medallion)" stroke="url(#silverLine)" strokeWidth="2.5"/>
 <path d="M220 126Q166 153 117 155L126 281Q139 346 220 394Q301 346 314 281L323 155Q274 153 220 126Z" stroke="currentColor" strokeWidth=".85"/>
 <path d="M220 141Q175 161 131 167L139 280Q150 336 220 380Q290 336 301 280L309 167Q265 161 220 141Z" stroke="currentColor" strokeWidth=".65"/>
 <path d="M130 187H310M146 321H294M220 148L225 160L220 172L215 160Z M220 343L225 355L220 367L215 355Z" stroke="currentColor" strokeOpacity=".6"/>
 <g stroke="currentColor" strokeWidth=".7" opacity=".35"><path d="M151 202V308M157 197V313M163 191V319M289 202V308M283 197V313M277 191V319"/></g>
 <path d="M93 396H347L358 412L347 434H93L82 412Z" fill="#16080f" stroke="#a19ba0" strokeWidth="1.25"/>
 <path d="M100 402H340L347 412L340 428H100L93 412Z" stroke="#69616a"/>
 <path d="M70 445H370M110 450H330M220 455L227 465L220 475L213 465Z" stroke="currentColor" strokeOpacity=".7"/>
 </svg>;
}
