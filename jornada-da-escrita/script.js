
const dialog=document.querySelector('.export-dialog');
let trigger=null;
let returning=false;
document.querySelectorAll('[data-preview-url]').forEach(button=>button.addEventListener('click',()=>{
 trigger=button;
 dialog.querySelector('h2').textContent=button.dataset.previewTitle;
 const image=dialog.querySelector('img');image.src=button.dataset.previewUrl;image.alt=button.dataset.previewTitle;
 dialog.showModal();
}));
dialog.querySelector('.close-preview').addEventListener('click',()=>dialog.close());
dialog.addEventListener('click',event=>{if(event.target===dialog){const r=dialog.getBoundingClientRect();if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)dialog.close()}});
dialog.addEventListener('close',()=>{if(returning){returning=false;const offer=document.getElementById('planos');offer.focus({preventScroll:true});offer.scrollIntoView({behavior:'instant',block:'start'})}else{trigger?.focus({preventScroll:true})}});
dialog.querySelector('.offer-return').addEventListener('click',()=>{returning=true;dialog.close()});

// Deslizamento lateral nativo, com controles e respeito ao movimento reduzido.
document.querySelectorAll('.side-carousel').forEach(rail=>{
 const viewport=rail.querySelector('.side-viewport');
 const [previous,next]=rail.querySelectorAll('.side-arrow');
 const sync=()=>{previous.disabled=viewport.scrollLeft<=1;next.disabled=viewport.scrollWidth-viewport.clientWidth-viewport.scrollLeft<=1};
 const slide=direction=>{const card=viewport.querySelector('.side-item');viewport.scrollBy({left:direction*(card?card.offsetWidth+16:viewport.clientWidth),behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'})};
 previous.addEventListener('click',()=>slide(-1));next.addEventListener('click',()=>slide(1));
 viewport.addEventListener('scroll',sync,{passive:true});window.addEventListener('resize',sync);
 if(typeof ResizeObserver==='function')new ResizeObserver(sync).observe(viewport);
 rail.querySelectorAll('img').forEach(image=>image.addEventListener('load',sync));sync();
});
