const el=id=>document.getElementById(id);
const menu=el('nav'), toggle=el('toggle');
const mobileContact=document.querySelector('.right>a').cloneNode(true);
menu.append(mobileContact);
const mobile=matchMedia('(max-width:740px)');
function openMenu(on){menu.classList.toggle('open',on);toggle.setAttribute('aria-expanded',String(on))}
function resize(){mobileContact.hidden=!mobile.matches;openMenu(false)}
resize();mobile.addEventListener('change',resize);
toggle.onclick=()=>openMenu(!menu.classList.contains('open'));
document.addEventListener('click',e=>{if(!toggle.contains(e.target))openMenu(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&menu.classList.contains('open')){openMenu(false);toggle.focus()}});
const translations=[...document.querySelectorAll('[data-ko]')].map(x=>[x,x.tagName==='IMG'?x.alt:x.textContent]);
function language(l){
 document.documentElement.lang=l;
 for(const [x,en] of translations)x[x.tagName==='IMG'?'alt':'textContent']=l==='ko'?x.dataset.ko:en;
 for(const id of ['en','ko'])el(id).setAttribute('aria-pressed',String(id===l));
 toggle.setAttribute('aria-label',l==='ko'?'메뉴':'Menu');
 try{localStorage.setItem('zahrelia-lang',l)}catch{}
}
el('en').onclick=()=>language('en');el('ko').onclick=()=>language('ko');
try{if(localStorage.getItem('zahrelia-lang')==='ko')language('ko')}catch{}
const legacy={'#p/calme':'calme','#scents':'calme','#about':'studio','#gallery':'studio','#rituals':'studio','#p/serenite':'contact','#p/lumiere':'contact'};
function redirectOldLink(){const id=legacy[location.hash];if(id){history.replaceState(null,'','#'+id);el(id).scrollIntoView()}}
redirectOldLink();window.addEventListener('hashchange',redirectOldLink);
