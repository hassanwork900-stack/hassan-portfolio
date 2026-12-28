'use strict';
const $=(q,r=document)=>r.querySelector(q),$$=(q,r=document)=>[...r.querySelectorAll(q)],root=document.documentElement;
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,hover=matchMedia('(hover:hover)').matches;
const el=(t,c='',h='')=>{const n=document.createElement(t);if(c)n.className=c;n.innerHTML=h;return n};
gsap.registerPlugin(ScrollTrigger);gsap.ticker.lagSmoothing(0);
let lang=root.lang==='ar'?'ar':'en';const texts=[];const say=(n,p)=>{texts.push([n,p]);n.textContent=p[lang];return n};
$$('[data-ar]').forEach(n=>texts.push([n,{en:n.textContent,ar:n.dataset.ar}]));
const near=(n,fn,o)=>new IntersectionObserver(es=>es.forEach(e=>fn(e.isIntersecting)),o).observe(n);
const ratio=p=>p.pics?.8:.5625,ig=p=>p.ig?'https://www.instagram.com/p/'+p.ig+'/':'';

/* ---- carousel ---- */
function carousel(p,big){
 const f=el('div','frame'),n=p.pics.length;f.style.setProperty('--r',.8);
 f.append(el('div','swiper',`<div class="swiper-wrapper">${p.pics.map(s=>`<div class="swiper-slide"><img src="${s}" alt="${p.en}" ${big?'':'loading="lazy"'} draggable="false"></div>`).join('')}</div>`));f.dir='ltr';
 if(n<2)return{f};
 f.append(el('button','arr p swiper-button-disabled'),el('button','arr n'),el('div','bars','<i></i>'.repeat(n)));$('.p',f).ariaLabel='Previous slide';$('.n',f).ariaLabel='Next slide';$$('.arr',f).forEach(b=>b.type='button');
 let sw;const paint=()=>{$$('.bars i',f).forEach((b,i)=>b.classList.toggle('on',i<=sw.activeIndex));f.dispatchEvent(new CustomEvent('at',{detail:sw.activeIndex}))};
 const make=(at=0)=>{if(sw)return sw;sw=new Swiper($('.swiper',f),{initialSlide:at,speed:calm?0:650,keyboard:big?{enabled:true}:false,touchReleaseOnEdges:true,effect:'creative',creativeEffect:{prev:{translate:['-28%',0,-1],opacity:.35},next:{translate:['100%',0,0]}},navigation:{prevEl:$('.p',f),nextEl:$('.n',f)},on:{init:s=>{sw=s;paint()},slideChange:s=>{sw=s;paint()}}});return sw};
 return{f,make,get sw(){return sw}}}

/* ---- one piece of work ---- */
function item(p,i=0){
 const n=el('article','item'),cap=el('div','cap');n.style.setProperty('--r',ratio(p));cap.append(say(el('strong'),p));let f;
 if(p.pics){const c=carousel(p);f=c.f;const count=el('span');if(p.pics.length>1){cap.append(count);count.textContent='1/'+p.pics.length;f.addEventListener('at',e=>count.textContent=e.detail+1+'/'+p.pics.length);
   let t,used=false;const stop=()=>{used=true;clearInterval(t)};f.addEventListener('pointerdown',stop);
   near(n,v=>{clearInterval(t);if(!v)return;const s=c.make();if(!used&&!calm)t=setInterval(()=>{if(n.matches(':hover')||document.hidden||$('#big').open)return;s.activeIndex===s.slides.length-1?s.slideTo(0):s.slideNext()},3200+i*650)},{threshold:.4})}
  $$('.swiper-slide',f).forEach((s,k)=>s.onclick=()=>show(p,k,f));
 }else{f=el('div','frame');const b=el(p.video?'button':'a','play',`<img src="${p.video?`video/${p.video}.jpg`:p.cover}" alt="${p.en}" loading="lazy">`);f.append(b,el('span','tag'));
  if(p.video){b.type='button';b.onclick=()=>show(p,0,f);say($('.tag',f),{en:'Play with sound',ar:'شغّل بالصوت'});let v;near(n,on=>{if(calm)return;if(on&&!v){v=el('video');v.muted=v.loop=v.playsInline=true;v.src=`video/${p.video}.mp4`;b.append(v)}if(v)on?v.play().catch(()=>{}):v.pause()},{threshold:.35})}
  else{b.href=ig(p);b.target='_blank';b.rel='noopener';say($('.tag',f),{en:'Watch on Instagram',ar:'شوفه على إنستجرام'})}
  $('.tag',f).style.pointerEvents='none'}
 n.append(f,cap);return n}

