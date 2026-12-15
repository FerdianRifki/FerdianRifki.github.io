const projects=[
 [
  64,
  "Navikara Smart Life Buoy",
  "Saya mengembangkan pelampung penyelamat berbentuk U agar tim SAR dapat mengarahkannya kepada korban dari jarak jauh. Lambung komposit fiberglass dilengkapi empat pendorong T200 yang memungkinkan gerak ke berbagai arah. Pada uji lapangan, Navikara menarik beban 83,10 kg dengan kecepatan stabil 0,38 m/s. Dalam pengujian terpisah, jangkauan kendali mencapai 172,94 m tanpa penghalang."
 ],
 [
  57,
  "Mini eROV V1",
  "Untuk inspeksi bagian dalam pipa, saya merancang robot bawah air dengan tujuh pendorong di sekeliling tabung elektronik kedap air. Susunan pendorong membantu pilot mempertahankan arah di ruang sempit. Kubah transparan di bagian depan melindungi kamera navigasi sekaligus menjaga bidang pandangnya."
 ],
 [
  40,
  "eAUV 2024 V2.1",
  "Bersama tim EMOSVER PENS, saya mengembangkan robot bawah air otonom untuk Kontes Robot Bawah Air Indonesia 2024. Saya merancang dudukan dua kamera untuk navigasi visual dan mekanisme pelepas muatan. Penempatan baterai serta tabung elektronik memperhitungkan distribusi massa agar robot tetap seimbang saat bermanuver."
 ],
 [
  46,
  "ASV Pemantau Tumpahan Minyak",
  "Dalam program PKM-KC 2024, saya merancang katamaran untuk pemantauan tumpahan minyak. Empat pendorong dalam konfigurasi X memungkinkan kapal bergeser ke samping tanpa mengubah arah haluan. Saya menempatkan perangkat navigasi dan komunikasi di atas garis air untuk melindunginya dari percikan."
 ],
 [
  29,
  "Panel Kontrol Denford Micromill",
  "Saya merancang tata letak panel kontrol mesin CNC Denford Micromill dengan mempertimbangkan ruang pemasangan, pendinginan, dan akses perawatan. Saya menempatkan kipas di dekat penggerak motor stepper dan memasang terminal pada rel DIN agar teknisi dapat memeriksa sambungan kabel dengan mudah."
 ],
 [
  60,
  "Prototipe Tuas Kendali Kereta Cepat",
  "Saya mengembangkan prototipe tuas kendali dengan mekanisme roda gigi yang memberikan tahanan mekanis saat tuas digerakkan. Saya membagi rumah tuas menjadi beberapa bagian agar setiap komponen dapat dicetak dengan metode FDM dan dilepas secara terpisah saat pengujian."
 ]
];
const english=[
 [
  "Navikara Smart Life Buoy",
  "I developed a U-shaped rescue buoy that search and rescue teams can steer remotely. Four T200 thrusters allow the fiberglass hull to move in any direction. In field trials, Navikara towed 83.10 kg at a steady 0.38 m/s. A separate line-of-sight test established a wireless control range of 172.94 m."
 ],
 [
  "Mini eROV V1",
  "I designed a compact, remotely operated vehicle for internal pipe inspections. Seven thrusters arranged around the watertight electronics cylinder help the pilot hold a steady heading in confined spaces. A transparent dome protects the forward camera while preserving its field of view."
 ],
 [
  "eAUV 2024 V2.1",
  "I worked with the EMOSVER team at PENS on an autonomous vehicle for the 2024 Indonesian Underwater Robot Contest. I designed a dual-camera mount for visual navigation and a payload release mechanism. I positioned the battery and electronics cylinders to balance the vehicle during maneuvers."
 ],
 [
  "Oil Spill Monitoring ASV",
  "For a 2024 PKM-KC research project, I designed a catamaran to monitor oil spills. Four thrusters in an X configuration allow the vessel to move sideways while maintaining its heading. I mounted the navigation and communications equipment above the waterline to protect it from spray."
 ],
 [
  "Denford Micromill Control Panel",
  "I designed the layout of a Denford Micromill CNC control enclosure to fit the available space while allowing airflow and service access. I placed fans near the stepper motor drivers and mounted the terminals on DIN rails so technicians could inspect the wiring easily."
 ],
 [
  "High-Speed Train Control Lever",
  "I developed a control lever prototype with a gear mechanism that provides tactile resistance as the operator moves the lever. I divided the housing into modules so each part could be 3D printed using FDM and removed individually during testing."
 ]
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
 renderFiles(routes[i],$(".story .files"));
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
  if(!top)el.style.top=clamp(y,mid+10,mid*2-el.offsetHeight-8)+'px';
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

// Attach approved media formats only. File names are plain text, never HTML.
var mediaList;
function renderFiles(folder,container){
 container.replaceChildren();
 for(const file of mediaList||[]){
  if(file.folder!==folder)continue;
  const a=document.createElement('a');
  a.href=file.url;a.target='_blank';a.rel='noopener';
  if(file.type!=='pdf'){
   const image=new Image();
   image.loading='lazy';image.alt='';image.src=file.url;
   a.append(image);
  }
  const title=document.createElement('span'),format=document.createElement('small');
  title.textContent=file.name;
  format.textContent=file.type.toUpperCase();
  a.append(title,format);
  container.append(a);
 }
}
window.portfolioFiles.then(files=>{
 mediaList=files;
 const portrait=files.find(f=>f.folder==='profil');
 if(portrait){
  const img=$('#portrait');
  img.onload=()=>img.hidden=false;
  img.src=portrait.url;
 }
 renderFiles('dokumen',$('#resources .files'));
 $('#resources').hidden=!$('#resources .files').childElementCount;
 if(modal.open)renderFiles(routes[current],$('.story .files'));
}).catch(()=>{});
