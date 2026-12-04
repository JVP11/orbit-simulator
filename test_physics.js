const assert = require("node:assert/strict");
const {step,energy}=require("./physics");
const initial={x:1,y:0,vx:0,vy:1};
for(const method of ["euler","verlet"]){
 let s=initial;
 for(let i=0;i<6283;i++)s=step(s,.001,method);
 assert.ok(Math.abs(energy(s)-energy(initial))<.002,method+" energy drift");
 assert.ok(Math.hypot(s.x-1,s.y)<.02,method+" orbit closure");
}
assert.throws(()=>step(initial,0));
assert.throws(()=>step({x:0,y:0,vx:0,vy:0},.01));
console.log("Numerical smoke checks passed");