/* ---- full-screen view grows out of the post ---- */
const D=$('#big');function show(p,k,from){
 $('#bigName').textContent=p[lang];const l=$('#bigLink');l.hidden=!p.ig;l.href=ig(p)||'#';let f,c;
 if(p.pics){c=carousel(p,true);f=c.f}else{f=el('div','frame');f.style.setProperty('--r',.5625);const v=el('video');v.controls=v.playsInline=true;v.poster=`video/${p.video}.jpg`;v.src=`video/${p.video}.mp4`;f.append(v);v.play().catch(()=>{})}
 $('#bigStage').replaceChildren(f);D.showModal();if(c&&c.make)c.make(k);
 if(!calm){const a=from.getBoundingClientRect(),b=f.getBoundingClientRect();gsap.from(f,{x:a.left+a.width/2-b.left-b.width/2,y:a.top+a.height/2-b.top-b.height/2,scale:a.height/b.height,duration:.65,ease:'power4.out',clearProps:'transform'});gsap.from(D,{backgroundColor:'rgba(0,0,0,0)',duration:.4})}}
$('#bigX').onclick=()=>D.close();D.onclose=()=>{const v=$('video',D);if(v)v.pause();$('#bigStage').replaceChildren()};$('#bigStage').onclick=e=>{if(e.target.id==='bigStage')D.close()};

/* ---- the electric button from the AIESEC marketing website, in yellow ---- */
function arc(c,x1,y1,x2,y2,d){if(d<1.5){c.lineTo(x2,y2);return}const mx=(x1+x2)/2+(Math.random()-.5)*d,my=(y1+y2)/2+(Math.random()-.5)*d;arc(c,x1,y1,mx,my,d/2);arc(c,mx,my,x2,y2,d/2)}
function sparks(btn,area){if(calm)return;const P=46,cv=$('canvas',btn),c=cv.getContext('2d');let on=false,last=0;
 function draw(t){if(!on)return;requestAnimationFrame(draw);if(t-last<70)return;last=t;const w=btn.offsetWidth,h=btn.offsetHeight,W=w+P*2,H=h+P*2,dp=devicePixelRatio||1;if(cv.width!==Math.round(W*dp)){cv.width=Math.round(W*dp);cv.height=Math.round(H*dp)}c.setTransform(dp,0,0,dp,0,0);c.clearRect(0,0,W,H);
  for(let n=area.matches(':hover')?9:3+(Math.random()*3|0);n--;){const k=Math.random()*(w+h)*2;let x,y;if(k<w){x=P+k;y=P}else if(k<w+h){x=P+w;y=P+k-w}else if(k<w*2+h){x=P+k-w-h;y=P+h}else{x=P;y=P+k-w*2-h}
   const a=Math.atan2((y-H/2)*w/h,x-W/2)+(Math.random()-.5)*1.2,L=16+Math.random()*24;c.beginPath();c.moveTo(x,y);arc(c,x,y,x+Math.cos(a)*L,y+Math.sin(a)*L,20);c.lineCap=c.lineJoin='round';c.shadowColor='#ffb700';c.shadowBlur=12;c.strokeStyle='#ffc400';c.lineWidth=3.2;c.stroke();c.shadowBlur=0;c.strokeStyle='#fff3a6';c.lineWidth=1.1;c.stroke()}}
 near(area,v=>{const was=on;on=v;if(v&&!was)requestAnimationFrame(draw)})}

/* ---- build each brand ---- */
function build(id){const w=$(`#${id} .work`);let cells;
 WORK[id].forEach(g=>{
  if(!g.en&&g.posts.length===1){if(!cells||!cells.isConnected||w.lastChild!==cells){cells=el('div','cells');w.append(cells)}const c=el('section','cell');c.style.cssText=`--bg:${g.bg};--fg:${g.fg}`;c.append(item(g.posts[0],cells.children.length%2));cells.append(c);return}
  const b=el('section','band'+(g.solo?' solo':'')+(g.en?'':' joined'));b.style.cssText=`--bg:${g.bg};--fg:${g.fg}`;if(g.en)b.append(say(el('h2'),g));
  const r=el('div',g.reels?'reelrow':'row'+(g.posts.length===1?' one':''));r.style.setProperty('--sum',g.posts.reduce((s,p)=>s+ratio(p),0));g.posts.forEach((p,i)=>r.append(item(p,i)));b.append(r);w.append(b);
  if(g.reels){const set=n=>$$('.item',r).forEach(x=>x.classList.toggle('open',x===n));set(r.firstChild);if(hover)$$('.item',r).forEach(x=>x.onpointerenter=()=>set(x))}});
 const N={egypt:'<img src="logo/aiesec-white.png" alt="AIESEC in Egypt">',b2b:'<svg role="img" aria-label="B2B Egypt"><use href="#s-b2b"/></svg>',eye:'<svg role="img" aria-label="The Third Eye"><use href="#s-eye"/></svg>'};
 Object.keys(N).filter(k=>k!==id).forEach(k=>{const a=el('a','n-'+k,N[k]);a.href='#'+k;a.dataset.go=k;$(`#${id} .next`).append(a)});
 const s=el('a','n-sites','<span class="zap"><canvas aria-hidden="true"></canvas><svg class="bolt" viewBox="0 0 14 18" aria-hidden="true"><path d="M8 0 0 10h5l-1 8 8-11H7z"/></svg><strong></strong></span>');s.href='#sites';s.dataset.go='sites';say($('strong',s),{en:'Websites',ar:'المواقع'});sparks($('.zap',s),s);$(`#${id} .next`).append(s)}
