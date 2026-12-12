/* GAMEPLAY VIDEOS: paste a YouTube link into the "video" field of a project below,
   e.g. video:"https://www.youtube.com/watch?v=XXXXXXXXXXX". Leave it "" for no video.
   SCREENSHOTS: put images in assets/ using the "img" filenames. */
const projects = [
 {title:"Virtual Labs",dim:"3D",genre:"3D · VR · Simulation · Training",tools:"Unity · C# · XRI Toolkit",desc:"Developed interactive VR training features for a manufacturing experience, including core gameplay systems and a web-compatible implementation.",link:"",status:"Confidential · NDA",video:"https://youtu.be/g-2MhC3beBY",img:"assets/virtual-labs.jpg",a:"#10243a",b:"#37b7c9"},
 {title:"Yes Chef!",dim:"3D",genre:"3D · Cooking",tools:"Unity",desc:"Built a fast-paced 3D cooking challenge in Unity. Players prepare ingredients, follow recipes, and serve orders across a conveyor kitchen before time runs out.",link:"https://drive.google.com/file/d/1cVzNesYmEQMWTh9iFGh7kyMxdNDhvAAx/view?usp=drive_link",video:"https://youtu.be/NzPnVtWJ6DQ",img:"assets/yes-chef.jpg",a:"#2a1410",b:"#e8553d"},
 {title:"Maze'scape",dim:"3D",genre:"3D · First person",tools:"Unity",desc:"Implemented procedural 3D maze generation in Unity using recursive backtracking, with dynamic difficulty.",link:"https://drive.google.com/drive/folders/1CY5IQyjM5YckC7t5vngHNm1VxdTkT9px?usp=sharing",video:"https://youtu.be/erJZTkbt73E",img:"assets/mazescape.jpg",a:"#0a1a4a",b:"#4c86ff"},
 {title:"Hotel Simulation",dim:"3D",genre:"3D · Simulation · Mobile prototype",tools:"Unity",desc:"Built a mobile 3D hotel simulation prototype with NavMesh-driven customer behavior, camera controls, and particle effects.",link:"https://drive.google.com/file/d/1J9f5K4xW7hGFJ4FjudFC2Mlw1VAk-lNh/view?usp=sharing",video:"https://youtu.be/kriuhBJ-miw",img:"assets/hotel-simulation.jpg",a:"#3b2a1a",b:"#c58a4a"},
 {title:"Laser Dodger",dim:"3D",genre:"3D · Casual",tools:"Unity",desc:"Built a fast-paced 3D Unity mobile game in 40 hours, featuring wave-based lasers from shifting angles and smooth camera movement.",link:"https://drive.google.com/file/d/15keb-BusctEdS0RNZan3_SFAinGzn9kj/view?usp=sharing",video:"https://youtu.be/KfmSxEbpxCE",img:"assets/laser-dodger.jpg",a:"#3a0612",b:"#ff3b4e"},
 {title:"Whack It All",dim:"2D",genre:"2D · Hyper-casual",tools:"Unity",desc:"Created a 2D Unity game with particle systems, audio integration, and responsive gameplay mechanics.",link:"https://drive.google.com/file/d/16YtWAzUrnIwbqSIjP189bVYB0x5f0vBq/view?usp=sharing",video:"https://youtu.be/TOYoF2dYyjc",img:"assets/whack-it-all.jpg",a:"#5a1d6e",b:"#ff9d3b"},
 {title:"Hard Ball",dim:"3D",genre:"3D · Casual",tools:"Unity",desc:"Built a casual 3D game focused on scoring goals while blocking balls headed toward your own goal.",link:"https://drive.google.com/file/d/1CVLZSW44SSVX0myRmwPvfOUVBc1m8gJk/view?usp=sharing",video:"https://youtu.be/nPrb244ptLU",img:"assets/hard-ball.jpg",a:"#3d1a10",b:"#ff7a45"},
 {title:"FLY ME",dim:"2D",genre:"2D · Casual",tools:"Unity",desc:"Created a 2D Unity game where players stay airborne, collect coins, and dodge bombs.",link:"https://drive.google.com/file/d/1qmRktKdwwfZgk8kxZc05aAalkq-KHYVz/view?usp=sharing",video:"https://youtu.be/YvINhbJmzls",img:"assets/fly-me.jpg",a:"#0b3a5c",b:"#35b8e8"},
 {title:"PokeBall Catcher",dim:"2D",genre:"2D",tools:"Visual Studio · OpenGL",desc:"Built a 2D OpenGL game where players catch falling Poké Balls while avoiding hazards that drain health.",link:"https://drive.google.com/file/d/1xo8YVfwPrBZO5AQrpLCBIVudb4fOodMw/view?usp=sharing",video:"https://youtu.be/cQXoIpYrxqQ",img:"assets/pokeball-catcher.jpg",a:"#5c0f1a",b:"#9a9aa8"}
];
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const grid=document.getElementById("projectGrid");
const ytId=u=>{u=String(u||"").trim();const m=u.match(/(?:youtu\.be\/|youtube(?:-nocookie)?\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/|live\/|v\/))([\w-]{11})/);return m?m[1]:(/^[\w-]{11}$/.test(u)?u:"")};
function imgFail(el){const id=el.dataset.yt;if(id&&!el.dataset.t){el.dataset.t=1;el.src="https://i.ytimg.com/vi/"+id+"/hqdefault.jpg"}else el.style.display="none"}
const media=(p,i)=>{const id=ytId(p.video);
 return `<span class="placeholder-mark">${esc(p.title)}</span><img src="${p.img}" alt="${esc(p.title)} screenshot" loading="lazy" ${id?`data-yt="${id}"`:""} onerror="imgFail(this)">`
 +(id?`<button type="button" class="play-btn" data-i="${i}" aria-label="Play ${esc(p.title)} gameplay video"><span aria-hidden="true">&#9654;</span><em>Watch gameplay</em></button>`:"")
 +(p.link?`<a class="open-icon" href="${p.link}" target="_blank" rel="noopener" aria-label="Open ${esc(p.title)} download">↗</a>`:"")};
