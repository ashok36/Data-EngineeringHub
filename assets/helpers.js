/* Helper functions used by the content files. You normally never edit this file.
   Shortcuts you can use inside page text (inside ${ }):
   code(`sql here`)   note('text')   qa('Question','Answer')   tabset({Name: html, Name2: html})
   steps([['Label','Explanation'],...])   flow(['A','B|small text'],highlightIndex)   stack([...],highlightIndex) */
var COURSES=[];
var HUB={
 course:function(c){c.sections=[];COURSES.push(c)},
 section:function(id,sec){var c=COURSES.filter(function(x){return x.id==id})[0];if(!c){console.error("Unknown course: "+id);return}c.sections.push(sec)},
 sections:function(id,a){a.forEach(function(x){HUB.section(id,x)})}
};
function esc(s){return String(s).replace(/[&<>]/g,function(m){return{"&":"&amp;","<":"&lt;",">":"&gt;"}[m]})}
function code(s){return '<pre><code>'+esc(String(s).replace(/^\n+|\s+$/g,''))+'</code></pre>'}
function note(s){return '<div class="note">'+s+'</div>'}
function qa(q,a){a=String(a);return '<details class="q"><summary>'+q+'</summary>'+(a.charAt(0)=='<'?a:'<p>'+a+'</p>')+'</details>'}
function tabset(o){var k=Object.keys(o);return '<div class="tabs"><div class="tl">'+k.map(function(n){return'<button>'+n+'</button>'}).join('')+'</div>'+k.map(function(n){return'<div class="tp">'+o[n]+'</div>'}).join('')+'</div>'}
function steps(a){return '<div class="flow"><div class="st">'+a.map(function(x,i){return(i?'<span>→</span>':'')+'<button data-t="'+esc(x[1]).replace(/"/g,'&quot;')+'">'+x[0]+'</button>'}).join('')+'</div><div class="fi"></div></div>'}
function svg(w,h,i){return '<figure class="dg"><svg viewBox="0 0 '+w+' '+h+'" role="img"><defs><marker id="a" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0 0L8 4L0 8z" fill="#8a9aa8"/></marker></defs>'+i+'</svg></figure>'}
function txt(x,y,l){var p=String(l).split('|'),b=p[1];return '<text x="'+x+'" y="'+(y-(b?6:-4))+'">'+esc(p[0])+(b?'<tspan class="sub" x="'+x+'" dy="19">'+esc(b)+'</tspan>':'')+'</text>'}
function flow(L,hl){var w=170,g=34,h=64,W=L.length*w+(L.length-1)*g,o='';L.forEach(function(l,i){var x=i*(w+g);o+='<rect class="bx'+(i===hl?' hl':'')+'" x="'+x+'" y="10" width="'+w+'" height="'+h+'" rx="10"/>'+txt(x+w/2,10+h/2,l);if(i)o+='<path class="ar" d="M'+(x-g+3)+' '+(10+h/2)+'L'+(x-3)+' '+(10+h/2)+'" marker-end="url(#a)"/>'});return svg(W,h+20,o)}
function stack(L,hl){var w=520,h=58,g=12,o='';L.forEach(function(l,i){var y=10+i*(h+g);o+='<rect class="bx'+(i===hl?' hl':'')+'" x="0" y="'+y+'" width="'+w+'" height="'+h+'" rx="10"/>'+txt(w/2,y+h/2,l)});return svg(w,L.length*(h+g)+8,o)}