['egypt','b2b','eye'].forEach(build);

/* hub: real posts drifting behind each logo */
$$('[data-cols]').forEach(r=>{const all=WORK[r.dataset.cols].flatMap(g=>g.posts).map(p=>p.pics?p.pics[0]:p.cover||`video/${p.video}.jpg`);for(let c=0;c<3;c++){let a=all.filter((_,i)=>i%3===c);while(a.length<4)a=a.concat(a);r.append(el('div','',[...a,...a].map(s=>`<img src="${s}" alt="">`).join('')))}});
$$('.win').forEach((w,j)=>{for(let i=0;i<+w.dataset.n;i++)w.append(el('span','',`<img src="img/sites/${w.dataset.shots}${i}.jpg" alt="" loading="lazy">`).firstChild);const m=$$('img',w);let k=0;if(!calm)setInterval(()=>{if(w.closest('[hidden]')||document.hidden)return;const o=m[k];k=(k+1)%m.length;w.closest('.mkt')?.classList.toggle('night',k>2);m.forEach(x=>x.style.zIndex=x===m[k]?2:x===o?1:0);gsap.fromTo(m[k],{yPercent:100},{yPercent:0,duration:.9,ease:'power3.inOut'})},2600+j*500);m[0].style.zIndex=1});
$$('[data-film]').forEach(d=>{const n=+d.dataset.film,p=n===1?{en:'Many stories, one AIESEC',ar:'حكايات كتير، أيزيك واحدة',video:1}:{en:'The Third Eye Trees',ar:'شجر The Third Eye',video:6},b=el('button','play',`<img src="video/${n}.jpg" alt="" loading="lazy">`);b.type='button';b.ariaLabel=p.en+', play with sound';b.onclick=()=>show(p,0,d);d.append(b);let v;near(d,on=>{if(calm)return;if(on&&!v){v=el('video');v.muted=v.loop=v.playsInline=true;v.src=`video/${n}.mp4`;b.append(v)}if(v)on?v.play().catch(()=>{}):v.pause()},{threshold:.3})});
const cols=['#fff','#ffc845','#f48924','#30c39e','#f85a40','#0b2545'];[96,60,82,52,90,68,56,86].forEach((h,i)=>{const n=el('i'),t=17+(100-h)/7;n.style.cssText=`--h:${h}%;--k:${cols[i%6]};--t:${t}s;--d:${-t*i/8}s;--n:${i}`;$('.walkers').append(n)});

/* ---- each brand moves its own way ---- */
let ctx;function motion(id){ctx&&ctx.revert();ctx=null;gsap.set(document.body,{backgroundColor:{hub:'#050705',egypt:'#037ef3',b2b:'#8a0508',eye:'#050705'}[id]});if(calm)return;
 const v=$('#'+id);ctx=gsap.context(()=>{
  const on=t=>({scrollTrigger:{trigger:t,start:'top 82%',once:true}});
  if(id==='b2b'){gsap.fromTo('.draw path',{strokeDasharray:1,strokeDashoffset:1,fillOpacity:0},{strokeDashoffset:0,duration:1.7,ease:'power2.inOut'});gsap.to('.draw path',{fillOpacity:1,duration:.5,delay:1.3});
   $$('.band',v).forEach(b=>{if($('h2',b))gsap.from($('h2',b),{yPercent:60,skewY:4,opacity:0,duration:.7,ease:'power4.out',...on(b)});gsap.from($$('.item',b),{scale:1.35,rotate:i=>i%2?5:-6,opacity:0,duration:.5,ease:'power4.in',stagger:.14,...on($('.row',b))})})}
  if(id==='hub')$$('.site',v).forEach(s=>{gsap.from($('.browser',s),{rotateX:38,y:120,ease:'none',scrollTrigger:{trigger:s,start:'top 95%',end:'top 15%',scrub:.6}});gsap.from($('.film',s),{yPercent:70,rotate:s.classList.contains('grove')?-14:14,ease:'none',scrollTrigger:{trigger:s,start:'top 70%',end:'top 0%',scrub:.6}})});
  if(id==='egypt')$$('.cell',v).forEach((c,i)=>gsap.from($('.item',c),{xPercent:innerWidth>820?(i%2?70:-70):0,y:innerWidth>820?0:70,opacity:0,duration:.8,ease:'power3.out',scrollTrigger:{trigger:c,start:'top 80%',once:true}}));
  if(id==='eye'){gsap.from($('.hlogo',v),{scaleY:.04,duration:.8,ease:'back.out(1.6)'});$$('.frame',v).forEach((f,i)=>gsap.fromTo(f,{clipPath:'ellipse(75% 0% at 50% 50%)'},{clipPath:'ellipse(75% 75% at 50% 50%)',duration:.9,delay:(i>1?(i-2)*.1:0),ease:'power3.inOut',clearProps:'clipPath',...on(f)}))}
 },v)}

