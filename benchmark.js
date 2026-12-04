const {step,energy}=require("./physics");
const initial={x:1,y:0,vx:0,vy:1};
const rows=[];
for(const method of ["euler","verlet"]){
 for(const dt of [.02,.01,.005]){
  let s=initial,maxDrift=0;
  const n=Math.round(20*Math.PI/dt),start=performance.now();
  for(let i=0;i<n;i++){s=step(s,dt,method);maxDrift=Math.max(maxDrift,Math.abs(energy(s)-energy(initial)))}
  rows.push({method,dt,steps:n,max_energy_drift:maxDrift,elapsed_ms:performance.now()-start})
 }
}
console.log(JSON.stringify({node:process.version,platform:process.platform,model:"normalized fixed central mass",results:rows},null,2));
