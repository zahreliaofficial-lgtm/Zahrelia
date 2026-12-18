const el=id=>document.getElementById(id);
const header=document.querySelector('header'), hero=document.querySelector('.hero');
function onScroll(){header.classList.toggle('solid',scrollY>32)}
onScroll();
window.addEventListener('scroll',onScroll,{passive:true});
function menu(open){
 header.classList.toggle('open',open);
 el('toggle').setAttribute('aria-expanded',String(open));
}
el('toggle').onclick=()=>menu(!header.classList.contains('open'));
document.addEventListener('click',e=>{if(!el('toggle').contains(e.target))menu(false)});
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&header.classList.contains('open')){menu(false);el('toggle').focus()}
});
header.addEventListener('focusout',e=>{if(e.relatedTarget&&!header.contains(e.relatedTarget))menu(false)});
matchMedia('(max-width:760px)').addEventListener('change',()=>menu(false));
const translations=[...document.querySelectorAll('[data-ko]')].map(x=>[x,x.tagName==='IMG'?x.alt:x.textContent]);
const mail=document.querySelector('.email'), englishMail=mail.href;
function language(l){
 const ko=l==='ko';
 document.documentElement.lang=l;
 for(const [x,en] of translations)x[x.tagName==='IMG'?'alt':'textContent']=ko?x.dataset.ko:en;
 el('lang').textContent=ko?'EN':'KO';
 el('lang').lang=ko?'en':'ko';
 el('lang').setAttribute('aria-label',ko?'View in English':'한국어로 보기');
 el('toggle').setAttribute('aria-label',ko?'메뉴':'Menu');
 el('prev').setAttribute('aria-label',ko?'이전 향조':'Previous note');
 el('next').setAttribute('aria-label',ko?'다음 향조':'Next note');
 mail.href=ko?englishMail.split('?')[0]+'?subject='+encodeURIComponent('칼므 50 mL 미국 구매 문의')+'&body='+encodeURIComponent('안녕하세요. 칼므 50 mL의 미국 판매 가격과 구매 가능 여부를 알려주실 수 있을까요?'):englishMail;
 try{localStorage.setItem('zahrelia-lang',l)}catch{}
}
el('lang').onclick=()=>language(document.documentElement.lang==='ko'?'en':'ko');
try{if(localStorage.getItem('zahrelia-lang')==='ko')language('ko')}catch{}
const scenes=hero.querySelectorAll('.scenes img'), notes=hero.querySelectorAll('.note'), verses=hero.querySelectorAll('.verses p');
let index=0, start=null;
function step(delta){
 index=(index+delta+scenes.length)%scenes.length;
 scenes.forEach((image,i)=>{
   image.classList.toggle('active',i===index);
   image.setAttribute('aria-hidden',String(i!==index));
   notes[i].hidden=verses[i].hidden=i!==index;
 });
 el('num').textContent=String(index+1).padStart(2,'0');
 hero.style.setProperty('--offset',100*index+'%');
}
el('prev').onclick=()=>step(-1);
el('next').onclick=()=>step(1);
hero.addEventListener('keydown',e=>{
 if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();step(e.key==='ArrowRight'?1:-1)}
});
hero.addEventListener('touchstart',e=>{start=e.touches.length===1?e.touches[0]:null},{passive:true});
hero.addEventListener('touchend',e=>{
 if(!start)return;
 const end=e.changedTouches[0],x=end.clientX-start.clientX,y=end.clientY-start.clientY;
 if(Math.abs(x)>52&&Math.abs(x)>Math.abs(y)*1.6)step(x<0?1:-1);
 start=null;
},{passive:true});
const legacy={'#p/calme':'calme','#scents':'calme','#about':'studio','#gallery':'studio','#rituals':'studio','#p/serenite':'contact','#p/lumiere':'contact'};
function redirectOldLink(){const id=legacy[location.hash];if(id){history.replaceState(null,'','#'+id);el(id).scrollIntoView()}}
redirectOldLink();window.addEventListener('hashchange',redirectOldLink);
