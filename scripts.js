(function(){
document.documentElement.classList.add('js');
var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
var rv=$$('.rv');
setTimeout(function(){rv.forEach(function(r){r.classList.add('in')})},3000);
var mt=$('#mt');
$$('nav a').forEach(function(a){a.addEventListener('click',function(){if(mt)mt.checked=false})});
var links=$$('nav a'),ids=['tema1','tema2','etica','carta','declaracao'],prog=$('#prog');
function onScroll(){
 var h=document.documentElement.scrollHeight-window.innerHeight;
 if(prog)prog.style.width=(h>0?window.scrollY/h*100:0)+'%';
 var y=window.scrollY+140,cur=null;
 ids.forEach(function(id){var el=document.getElementById(id);if(el&&el.offsetTop<=y)cur=id});
 links.forEach(function(a){a.classList.toggle('on',a.getAttribute('href')==='#'+cur)});
}
window.addEventListener('scroll',onScroll,{passive:true});onScroll();
if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12});rv.forEach(function(r){io.observe(r)})}
else{rv.forEach(function(r){r.classList.add('in')})}
})();