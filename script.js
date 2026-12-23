const header=document.querySelector('.nav');
const toggle=document.querySelector('.menu-toggle');
const navLinks=document.querySelectorAll('.nav nav a');
toggle?.addEventListener('click',()=>{const open=toggle.getAttribute('aria-expanded')!=='true';toggle.setAttribute('aria-expanded',String(open));toggle.setAttribute('aria-label',open?'Fermer le menu':'Ouvrir le menu');header.classList.toggle('menu-open',open)});
navLinks.forEach(link=>link.addEventListener('click',()=>{toggle?.setAttribute('aria-expanded','false');header.classList.remove('menu-open')}));
const chapters=[...document.querySelectorAll('.chapter')];
const railLinks=[...document.querySelectorAll('.rail-link')];
if('IntersectionObserver'in window){const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){const i=chapters.indexOf(entry.target);railLinks.forEach((link,index)=>link.classList.toggle('active',index===i))}}),{rootMargin:'-42% 0px -42% 0px'});chapters.forEach(chapter=>observer.observe(chapter))}
