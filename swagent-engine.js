// Swagent ad engine: themes, visuals, templates.
// The copy bank and the 50-ad mix live in swagent-copy.js.
(function(){
'use strict';

/* ---------- Themes ---------- */
const THEMES = {
  sunset:  {name:'Sunset',  bg:'radial-gradient(circle at 15% 8%,#FFC531 0,rgba(255,197,49,0) 34%),radial-gradient(circle at 90% 92%,#12B5A5 0,rgba(18,181,165,0) 38%),linear-gradient(135deg,#6A3DF0 0%,#E8247C 55%,#FF7A1A 100%)',
            grad:'linear-gradient(120deg,#6A3DF0,#E8247C 50%,#FF7A1A)', accent:'#FFC531', accentInk:'#1A1033', hl:'#E8247C', wedge:['#E8247C','#6A3DF0'],
            cards:['linear-gradient(150deg,#FFC531,#FF7A1A)','linear-gradient(150deg,#2F9BFF,#12B5A5)'], soft:'linear-gradient(90deg,#FFF1E0,#FFE3EF 55%,#EEE7FF)'},
  ocean:   {name:'Ocean',   bg:'radial-gradient(circle at 85% 10%,#FFE14D 0,rgba(255,225,77,0) 30%),linear-gradient(135deg,#1D4ED8 0%,#0EA5E9 50%,#14D3A0 100%)',
            grad:'linear-gradient(120deg,#1D4ED8,#0EA5E9 50%,#14D3A0)', accent:'#FFE14D', accentInk:'#0B2A6B', hl:'#0B6BD3', wedge:['#1D4ED8','#FF4F81'],
            cards:['linear-gradient(150deg,#7CF5D3,#14B8A6)','linear-gradient(150deg,#FFE14D,#FF9F1C)'], soft:'linear-gradient(90deg,#E6F3FF,#E5FFF6)'},
  candy:   {name:'Candy',   bg:'radial-gradient(circle at 12% 90%,#7B9CFF 0,rgba(123,156,255,0) 36%),linear-gradient(135deg,#FF4F9A 0%,#FF8A65 55%,#FFD166 100%)',
            grad:'linear-gradient(120deg,#FF4F9A,#FF8A65 55%,#F4B400)', accent:'#3A0CA3', accentInk:'#ffffff', hl:'#E0306F', wedge:['#3A0CA3','#FF4F9A'],
            cards:['linear-gradient(150deg,#FFD6E8,#FF8FB8)','linear-gradient(150deg,#C3F0FF,#7B9CFF)'], soft:'linear-gradient(90deg,#FFF0F6,#FFF6E5)'},
  midnight:{name:'Midnight',bg:'radial-gradient(circle at 85% 15%,#FF3DA5 0,rgba(255,61,165,0) 35%),radial-gradient(circle at 10% 90%,#2A6BFF 0,rgba(42,107,255,0) 40%),linear-gradient(135deg,#0F0A2E 0%,#2A1260 60%,#5B1A7A 100%)',
            grad:'linear-gradient(120deg,#5B21B6,#C026D3 55%,#FF3DA5)', accent:'#39FFB6', accentInk:'#0F0A2E', hl:'#7C3AED', wedge:['#1B1040','#FF3DA5'],
            cards:['linear-gradient(150deg,#3A1C8C,#FF3DA5)','linear-gradient(150deg,#0F0A2E,#2A6BFF)'], soft:'linear-gradient(90deg,#F1ECFF,#FFE9F5)'},
  citrus:  {name:'Citrus',  bg:'radial-gradient(circle at 85% 88%,#FFF3B0 0,rgba(255,243,176,0) 34%),linear-gradient(135deg,#FF3D3D 0%,#FF8A00 50%,#FFD000 100%)',
            grad:'linear-gradient(120deg,#E11D48,#FF8A00 55%,#E6A800)', accent:'#1A1033', accentInk:'#ffffff', hl:'#E4572E', wedge:['#E11D48','#1A1033'],
            cards:['linear-gradient(150deg,#FFF3B0,#FFD000)','linear-gradient(150deg,#FFB86B,#FF5E3A)'], soft:'linear-gradient(90deg,#FFF8E1,#FFEFE5)'},
  tropical:{name:'Tropical',bg:'radial-gradient(circle at 88% 12%,#FFC531 0,rgba(255,197,49,0) 32%),linear-gradient(135deg,#00875A 0%,#12B5A5 45%,#9BE15D 100%)',
            grad:'linear-gradient(120deg,#00875A,#12B5A5 50%,#7CC63F)', accent:'#FFC531', accentInk:'#08331F', hl:'#0B7A55', wedge:['#0B7A55','#FF7A1A'],
            cards:['linear-gradient(150deg,#D4FC79,#96E6A1)','linear-gradient(150deg,#FFC531,#FF7A1A)'], soft:'linear-gradient(90deg,#ECFFF4,#FFF8E1)'}
};

/* ---------- Creator avatars ---------- */
const SKIN=['#8d5524','#c68642','#e0ac69','#a8693f','#6b4226','#f1c27d'];
const HAIR=['#1b1212','#2d1b12','#3b2415','#121212','#5a3a22'];
const ABG=['#FFC531','#12B5A5','#2F9BFF','#FF7A1A','#E8247C','#6A3DF0','#9BE15D','#FF5C8A'];
const SHIRT=['#6A3DF0','#E8247C','#12B5A5','#FF7A1A','#1A1033','#2F9BFF','#FFC531'];
const STYLE=['short','long','bun','short','long','curly'];
let uid=0;
function avatarSVG(i){
  const id='c'+(uid++), bg=ABG[i%ABG.length], skin=SKIN[(i*5+1)%SKIN.length], hair=HAIR[(i*3)%HAIR.length],
        shirt=SHIRT[(i*2+3)%SHIRT.length], st=STYLE[i%STYLE.length];
  const hs={
    short:`<path d="M32 44 C30 20 70 20 68 44 C64 32 40 30 32 44Z" fill="${hair}"/>`,
    long:`<path d="M30 48 C27 18 73 18 70 48 L74 76 C66 72 64 62 64 52 C60 36 40 36 36 52 C36 62 34 72 26 76Z" fill="${hair}"/>`,
    bun:`<circle cx="50" cy="20" r="9" fill="${hair}"/><path d="M32 44 C30 22 70 22 68 44 C64 32 40 30 32 44Z" fill="${hair}"/>`,
    curly:`<g fill="${hair}"><circle cx="36" cy="34" r="9"/><circle cx="46" cy="27" r="10"/><circle cx="57" cy="27" r="10"/><circle cx="65" cy="35" r="9"/></g>`
  }[st];
  return `<svg viewBox="0 0 100 100"><defs>
    <linearGradient id="r${id}" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stop-color="#FFC531"/><stop offset=".5" stop-color="#E8247C"/><stop offset="1" stop-color="#6A3DF0"/></linearGradient>
    <clipPath id="k${id}"><circle cx="50" cy="50" r="43"/></clipPath></defs>
    <circle cx="50" cy="50" r="49" fill="url(#r${id})"/><circle cx="50" cy="50" r="45.5" fill="#fff"/>
    <g clip-path="url(#k${id})"><rect width="100" height="100" fill="${bg}"/>
      <path d="M16 100 C20 76 34 68 50 68 C66 68 80 76 84 100Z" fill="${shirt}"/>
      <rect x="44" y="56" width="12" height="14" rx="5" fill="${skin}"/>
      <ellipse cx="50" cy="45" rx="16" ry="18" fill="${skin}"/>${hs}</g></svg>`;
}
const av=(i,x,y,s,z)=>`<div class="av" style="left:${x-s/2}px;top:${y-s/2}px;width:${s}px;height:${s}px;${z?'z-index:'+z:''}">${avatarSVG(i)}</div>`;
const dots=(x,y,a,s,n=5)=>{let o='';for(let d=0;d<n;d++){const b=a+(d-(n-1)/2)*.24,r=s*.75+8+(d%2)*7;o+=`<circle cx="${x+r*Math.cos(b)}" cy="${y+r*Math.sin(b)}" r="${2.2+(d%3)}" fill="#fff" opacity=".75"/>`;}return o;};

/* ---------- Visuals: each draws inside region R={x,y,w,h} of a W×H scene ---------- */
const DS={short:'5L+',long:'5,00,000+',validTill:'31 December 2026'};
const V = {
  network(R,W,H,t,s){
    const n=s.n||8, cx=R.x+R.w/2, cy=R.y+R.h/2, rx=R.w*.38, ry=R.h*.38, sz=Math.min(R.w,R.h)*.2, cs=sz*1.5;
    let svg=`<svg width="${W}" height="${H}" style="position:absolute;inset:0;z-index:1">`, nodes='';
    for(let k=0;k<n;k++){const a=-Math.PI/2+k*2*Math.PI/n+.3,x=cx+rx*Math.cos(a),y=cy+ry*Math.sin(a);
      svg+=`<line x1="${cx}" y1="${cy}" x2="${x}" y2="${y}" stroke="#fff" stroke-opacity=".9" stroke-width="2.5" stroke-dasharray="2 6" stroke-linecap="round"/>`+dots(x,y,a,sz);
      nodes+=av(s.seed+k,x,y,sz,2);}
    return svg+'</svg>'+nodes+`<div style="position:absolute;z-index:3;left:${cx-cs/2}px;top:${cy-cs/2}px;width:${cs}px;height:${cs}px;border-radius:50%;background:#fff;display:grid;place-items:center;text-align:center;
      font:900 ${cs*.15}px/1.05 'Segoe UI Black','Inter',sans-serif;color:#1A1033;box-shadow:0 0 0 6px rgba(255,255,255,.35),0 0 0 14px rgba(255,255,255,.15),0 10px 30px rgba(26,16,51,.4)">YOUR<br>BRAND</div>`;
  },
  grid(R,W,H,t,s){
    const step=Math.min(R.w/3.2,R.h/3.4); let o='',k=0;
    for(let r=0;r*step*.86<R.h-step*.5;r++)for(let c=0;c<4;c++){
      const x=R.x+step*.55+c*step+(r%2)*step/2, y=R.y+step*.55+r*step*.86; if(x>R.x+R.w-step*.35)continue;
      o+=av(s.seed+k,x,y,step*((r+c)%3?.78:.95),1); k++;}
    return o;
  },
  growth(R,W,H,t,s){
    const n=5,bw=R.w/(n*1.6),base=R.y+R.h; let o=`<svg width="${W}" height="${H}" style="position:absolute;inset:0;z-index:1">`,pts=[];
    for(let k=0;k<n;k++){const h=R.h*(.18+.15*k),x=R.x+k*bw*1.6+bw*.3;
      o+=`<rect x="${x}" y="${base-h}" width="${bw}" height="${h}" rx="5" fill="${k>=n-2?t.accent:'#fff'}" opacity="${k>=n-2?1:.88}"/>`;pts.push(`${x+bw/2},${base-h-14}`);}
    o+=`<polyline points="${pts.join(' ')}" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`;
    const [lx,ly]=pts[n-1].split(',').map(Number);
    o+=`<path d="M${lx-12} ${ly+2} L${lx+4} ${ly-10} L${lx+2} ${ly+8}Z" fill="#fff"/></svg>`;
    if(s.compact) return o;
    return o+`<div style="position:absolute;z-index:2;left:${R.x}px;top:${R.y}px;color:#fff;font:900 ${R.w*.2}px/1 'Segoe UI Black','Inter',sans-serif;letter-spacing:-.03em;text-shadow:0 4px 14px rgba(26,16,51,.35)">${(s.S||DS).short}<div style="font:700 ${R.w*.06}px 'Segoe UI','Inter',sans-serif;letter-spacing:0;margin-top:4px">views target</div></div>`;
  },
  bignum(R,W,H,t,s){
    const fs=R.w*.17; let o=`<div style="position:absolute;z-index:2;left:${R.x}px;top:${R.y+R.h*.12}px;width:${R.w}px;text-align:center;color:#fff">
      <div style="font:900 ${fs}px/1 'Segoe UI Black','Inter',sans-serif;letter-spacing:-.03em;text-shadow:0 6px 20px rgba(26,16,51,.35)">${(s.S||DS).long}</div>
      <div style="font:800 ${fs*.32}px 'Segoe UI','Inter',sans-serif;letter-spacing:.12em;text-transform:uppercase;margin-top:6px">views target</div></div>`;
    const sz=R.w*.17, y=R.y+R.h*.72, x0=R.x+R.w/2-sz*2.2;
    for(let k=0;k<6;k++)o+=av(s.seed+k,x0+k*sz*.88,y,sz,3+k);
    return o;
  },
  phone(R,W,H,t,s){
    const ph=R.h*.92,pw=ph*.52,x=R.x+(R.w-pw)/2,y=R.y+(R.h-ph)/2, big=pw*.78;
    return `<div style="position:absolute;z-index:2;left:${x}px;top:${y}px;width:${pw}px;height:${ph}px;border-radius:${pw*.14}px;background:#111;padding:6px;box-shadow:0 18px 40px rgba(0,0,0,.45);transform:rotate(-5deg)">
      <div style="position:relative;width:100%;height:100%;border-radius:${pw*.11}px;overflow:hidden;background:${t.cards[s.seed%2]}">
        ${av(s.seed+3,(pw-12)/2,(ph-12)*.42,big)}
        <div style="position:absolute;left:8px;bottom:10px;color:#fff;font-size:${pw*.075}px;font-weight:700;text-shadow:0 1px 4px rgba(0,0,0,.5)">@yourbrand · Sponsored</div>
        <div style="position:absolute;right:8px;bottom:${ph*.18}px;color:#fff;font-size:${pw*.12}px;line-height:1.5;text-align:center;text-shadow:0 1px 4px rgba(0,0,0,.4)">♥<br>💬<br>➤</div>
      </div></div>
      <div class="pill" style="z-index:3;left:${x+pw*.55}px;top:${y+ph*.12}px;padding:6px 12px;font-size:${R.w*.07}px">▶ ${(s.S||DS).short} views</div>
      <div class="pill" style="z-index:3;left:${x-pw*.35}px;top:${y+ph*.62}px;padding:6px 12px;font-size:${R.w*.06}px;color:${t.hl}">♥ +likes</div>`;
  },
  versus(R,W,H,t,s){
    const lx=R.x+R.w*.22, rx=R.x+R.w*.7, cy=R.y+R.h*.48, big=R.w*.3, sm=R.w*.13;
    let o=`<svg width="${W}" height="${H}" style="position:absolute;inset:0;z-index:1">`;
    for(let k=0;k<5;k++){const a=k*1.25;o+=`<circle cx="${lx+big*.75*Math.cos(a)}" cy="${cy+big*.75*Math.sin(a)}" r="2.5" fill="#fff" opacity=".7"/>`;}
    for(let k=0;k<26;k++){const a=k*.9,r=R.w*.2+(k%4)*6;o+=`<circle cx="${rx+r*Math.cos(a)}" cy="${cy+r*Math.sin(a)}" r="${2+(k%3)}" fill="#fff" opacity=".75"/>`;}
    o+='</svg>'+av(s.seed,lx,cy,big,2);
    const ring=[[0,0],[-1,-1],[1,-1],[-1.4,.4],[1.4,.4],[-.6,1.2],[.6,1.2],[0,-1.7]];
    ring.forEach(([dx,dy],k)=>o+=av(s.seed+1+k,rx+dx*sm*.95,cy+dy*sm*.95,sm,2));
    const lab=(x,txt)=>`<div style="position:absolute;z-index:3;left:${x-R.w*.22}px;width:${R.w*.44}px;top:${R.y+R.h*.86}px;text-align:center;color:#fff;font:800 ${R.w*.052}px 'Segoe UI','Inter',sans-serif;text-transform:uppercase;letter-spacing:.05em">${txt}</div>`;
    return o+lab(lx,'1 big star')+lab(rx,'Many creators')+
      `<div style="position:absolute;z-index:3;left:${(lx+big/2+rx-sm*1.85)/2-16}px;top:${cy-16}px;width:32px;height:32px;border-radius:50%;background:${t.accent};color:${t.accentInk};display:grid;place-items:center;font:900 13px 'Segoe UI Black','Inter',sans-serif">VS</div>`;
  },
  camera(R,W,H,t,s){
    const u=Math.min(R.w,R.h)/100, ox=R.x+R.w/2-50*u, oy=R.y+R.h/2-50*u;
    const chip=s.compact?'':`<div class="chip" style="z-index:3;left:${R.x+R.w*.08}px;top:${R.y+R.h*.04}px;font-size:${R.w*.055}px"><i style="background:${t.hl}">🎬</i>Shoot · Edit · Deliver</div>`;
    return chip+`<svg width="${W}" height="${H}" style="position:absolute;inset:0;z-index:2"><g transform="translate(${ox} ${oy}) scale(${u})">
      <circle cx="62" cy="26" r="20" fill="none" stroke="#fff" stroke-width="5" opacity=".95"/><circle cx="62" cy="26" r="26" fill="#fff" opacity=".12"/>
      <rect x="22" y="42" width="48" height="32" rx="5" fill="#15102b"/><rect x="70" y="46" width="14" height="24" rx="3" fill="#2a2347"/>
      <circle cx="78" cy="58" r="9" fill="${t.accent}" stroke="#0a0a0a" stroke-width="3"/><rect x="28" y="34" width="24" height="8" rx="2" fill="#2a2347"/>
      <rect x="12" y="48" width="10" height="18" rx="2" fill="#2a2347"/><circle cx="34" cy="50" r="2" fill="#ff3d3d"/>
      <path d="M46 74 L30 100 M46 74 L46 100 M46 74 L62 100" stroke="#15102b" stroke-width="3.5" stroke-linecap="round"/></g></svg>`;
  },
  kpi(R,W,H,t,s){
    const rows=[['▶','Views',t.hl],['♥','Likes','#E8247C'],['✉','Leads','#2F9BFF'],['★','Customers','#12B5A5']], gap=R.h/4.2;
    let o=`<svg width="${W}" height="${H}" style="position:absolute;inset:0;z-index:1"><polyline points="${R.x},${R.y+R.h} ${R.x+R.w*.3},${R.y+R.h*.7} ${R.x+R.w*.55},${R.y+R.h*.78} ${R.x+R.w},${R.y+R.h*.15}" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="5" stroke-linecap="round"/></svg>`;
    rows.forEach(([ic,l,c],k)=>o+=`<div class="chip" style="z-index:3;left:${R.x+(k%2)*R.w*.18+R.w*.04}px;top:${R.y+k*gap+R.h*.03}px;font-size:${Math.max(13,R.w*.065)}px"><i style="background:${c}">${ic}</i>${l} <span style="color:#12a150">↑</span></div>`);
    return o;
  }
};

/* ---------- Shared bits ---------- */
const WM=(cls,size)=>`<span class="wm ${cls}" style="font-size:${size}px">Swagent<span class="pt">.</span></span>`;
const WMG=(t,size)=>`<span class="wm gt" style="font-size:${size}px;background-image:${t.grad}">Swagent<span class="pt" style="color:${t.hl};-webkit-text-fill-color:${t.hl}">.</span></span>`;
const head=t=>`<div class="post-head"><span class="pg" style="background:${t.grad}"><span class="wm">Swagent</span></span><div><div class="name">Swagent</div><div class="spons">Sponsored</div></div></div>`;
const SHAPES={
  chevron:['polygon(0 0,56% 0,30% 50%,56% 100%,0 100%)','polygon(56% 0,63% 0,37% 50%,63% 100%,56% 100%,30% 50%)'],
  slash:['polygon(0 0,62% 0,34% 100%,0 100%)','polygon(62% 0,68% 0,40% 100%,34% 100%)'],
  blob:['circle(62% at 0% 0%)','circle(70% at 0% 0%)']
};

/* ---------- Templates ---------- */
function offer(a,t){
  return `<div class="ad f-offer">
  <div class="top"><div class="hero scene" style="background:${t.bg}">
    <div class="kicker">${a.kicker}</div><div class="wmk">${WM('white',20)}</div>
    ${V[a.visual]({x:22,y:44,w:264,h:240},308,410,t,{seed:a.seed,S:a.S})}
    <div class="badge"><span style="color:${t.hl}">${a.badge}</span></div>
    <div class="note">${a.note}</div>
    <div class="acts"><svg width="24" height="22" viewBox="0 0 24 22"><path d="M12 20 2.5 11a5.5 5.5 0 0 1 9.5-6 5.5 5.5 0 0 1 9.5 6Z" fill="none" stroke="#333" stroke-width="2"/></svg>
      <svg width="22" height="22" viewBox="0 0 22 22"><circle cx="17" cy="4.5" r="3.5" fill="#333"/><circle cx="5" cy="11" r="3.5" fill="#333"/><circle cx="17" cy="17.5" r="3.5" fill="#333"/><path d="M17 4.5 5 11l12 6.5" stroke="#333" stroke-width="2" fill="none"/></svg></div>
  </div>
  <div><div class="title">${WMG(t,56)}</div><div class="by">Influencer marketing by<br>Swadesh Marketing Agency</div>
    <div class="link"><svg width="18" height="18" viewBox="0 0 24 24" style="flex:none;margin-top:2px"><path d="M10 14a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-1 1M14 10a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l1-1" stroke="#333" stroke-width="2.4" fill="none" stroke-linecap="round"/></svg>
    <span>https://www.${a.url.replace(/\//g,'/<wbr>')} ↗</span></div></div></div>
  <div class="bar" style="background:${t.soft}"><div class="ic" style="background:${t.grad}">%</div>
    <div class="txt">${a.offerLine.replace('<b>',`<b style="color:${t.hl}">`)}</div>
    <svg width="22" height="14" viewBox="0 0 22 14" style="flex:none;margin-top:8px"><path d="M2 2l9 9 9-9" stroke="#222" stroke-width="3" fill="none"/></svg></div>
  <div class="code"><span class="c">${a.code}</span><span class="b">${a.cta}</span></div></div>`;
}

function carousel(a,t){
  const sh=SHAPES[a.shape];
  const card=(c,k)=>`<div class="card"><div class="img scene" style="background:${t.cards[k]}">
      ${V[c.visual]({x:100,y:18,w:128,h:200},236,236,t,{seed:a.seed+k*4,n:6,compact:true,S:a.S})}
      <div class="shp" style="background:${t.wedge[k]};clip-path:${sh[0]}"></div>
      <div class="shp" style="background:${t.wedge[1-k]};opacity:.85;clip-path:${sh[1]};z-index:1"></div>
      <div class="lbl"><b>${c.title}</b><small>Offer valid till<br>${(a.S||DS).validTill}</small></div>
      <div class="mk">${WM('white',17)}</div></div>
    <div class="cap"><div><div class="u">${a.url.split('/')[0]}</div><div class="h">${c.cap}</div></div><span class="btn">${a.cta}</span></div></div>`;
  return `<div class="ad post f-carousel">${head(t)}
    <div class="post-body">${a.body}<br><br>${a.body2}</div>
    <div class="rail">${card(a.cards[0],0)}${card(a.cards[1],1)}</div>
    <div class="next"><svg width="14" height="22" viewBox="0 0 14 22"><path d="M2 2l9 9-9 9" stroke="#333" stroke-width="2.5" fill="none"/></svg></div></div>`;
}

function single(a,t){
  let inner;
  const tiers=(x,y)=>`<div class="tiers" style="left:${x}px;top:${y}px"><div class="tier" style="background:#1A1033">MICRO</div><div class="tier" style="background:#12B5A5">MID</div><div class="tier" style="background:#FFC531;color:#1A1033">MACRO</div></div>`;
  const stamp=(css)=>`<div class="stamp" style="${css};background:${t.accent};color:${t.accentInk}">${a.stamp}</div>`;
  if(a.layout==='split'){
    inner=`<div class="hs" style="left:20px;top:22px;width:${a.visual==='network'||a.visual==='versus'?200:340}px">${a.hookS}<b>${a.hookB}</b></div>
      <div style="position:absolute;left:20px;top:132px;z-index:4">${WM('white',30)}</div>
      <div class="mid" style="left:20px;top:180px;width:160px">${a.mid}</div>
      ${tiers(20,266)}${stamp('left:20px;bottom:22px')}
      ${V[a.visual]({x:186,y:a.visual==='network'||a.visual==='versus'?70:120,w:180,h:a.visual==='network'||a.visual==='versus'?290:240},380,380,t,{seed:a.seed,n:7,S:a.S})}`;
  } else {
    inner=`<div class="hs" style="left:0;right:0;top:20px;text-align:center">${a.hookS}<b style="font-size:27px">${a.hookB}</b></div>
      ${V[a.visual]({x:50,y:104,w:280,h:200},380,380,t,{seed:a.seed,n:8,S:a.S})}
      <div class="strip">${WM('white',22)}<span style="color:#fff;font-weight:700;font-size:12px;line-height:1.25;flex:1;min-width:0;text-align:center;margin:0 10px">${a.stripTxt}</span>${stamp('position:static')}</div>`;
  }
  return `<div class="ad post f-single">${head(t)}
    <div class="post-body">${a.body}</div>
    <div class="cw"><div class="cr scene" style="background:${t.bg}">${inner}</div></div>
    <div class="post-foot"><div style="min-width:0"><div class="url">${a.url}/</div><div class="hl">${a.footHl}</div><div class="sub">${a.footSub}</div></div><span class="btn">${a.cta}</span></div></div>`;
}

const TEMPLATES={offer,carousel,single};
const SIZES={offer:[680,680],carousel:[480,548],single:[480,626]};
function renderAd(a){return TEMPLATES[a.format](a,THEMES[a.theme]);}

window.Swagent={THEMES,VISUALS:Object.keys(V),TEMPLATES,SIZES,renderAd};
})();
