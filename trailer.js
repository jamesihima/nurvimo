/* Nurvimó code trailers: a timeline of scenes driven by one clock, so pause and replay are exact. */
(function(){
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const first=e=>e.name.split(' ')[0];
const DUR={kick:3.4,count:3.6,list:4.4,strike:4.4,chips:3.8,quote:4.2,reveal:4.6,end:5};
const ENTER=['flash','wipe','zoom','slide','wipe','zoom'];
const words=(t,base=0,step=.09)=>String(t).split(' ').map((w,i)=>`<span class="w" style="--d:${(base+i*step).toFixed(2)}s">${esc(w)}</span>`).join(' ');
const split=s=>{const [a,b]=String(s).split('|');return [a||'',b||''];};

function fallback(e){const ar=e.areas.slice(0,3).map(a=>a[1]);
 return [{t:'kick',a:e.role,b:e.tag+'.',c:'From someone who has done it.'},{t:'list',h:'ask '+first(e)+' about',i:ar},{t:'reveal'},{t:'end',l:'Book a session with '+first(e)+'.'}];}

function scene(s,e,k){const fn=first(e),ph=e.img?`img/${e.img}.jpg`:'';
 switch(s.t){
 case 'kick':return `<div class="tk-c dark"><p class="tk-br w0">[${esc(s.a)}]</p><h2 class="tk-big">${words(s.b,.25,.12)}</h2>${s.c?`<p class="tk-ser" style="--d:${(.5+s.b.split(' ').length*.12).toFixed(2)}s">${esc(s.c)}</p>`:''}</div>`;
 case 'count':return `<div class="tk-c paper"><p class="tk-br w0">[${esc(s.pre)}]</p><div class="tk-num" data-n="${s.n}" data-dec="${s.dec||0}" data-pre="${esc(s.prefix||'')}" data-suf="${esc(s.suffix||'')}">${esc(s.prefix||'')}0${esc(s.suffix||'')}</div><i class="tk-rule"></i><p class="tk-ser" style="--d:1.1s">${esc(s.post||'')}</p></div>`;
 case 'list':return `<div class="tk-c dark left"><p class="tk-br w0">[${esc(s.h)}]</p><div class="tk-pills">${s.i.map((x,j)=>`<p class="tk-pill${j<s.i.length-1?' dimmer':''}" style="--d:${(.45+j*.85).toFixed(2)}s"><b>0${j+1}</b><span>${esc(x)}</span></p>`).join('')}</div></div>`;
 case 'strike':{const [a,b]=split(s.no),[c,d]=split(s.yes);
  return `<div class="tk-c paper"><p class="tk-ser lead" style="--d:.2s">${esc(a)}</p><p class="tk-no" style="--d:.45s"><span>${esc(b)}</span><i></i></p><p class="tk-ser lead" style="--d:2s">${esc(c)}</p><p class="tk-yes" style="--d:2.25s">[${esc(d)}]</p></div>`;}
 case 'chips':return `<div class="tk-c dark"><p class="tk-ser top" style="--d:.15s">${esc(s.h)}</p><div class="tk-chips">${s.i.map((x,j)=>`<span style="--d:${(.45+j*.32).toFixed(2)}s">${esc(x)}</span>`).join('')}</div>${s.s?`<p class="tk-br" style="--d:${(.6+s.i.length*.32).toFixed(2)}s">${esc(s.s)}</p>`:''}</div>`;
 case 'quote':return `<div class="tk-c paper"><span class="tk-qm">“</span><p class="tk-quote">${words(s.q,.2,.07)}</p><p class="tk-br" style="--d:${(.6+s.q.split(' ').length*.07).toFixed(2)}s">${esc(e.name)}</p></div>`;
 case 'reveal':return `<div class="tk-c dark rv">${ph?`<div class="tk-ph"><img src="${ph}" alt=""></div>`:`<div class="tk-ph mono">${esc(e.name.split(' ').map(x=>x[0]).join('').slice(0,2))}</div>`}<div class="tk-rvt"><p class="tk-br w0">[meet your expert]</p><h2 class="tk-name" style="font-size:${Math.min(9,76/Math.max(...e.name.split(' ').map(x=>x.length))).toFixed(2)}cqw">${words(e.name.toUpperCase(),.35,.16)}</h2><p class="tk-ser" style="--d:1.2s">${esc(e.role)}</p><p class="tk-tag" style="--d:1.6s">${esc(e.tag)}</p></div></div>`;
 case 'end':return `<div class="tk-c dark end"><img class="tk-logo" src="img/logo.png" alt="Nurvimó"><h2 class="tk-endl">${words(s.l,.4,.1)}</h2><p class="tk-cta" style="--d:${(.9+s.l.split(' ').length*.1).toFixed(2)}s">Book a session with ${esc(fn)}</p><p class="tk-br" style="--d:${(1.3+s.l.split(' ').length*.1).toFixed(2)}s">Up to 20% off a bundle of 3+ sessions</p></div>`;
 }return '';}

/* sound: small synthesized hits, no files */
let ac=null,muted=false;
function sfx(kind){if(muted)return;try{ac=ac||new (window.AudioContext||window.webkitAudioContext)();if(ac.state==='suspended')ac.resume();const t=ac.currentTime,g=ac.createGain();g.connect(ac.destination);
 if(kind==='boom'){const o=ac.createOscillator();o.type='sine';o.frequency.setValueAtTime(95,t);o.frequency.exponentialRampToValueAtTime(38,t+.9);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.5,t+.02);g.gain.exponentialRampToValueAtTime(.0001,t+1.1);o.connect(g);o.start(t);o.stop(t+1.2);}
 else if(kind==='tick'){const o=ac.createOscillator();o.type='triangle';o.frequency.value=1600;g.gain.setValueAtTime(.05,t);g.gain.exponentialRampToValueAtTime(.0001,t+.05);o.connect(g);o.start(t);o.stop(t+.06);}
 else{const n=ac.sampleRate*.5,b=ac.createBuffer(1,n,ac.sampleRate),d=b.getChannelData(0);for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*(1-i/n);const src=ac.createBufferSource();src.buffer=b;const f=ac.createBiquadFilter();f.type='bandpass';f.Q.value=.8;f.frequency.setValueAtTime(300,t);f.frequency.exponentialRampToValueAtTime(3200,t+.35);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.18,t+.08);g.gain.exponentialRampToValueAtTime(.0001,t+.45);src.connect(f);f.connect(g);src.start(t);}
}catch(err){}}

