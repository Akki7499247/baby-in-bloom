(()=>{
 const stage=document.getElementById('envelopeStage'), invitation=document.getElementById('invitation'), reduced=matchMedia('(prefers-reduced-motion: reduce)');
 let opening=false;
 window.scrollTo(0,0);
 function open(){if(opening)return;opening=true;stage.classList.add('open');setTimeout(()=>{stage.hidden=true;invitation.hidden=false;invitation.inert=false;history.replaceState(null,'',location.pathname+location.search);window.scrollTo(0,0);invitation.querySelector('h1').focus({preventScroll:true});},reduced.matches?0:900)}
 for(const id of ['openEnvelope','skipEnvelope'])document.getElementById(id).addEventListener('click',open);
 const target=Date.parse('2027-01-31T11:00:00-05:00');function tick(){let s=Math.max(0,Math.floor((target-Date.now())/1000));for(const [id,n] of [['days',Math.floor(s/86400)],['hours',Math.floor(s/3600)%24],['minutes',Math.floor(s/60)%60],['seconds',s%60]])document.getElementById(id).textContent=String(n).padStart(2,'0')}tick();setInterval(tick,1000);
 let cleanup=()=>{};
 document.addEventListener('bloom-celebrate',e=>{
 if(!['boy','girl'].includes(e.detail)||reduced.matches||invitation.hidden)return;
 cleanup();const canvas=document.createElement('canvas');canvas.className='firework-layer';canvas.setAttribute('aria-hidden','true');document.body.append(canvas);const note=document.createElement('div');note.className='royal-celebration '+e.detail;note.setAttribute('aria-hidden','true');note.innerHTML='<strong>Team '+(e.detail==='boy'?'Boy':'Girl')+'!</strong><small>YOUR PREDICTION HAS BEEN SAVED</small>';document.body.append(note);const ctx=canvas.getContext('2d');if(!ctx){canvas.remove();note.remove();return}const w=innerWidth,h=innerHeight,dpr=Math.min(devicePixelRatio||1,2);canvas.width=w*dpr;canvas.height=h*dpr;ctx.scale(dpr,dpr);
 const colors=e.detail==='boy'?['#3988df','#79b9ff','#b9e0ff']:['#d54b91','#ff83bd','#ffc1dc'];let particles=[],frame=0,stopped=false;const start=performance.now();let next=0;const bursts=[[.25,.32],[.74,.25],[.5,.43],[.22,.55],[.78,.49]];
 cleanup=()=>{stopped=true;cancelAnimationFrame(frame);canvas.remove();note.remove()};
 function draw(now){if(stopped)return;const elapsed=now-start;ctx.clearRect(0,0,w,h);while(next<bursts.length&&elapsed>=next*300){const [x,y]=bursts[next++];for(let i=0;i<65;i++){const angle=i*Math.PI*2/65, speed=1.5+Math.random()*4;particles.push({x:x*w,y:y*h,vx:Math.cos(angle)*speed,vy:Math.sin(angle)*speed,life:1,color:colors[i%3]})}}for(const p of particles){ctx.globalAlpha=Math.max(0,p.life);ctx.strokeStyle=p.color;ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(p.x,p.y);p.x+=p.vx;p.y+=p.vy;p.vy+=.045;p.vx*=.985;p.vy*=.985;ctx.lineTo(p.x,p.y);ctx.stroke();p.life-=.014}particles=particles.filter(p=>p.life>0);ctx.globalAlpha=1;if(elapsed<2800)frame=requestAnimationFrame(draw);else cleanup()};frame=requestAnimationFrame(draw);
 });
})();
