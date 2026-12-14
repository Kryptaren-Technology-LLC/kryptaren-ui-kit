// Exact contour of the approved shield body's outer path (viewBox 200 × 205).
// The dashed outline is a graphic treatment on the original faces, not the body.
const body = [[100,12]];
function sample(count, fn){for(let i=1;i<=count;i++)body.push(fn(i/count));}
function quadratic(b,c){
  const a=body.at(-1);
  sample(5,t=>a.map((v,i)=>(1-t)**2*v+2*t*(1-t)*b[i]+t*t*c[i]));
}
function cubic(b,c,d){
  const a=body.at(-1);
  sample(12,t=>a.map((v,i)=>(1-t)**3*v+3*t*(1-t)**2*b[i]+3*t*t*(1-t)*c[i]+t**3*d[i]));
}
quadratic([130,27],[171,42]);body.push([171,94]);
cubic([171,139],[145,174],[100,194]);cubic([55,174],[29,139],[29,94]);
body.push([29,42]);quadratic([70,27],[100,12]);
const css = (n,unit)=>n.toFixed(4)+unit;
export const metalFacets = Object.freeze(body.slice(0,-1).map(([x,y],i)=>{
  const [x2,y2]=body[i+1],dx=x2-x,dy=y2-y,angle=Math.atan2(dy,dx);
  return Object.freeze({
    "--wall-x":css((x+x2)/4,"%"),
    "--wall-y":css((y+y2)/4.1,"%"),
    "--wall-w":css(Math.hypot(dx,dy)/2+.32,"%"),
    "--wall-a":css(angle,"rad"),
    "--wall-light":String(.79+.24*(Math.cos(angle-.6)+1)/2)
  });
}));
