export function evaluate(p) {
 const {criteria, alternatives, requirements, risks=[]}=p;
 const unique=xs=>Array.isArray(xs)&&xs.length>0&&xs.every(x=>x&&typeof x.id==='string'&&x.id.trim())&&new Set(xs.map(x=>x.id)).size===xs.length;
 if(![criteria,alternatives,requirements].every(unique)) throw Error('Missing or duplicate IDs');
 if(criteria.some(c=>!Number.isFinite(c.weight)||c.weight<=0||!Number.isFinite(c.min)||!Number.isFinite(c.max)||!Number.isFinite(c.max-c.min)||c.max<=c.min||!['min','max'].includes(c.direction))) throw Error('Invalid criterion');
 const total=criteria.reduce((s,c)=>s+c.weight,0);
 if(!Number.isFinite(total)) throw Error('Invalid total weight');
 if(!Array.isArray(risks)||risks.some(r=>!r||!['low','medium','high','critical'].includes(r.severity)||!['open','closed'].includes(r.status)||(r.alternative&&!alternatives.some(a=>a.id===r.alternative)))) throw Error('Invalid risk');
 const results=alternatives.map(a=>{
 const checks=requirements.map(r=>{const e=a.evidence?.[r.id];return {id:r.id,status:e?.status==='pass'&&typeof e.reference==='string'&&e.reference.trim()?'pass':e?.status==='fail'?'fail':'unverified',reference:e?.reference??null};});
 const missing=criteria.filter(c=>!Number.isFinite(a.values?.[c.id])||a.values[c.id]<c.min||a.values[c.id]>c.max).map(c=>c.id);
 const score=missing.length?null:criteria.reduce((s,c)=>{const n=(a.values[c.id]-c.min)/(c.max-c.min);return s+(c.weight/total)*(c.direction==='max'?n:1-n);},0);
 const blockers=risks.filter(r=>(!r.alternative||r.alternative===a.id)&&['high','critical'].includes(r.severity)&&(r.status!=='closed'||typeof r.reference!=='string'||!r.reference.trim()));
 return {id:a.id,score,checks,missing,blockers,eligible:!missing.length&&checks.every(c=>c.status==='pass')&&!blockers.length};
 });
 const ranked=results.filter(a=>a.eligible).sort((a,b)=>b.score-a.score||a.id.localeCompare(b.id));
 return {version:'1.0.0',results,ranking:ranked.map(a=>a.id),notice:'Decision screening only. Evidence is self-reported; no physical validation or manufacturing approval.'};
}
export function decisionExport(p,report,now=new Date().toISOString()){
 return {schemaVersion:1,exportedAt:now,decisions:[{id:'engineering-'+now,title:'Engineering alternative screening',rationale:('Eligible ranking: '+JSON.stringify(report.ranking)+'\n'+report.notice).slice(0,5000),status:'proposed',source:'assistant',project:String(p.name??'Engineering').slice(0,100),createdAt:now,updatedAt:now}]};
}
