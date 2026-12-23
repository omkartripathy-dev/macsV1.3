/* GlowingEdge component: coloured edge light that follows the mouse */
(function(){if(!matchMedia('(hover:hover) and (pointer:fine)').matches)return;
var SEL='.slipbox,#services .box,.pc,.step,#tips .card',card=null,ev=null,wait=false;
function paint(){wait=false;if(!card)return;var r=card.getBoundingClientRect(),x=ev.clientX-r.left,y=ev.clientY-r.top,dx=x-r.width/2,dy=y-r.height/2,g=card.querySelector(':scope>.ge');
if(!g){g=document.createElement('span');g.className='ge';g.setAttribute('aria-hidden','true');g.innerHTML='<i></i>';card.classList.add('glow');card.append(g);g.offsetWidth}
g.style.setProperty('--a',(Math.atan2(dy,dx)*180/Math.PI+90)+'deg');g.style.setProperty('--x',x+'px');g.style.setProperty('--y',y+'px');
g.style.setProperty('--d',(.45+.55*Math.min(1,Math.max(Math.abs(dx)/(r.width/2),Math.abs(dy)/(r.height/2)))).toFixed(2));g.classList.add('on')}
function off(){var g=card&&card.querySelector(':scope>.ge');if(g)g.classList.remove('on');card=null}
addEventListener('pointermove',function(e){var c=e.target.closest&&e.target.closest(SEL);if(c!==card){off();card=c}ev=e;if(card&&!wait){wait=true;requestAnimationFrame(paint)}},{passive:true});
document.documentElement.addEventListener('pointerleave',off)})();