grid.innerHTML=projects.map((p,i)=>`<article class="project-card">
 <div class="project-image" id="media-${i}" data-i="${i}" style="--a:${p.a};--b:${p.b}">${media(p,i)}</div>
 <div class="project-body"><h3>${esc(p.title)}</h3><p>${esc(p.desc)}</p><div class="tags"><span class="tag">${esc(p.genre)}</span><span class="tag">${esc(p.tools)}</span></div>
 ${p.link?`<a class="project-link" href="${p.link}" target="_blank" rel="noopener">Download build ↗</a>`:`<span class="project-link">${esc(p.status||"In development · Coming soon")}</span>`}</div>
 </article>`).join("");
grid.addEventListener("click",e=>{const b=e.target.closest(".play-btn");if(!b)return;const i=+b.dataset.i;
 grid.querySelectorAll(".project-image.playing").forEach(el=>{const j=+el.dataset.i;el.classList.remove("playing");el.innerHTML=media(projects[j],j)});
 const el=document.getElementById("media-"+i),id=ytId(projects[i].video);el.classList.add("playing");
 el.innerHTML=`<iframe src="https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&modestbranding=1&playsinline=1" title="${esc(projects[i].title)} gameplay video" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>`});
document.getElementById("yr").textContent=new Date().getFullYear();

