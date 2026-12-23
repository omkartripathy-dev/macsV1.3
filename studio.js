(function(){var rm=matchMedia('(prefers-reduced-motion: reduce)').matches;
/* headline letters slide up (English brand name) */
var n=0;document.querySelectorAll('.hero h1 span').forEach(function(s){var t=s.textContent;s.parentNode.setAttribute('aria-label',s.parentNode.textContent.replace('AdvanceComputing','Advance Computing'));if(rm||!/^[A-Za-z ]+$/.test(t))return;s.textContent='';t.split(' ').forEach(function(w,j){if(j)s.append(' ');var b=document.createElement('span');b.className='wd';b.style.display='inline-block';Array.from(w).forEach(function(c){var o=document.createElement('span'),i=document.createElement('i');o.className='ch';o.style.display='inline-block';i.textContent=c;i.style.setProperty('--n',n++);o.append(i);b.append(o)});s.append(b)})});
})();
/* action buttons: the glow follows the pointer */
['pointermove','pointerdown'].forEach(function(t){addEventListener(t,function(e){var b=e.target.closest&&e.target.closest('.btn');if(!b)return;var r=b.getBoundingClientRect();b.style.setProperty('--mx',e.clientX-r.left+'px');b.style.setProperty('--my',e.clientY-r.top+'px')},{passive:true})});
/* start the headline only once fonts are in (with a fallback) */
(function(){var go=function(){document.documentElement.classList.add('ready')};setTimeout(go,900);if(document.fonts)document.fonts.ready.then(go)})();
