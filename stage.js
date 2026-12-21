/* Nurvimó hero stage: a louvred portrait that turns blade by blade to the next expert,
   circled by an orbit of every other expert, with their expertise written beside it. */
(function(){
const css=`
.hstage{position:absolute;inset:0 0 0 44%;z-index:0;perspective:1600px;pointer-events:none}
.st-orbit{position:absolute;left:50%;top:50%;width:0;height:0}
.st-av{position:absolute;left:0;top:0;width:66px;height:66px;margin:-33px 0 0 -33px;border-radius:50%;overflow:hidden;background:var(--card);box-shadow:0 10px 30px rgba(0,0,0,.45);will-change:transform,opacity;outline:2px solid transparent;outline-offset:3px;transition:outline-color .6s}
.st-av img{width:100%;height:100%;object-fit:cover}
.st-av.on{outline-color:var(--sky)}
.st-ring{position:absolute;left:50%;top:50%;border:1px solid rgba(142,195,255,.16);border-radius:50%;transform:translate(-50%,-50%);pointer-events:none}
.st-card{position:absolute;left:50%;top:50%;width:min(320px,30vw);aspect-ratio:4/5;transform:translate(-50%,-56%) rotateY(-14deg) rotateX(4deg);transform-style:preserve-3d;display:flex;gap:3px;pointer-events:auto;cursor:pointer;text-decoration:none;transition:transform .9s cubic-bezier(.16,1,.3,1)}
.st-card:hover{transform:translate(-50%,-57%) rotateY(-6deg) rotateX(2deg)}
.st-blade{position:relative;flex:1;height:100%;transform-style:preserve-3d;transition:transform 1.15s cubic-bezier(.7,0,.25,1)}
.st-f{position:absolute;inset:0;overflow:hidden;backface-visibility:hidden;-webkit-backface-visibility:hidden;background:var(--card)}
.st-f.b{transform:rotateY(180deg)}
.st-f img{position:absolute;top:0;height:100%;max-width:none;object-fit:cover}
.st-f::after{content:"";position:absolute;inset:0;background:linear-gradient(90deg,rgba(255,255,255,.07),transparent 40%,rgba(0,0,0,.18));pointer-events:none}
.st-blade:first-child .st-f{border-radius:18px 0 0 18px}.st-blade:last-child .st-f{border-radius:0 18px 18px 0}
.st-glow{position:absolute;left:50%;top:50%;width:min(520px,48vw);aspect-ratio:1;transform:translate(-50%,-55%);border-radius:50%;background:radial-gradient(closest-side,rgba(30,107,224,.42),rgba(30,107,224,.12) 55%,transparent);filter:blur(10px);animation:stBreath 6s ease-in-out infinite}
@keyframes stBreath{50%{transform:translate(-50%,-55%) scale(1.08);opacity:.8}}
.st-cap{position:absolute;z-index:8;left:50%;top:50%;width:min(300px,28vw);transform:translate(calc(min(320px,30vw) / 2 - min(120px,11vw)),min(190px,18vw));pointer-events:auto}
.st-cap .st-in{position:absolute;left:0;bottom:0;width:100%;padding:18px 20px;border-radius:18px;background:rgba(8,26,48,.72);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);border:1px solid rgba(142,195,255,.18);box-shadow:0 20px 50px rgba(0,0,0,.4)}
.st-cap .st-k{font:600 11.5px Inter,sans-serif;letter-spacing:.12em;text-transform:uppercase;color:var(--sky);margin:0 0 8px;display:flex;align-items:center;gap:8px}
.st-cap .st-k i{display:block;width:22px;height:2px;background:var(--sky);transform-origin:left;animation:stBar 4.6s linear both}
@keyframes stBar{from{transform:scaleX(0)}}
.st-cap h3{font:700 22px/1.15 Poppins,sans-serif;margin:0 0 4px;color:#fff}
.st-cap .st-r{color:#C9D6E8;font-size:13.5px;line-height:1.4;margin:0 0 12px}
.st-cap .st-t{font:500 15px/1.4 'Playfair Display',Georgia,serif;font-style:italic;color:#fff;margin:0 0 12px}
.st-cap .st-ch{display:flex;flex-wrap:wrap;gap:6px}
.st-cap .st-ch span{font-size:12px;padding:4px 10px;border-radius:999px;background:rgba(142,195,255,.12);color:#DCEBFF}
.st-cap .st-x{opacity:0;transform:translateY(14px);filter:blur(6px);transition:opacity .6s cubic-bezier(.16,1,.3,1),transform .7s cubic-bezier(.16,1,.3,1),filter .6s}
.st-cap .st-in.show .st-x{opacity:1;transform:none;filter:none}
.st-cap .st-in.out{opacity:0;transform:translateY(-10px);transition:opacity .45s,transform .45s}
@media(max-width:1100px){.hstage{inset:0 0 0 36%}}
@media(max-width:760px){.hstage{inset:0 0 auto 0;height:400px}.hero .hcopy{padding-top:390px}.st-card{width:190px;transform:translate(-62%,-54%) rotateY(-12deg) rotateX(3deg)}.st-av{width:46px;height:46px;margin:-23px 0 0 -23px}.st-glow{width:340px}.st-cap{width:200px;transform:translate(-4px,70px)}.st-cap .st-in{padding:12px 14px}.st-cap h3{font-size:16px}.st-cap .st-r{font-size:12px;margin-bottom:6px}.st-cap .st-t{font-size:12.5px;margin-bottom:0}.st-cap .st-ch{display:none}}
@media(prefers-reduced-motion:reduce){.st-blade{transition:none}.st-glow{animation:none}}
`;
const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const N=7;let run=0;

window.stageMarkup=function(){return `<div class="hstage" id="stage"><div class="st-glow"></div><div class="st-orbit" id="st-orbit"></div><a class="st-card" id="st-card" href="#experts" aria-label="Featured expert">${Array.from({length:N},(_,i)=>`<div class="st-blade"><div class="st-f a"><img alt=""></div><div class="st-f b"><img alt=""></div></div>`).join('')}</a><div class="st-cap" id="st-cap"></div></div>`};

window.initStage=function(list){
 const stage=document.getElementById('stage');if(!stage)return;
 const my=++run;
 const ex=list.filter(e=>e.img);if(!ex.length)return;
 const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
 const card=document.getElementById('st-card'),cap=document.getElementById('st-cap'),orb=document.getElementById('st-orbit');
 const blades=[...card.querySelectorAll('.st-blade')];
 const ang=blades.map(()=>0);
 // size every blade's image to the whole card so the blades read as one portrait
 const fit=()=>{const w=card.getBoundingClientRect().width/ (1) ;const bw=(card.offsetWidth-(N-1)*3)/N;blades.forEach((b,i)=>b.querySelectorAll('img').forEach(im=>{im.style.width=card.offsetWidth+'px';im.style.left=-(i*(bw+3))+'px'}))};
 const setFace=(face,e)=>blades.forEach(b=>{b.querySelector('.st-f.'+face+' img').src='img/'+e.img+'.jpg'});
 // orbit of every expert
 orb.innerHTML=ex.map(e=>`<div class="st-av" data-id="${e.id}"><img src="img/${e.img}.jpg" alt=""></div>`).join('');
 const avs=[...orb.children];
 const caption=(e)=>{const areas=[...new Set(e.areas.map(a=>a[1]))].slice(0,3);
  const old=cap.querySelector('.st-in');if(old){old.classList.add('out');setTimeout(()=>old.remove(),460)}
  const el=document.createElement('div');el.className='st-in';
  el.innerHTML=`<p class="st-k st-x"><i></i>Featured expert</p><h3 class="st-x" style="transition-delay:.08s">${esc(e.name)}</h3><p class="st-r st-x" style="transition-delay:.16s">${esc(e.role)}${e.loc?' · '+esc(e.loc):''}</p><p class="st-t st-x" style="transition-delay:.26s">${esc(e.tag)}</p><div class="st-ch st-x" style="transition-delay:.36s">${areas.map(a=>`<span>${esc(a)}</span>`).join('')}</div>`;
  cap.appendChild(el);requestAnimationFrame(()=>requestAnimationFrame(()=>el.classList.add('show')));
  card.href='#expert-'+e.id;card.setAttribute('aria-label','See '+e.name+"'s profile");
  avs.forEach(a=>a.classList.toggle('on',a.dataset.id===e.id))};
 let k=0;fit();setFace('a',ex[0]);caption(ex[0]);
 const next=()=>{if(my!==run||!document.body.contains(stage))return false;
  k=(k+1)%ex.length;const e=ex[k];
  blades.forEach((b,i)=>{const showingFront=(Math.round(ang[i]/180)%2)===0;b.querySelector('.st-f.'+(showingFront?'b':'a')+' img').src='img/'+e.img+'.jpg';ang[i]+=180;b.style.transitionDelay=(reduce?0:i*70)+'ms';b.style.transform=`rotateY(${-ang[i]}deg)`});
  setTimeout(()=>caption(e),reduce?0:420);return true};
 const timer=setInterval(()=>{if(!next())clearInterval(timer)},4600);
 // preload portraits so each turn lands on a loaded image
 ex.forEach(e=>{const i=new Image();i.src='img/'+e.img+'.jpg'});
 // orbit motion
 let t0=performance.now(),mx=0,my2=0;
 stage.parentElement.addEventListener('pointermove',ev=>{const r=stage.getBoundingClientRect();mx=(ev.clientX-r.left)/r.width-.5;my2=(ev.clientY-r.top)/r.height-.5});
 const loop=now=>{if(my!==run||!document.body.contains(stage))return;
  const w=stage.offsetWidth,h=stage.offsetHeight,mob=innerWidth<=760;
  const rx=Math.min(w*.46,mob?170:330),ry=rx*(mob?.42:.36),t=reduce?0:(now-t0)/1000;
  avs.forEach((a,i)=>{const th=t*.11+i/avs.length*Math.PI*2,s=Math.sin(th),c=Math.cos(th);
   const x=c*rx+mx*24*(s+1.2),y=s*ry+ry*.5+my2*14*(s+1.2),sc=.62+.38*(s+1)/2;
   a.style.transform=`translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,0) scale(${sc.toFixed(3)})`;
   a.style.opacity=(.35+.65*(s+1)/2).toFixed(2);a.style.zIndex=s>0?6:1;a.style.filter=s<-.3?`blur(${(-s-.3)*2.4}px)`:''});
  card.style.zIndex=4;
  requestAnimationFrame(loop)};
 requestAnimationFrame(loop);
 addEventListener('resize',fit);
};
})();