/* ---- moving between them ---- */
const TINT={hub:'#050705',egypt:'#037ef3',b2b:'#8a0508',eye:'#050705'};let now='hub',busy=false,from=null;
function swap(id,sites){$$('.view').forEach(v=>v.hidden=v.id!==id);now=id;$$('.tabs a').forEach(a=>a.dataset.go===id?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));motion(id);if(sites)$('#sites').scrollIntoView({behavior:'instant'});else scrollTo({top:0,behavior:'instant'});ScrollTrigger.refresh()}
function go(to,door){const sites=to==='sites',id=sites||!$('#'+to+'.view')?'hub':to;if(busy)return;if(id===now&&!sites){scrollTo({top:0,behavior:calm?'auto':'smooth'});return}
 if(calm||(id===now&&sites)){id===now?$('#sites').scrollIntoView({behavior:calm?'auto':'smooth'}):swap(id,sites);return}
 busy=true;const w=$('#wipe'),b=door&&door.getBoundingClientRect();w.style.background=sites?'#fff':TINT[id];w.style.color=id==='eye'?'#b6de0a':'#fff';
 w.innerHTML=id==='egypt'?'<img src="logo/aiesec-white.png" alt="">':id==='b2b'?'<svg><use href="#s-b2b"/></svg>':id==='eye'?'<svg><use href="#s-eye"/></svg>':'';
 const a=b?`inset(${Math.max(0,b.top)}px ${innerWidth-b.right}px ${Math.max(0,innerHeight-b.bottom)}px ${Math.max(0,b.left)}px)`:'inset(100% 0px 0px 0px)';
 const t=gsap.timeline({onComplete(){w.style.visibility='hidden';busy=false}});t.set(w,{visibility:'visible',clipPath:a}).to(w,{clipPath:'inset(0px 0px 0px 0px)',duration:.7,ease:'power4.inOut'});if(w.firstChild)t.from(w.firstChild,{scale:.6,duration:.7,ease:'power4.inOut'},0);t.add(()=>swap(id,sites)).to(w,{clipPath:'inset(0px 0px 100% 0px)',duration:.65,ease:'power4.inOut'},'+=.12')}
document.addEventListener('click',e=>{const a=e.target.closest('[data-go]');if(!a||e.ctrlKey||e.metaKey)return;e.preventDefault();from=a.closest('.door')||a.closest('.next')&&a;if(location.hash==='#'+a.dataset.go)go(a.dataset.go,from);else location.hash=a.dataset.go});
addEventListener('hashchange',()=>{const d=from;from=null;go(location.hash.slice(1)||'hub',d)});near($('.walkers'),v=>$('.walkers').classList.toggle('off',!v));

/* the pupil follows the cursor */
if(hover)addEventListener('pointermove',e=>$$('.eyeball').forEach(n=>{const b=n.getBoundingClientRect();if(!b.width)return;const x=e.clientX-b.left-b.width*.39,y=e.clientY-b.top-b.height*.578,m=Math.hypot(x,y)||1,k=Math.min(1,m/260);n.style.setProperty('--ex',x/m*k*b.width*.1+'px');n.style.setProperty('--ey',y/m*k*b.height*.02+'px')}),{passive:true});
function setLang(l){lang=l;root.lang=l;root.dir=l==='ar'?'rtl':'ltr';texts.forEach(([n,p])=>n.textContent=p[l]);$('#lang').textContent=l==='ar'?'EN':'ع';$('#lang').ariaLabel=l==='ar'?'Switch to English':'التبديل للعربية';try{localStorage.setItem('mh-lang',l)}catch(e){}ScrollTrigger.refresh()}
$('#lang').onclick=()=>setLang(lang==='ar'?'en':'ar');setLang(lang);
const first=location.hash.slice(1);swap(['egypt','b2b','eye'].includes(first)?first:'hub',first==='sites');
