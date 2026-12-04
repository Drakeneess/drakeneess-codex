import { DarkestAdvanceRune } from "./DarkestAdvanceRune";
type CodexSealProps={className?:string;variant?:"mini"|"ceremonial"};
export function CodexSeal({className="",variant="mini"}:CodexSealProps){
 return <span className={["codex-brand-seal",className].filter(Boolean).join(" ")} aria-hidden="true"><DarkestAdvanceRune variant={variant}/></span>;
}
