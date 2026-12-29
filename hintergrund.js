// Hintergrund: Supermarkt mit Rolltreppe, auf der Leute nach oben fahren.
// Bühne 800 × 1200. Jede Person und die Stufen sind eigene Ebenen, damit das Scrollen flüssig bleibt.
(()=>{
const X0=-120,Y0=985,DX=1000,DY=-640,K=DY/DX,T=44,yAt=x=>Y0+(x-X0)*K;
const svg=(vb,inner,cls='',st='')=>`<svg class="${cls}" style="${st}" viewBox="${vb}" preserveAspectRatio="none">${inner}</svg>`;
// Regale
const COL=['#e4572e','#f7941d','#ffd166','#2a9d6f','#3a86c8','#b5469c','#f4f1e8','#8cc084'];
const shelf=(x,y,w,rows,s)=>{let o=`<rect x="${x-8}" y="${y-10}" width="${w+16}" height="${rows*76+14}" rx="6" fill="var(--s1)"/>`,n=s;
  for(let r=0;r<rows;r++){const b=y+r*76+62;o+=`<rect x="${x}" y="${y+r*76}" width="${w}" height="62" fill="var(--s2)"/>`;
    for(let c=x+5;c<x+w-18;){n=(n*37+11)%101;const pw=14+n%13,ph=28+n%27,f=COL[n%COL.length];
      o+=n%4?`<rect x="${c}" y="${b-ph}" width="${pw}" height="${ph}" rx="3" fill="${f}"/><rect x="${c}" y="${b-ph*.62}" width="${pw}" height="${ph*.26}" fill="#fff" opacity=".55"/>`
        :`<path d="M${c+pw*.32} ${b-ph}h${pw*.36}v9q${pw*.32} 5 ${pw*.32} 15V${b}H${c}V${b-ph+24}q0-10 ${pw*.32}-15z" fill="${f}"/>`;c+=pw+4}
    o+=`<rect x="${x-4}" y="${b}" width="${w+8}" height="9" rx="2" fill="var(--s3)"/>`}
  return o};
const crate=(x,y,f)=>{let o='';for(let i=0;i<9;i++)o+=`<circle cx="${x+14+i%5*21+(i>4?10:0)}" cy="${y-(i>4?17:3)}" r="12" fill="${f}"/>`;return o+`<path d="M${x-4} ${y}h120l-7 44H${x+3}z" fill="#b98550"/><path d="M${x} ${y+15}h112M${x+2} ${y+30}h108" stroke="#8f6335" stroke-width="3"/>`};
const lamp=x=>`<path d="M${x} 0v92" stroke="var(--s3)" stroke-width="4"/><path d="M${x-40} 124q0-36 40-36t40 36z" fill="#f7941d"/><ellipse cx="${x}" cy="125" rx="40" ry="7" fill="#fff3cf"/>`;
const back=`<rect width="800" height="1200" fill="var(--w)"/><path d="M0 0h800v30H0z" fill="var(--s3)" opacity=".5"/>`+
 shelf(30,190,220,5,7)+shelf(290,190,220,4,23)+shelf(550,190,220,2,41)+[140,400,660].map(lamp).join('')+
 `<path d="M0 1010h800v190H0z" fill="var(--f)"/><path d="M0 1010h800" stroke="var(--s3)" stroke-width="5"/>`+
 crate(470,1040,'#d9382c')+crate(610,1040,'#f7941d')+crate(540,1120,'#6fb03f')+crate(680,1120,'#ffd23f')+
 `<path d="M770 ${yAt(770)-4}H810v40H740z" fill="var(--s3)"/>`+
 // Unterbau und hinterer Handlauf
 `<path d="M-140 ${yAt(-140)+6}L900 ${yAt(900)+6}V${yAt(900)+84}L-140 ${yAt(-140)+84}z" fill="var(--t)"/>`+
 `<path d="M-140 ${yAt(-140)-116}L900 ${yAt(900)-116}" stroke="var(--h)" stroke-width="9" opacity=".6"/>`;
let st='';for(let i=-3;i<24;i++){const c=X0+i*50,y=yAt(c);st+=`<path d="M${c-25} ${y+40}V${y}h50v40z" fill="var(--st)"/><path d="M${c-25} ${y+2}h50" stroke="#f7c948" stroke-width="4"/><path d="M${c-22} ${y+10}v24M${c-14} ${y+10}v24M${c-6} ${y+10}v24M${c+2} ${y+10}v24M${c+10} ${y+10}v24M${c+18} ${y+10}v24" stroke="var(--t)" stroke-width="2"/>`}
const L=(d,o)=>`<path d="M-140 ${yAt(-140)-d}L900 ${yAt(900)-d}" ${o}/>`;
let posts='';for(let x=-90;x<880;x+=130)posts+=`<path d="M${x} ${yAt(x)+16}V${yAt(x)-94}" stroke="var(--h)" stroke-width="3" opacity=".45"/>`;
const front=`<path d="M-140 ${yAt(-140)+20}L900 ${yAt(900)+20}V${yAt(900)-94}L-140 ${yAt(-140)-94}z" fill="var(--gl)"/>`+posts+
 `<path d="M-140 ${yAt(-140)+16}L900 ${yAt(900)+16}V${yAt(900)+42}L-140 ${yAt(-140)+42}z" fill="var(--s3)"/>`+L(96,'stroke="var(--h)" stroke-width="13"')+L(99,'stroke="#fff" stroke-width="2.5" opacity=".35"');
// Leute, alle blicken nach rechts oben
const man=(p,x=0,y=0,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})">${p.b||''}
 <rect x="43" y="138" width="17" height="92" rx="7" fill="${p.p2||p.p}"/><rect x="60" y="138" width="17" height="92" rx="7" fill="${p.p}"/>
 <path d="M42 238v-8q0-6 8-6h9q10 3 13 14zM59 238v-8q0-6 8-6h9q10 3 13 14z" fill="${p.sh||'#3a3f44'}"/>
 <rect x="54" y="50" width="14" height="18" fill="${p.k}"/>
 <path d="M37 86q0-24 24-24t23 24l${p.d?'9 92H29':'2 62H36'}z" fill="${p.c}"/>
 ${p.h2||''}<circle cx="62" cy="38" r="19" fill="${p.k}"/><path d="M79 35q7 5 1 9z" fill="${p.k}"/><circle cx="71" cy="35" r="2.300" fill="#222"/><path d="M69 46q5 3 8 0" stroke="#7a3b2e" stroke-width="2" fill="none" stroke-linecap="round"/>
 ${p.h}<path d="M58 80L74 118L${p.up?'92 104':'100 121'}" fill="none" stroke="${p.a||p.c}" stroke-width="13" stroke-linecap="round" stroke-linejoin="round"/><circle cx="${p.up?93:102}" cy="${p.up?102:121}" r="7" fill="${p.k}"/>${p.f||''}</g>`;
const basket='<path d="M4 150q14-34 30-2" fill="none" stroke="#3a3f44" stroke-width="4"/><path d="M-6 150h50l-6 36H0z" fill="#d9382c"/><path d="M8 156v24M19 156v24M30 156v24" stroke="#fff" stroke-width="3" opacity=".6"/><circle cx="12" cy="146" r="8" fill="#6fb03f"/><circle cx="27" cy="146" r="8" fill="#f7941d"/><path d="M46 86L30 128" stroke="#1d7f8c" stroke-width="12" stroke-linecap="round"/>';
const P=[
 man({k:'#f0c39c',c:'#2797a6',a:'#1d7f8c',p:'#34495e',d:1,h2:'<path d="M42 40q-8 44 2 60h22q-10-30-4-60z" fill="#6b3a1e"/>',h:'<path d="M42 44q-4-28 21-28 17 0 18 15-14 0-22-4-4 12-17 17z" fill="#6b3a1e"/>',b:basket}),
 man({k:'#c98d5e',c:'#e4572e',a:'#c44420',p:'#2f3e57',b:'<rect x="20" y="74" width="28" height="60" rx="11" fill="#2f6f4f"/><path d="M24 100h20" stroke="#fff" stroke-width="3" opacity=".6"/>',h:'<path d="M43 36q-1-22 20-22 18 0 18 14-20 2-28-1-2 8-10 9z" fill="#1f1a17"/>'}),
 man({k:'#f3cfae',c:'#7b4fa3',a:'#643c89',p:'#4a4a55',h:'<path d="M43 40q-5-26 19-26 18 0 19 13-16 1-23-3-3 12-15 16z" fill="#d8a13a"/><circle cx="42" cy="28" r="10" fill="#d8a13a"/>'},14,0)+man({k:'#f3cfae',c:'#ffd23f',a:'#e6b81f',p:'#3a86c8',up:1,h:'<path d="M42 36q0-23 21-23 17 0 18 15z" fill="#d9382c"/><path d="M74 28h20q-3-8-16-8z" fill="#b72c22"/>'},-18,91,.62),
 man({k:'#8a5a3c',c:'#f4f1e8',a:'#dcd7c6',p:'#5b4636',h:'<circle cx="58" cy="26" r="21" fill="#17120f"/><path d="M80 36q-10-12-24-10z" fill="#17120f"/>',b:'<g transform="translate(-6 0)"><path d="M12 118l7-46q7-5 9 2l-3 44z" fill="#d9a55b"/><path d="M17 88l8 3M15 100l8 3" stroke="#a87433" stroke-width="3"/><path d="M26 116q0-15 9-15t9 15" fill="#6fb03f"/><path d="M4 114h44l-3 56H8z" fill="#b98550"/></g><path d="M46 84L28 120" stroke="#dcd7c6" stroke-width="12" stroke-linecap="round"/>'}),
 man({k:'#f0c39c',c:'#3c7a57',a:'#2f6346',p:'#6e6a60',h:'<path d="M43 42q-4-24 14-27l-2 8q-8 4-12 19z" fill="#d9d9d6"/><path d="M40 27q4-20 24-20 16 0 18 17l12 3q-3 5-10 4z" fill="#55606b"/><path d="M69 45q8-3 11 3-6 4-11 1z" fill="#d9d9d6"/><circle cx="71" cy="35" r="6" fill="none" stroke="#333" stroke-width="2"/>'})];
const css=`#bg{--w:light-dark(#dfe9e3,#17201d);--f:light-dark(#cdbfa6,#2a2620);--s1:light-dark(#8fa39a,#24312c);--s2:light-dark(#f2f5f1,#1d2724);--s3:light-dark(#66776f,#3a4a44);--t:light-dark(#8d989c,#333d40);--st:light-dark(#b9c2c5,#4a5659);--h:light-dark(#2b3033,#0c0f10);--gl:light-dark(#bfe3ee66,#7fc3d62e);
position:fixed;z-index:-1;inset:0;height:100vh;height:100lvh;overflow:hidden;pointer-events:none;background:var(--w)}
#bg>div{position:absolute;left:50%;top:50%;width:max(100vw,66.67vh);height:max(100vh,150vw);transform:translate(-50%,-50%)}
#bg svg{position:absolute;display:block}#bg .v{inset:0;width:100%;height:100%}
#bg .p{width:15%;height:20%;left:${(X0-60)/8}%;top:${(Y0-238)/12}%;overflow:visible;will-change:transform;animation:rauf ${T}s linear infinite}
#bg .s{will-change:transform;animation:stufe ${T*50/DX}s linear infinite}
#bg i{position:absolute;inset:0;background:light-dark(#ffffff3d,#0c121070)}
@keyframes rauf{from{transform:translate(0,0)}to{transform:translate(${DX/1.2}%,${DY/2.4}%)}}
@keyframes stufe{from{transform:translate(0,0)}to{transform:translate(${50/8}%,${50*K/12}%)}}`;
const el=document.createElement('div');el.id='bg';el.setAttribute('aria-hidden','true');
el.innerHTML=`<style>${css}</style><div>${svg('0 0 800 1200',back,'v')}${svg('0 0 800 1200',st,'v s','overflow:visible')}`+
 P.map((p,i)=>{const q=(i+.5)/P.length;return svg('0 0 120 240',p,'p',`animation-delay:${-q*T}s;transform:translate(${q*DX/1.2}%,${q*DY/2.4}%)`)}).join('')+
 `${svg('0 0 800 1200',front,'v')}</div><i></i>`;
document.body.prepend(el);
})();