let root,scenes=[],marks=[],total=0,raf=0,t0=0,el=0,paused=true,cur=-1,lastTick=0,onEnd=null;
function build(e,box){const list=(window.SCRIPTS&&window.SCRIPTS[e.id])||fallback(e);let at=0;marks=[];
 box.innerHTML=`<div class="tk">${list.map((s,k)=>{const d=DUR[s.t]||3.6;marks.push({at,d,t:s.t});at+=d;return `<section class="tk-s ${ENTER[k%ENTER.length]}" data-t="${s.t}">${scene(s,e,k)}</section>`;}).join('')}<div class="tk-leak"></div><div class="tk-grain"></div><div class="tk-bar"><i></i></div></div>`;
 total=at;root=box.querySelector('.tk');scenes=[...root.querySelectorAll('.tk-s')];cur=-1;}
const ease=x=>x>=1?1:1-Math.pow(2,-10*x);
function fmt(v,dec){return dec?v.toFixed(dec):Math.round(v).toLocaleString('en-US');}
function frame(){const t=paused?el:el+(performance.now()-t0)/1000;const k=Math.max(0,marks.findIndex((m,i)=>t>=m.at&&(i===marks.length-1||t<marks[i+1].at)));
 if(k!==cur){scenes.forEach((s,i)=>{s.classList.toggle('on',i===k);s.classList.toggle('past',i<k)});cur=k;const ty=marks[k].t;sfx(ty==='reveal'||ty==='end'?'boom':'whoosh');root.querySelector('.tk-leak').classList.remove('go');void root.offsetWidth;if(k%2===0||ty==='reveal')root.querySelector('.tk-leak').classList.add('go');}
 const local=t-marks[k].at;scenes[k].querySelectorAll('.tk-num').forEach(n=>{const v=ease(Math.max(0,local-.35)/1.6)*parseFloat(n.dataset.n);n.textContent=n.dataset.pre+fmt(v,+n.dataset.dec)+n.dataset.suf;if(local<2&&performance.now()-lastTick>70){lastTick=performance.now();sfx('tick')}});
 root.querySelector('.tk-bar i').style.width=Math.min(100,t/total*100)+'%';
 if(t>=total){el=total;paused=true;root.classList.add('paused');onEnd&&onEnd();return}
 if(!paused)raf=requestAnimationFrame(frame);}
window.NVT={
 open(e,box,cb){cancelAnimationFrame(raf);onEnd=cb;build(e,box);el=0;paused=false;root.classList.remove('paused');t0=performance.now();raf=requestAnimationFrame(frame);},
 toggle(){if(!root)return'';if(el>=total&&paused){el=0;cur=-1;scenes.forEach(s=>s.classList.remove('on','past'));root.classList.remove('paused');paused=false;t0=performance.now();raf=requestAnimationFrame(frame);return'Pause'}
  if(paused){paused=false;root.classList.remove('paused');t0=performance.now();raf=requestAnimationFrame(frame);return'Pause'}
  el+=(performance.now()-t0)/1000;paused=true;root.classList.add('paused');cancelAnimationFrame(raf);return'Play'},
 stop(){cancelAnimationFrame(raf);paused=true;if(root)root.classList.add('paused')},
 mute(){muted=!muted;return muted},
 seek(t){el=t;cur=-1;paused=true;scenes.forEach(s=>s.classList.remove('on','past'));if(root)root.classList.add('paused');frame();}
};
})();
