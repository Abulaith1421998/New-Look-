(function(){
"use strict";
var reduce = matchMedia("(prefers-reduced-motion: reduce)").matches, SY=0, cvEl=null;
var $ = function(s,c){return (c||document).querySelector(s)}, $$ = function(s,c){return Array.prototype.slice.call((c||document).querySelectorAll(s))};
$("#yr").textContent = new Date().getFullYear();

/* nav + scroll effects */
var nav=$("#nav"), burger=$("#burger"), menu=$("#menu"), lastY=0, navLock=0, ticking=false, menuY=0;
function setMenu(o){
  if(o===menu.classList.contains("open"))return;
  var root=document.documentElement;
  if(o){
    menuY=window.scrollY;
    document.body.style.setProperty("--menu-scroll-offset",(-menuY)+"px");
    root.classList.add("menu-open");document.body.classList.add("menu-open");
    nav.classList.remove("hide");
    menu.scrollTop=0;
  }else{
    document.body.classList.remove("menu-open");
    document.body.style.removeProperty("--menu-scroll-offset");
    root.style.scrollBehavior="auto";
    root.classList.remove("menu-open");
    window.scrollTo(0,menuY);lastY=menuY;
    root.style.removeProperty("scroll-behavior");
  }
  menu.classList.toggle("open",o);
  burger.setAttribute("aria-expanded",o);
  burger.setAttribute("aria-label",o?"Menü schließen":"Menü öffnen");
}
burger.addEventListener("click",function(){setMenu(!menu.classList.contains("open"))});
$$("a",menu).forEach(function(a){a.addEventListener("click",function(){navLock=Date.now()+1600;setMenu(false)})});
addEventListener("keydown",function(e){if(e.key==="Escape")setMenu(false)});
function onScroll(){
  ticking=false;
  if(menu.classList.contains("open"))return;
  var y=scrollY; SY=y;
  if(cvEl){ /* Schere gleitet von der Hero-Position in die rechte untere Ecke und bleibt dort */
    var pr=Math.min(1,y/(innerHeight*.9)), e=1-Math.pow(1-pr,3);
    cvEl.style.transform=innerWidth<=760?"none":"translateY("+(-(1-e)*innerHeight*.2)+"px) scale("+(1-.55*e)+")";
  }
  nav.classList.toggle("solid",y>40);
  nav.classList.toggle("hide",y>lastY && y>500 && !menu.classList.contains("open") && Date.now()>navLock); lastY=y;
  if(!reduce){
    var h=$("#heroImg"); if(y<innerHeight*1.2) h.style.transform="translateY("+(y*.18)+"px)";
    $$("[data-parallax]").forEach(function(im){var r=im.parentNode.getBoundingClientRect(); if(r.bottom>0&&r.top<innerHeight){var p=(r.top+r.height/2-innerHeight/2)/innerHeight; im.style.transform="translateY("+(p*-8)+"%)"}});
  }
}
addEventListener("scroll",function(){if(!ticking){ticking=true;requestAnimationFrame(onScroll)}},{passive:true});
addEventListener("resize",function(){if(innerWidth>900)setMenu(false)});

/* open now (Europe/Berlin) */
(function(){
  var el=$("#status"); try{
    var f=new Intl.DateTimeFormat("en-GB",{timeZone:"Europe/Berlin",weekday:"short",hour:"2-digit",minute:"2-digit",hour12:false}).formatToParts(new Date()), d={};
    f.forEach(function(p){d[p.type]=p.value});
    var m=(+d.hour%24)*60+ +d.minute, wd=d.weekday, open=false;
    if(["Mon","Tue","Wed","Thu","Fri"].indexOf(wd)>-1) open=m>=540&&m<1140; else if(wd==="Sat") open=m>=540&&m<1080;
    el.className="status"+(open?" open":""); el.textContent=open?"Jetzt geöffnet":"Aktuell geschlossen";
  }catch(e){}
})();

/* prices */
var DATA={
Damen:[
["Haarschnitt",[19,23,25]],["Haarschnitt mit Waschen",[23,28,32]],["Waschen, Schneiden, Föhnen",[30,35,40]],["Dauerwelle",[55,68,95]],
["Strähnen",[50,88,119]],["Strähnen + Schneiden + Föhnen",[69,99,129]],["Färben",[50,89,109]],
["Ansatz färben","ab 40 €"],["Waschen und Legen","ab 30 €"],["Augenbrauen zupfen – neue Form","13 €"],["Augenbrauen sauber zupfen","10 €"],
["Gesicht zupfen","22 €"],["Hochsteckfrisur","ab 85 €"],["Haarverlängerung","nach Absprache"],["Make-up professionell","ab 55 €"]],
Herren:[
["Haarschnitt","ab 18 €"],["Haarschnitt mit Waschen","20 €"],["Schneiden mit Dreikopfmaschine","20 €"],["Bartrasur","13 €"],["Bartrasur mit Muster","ab 15 €"],
["Augenbrauen zupfen","10 €"],["Augenbrauen + Gesicht zupfen","20 €"],["Haare färben","ab 40 €"],["Haarsträhnen","ab 40 €"]],
Kinder:[["Kinder-Haarschneidemaschine","15 €"]]};
var cat="Damen", len=0;
function render(pop){
  var ul=$("#plist"); ul.innerHTML="";
  DATA[cat].forEach(function(r){
    var li=document.createElement("li"), n=document.createElement("span"), d=document.createElement("span"), v=document.createElement("span");
    n.className="name";n.textContent=r[0];d.className="dots";d.setAttribute("aria-hidden","true");
    v.className="val"+(pop?" pop":""); v.textContent=Array.isArray(r[1])?"ab "+r[1][len]+" €":r[1];
    li.appendChild(n);li.appendChild(d);li.appendChild(v);ul.appendChild(li);
  });
  $("#chips").classList.toggle("off",cat!=="Damen");
  $("#plist").setAttribute("aria-labelledby","t-"+cat);
  $("#pnote").textContent = cat==="Damen" ? "Alle Preise sind Ab-Preise und richten sich nach Haarlänge und Aufwand. Die Haarlänge wählen Sie oben aus." : "Die Preise verstehen sich so, wie in der Liste angegeben.";
}
function setCat(c){cat=c;$$(".tab").forEach(function(t){t.setAttribute("aria-selected",t.dataset.cat===c)});render(true)}
$$(".tab").forEach(function(t){t.addEventListener("click",function(){setCat(t.dataset.cat)})});
$$(".chip").forEach(function(c){c.addEventListener("click",function(){len=+c.dataset.len;$$(".chip").forEach(function(x){x.setAttribute("aria-pressed",x===c)});render(true)})});
$$("[data-goto]").forEach(function(a){a.addEventListener("click",function(){setCat(a.dataset.goto)})});
render(false);

/* 3D tilt cards */
if(!reduce && matchMedia("(hover:hover)").matches){
  $$("[data-tilt]").forEach(function(c){
    c.addEventListener("pointermove",function(e){var r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;
      c.style.transform="rotateY("+((x-.5)*10)+"deg) rotateX("+((.5-y)*10)+"deg)";c.style.setProperty("--mx",x*100+"%");c.style.setProperty("--my",y*100+"%")});
    c.addEventListener("pointerleave",function(){c.style.transform=""});
  });
}

/* gallery lightbox */
var imgs=$$("#gal img").map(function(i){return {src:i.src,alt:i.alt}}), cur=0, lb=$("#lb"), lbImg=$("#lbImg"), opener=null;
function show(i){cur=(i+imgs.length)%imgs.length;lbImg.src=imgs[cur].src;lbImg.alt=imgs[cur].alt}
$$("#gal button").forEach(function(b){b.addEventListener("click",function(){opener=b;show(+b.dataset.i);lb.classList.add("open");$(".x",lb).focus()})});
function closeLb(){lb.classList.remove("open");if(opener)opener.focus()}
$(".x",lb).addEventListener("click",closeLb);$(".p",lb).addEventListener("click",function(){show(cur-1)});$(".n",lb).addEventListener("click",function(){show(cur+1)});
lb.addEventListener("click",function(e){if(e.target===lb)closeLb()});
addEventListener("keydown",function(e){if(!lb.classList.contains("open"))return;if(e.key==="Escape")closeLb();if(e.key==="ArrowLeft")show(cur-1);if(e.key==="ArrowRight")show(cur+1)});

/* 3D scissors (Three.js) */
function initScissors(){
  if(!window.THREE)return;
  var cv=$("#scissors"); cvEl=cv; var  R=new THREE.WebGLRenderer({canvas:cv,alpha:true,antialias:true});
  R.setPixelRatio(Math.min(devicePixelRatio,1.5));
  var S=new THREE.Scene(), cam=new THREE.PerspectiveCamera(35,1,.1,50); cam.position.set(0,0,9);
  var gold=new THREE.MeshStandardMaterial({color:0xf0e6ff,metalness:.85,roughness:.22});
  S.add(new THREE.AmbientLight(0xffffff,.55));
  var l1=new THREE.DirectionalLight(0xf0e6ff,1.7);l1.position.set(4,5,6);S.add(l1);
  var l2=new THREE.PointLight(0x9b6dff,2.2,30);l2.position.set(-5,-2,4);S.add(l2);
  function half(sign){
    var g=new THREE.Group(), sh=new THREE.Shape();
    sh.moveTo(-.2,-.11);sh.lineTo(3.4,-.02);sh.lineTo(3.9,.04);sh.lineTo(-.2,.17);sh.closePath();
    var b=new THREE.Mesh(new THREE.ExtrudeGeometry(sh,{depth:.06,bevelEnabled:false}),gold);
    var h=new THREE.Mesh(new THREE.TorusGeometry(.5,.07,16,48),gold);h.position.set(-.85,-.1*sign,.03);h.scale.set(1,1.25,1);
    var neck=new THREE.Mesh(new THREE.CylinderGeometry(.06,.06,.7,12),gold);neck.rotation.z=Math.PI/2;neck.position.set(-.2,0,.03);
    g.add(b,h,neck);return g;
  }
  var pivot=new THREE.Group(), A=half(1), B=half(-1); B.scale.y=-1; B.position.z=.1; pivot.add(A,B); pivot.position.x=-.6; S.add(pivot);
  var mx=0,my=0; addEventListener("pointermove",function(e){mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5});
  function size(){var w=cv.clientWidth,h=cv.clientHeight;if(!w||!h)return;R.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix()}
  addEventListener("resize",size);size();
  var vis=true,t0=performance.now();
  var running=false,lastT=0;
  new IntersectionObserver(function(en){vis=en[0].isIntersecting;if(vis&&!running)tick()}).observe(cv);
  function frame(t){
    var k=(t-t0)/1000, open=reduce?.22:.16+Math.sin(k*1.1)*.07+Math.abs(Math.sin(SY*.006))*.2;
    A.rotation.z=open; B.rotation.z=-open;
    var ry=reduce?-.5:-.5+Math.sin(k*.4)*.25+mx*.4+SY*.0016, rx=reduce?.25:.25+my*.3+Math.sin(SY*.0021)*.25;
    pivot.rotation.set(rx,ry,-.35+(reduce?0:Math.sin(k*.5)*.08));
    pivot.position.y=reduce?0:Math.sin(k*.8)*.12;
    R.render(S,cam);
  }
  function tick(){if(!vis){running=false;return}running=true;var n=performance.now();if(reduce||n-lastT>=22){lastT=n;frame(n)}if(!reduce)requestAnimationFrame(tick);else running=false}
  tick();
  cv.classList.add('ready');
  dispatchEvent(new Event('scroll'));
}
/* three.js erst nach dem Laden der Seite nachladen (schnellerer Start) */
function loadThree(){
  var c=navigator.connection; if(c&&(c.saveData||/2g/.test(c.effectiveType||'')))return;
  var s=document.createElement('script'); s.src='assets/js/vendor/three.min.js'; s.async=true; s.onload=initScissors; document.head.appendChild(s);
}
function whenIdle(){ (window.requestIdleCallback||function(f){setTimeout(f,600)})(loadThree) }
if(document.readyState==='complete') whenIdle(); else addEventListener('load',whenIdle);
})();
