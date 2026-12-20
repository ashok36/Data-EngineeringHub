/* Site engine. You normally never edit this file. */
var $=function(s){return document.querySelector(s)},flat=[],read={};
COURSES.forEach(function(c){c.sections.forEach(function(s){s.pages.forEach(function(p){p.c=c;p.s=s;flat.push(p)})})});
try{read=JSON.parse(localStorage.getItem("deh-read")||"{}")}catch(e){read={}}
function saveRead(){try{localStorage.setItem("deh-read",JSON.stringify(read))}catch(e){}}
$("#th").onclick=function(){var r=document.documentElement;r.dataset.theme=getComputedStyle(r).getPropertyValue("--bg").trim()=="#fff"?"dark":"light"};
$("#mb").onclick=function(e){e.stopPropagation();$("#side").classList.toggle("open")};
document.addEventListener("click",function(){$("#res").classList.remove("open")});
$("#q").onclick=function(e){e.stopPropagation()};
$("#q").oninput=function(){var v=this.value.trim().toLowerCase(),r=$("#res");
 if(!v){r.classList.remove("open");return}
 var m=flat.filter(function(p){return(p.t+" "+(p.h||"").replace(/<[^>]+>/g," ")).toLowerCase().indexOf(v)>-1}).slice(0,8);
 r.innerHTML=m.length?m.map(function(p){return'<a href="#'+p.id+'">'+p.t+'<small>'+p.c.name+' › '+p.s.name+'</small></a>'}).join(""):"<a>No matches</a>";r.classList.add("open")};
function tabs(cur){$("#tabs").innerHTML='<a href="#home" class="'+(cur==null?"on":"")+'">🏠 Home</a>'+COURSES.map(function(c){return'<a href="#'+c.sections[0].pages[0].id+'" class="'+(cur==c?"on":"")+'">'+c.ic+" "+c.name+"</a>"}).join("")}
function sidebar(c,cur){
 var pg=[].concat.apply([],c.sections.map(function(s){return s.pages})),n=pg.filter(function(p){return read[p.id]}).length;
 $("#side").innerHTML='<div class="prog"><b>'+c.ic+" "+c.name+'</b><br><small>'+n+" of "+pg.length+' pages read</small><div class="bar"><i style="width:'+Math.round(100*n/pg.length)+'%"></i></div></div>'+c.sections.map(function(s){
  var open=s.pages.some(function(p){return p.id==cur});
  return"<details"+" open"+"><summary>"+s.ic+" "+s.name+"</summary>"+s.pages.map(function(p){return'<a class="pl'+(p.id==cur?" on":"")+'" href="#'+p.id+'">'+p.t+(read[p.id]?"<em>✓</em>":"")+"</a>"}).join("")+"</details>"}).join("")}
function quiz(l){return l.map(function(x,i){return'<div class="qz" data-a="'+x.a+'"><p>'+(i+1)+". "+x.q+"</p>"+x.o.map(function(o,j){return'<button data-j="'+j+'">'+o+"</button>"}).join("")+'<div class="ex">'+x.e+"</div></div>"}).join("")}
function wire(art){
 art.querySelectorAll("pre").forEach(function(pr){var w=document.createElement("div");w.className="pre";pr.parentNode.insertBefore(w,pr);w.appendChild(pr);
  var b=document.createElement("button");b.className="cp";b.textContent="Copy";w.appendChild(b);
  b.onclick=function(){var t=pr.innerText,d=function(){b.textContent="Copied";setTimeout(function(){b.textContent="Copy"},1500)};
   function fb(){var r=document.createRange();r.selectNodeContents(pr);var s=getSelection();s.removeAllRanges();s.addRange(r);try{document.execCommand("copy");d()}catch(e){}}
   try{navigator.clipboard.writeText(t).then(d,fb)}catch(e){fb()}}});
 art.querySelectorAll(".tabs").forEach(function(t){var bs=t.querySelectorAll(".tl button"),ps=t.querySelectorAll(".tp");
  function go(i){bs.forEach(function(b,j){b.classList.toggle("on",i==j);ps[j].classList.toggle("on",i==j)})}
  bs.forEach(function(b,i){b.onclick=function(){go(i)}});go(0)});
 art.querySelectorAll(".flow").forEach(function(f){var fi=f.querySelector(".fi"),bs=f.querySelectorAll("button");
  fi.innerHTML="<small>Click a step to see details.</small>";
  bs.forEach(function(b){b.onclick=function(){bs.forEach(function(x){x.classList.remove("on")});b.classList.add("on");fi.textContent=b.dataset.t}})});
 art.querySelectorAll(".qz").forEach(function(z){z.querySelectorAll("button").forEach(function(b){b.onclick=function(){
  z.querySelectorAll("button").forEach(function(x){x.disabled=true});
  var a=+z.dataset.a;z.querySelector('[data-j="'+a+'"]').classList.add("ok");if(+b.dataset.j!=a)b.classList.add("no");z.querySelector(".ex").style.display="block"}})})}
