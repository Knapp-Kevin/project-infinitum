import { writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

export function renderBanner() {
  const n=160, m=8, R=1.7, w=.38, scale=87;
  const phase=.45, tilt=.10, B=.65;
  const point=(u,v)=>{
    const a=u/2+phase, r=R+v*Math.cos(a);
    const x=r*Math.cos(u), z=r*Math.sin(u), y=B*Math.sin(2*u)+v*Math.sin(a);
    return [x,y*Math.cos(tilt)-z*Math.sin(tilt),z*Math.cos(tilt)+y*Math.sin(tilt)];
  };
  const sub=(a,b)=>a.map((x,i)=>x-b[i]);
  const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
  const dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0);
  const unit=a=>a.map(x=>x/Math.hypot(...a));
  const light=unit([-.4,.6,1]);
  const p=a=>`${(975+scale*a[0]).toFixed(2)},${(150-scale*a[1]).toFixed(2)}`;
  for(let i=0;i<=n;i++)for(let j=0;j<=m;j++){
    const u=2*Math.PI*i/n,v=-w+2*w*j/m;
    if(Math.hypot(...sub(point(u+2*Math.PI,v),point(u,-v)))>1e-12)throw Error('reversed seam mismatch');
  }
  const tiles=[];
  for(let i=0;i<n;i++)for(let j=0;j<m;j++){
    const a=2*Math.PI*i/n,b=2*Math.PI*(i+1)/n,c=-w+2*w*j/m,d=-w+2*w*(j+1)/m;
    const q=[point(a,c),point(b,c),point(b,d),point(a,d)];
    let normal=unit(cross(sub(q[1],q[0]),sub(q[3],q[0])));
    if(normal[2]<0)normal=normal.map(x=>-x);
    const t=.18+.82*Math.max(0,dot(normal,light));
    const rgb=[17+115*t,48+176*t,68+151*t].map(Math.round);
    const fill='#'+rgb.map(v=>v.toString(16).padStart(2,'0')).join('');
    let svg=`<polygon points="${q.map(p).join(' ')}" fill="${fill}" stroke="${fill}" stroke-width=".5" stroke-linejoin="round"/>`;
    if(j===0||j===m-1){
      const e=j===0?[q[0],q[1]]:[q[3],q[2]];
      svg+=`<path d="M${p(e[0])} L${p(e[1])}" stroke="#a5f4e4" stroke-width=".95" opacity=".7" fill="none"/>`;
    }
    tiles.push({depth:q.reduce((s,x)=>s+x[2],0)/4,svg});
  }
  tiles.sort((a,b)=>a.depth-b.depth);
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="300" viewBox="0 0 1200 300" role="img" aria-labelledby="title desc">
<title id="title">Project INFINITUM</title><desc id="desc">Infinite horizons, finite resources, verifiable results. A shaded figure-eight projection of an embedded Möbius strip symbolizes continuous adversarial refinement.</desc>
<rect width="1200" height="300" rx="18" fill="#101d33"/>
<g stroke="#2b435b" stroke-width="1" opacity=".55"><path d="M800 30V270M850 30V270M900 30V270M950 30V270M1000 30V270M1050 30V270M1100 30V270M1150 30V270M765 50H1170M765 100H1170M765 150H1170M765 200H1170M765 250H1170"/></g>
<!-- Reproducible projection: scripts/generate-banner.mjs; 160 x 8 surface tiles, reversed seam and highlighted boundary. -->
<g>${tiles.map(t=>t.svg).join('\n')}</g>
<text x="70" y="72" font-family="system-ui,sans-serif" font-size="19" letter-spacing="5" fill="#81e0d2">MATHEMATICAL RESEARCH</text>
<text x="65" y="156" font-family="system-ui,sans-serif" font-weight="700" font-size="82" fill="#f5f7fa">INFINITUM</text>
<text x="70" y="207" font-family="system-ui,sans-serif" font-size="25" fill="#c4d4e4">Infinite horizons. Finite resources.</text>
<text x="70" y="241" font-family="system-ui,sans-serif" font-size="25" fill="#c4d4e4">Verifiable results.</text>
</svg>
`;
}
if (process.argv[1]===fileURLToPath(import.meta.url)) {
  writeFileSync(new URL('../assets/banner.svg',import.meta.url),renderBanner());
}
