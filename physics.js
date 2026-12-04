/* Normalized planar gravity; fixed central mass, GM = 1. */
(function(root){
"use strict";
function acceleration(s){const r=Math.hypot(s.x,s.y);if(r<1e-8)throw new RangeError("Singularity");return [-s.x/r**3,-s.y/r**3]}
function energy(s){return (s.vx*s.vx+s.vy*s.vy)/2-1/Math.hypot(s.x,s.y)}
function step(s,dt,method="verlet"){
 if(!Number.isFinite(dt)||dt<=0)throw new RangeError("Invalid timestep");
 const [ax,ay]=acceleration(s);
 if(method==="euler"){const vx=s.vx+ax*dt,vy=s.vy+ay*dt;return {x:s.x+vx*dt,y:s.y+vy*dt,vx,vy}}
 if(method!=="verlet")throw new RangeError("Unknown integrator");
 const x=s.x+s.vx*dt+ax*dt*dt/2,y=s.y+s.vy*dt+ay*dt*dt/2;
 const [bx,by]=acceleration({x,y});
 return {x,y,vx:s.vx+(ax+bx)*dt/2,vy:s.vy+(ay+by)*dt/2};
}
const api={step,energy};if(typeof module!=="undefined")module.exports=api;else root.OrbitPhysics=api;
})(typeof globalThis!=="undefined"?globalThis:this);
