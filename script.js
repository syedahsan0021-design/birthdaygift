(()=>{const rm=matchMedia('(prefers-reduced-motion:reduce)').matches,mob=innerWidth<768,$=s=>document.querySelector(s);
gsap.registerPlugin(ScrollTrigger);
const c=$('#bg'),x=c.getContext('2d');let W,H;const rs=()=>{W=c.width=innerWidth;H=c.height=innerHeight};rs();addEventListener('resize',rs);
const P=Array.from({length:rm?0:mob?14:34},()=>({x:Math.random()*W,y:Math.random()*H,r:4+Math.random()*7,s:.3+Math.random(),a:Math.random()*6,h:Math.random()>.5?340:285}));
(function d(){x.clearRect(0,0,W,H);P.forEach(p=>{p.y+=p.s;p.a+=.02;p.x+=Math.sin(p.a)*.6;if(p.y>H+10){p.y=-10;p.x=Math.random()*W}x.save();x.translate(p.x,p.y);x.rotate(p.a);x.fillStyle=`hsla(${p.h},85%,75%,.55)`;x.shadowColor='#ff6b9d';x.shadowBlur=10;x.beginPath();x.ellipse(0,0,p.r,p.r/2,0,0,7);x.fill();x.restore()});requestAnimationFrame(d)})();
const g=$('#glow');addEventListener('pointermove',e=>g.style.transform=`translate(${e.clientX-150}px,${e.clientY-150}px)`);
if(window.Lenis&&!rm){const l=new Lenis();l.on('scroll',ScrollTrigger.update);gsap.ticker.add(t=>l.raf(t*1000));gsap.ticker.lagSmoothing(0)}
document.querySelectorAll('.mag').forEach(b=>{b.addEventListener('pointermove',e=>{const r=b.getBoundingClientRect();gsap.to(b,{x:(e.clientX-r.left-r.width/2)*.25,y:(e.clientY-r.top-r.height/2)*.25,duration:.3})});b.addEventListener('pointerleave',()=>gsap.to(b,{x:0,y:0,duration:.5}))});
document.querySelectorAll('.rv').forEach(el=>gsap.from(el,{y:50,opacity:0,duration:1,scrollTrigger:{trigger:el,start:'top 88%'}}));
const au=$('#aud'),mb=$('#mus');mb.onclick=()=>{if(au.paused){au.play().catch(()=>{});mb.classList.add('on')}else{au.pause();mb.classList.remove('on')}};
const ld=$('#loader');if(ld){gsap.to('.bar i',{width:'100%',duration:2,ease:'power1.inOut',onComplete:()=>{$('#enter').hidden=false}});
const h=$('#ht');h.innerHTML=[...h.textContent].map(ch=>`<span style="display:inline-block">${ch==' '?'&nbsp;':ch}</span>`).join('');
$('#enter').onclick=()=>{au.play().then(()=>mb.classList.add('on')).catch(()=>{});gsap.to(ld,{opacity:0,duration:1,onComplete:()=>ld.remove()});gsap.from('#ht span',{y:60,opacity:0,stagger:.03,duration:.9,delay:.4})}}
const env=$('#env');if(env){const t=()=>env.classList.toggle('open');env.onclick=t;env.onkeydown=e=>{if(e.key==='Enter')t()}}
document.querySelectorAll('.flip').forEach(f=>f.onclick=()=>f.classList.toggle('on'));
const cs=$('#count');if(cs){const st=new Date(cs.dataset.d),box=(v,l)=>`<div><b>${v}</b><span>${l}</span></div>`,z=n=>String(n).padStart(2,'0');
const row=s=>box(Math.floor(s/86400),'days')+box(z(Math.floor(s%86400/3600)),'hours')+box(z(Math.floor(s%3600/60)),'minutes')+box(z(s%60),'seconds');
const tick=()=>{const n=new Date;$('#tog').innerHTML=row(Math.floor((n-st)/1e3));let nx=new Date(n.getFullYear(),st.getMonth(),st.getDate(),st.getHours(),st.getMinutes());if(nx<n)nx.setFullYear(n.getFullYear()+1);$('#nxt').innerHTML=row(Math.floor((nx-n)/1e3))};tick();setInterval(tick,1e3)}
const bm=$('#boom');if(bm)bm.onclick=()=>{for(let i=0;i<(mob?30:70);i++){const s=document.createElement('span');s.textContent=['❤️','🌹','💖','🌸'][i%4];s.style.cssText='position:fixed;left:50%;top:60%;z-index:90;font-size:1.6rem;pointer-events:none';document.body.append(s);gsap.to(s,{x:(Math.random()-.5)*innerWidth,y:-Math.random()*innerHeight*.9,rotation:Math.random()*360,opacity:0,duration:2.5,ease:'power2.out',onComplete:()=>s.remove()})}};
const bk=$('#book');if(bk){const L=[...bk.querySelectorAll('.leaf')];let i=0;const up=()=>{L.forEach((l,k)=>l.style.zIndex=k<i?k:L.length-k);bk.classList.toggle('open',i>0&&i<L.length)};
const go=d=>{if(d>0&&i<L.length){L[i].classList.add('f');i++}else if(d<0&&i>0){i--;L[i].classList.remove('f')}up()};up();
$('#next').onclick=()=>go(1);$('#prev').onclick=()=>go(-1);addEventListener('keydown',e=>{if(e.key==='ArrowRight')go(1);if(e.key==='ArrowLeft')go(-1)});
let sx;bk.addEventListener('touchstart',e=>sx=e.touches[0].clientX);bk.addEventListener('touchend',e=>{const dx=e.changedTouches[0].clientX-sx;if(Math.abs(dx)>40)go(dx<0?1:-1)});
bk.addEventListener('click',e=>{const r=bk.getBoundingClientRect();go(e.clientX>r.left+r.width/2?1:-1)})}
const cv=$('#heart3d');if(cv&&window.THREE){const r=new THREE.WebGLRenderer({canvas:cv,alpha:true,antialias:!mob});r.setPixelRatio(Math.min(devicePixelRatio,mob?1.5:2));
const sc=new THREE.Scene(),cam=new THREE.PerspectiveCamera(45,1,.1,100);cam.position.z=7;
const s=new THREE.Shape();s.moveTo(2.5,2.5);s.bezierCurveTo(2.5,2.5,2,0,0,0);s.bezierCurveTo(-3,0,-3,3.5,-3,3.5);s.bezierCurveTo(-3,5.5,-1.5,7.7,2.5,9.5);s.bezierCurveTo(6.5,7.7,8,5.5,8,3.5);s.bezierCurveTo(8,3.5,8,0,5,0);s.bezierCurveTo(3.5,0,2.5,2.5,2.5,2.5);
const geo=new THREE.ExtrudeGeometry(s,{depth:2,bevelEnabled:true,bevelSize:.5,bevelThickness:.6,bevelSegments:6,curveSegments:mob?10:30});geo.center();
const hm=new THREE.Mesh(geo,new THREE.MeshPhysicalMaterial({color:0xff6b9d,emissive:0x5a0a2e,roughness:.25,metalness:.2,clearcoat:1}));hm.rotation.z=Math.PI;sc.add(hm);
sc.add(new THREE.AmbientLight(0xffffff,.5));const l1=new THREE.PointLight(0xff6b9d,2,50);l1.position.set(5,5,6);const l2=new THREE.PointLight(0xd8b4fe,2,50);l2.position.set(-6,-3,5);sc.add(l1,l2);
const n=mob?150:400,pa=Float32Array.from({length:n*3},()=>(Math.random()-.5)*16),pg=new THREE.BufferGeometry();pg.setAttribute('position',new THREE.BufferAttribute(pa,3));
const pts=new THREE.Points(pg,new THREE.PointsMaterial({color:0xffc8e0,size:.06,transparent:true,opacity:.8}));sc.add(pts);
let mx=0,my=0;addEventListener('pointermove',e=>{mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5});
const rz=()=>{const w=cv.clientWidth,h=cv.clientHeight;r.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix()};rz();addEventListener('resize',rz);
r.setAnimationLoop(t=>{t/=1e3;hm.rotation.y+=(mx*1.5-hm.rotation.y+Math.sin(t)*.3)*.03;hm.rotation.x+=(my*.8-hm.rotation.x)*.05;hm.scale.setScalar(.38*(1+.05*Math.sin(t*3)));pts.rotation.y=t*.03;r.render(sc,cam)})}

const wl=$('#wl');if(wl){const K='fwy_wishlist',esc=s=>String(s).replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
const seed=[{id:3,item:'Sunset trip together',note:'Somewhere by the sea',done:0},{id:2,item:'Candlelight dinner',note:'Our favorite dessert too',done:0},{id:1,item:'Learn to dance',note:'Just the two of us',done:0}];
let L;try{L=JSON.parse(localStorage.getItem(K))}catch(_){}if(!Array.isArray(L))L=seed;
const save=()=>{try{localStorage.setItem(K,JSON.stringify(L))}catch(_){}};
const draw=()=>{const a=[...L].sort((p,q)=>p.done-q.done||q.id-p.id);wl.innerHTML=a.map(x=>`<li class="${x.done?'done':''}"><button data-id="${x.id}" aria-label="Toggle">${x.done?'💖':'🤍'}</button><div><b>${esc(x.item)}</b><small>${esc(x.note)}</small></div></li>`).join('')};
wl.onclick=e=>{const b=e.target.closest('button');if(!b)return;const w=L.find(x=>x.id==b.dataset.id);if(w){w.done=1-w.done;save();draw()}};
$('#wf').onsubmit=e=>{e.preventDefault();const f=e.target,it=f.item.value.trim();if(!it)return;L.push({id:Math.max(0,...L.map(x=>x.id))+1,item:it.slice(0,160),note:f.note.value.trim().slice(0,255),done:0});save();draw();f.reset()};
draw()}
})();