var spy=[];
function toc(art){var hs=[].slice.call(art.querySelectorAll("h2.s"));spy=hs;
 $("#toc").innerHTML=hs.length?"<b>On this page</b>"+hs.map(function(h,i){h.id="sec-"+i;return'<a href="#" data-i="'+i+'">'+h.textContent+"</a>"}).join(""):"";
 $("#toc").querySelectorAll("a").forEach(function(a){a.onclick=function(e){e.preventDefault();spy[+a.dataset.i].scrollIntoView()}});onScroll()}
function onScroll(){var cur=0,lim=innerHeight*0.3+100;spy.forEach(function(h,i){if(h.getBoundingClientRect().top<lim)cur=i});
 $("#toc").querySelectorAll("a").forEach(function(a,i){a.classList.toggle("on",i==cur)})}
addEventListener("scroll",onScroll,{passive:true});
function render(){
 var id=location.hash.slice(1)||"home",art=$("#art");$("#side").classList.remove("open");spy=[];$("#toc").innerHTML="";
 if(id=="home"){document.title="Data Engineering Hub";tabs(null);
  $("#side").innerHTML='<div class="prog"><b>All courses</b></div>'+COURSES.map(function(c){return'<a class="pl" href="#'+c.sections[0].pages[0].id+'">'+c.ic+" "+c.name+"</a>"}).join("");
  art.innerHTML="<h1>Data Engineering Hub</h1><p>My learning notes on SQL, Snowflake, Azure Data Factory and more. Pick a course to start reading. The site is read-only, and every code block has a Copy button.</p>"+'<div class="grid">'+COURSES.map(function(c){return'<a href="#'+c.sections[0].pages[0].id+'"><b>'+c.ic+" "+c.name+"</b><span>"+c.desc+"</span></a>"}).join("")+"</div>";scrollTo(0,0);return}
 var i=flat.findIndex(function(p){return p.id==id});if(i<0){location.hash="home";return}
 var p=flat[i],pv=flat[i-1],nx=flat[i+1];
 document.title=p.t+" | Data Engineering Hub";tabs(p.c);sidebar(p.c,id);
 art.innerHTML='<div class="crumb"><a href="#home">Home</a> › <a href="#'+p.c.sections[0].pages[0].id+'">'+p.c.name+"</a> › "+p.s.name+"</div><h1>"+p.t+"</h1>"+(p.qz?quiz(p.qz):p.h)+'<div class="rd"><span>Finished this page?</span><button id="rb"></button></div><div class="pn">'+(pv?'<a class="pv" href="#'+pv.id+'">‹ '+pv.t+"</a>":"<span></span>")+(nx?'<a href="#'+nx.id+'">'+nx.t+" ›</a>":"")+"</div>";
 var rb=$("#rb");function paint(){rb.textContent=read[id]?"✓ Read":"Mark as read";rb.classList.toggle("done",!!read[id])}paint();
 rb.onclick=function(){if(read[id])delete read[id];else read[id]=1;saveRead();paint();sidebar(p.c,id)};
 wire(art);toc(art);scrollTo(0,0)}
addEventListener("hashchange",render);render();
