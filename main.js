const projects=[
[64,'Navikara Smart Life Buoy','Saya merancang pelampung penyelamat berbentuk U dari komposit fiberglass. Empat pendorong T200 memungkinkan pelampung bergerak ke berbagai arah. Dalam pengujian, Navikara menarik beban 83,10 kg dengan kecepatan stabil 0,38 m/s. Jangkauan kendali nirkabel mencapai 172,94 m dalam kondisi tanpa penghalang.'],
[57,'Mini eROV V1','Untuk inspeksi bagian dalam pipa, saya merancang robot ringkas dengan tujuh pendorong. Kamera navigasi berada di balik kubah transparan di ujung tabung kedap air. Konfigurasi pendorong membantu pilot menjaga arah di ruang sempit.'],
[40,'eAUV 2024 V2.1','Bersama tim EMOSVER PENS, saya mengembangkan robot bawah air otonom untuk KRBAI 2024. Saya merancang dudukan dua kamera dan mekanisme pelepas muatan, serta menata tabung elektronik dan baterai agar robot tetap seimbang.'],
[46,'ASV Pemantau Tumpahan Minyak','Pada proyek PKM-KC 2024, saya merancang kapal katamaran untuk memantau tumpahan minyak. Dua lambung menopang perangkat pemantauan, sementara susunan pendorong memungkinkan kapal bergerak menyamping tanpa perlu memutar haluan.'],
[29,'Panel Denford Micromill','Saya menata catu daya, driver motor stepper dan terminal di dalam boks kontrol mesin CNC Denford Micromill. Saya menempatkan kipas di dekat komponen penghasil panas dan memasang terminal pada rel DIN agar teknisi mudah menjangkau kabel.'],
[60,'Tuas Kendali Kereta Cepat','Saya membuat prototipe tuas dengan mekanisme roda gigi yang memberi tahanan saat tuas digerakkan. Saya membagi rumah tuas menjadi beberapa bagian agar mudah dicetak dengan printer 3D FDM, dirakit, dan dibongkar kembali.']
];
const english=[
 ['Navikara Smart Life Buoy','I designed a U-shaped fiberglass rescue buoy with four T200 thrusters for movement in any direction. In field tests, Navikara towed an 83.10 kg load at a steady 0.38 m/s. The wireless link reached 172.94 m with a clear line of sight.'],
 ['Mini eROV V1','I designed a compact, seven-thruster vehicle to inspect the inside of pipes. A transparent dome protects the navigation camera at the front of the watertight cylinder. The thruster layout helps the pilot hold a steady heading in tight spaces.'],
 ['eAUV 2024 V2.1','I worked with the EMOSVER team at PENS on an autonomous underwater vehicle for KRBAI 2024. I designed a dual-camera mount and a payload release mechanism, then positioned the battery and electronics cylinders to balance the vehicle.'],
 ['Oil Spill Monitoring ASV','For the 2024 PKM-KC project, I designed a catamaran for oil spill monitoring. Its twin hulls support the monitoring equipment, and the thruster layout lets the vessel move sideways while keeping its heading.'],
 ['Denford Micromill Control Panel','I arranged the power supply, stepper motor drivers and terminals inside a compact CNC control enclosure. I positioned fans near heat sources and used DIN rail terminals to make the wiring easier to service.'],
 ['High-Speed Train Control Lever','I prototyped a lever with a gear mechanism that gives the operator tactile resistance. I split the housing into parts that are easy to print on an FDM printer, assemble and remove.']
];
const $=s=>document.querySelector(s);
const modal=$('dialog');
const routes=['navikara','mini-erov','eauv','asv','micromill','lever'];
const notes=[
 ['Pelampung penyelamat dengan empat pendorong','Rescue buoy with four thrusters'],
 ['Robot inspeksi untuk ruang sempit','Inspection robot for confined spaces'],
 ['Navigasi dua kamera dan pelepas muatan','Dual-camera navigation and payload release'],
 ['Katamaran dengan kendali gerak menyamping','Catamaran with lateral control'],
 ['Tata letak dan pendinginan panel CNC','CNC panel layout and cooling'],
 ['Mekanisme roda gigi dan rumah cetak 3D','Gear mechanism and 3D-printed housing']
];
let current=0;
function gallery(en){
 $('#grid').replaceChildren();
 projects.forEach(([id,title],i)=>{
  const button=document.createElement('button');
  button.setAttribute('aria-haspopup','dialog');
  button.innerHTML='<img loading="lazy" alt="" src="'+id+'.webp"><span aria-hidden="true"></span>'+(en?english[i][0]:title)+'<small>'+notes[i][+en]+'</small>';
  button.onclick=()=>openProject(i);
  $('#grid').append(button);
 });
}
function display(i){
 current=i;
 const [id,title,copy]=projects[i];
 const en=document.documentElement.lang==='en';
 const [name,desc]=en?english[i]:[title,copy];
 $('#count').textContent=(en?'Project ':'Proyek ')+(i+1)+' / '+routes.length;
 $('#detail').textContent=name;
 $('dialog img').src=id+'.webp';
 $('dialog img').alt=name;
 $('dialog p').textContent=desc;
 if(!modal.open)modal.showModal();
 $('.story').scrollTop=0;
}
function openProject(i){
 history.pushState({fromGallery:true},'','#project-'+routes[i]);
 display(i);
}
function navigate(step){
 const i=(current+step+routes.length)%routes.length;
 history.replaceState(history.state,'','#project-'+routes[i]);
 display(i);
}
function closeProject(){
 if(history.state?.fromGallery)history.back();
 else{
  history.replaceState(null,'','#proyek');
  modal.close();
  $('#proyek').scrollIntoView();
 }
}
function followRoute(){
 const i=routes.findIndex(key=>location.hash==='#project-'+key);
 if(i>=0)display(i);
 else if(modal.open)modal.close();
}
window.addEventListener('hashchange',followRoute);
$('#prev').onclick=()=>navigate(-1);
$('#next').onclick=()=>navigate(1);
$('#close').onclick=closeProject;
modal.oncancel=e=>{e.preventDefault();closeProject()};
modal.onkeydown=e=>{
 if(e.key==='ArrowRight'||e.key==='ArrowLeft'){
  e.preventDefault();navigate(e.key==='ArrowRight'?1:-1);
 }
};
modal.onclick=e=>{
 if(e.target!==modal)return;
 const r=modal.getBoundingClientRect();
 if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)closeProject();
};
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
let paused=reduced.matches;
function motion(){
 $('.board').classList.toggle('paused',paused);
 const en=document.documentElement.lang==='en';
 const label=paused?(en?'Play animation':'Putar animasi'):(en?'Pause animation':'Jeda animasi');
 $('#motion').setAttribute('aria-label',label);
 $('#motion').title=label;
}
$('#motion').onclick=()=>{paused=!paused;motion()};
reduced.onchange=()=>{paused=reduced.matches;motion()};
const strings=[...document.querySelectorAll('[data-en]')].map(el=>[el,el.textContent,el.dataset.en]);
function language(lang){
 const en=lang==='en';
 document.documentElement.lang=lang;
 document.title='Ahmad Rifki Ferdian — '+(en?'Mechatronics & Marine Robotics':'Mekatronika & Robotika Maritim');
 strings.forEach(([el,id,eng])=>el.textContent=en?eng:id);
 document.querySelectorAll('.langs button').forEach(btn=>btn.setAttribute('aria-pressed',btn.lang===lang));
 $('#cv').href=en?'CV-Ferdian-EN.pdf':'CV-Ferdian.pdf';
 $('#theme').setAttribute('aria-label',en?'Toggle theme':'Ganti tema');
 $('dialog button').setAttribute('aria-label',en?'Close':'Tutup');
 for(const el of document.querySelectorAll('.craft'))el.setAttribute('aria-label',el.querySelector('img').alt+(en?', tap for details or move with arrow keys':', ketuk untuk detail atau geser dengan tombol panah'));
 gallery(en);motion();
 try{localStorage.bahasa=lang}catch{}
}
document.querySelectorAll('.langs button').forEach(btn=>btn.onclick=()=>language(btn.lang));
let lang='id';
try{if(localStorage.bahasa==='en')lang='en'}catch{}
language(lang);followRoute();
$('#theme').onclick=()=>{
 const dark=document.documentElement.classList.toggle('dark');
 try{localStorage.tema=dark?'gelap':'terang'}catch{}
};
function menu(open){
 $('nav').classList.toggle('open',open);
 $('#menu').setAttribute('aria-expanded',open);
}
document.addEventListener('click',e=>menu(!!e.target.closest('#menu')&&!$('nav').classList.contains('open')));
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&$('nav').classList.contains('open')){menu(false);$('#menu').focus()}
});
$('#menu').addEventListener('click',()=>{
 if(!$('nav').classList.contains('open'))requestAnimationFrame(()=>$('nav a').focus());
});
$('header').addEventListener('focusout',e=>{
 if(e.relatedTarget&&!$('header').contains(e.relatedTarget))menu(false);
});
$('.feature').onclick=()=>openProject(0);
// Use the original CAD colors and let water show through the white backdrop.
function draw(el){
 const img=el.querySelector('img'),canvas=el.querySelector('canvas');
 const w=canvas.width=img.naturalWidth,h=canvas.height=img.naturalHeight;
 const ctx=canvas.getContext('2d');ctx.drawImage(img,0,0);
 const pixels=ctx.getImageData(0,0,w,h),d=pixels.data;
 for(let i=0;i<d.length;i+=4){
  const v=Math.min(d[i],d[i+1],d[i+2]);
  if(v>226)d[i+3]=Math.max(0,(249-v)*11);
 }
 ctx.putImageData(pixels,0,0);el.classList.add('ready');
}
const clamp=(x,a,b)=>Math.min(b,Math.max(a,x));
for(const el of document.querySelectorAll('.craft')){
 const img=el.querySelector('img'),tag=el.querySelector('.tag'),board=el.parentNode;
 img.decode().then(()=>draw(el)).catch(()=>{});
 let start,moved=false;
 function move(x,y){
  const top=el.id==='usv',mid=board.clientHeight/2;
  const left=Math.min(0,tag.offsetLeft),right=Math.max(el.offsetWidth,tag.offsetLeft+tag.offsetWidth);
  el.style.left=clamp(x,16-left,board.clientWidth-right-16)+'px';
  el.style.top=clamp(y,top?9:mid+15,(top?mid:mid*2)-el.offsetHeight-11)+'px';
 }
 el.onpointerdown=e=>{
  if(!e.isPrimary||e.button!==0)return;
  moved=false;el.setPointerCapture(e.pointerId);start=[e.clientX-el.offsetLeft,e.clientY-el.offsetTop,e.clientX,e.clientY];
 };
 el.onpointermove=e=>{
  if(!start||!el.hasPointerCapture(e.pointerId))return;
  if(Math.hypot(e.clientX-start[2],e.clientY-start[3])>5)moved=true;
  if(moved)move(e.clientX-start[0],e.clientY-start[1]);
 };
 el.onclick=e=>{if(!moved||!e.detail)openProject(el.id==='usv'?0:1)};
 el.onlostpointercapture=()=>start=null;
 el.onkeydown=e=>{
  if(e.key==='Enter'||e.key===' '){e.preventDefault();el.click();return}
  const delta={ArrowLeft:[-16,0],ArrowRight:[16,0],ArrowUp:[0,-10],ArrowDown:[0,10]}[e.key];
  if(delta){e.preventDefault();move(el.offsetLeft+delta[0],el.offsetTop+delta[1])}
 };
 new ResizeObserver(()=>{el.style.left='';el.style.top=''}).observe(board);
}

// The pre-rendered water texture stays still. Animate only small foreground elements.
for(let i=0;i<14;i++){
 const bubble=document.createElement('i');
 bubble.className='bubble';
 bubble.style.cssText='left:'+(10+Math.random()*82)+'%;width:'+(2+Math.random()*5)+'px;animation-delay:-'+Math.random()*10+'s;animation-duration:'+(6+Math.random()*7)+'s';
 $('.board').append(bubble);
}
