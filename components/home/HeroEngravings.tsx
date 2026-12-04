import styles from "./Home.module.css";

function Acanthus({ transform }: { transform?: string }) {
  return <g transform={transform} fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M0 103C9 76 41 85 55 55C70 23 42 5 22 24C9 36 18 54 32 49C44 45 41 31 32 34M0 103C28 96 63 106 85 80C99 63 84 48 71 55C62 60 64 72 73 73"/>
    <path d="M4 94C5 74 1 52 18 40C13 62 30 63 29 77M25 91C37 80 28 67 44 59C44 73 57 73 49 87M55 92C64 85 67 71 85 80C77 84 75 96 64 97M1 102C25 107 39 121 59 107C39 104 38 96 25 97"/>
    <path d="M2 101C8 67 5 28 35 13C54 4 76 18 76 38M14 86C10 67 13 62 22 58M52 64C64 51 65 38 57 30M36 94C53 97 64 95 80 84"/>
    <path d="M2 104L5 94L13 102L5 110ZM78 16L82 22L78 28L74 22Z" fill="currentColor" stroke="none"/>
    <circle cx="12" cy="17" r="2" fill="currentColor" stroke="none"/><circle cx="93" cy="46" r="1.8" fill="currentColor" stroke="none"/>
  </g>;
}

