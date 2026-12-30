document.querySelectorAll('.letter').forEach(button=>button.addEventListener('click',()=>{
  const expanded=button.getAttribute('aria-expanded')==='true';
  document.querySelectorAll('.letter').forEach(card=>card.setAttribute('aria-expanded','false'));
  button.setAttribute('aria-expanded',String(!expanded));
}));

const photos=[...document.querySelectorAll('.photo')],box=document.querySelector('.lightbox');
if(box&&photos.length){let current=0;const image=box.querySelector('img'),caption=box.querySelector('.lightbox-caption');
 const show=i=>{current=(i+photos.length)%photos.length;const media=photos[current].querySelector('img');caption.textContent=photos[current].querySelector('figcaption').textContent;
  image.hidden=false;image.src=media.currentSrc||media.src;image.alt=media.alt;
  box.classList.add('open');box.setAttribute('aria-hidden','false')};
 photos.forEach((photo,i)=>photo.addEventListener('click',()=>show(i)));
 box.querySelector('.close').addEventListener('click',()=>{box.classList.remove('open');box.setAttribute('aria-hidden','true');image.hidden=true});
 box.querySelector('.prev').addEventListener('click',()=>show(current-1));box.querySelector('.following').addEventListener('click',()=>show(current+1));
 box.addEventListener('click',e=>{if(e.target===box)box.querySelector('.close').click()});
 document.addEventListener('keydown',e=>{if(!box.classList.contains('open'))return;if(e.key==='Escape')box.querySelector('.close').click();if(e.key==='ArrowLeft')show(current-1);if(e.key==='ArrowRight')show(current+1)});
}
const quiz=document.querySelector('#quiz');
if(quiz)quiz.addEventListener('submit',e=>{e.preventDefault();if(quiz.querySelectorAll('input:checked').length!==4){quiz.querySelector('.result').textContent='Responda às quatro perguntas para abrir sua surpresa.';quiz.querySelector('.result').classList.add('show');return}quiz.querySelector('.result').classList.add('show');quiz.querySelector('.surprise').classList.add('show');quiz.querySelector('.action').disabled=true});
