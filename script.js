const header=document.querySelector('.nav');
const toggle=document.querySelector('.menu-toggle');
const navLinks=document.querySelectorAll('.nav nav a');
toggle?.addEventListener('click',()=>{const open=toggle.getAttribute('aria-expanded')!=='true';toggle.setAttribute('aria-expanded',String(open));toggle.setAttribute('aria-label',open?'Fermer le menu':'Ouvrir le menu');header.classList.toggle('menu-open',open)});
navLinks.forEach(link=>link.addEventListener('click',()=>{toggle?.setAttribute('aria-expanded','false');header.classList.remove('menu-open')}));
const chapters=[...document.querySelectorAll('.chapter')];
const railLinks=[...document.querySelectorAll('.rail-link')];
if('IntersectionObserver'in window){const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){const i=chapters.indexOf(entry.target);railLinks.forEach((link,index)=>link.classList.toggle('active',index===i))}}),{rootMargin:'-42% 0px -42% 0px'});chapters.forEach(chapter=>observer.observe(chapter))}

// Homepage: native page scrolling drives the pinned narrative stage.
const story=document.querySelector('.scroll-story');
if(story){
  const beats=[...story.querySelectorAll('.story-beat')];
  const stage=story.querySelector('.story-stage');
  const progress=story.querySelector('.story-progress span');
  let active=-1, scheduled=false;
  const updateStory=()=>{
    scheduled=false;
    const rect=story.getBoundingClientRect();
    const range=Math.max(1,story.offsetHeight-innerHeight);
    const amount=Math.min(1,Math.max(0,-rect.top/range));
    if(progress) progress.style.transform=`scaleX(${amount})`;
    story.style.setProperty('--story-progress',amount.toFixed(4));
    stage?.style.setProperty('--story-progress',amount.toFixed(4));
    const index=Math.min(beats.length-1,Math.max(0,Math.round(amount*(beats.length-1))));
    if(index===active)return;
    active=index;
    const beat=beats[index];
    beats.forEach((item,i)=>{item.classList.toggle('is-current',i===index);item.setAttribute('aria-current',i===index?'step':'false')});
    stage?.setAttribute('data-scene',beat.dataset.scene||'fire');
    const number=document.querySelector('#stage-number'),word=document.querySelector('#stage-word');
    if(number)number.textContent=beat.dataset.number||String(index+1).padStart(2,'0');
    if(word)word.textContent=beat.dataset.word||'';
  };
  const schedule=()=>{if(!scheduled){scheduled=true;requestAnimationFrame(updateStory)}};
  addEventListener('scroll',schedule,{passive:true});addEventListener('resize',schedule);updateStory();
}

// Let visitors steer the CSS-3D table with buttons, pointer drag, or arrow keys.
const table=document.querySelector('#interactive-table');
if(table){
  const choices=[...document.querySelectorAll('.scene-choice')];
  const image=document.querySelector('#interactive-image'),label=document.querySelector('#food-label');
  const scenes={fire:{src:'assets/facebook-yassa.jpg',label:'YASSA'},table:{src:'assets/facebook-tchep.jpg',label:'TCHEP'},together:{src:'assets/facebook-soupe-poisson.jpg',label:'SOUPE DE POISSON'}};
  let rx=0,ry=-12,drag=null;
  const render=()=>{table.style.setProperty('--rotate-x',`${rx}deg`);table.style.setProperty('--rotate-y',`${ry}deg`)};
  choices.forEach((button,index)=>button.addEventListener('click',()=>{
    const scene=scenes[button.dataset.pick];if(!scene)return;
    choices.forEach(item=>{const selected=item===button;item.classList.toggle('active',selected);item.setAttribute('aria-pressed',String(selected))});
    if(image){image.src=scene.src;image.alt=`Affiche menu O Spice : ${scene.label.toLowerCase()}`}
    if(label)label.textContent=scene.label;
    ry=[-12,8,28][index]??ry;render();
  }));
  table.addEventListener('pointerdown',event=>{if(event.pointerType==='mouse'&&event.button!==0)return;drag={x:event.clientX,y:event.clientY,rx,ry};table.setPointerCapture(event.pointerId)});
  table.addEventListener('pointermove',event=>{if(!drag)return;ry=drag.ry+(event.clientX-drag.x)*.28;rx=Math.max(-12,Math.min(12,drag.rx-(event.clientY-drag.y)*.2));render()});
  const finish=()=>{drag=null};table.addEventListener('pointerup',finish);table.addEventListener('pointercancel',finish);
  table.addEventListener('keydown',event=>{if(!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(event.key))return;event.preventDefault();ry+=event.key==='ArrowLeft'?-8:event.key==='ArrowRight'?8:0;rx+=event.key==='ArrowUp'?4:event.key==='ArrowDown'?-4:0;rx=Math.max(-12,Math.min(12,rx));render()});
  render();
}

// Subtle pointer magnetism for actionable controls; no effect on touch/reduced-motion.
if(matchMedia('(pointer:fine) and (prefers-reduced-motion: no-preference)').matches){
  document.querySelectorAll('a,button').forEach(el=>{
    el.addEventListener('pointermove',event=>{const r=el.getBoundingClientRect(),x=event.clientX-(r.left+r.width/2),y=event.clientY-(r.top+r.height/2);el.style.setProperty('--mag-x',`${x*.12}px`);el.style.setProperty('--mag-y',`${y*.12}px`)});
    el.addEventListener('pointerleave',()=>{el.style.setProperty('--mag-x','0px');el.style.setProperty('--mag-y','0px')});
  });
}
