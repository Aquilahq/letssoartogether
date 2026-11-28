import {useEffect,useState} from "react";
import {Link} from "react-router-dom";
export const deadline = Date.parse("2026-12-01T08:00:00Z");
export function useSagpOffer(){
 const [now,setNow]=useState(Date.now);
 useEffect(()=>{const id=setInterval(()=>setNow(Date.now()),1000);return ()=>clearInterval(id)},[]);
 return {active:now<deadline,seconds:Math.max(0,Math.ceil((deadline-now)/1000))};
}
export default function SagpCountdown(){
 const {active,seconds}=useSagpOffer();
 if(!active)return null;
 const parts=[Math.floor(seconds/86400),Math.floor(seconds/3600)%24,Math.floor(seconds/60)%60,seconds%60];
 return <aside className="bg-slate-950 text-white rounded-xl border border-amber-400/40 px-4 py-4 mb-6 flex flex-wrap items-center justify-between gap-4"><div><p className="font-bold text-amber-300">Black Friday &amp; Cyber Monday: $25 Quick Fix</p><p className="text-sm">Ends November 30 at 11:59 PM Pacific. $55 afterward.</p></div><div className="flex gap-3" aria-label="Offer countdown">{parts.map((v,i)=><div key={i} className="text-center min-w-10"><span className="block font-bold text-2xl tabular-nums">{String(v).padStart(2,"0")}</span><span className="text-xs text-slate-300">{["Days","Hours","Min","Sec"][i]}</span></div>)}</div><Link to="/work-with-aquila?service=Quick%20Fix" className="rounded-full bg-amber-300 text-slate-950 px-4 py-2 font-bold">Request offer</Link></aside>
}