export function HeroEngravings(){
  return <div className={styles.engravedFrame} aria-hidden="true">
    {["nw","ne","sw","se"].map(corner=><svg key={corner} className={styles.corner} data-corner={corner} viewBox="0 0 150 150" fill="none">
      <path d="M6 149V6H149M14 124V14H124M22 92V22H92" stroke="currentColor" strokeWidth=".85"/>
      <path d="M7 39Q28 39 39 7M14 62Q47 47 62 14M22 79Q60 60 79 22" stroke="currentColor" strokeWidth="1"/>
      <Acanthus transform="translate(6 6) rotate(-45 56 56) scale(1.04)"/>
      <path d="M7 7L31 7L7 31Z" stroke="currentColor"/><path d="M9 9L18 9L9 18Z" fill="currentColor"/>
      <circle cx="116" cy="14" r="2" fill="currentColor"/><circle cx="14" cy="116" r="2" fill="currentColor"/>
    </svg>)}
    <span className={styles.sideFlourish} data-side="left">❦</span><span className={styles.sideFlourish} data-side="right">❦</span>
  </div>;
}
export function EngravedRule({className=""}:{className?:string}){
 return <svg className={className} viewBox="0 0 360 38" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round">
  <path d="M1 19H133M227 19H359M35 16H108M252 16H325M133 19C151 19 154 4 168 12C178 18 164 26 161 18M227 19C209 19 206 4 192 12C182 18 196 26 199 18M133 19C151 19 154 34 168 26M227 19C209 19 206 34 192 26"/>
  <path d="M180 5L187 19L180 33L173 19Z"/><path d="M180 12L184 19L180 26L176 19Z" fill="currentColor"/><circle cx="120" cy="19" r="2" fill="currentColor"/><circle cx="240" cy="19" r="2" fill="currentColor"/>
 </svg>;
}
export function HeraldicEngraving(){
 return <svg className={styles.heraldry} viewBox="0 0 440 490" aria-hidden="true" fill="none">
 <defs>
   <radialGradient id="medallion"><stop stopColor="#812044"/><stop offset=".6" stopColor="#430c26"/><stop offset="1" stopColor="#160711"/></radialGradient>
   <linearGradient id="silverLine" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#e2d6dd"/><stop offset=".5" stopColor="#7f6778"/><stop offset="1" stopColor="#c3b0be"/></linearGradient>
 </defs>
 <g stroke="currentColor" strokeWidth=".75" opacity=".56">
   <ellipse cx="220" cy="241" rx="164" ry="188"/><ellipse cx="220" cy="241" rx="156" ry="180" strokeDasharray="2 5"/>
   <ellipse cx="220" cy="241" rx="145" ry="168"/>
   {Array.from({length:48},(_,i)=><path key={i} transform={`rotate(${i*7.5} 220 241)`} d="M220 53V65"/>)}
 </g>
 <g color="#a88f9f" opacity=".9"><Acanthus transform="translate(27 147) rotate(-30 55 55) scale(1.12)"/><Acanthus transform="translate(413 147) scale(-1 1) rotate(-30 55 55) scale(1.12)"/><Acanthus transform="translate(17 356) rotate(-75 55 55) scale(1.13)"/><Acanthus transform="translate(423 356) scale(-1 1) rotate(-75 55 55) scale(1.13)"/></g>
 <g fill="none" stroke="currentColor" strokeWidth="1.2">
   <path d="M84 355C37 312 39 222 64 176C83 141 110 131 129 110M356 355C403 312 401 222 376 176C357 141 330 131 311 110"/>
   {Array.from({length:8},(_,i)=>{const y=174+i*20,x=67-13*Math.sin(i/7*Math.PI);return <g key={i}><path d={`M${x} ${y}q-23 -18 -25 -40q22 12 25 40q21 -11 31 -34q-26 7 -31 34`} /><path transform="translate(440 0) scale(-1 1)" d={`M${x} ${y}q-23 -18 -25 -40q22 12 25 40q21 -11 31 -34q-26 7 -31 34`}/></g>})}
   <path d="M152 98Q220 70 288 98L275 110Q220 90 165 110ZM164 92L154 58L182 76L197 43L220 68L243 43L258 76L286 58L276 92M220 24V43M212 32H228" fill="#350b21" stroke="#baa6b3" strokeWidth="1.5"/>
   <path d="M153 97Q220 85 287 97M171 87L181 80M259 80L269 87M207 81L220 73L233 81L220 89Z"/>
   <circle cx="154" cy="57" r="3" fill="currentColor"/><circle cx="197" cy="43" r="3" fill="currentColor"/><circle cx="243" cy="43" r="3" fill="currentColor"/><circle cx="286" cy="57" r="3" fill="currentColor"/>
 </g>
 <path d="M220 111C191 132 149 142 103 141L112 281C119 342 168 381 220 410C272 381 321 342 328 281L337 141C291 142 249 132 220 111Z" fill="url(#medallion)" stroke="url(#silverLine)" strokeWidth="2.5"/>
 <path d="M220 126Q166 153 117 155L126 281Q139 346 220 394Q301 346 314 281L323 155Q274 153 220 126Z" stroke="currentColor" strokeWidth=".85"/>
 <path d="M220 141Q175 161 131 167L139 280Q150 336 220 380Q290 336 301 280L309 167Q265 161 220 141Z" stroke="currentColor" strokeWidth=".6" strokeDasharray="2 4"/>
 <path d="M130 187H310M146 321H294" stroke="currentColor" strokeOpacity=".5"/>
 <path d="M220 148L225 160L220 172L215 160Z M220 343L225 355L220 367L215 355Z" fill="currentColor"/>
 <g stroke="currentColor" strokeWidth=".8" opacity=".35">
   <path d="M151 202V308M157 197V313M163 191V319M289 202V308M283 197V313M277 191V319"/>
 </g>
 <path d="M92 389Q220 428 348 389L333 425Q220 462 107 425Z" fill="#300a1e" stroke="#ae95a5" strokeWidth="1.25"/>
 <path d="M92 389L65 400L85 415L72 437L108 425M348 389L375 400L355 415L368 437L332 425" fill="#190710" stroke="#9b8192"/>
 <path d="M116 419Q220 449 324 419" stroke="currentColor" strokeOpacity=".6"/>
 <path d="M220 453L227 465L220 477L213 465Z" fill="currentColor"/><path d="M199 465H165M241 465H275" stroke="currentColor"/>
 </svg>;
}
