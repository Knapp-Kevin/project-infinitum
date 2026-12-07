import { writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

export function renderBanner() {
  const n=120, m=8, R=1.7, w=.55, scale=83;
  const az=.48, el=.61;
  const point=(u,v)=>{
    const r=R+v*Math.cos(u/2), x=r*Math.cos(u), y=r*Math.sin(u), z=v*Math.sin(u/2);
    const X=x*Math.cos(az)-y*Math.sin(az), Y=x*Math.sin(az)+y*Math.cos(az);
    return [X,Y*Math.sin(el)-z*Math.cos(el),Y*Math.cos(el)+z*Math.sin(el)];
  };
  const sub=(a,b)=>a.map((x,i)=>x-b[i]);
  const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
  const dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0);
  const unit=a=>a.map(x=>x/Math.hypot(...a));
  const light=unit([-.35,-.65,.8]);
  const p=(u,v)=>{const [x,y]=point(u,v);return `${(975+scale*x).toFixed(2)},${(150+scale*y).toFixed(2)}`};
  const tiles=[];
  for(let i=0;i<n;i++)for(let j=0;j<m;j++){
    const a=2*Math.PI*i/n,b=2*Math.PI*(i+1)/n,c=-w+2*w*j/m,d=-w+2*w*(j+1)/m;
    const corners=[point(a,c),point(b,c),point(b,d),point(a,d)];
    let normal=unit(cross(sub(corners[1],corners[0]),sub(corners[3],corners[0])));
    if(normal[2]<0)normal=normal.map(x=>-x);
    const illumination=.24+.76*Math.max(0,dot(normal,light));
    const edge=Math.pow(Math.abs((c+d)/(2*w)),5)*.12;
    const t=Math.min(1,illumination+edge);
    const rgb=[20+109*t,75+149*t,89+132*t].map(Math.round);
    const fill='#'+rgb.map(v=>v.toString(16).padStart(2,'0')).join('');
    const poly=[p(a,c),p(b,c),p(b,d),p(a,d)].join(' ');
    tiles.push({depth:corners.reduce((s,x)=>s+x[2],0)/4,svg:`<polygon points="${poly}" fill="${fill}" stroke="${fill}" stroke-width=".55" stroke-linejoin="round"/>`});
  }
  tiles.sort((a,b)=>a.depth-b.depth);
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="300" viewBox="0 0 1200 300" role="img" aria-labelledby="title desc">
<title id="title">Project INFINITUM</title><desc id="desc">Infinite horizons, finite resources, verifiable results. A three-dimensional projection of a mathematical Möbius strip symbolizes continuous adversarial refinement.</desc>
<rect width="1200" height="300" rx="18" fill="#101d33"/>
<g stroke="#2b435b" stroke-width="1" opacity=".55"><path d="M800 30V270M850 30V270M900 30V270M950 30V270M1000 30V270M1050 30V270M1100 30V270M1150 30V270M765 50H1170M765 100H1170M765 150H1170M765 200H1170M765 250H1170"/></g>
<!-- Reproducible projection: scripts/generate-banner.mjs; 120 x 8 surface tiles. -->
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