/* Small playable Laser Dodger scene. Move or drag inside the illustration to steer. */
(()=>{const hero=document.querySelector(".hero-art"),cv=document.getElementById("scene"),ctx=cv.getContext("2d"),now=document.getElementById("tNow"),bestEl=document.getElementById("tBest"),reduce=matchMedia("(prefers-reduced-motion: reduce)").matches,mobile=matchMedia("(max-width: 700px)");
let visible=true,W=0,H=0,dpr=1,raf=0,last=0,alive=0,best=0,spawnT=0,playing=false,beams=[],flash=0;const player={x:0,y:0,tx:0,ty:0};
try{best=Number(localStorage.getItem("kg-best"))||0}catch(e){}bestEl.textContent=best.toFixed(1);
function setArtMode(){if(mobile.matches){hero.setAttribute("role","img");hero.setAttribute("aria-label","Decorative sunset scene with mountains, a glowing portal, and a floating cube")}else{hero.setAttribute("role","group");hero.setAttribute("aria-label","Interactive Laser Dodger mini-game. Move your cursor or drag to play.")}}
function resize(){dpr=Math.min(devicePixelRatio||1,2);W=hero.clientWidth;H=hero.clientHeight;cv.width=W*dpr;cv.height=H*dpr;ctx.setTransform(dpr,0,0,dpr,0,0);if(!playing){player.x=player.tx=W*.52;player.y=player.ty=H*.58}if(reduce)draw()}
function spawn(){let edge=Math.random()*4|0,x,y;if(edge===0){x=Math.random()*W;y=0}else if(edge===1){x=W;y=Math.random()*H}else if(edge===2){x=Math.random()*W;y=H}else{x=0;y=Math.random()*H}let tx=W*(.15+Math.random()*.7),ty=H*(.15+Math.random()*.7);if(playing&&Math.random()<.45){tx=player.x;ty=player.y}beams.push({x,y,a:Math.atan2(ty-y,tx-x)+(Math.random()-.5)*.25,t:0})}
function hit(){if(alive>best){best=alive;try{localStorage.setItem("kg-best",best.toFixed(1))}catch(e){}bestEl.textContent=best.toFixed(1)}alive=0;flash=1;beams=[];spawnT=-.7}
function update(dt){player.x+=(player.tx-player.x)*(1-Math.exp(-16*dt));player.y+=(player.ty-player.y)*(1-Math.exp(-16*dt));spawnT+=dt;if(spawnT>(playing?Math.max(.5,1.2-alive*.025):1.1)){spawnT=0;spawn()}if(playing){alive+=dt;now.textContent=alive.toFixed(1)}for(const b of beams){b.t+=dt;if(playing&&b.t>.75&&b.t<1.17){const d=Math.abs((player.x-b.x)*Math.sin(b.a)-(player.y-b.y)*Math.cos(b.a));if(d<10){hit();break}}}beams=beams.filter(b=>b.t<1.32);flash=Math.max(0,flash-dt*2.5)}
function draw(){ctx.clearRect(0,0,W,H);ctx.lineWidth=1;for(let x=0;x<W;x+=42){ctx.strokeStyle="rgba(255,255,255,.045)";ctx.beginPath();ctx.moveTo(x,0);ctx.lineTo(x,H);ctx.stroke()}for(let y=0;y<H;y+=42){ctx.strokeStyle="rgba(255,255,255,.045)";ctx.beginPath();ctx.moveTo(0,y);ctx.lineTo(W,y);ctx.stroke()}for(const b of beams){const L=Math.hypot(W,H)*2,dx=Math.cos(b.a)*L,dy=Math.sin(b.a)*L;ctx.beginPath();ctx.moveTo(b.x-dx,b.y-dy);ctx.lineTo(b.x+dx,b.y+dy);if(b.t<.75){ctx.setLineDash([7,8]);ctx.lineWidth=1.5;ctx.strokeStyle="rgba(255,210,31,.65)"}else{const f=b.t<1.17?1:1-(b.t-1.17)/.15;ctx.setLineDash([]);ctx.lineWidth=7*f;ctx.shadowColor="#ffd21f";ctx.shadowBlur=20*f;ctx.strokeStyle=`rgba(255,210,31,${f})`}ctx.stroke();ctx.setLineDash([]);ctx.shadowBlur=0}if(!playing){const k=(Math.sin(performance.now()/380)+1)/2;ctx.strokeStyle=`rgba(20,185,239,${.25+.4*k})`;ctx.lineWidth=2;ctx.beginPath();ctx.arc(player.x,player.y,16+k*8,0,Math.PI*2);ctx.stroke()}ctx.fillStyle="#14b9ef";ctx.shadowColor="#14b9ef";ctx.shadowBlur=18;ctx.beginPath();ctx.arc(player.x,player.y,9,0,Math.PI*2);ctx.fill();ctx.shadowBlur=0;ctx.strokeStyle="#fff";ctx.lineWidth=2;ctx.stroke();if(flash>0){ctx.strokeStyle=`rgba(255,210,31,${flash})`;ctx.lineWidth=3;ctx.beginPath();ctx.arc(player.x,player.y,12+(1-flash)*35,0,Math.PI*2);ctx.stroke()}}
function tick(t){raf=0;const dt=Math.min((t-last)/1000,.05);last=t;update(dt);draw();if(!reduce&&!mobile.matches&&visible)raf=requestAnimationFrame(tick)}
function loop(){if(!raf&&!reduce&&!mobile.matches){last=performance.now();raf=requestAnimationFrame(tick)}}
hero.addEventListener("pointermove",e=>{if(reduce||mobile.matches)return;const r=hero.getBoundingClientRect();player.tx=e.clientX-r.left;player.ty=e.clientY-r.top;if(!playing){playing=true;alive=0;beams=[];spawnT=-.5;player.x=player.tx;player.y=player.ty}});
hero.addEventListener("pointerleave",()=>{if(mobile.matches)return;playing=false;alive=0;now.textContent="0.0";beams=[]});
new IntersectionObserver(es=>{visible=es[0].isIntersecting;if(visible)loop()}).observe(hero);
addEventListener("resize",()=>{setArtMode();resize();if(mobile.matches){if(raf){cancelAnimationFrame(raf);raf=0}}else if(visible)loop()});setArtMode();resize();if(!reduce&&!mobile.matches)loop();
})();

/* Highlight the nav link for the section in view */
(()=>{const links=[...document.querySelectorAll(".site-header nav a[href^='#']")];const map=new Map(links.map(a=>[a.getAttribute("href").slice(1),a]));
const secs=["top","projects","about","contact"].map(id=>document.getElementById(id)).filter(Boolean);
const io=new IntersectionObserver(es=>{for(const e of es){if(e.isIntersecting){links.forEach(a=>a.classList.remove("active"));const a=map.get(e.target.id);if(a)a.classList.add("active")}}},{rootMargin:"-40% 0px -55% 0px"});
secs.forEach(s=>io.observe(s))})();
