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
function gallery(en){
 $('#grid').replaceChildren();
 projects.forEach(([id,title,copy],i)=>{
  const [name,desc]=en?english[i]:[title,copy];
  const button=document.createElement('button');
  button.innerHTML='<img loading="lazy" alt="" src="'+id+'.webp"><span aria-hidden="true">↗</span>'+name;
  button.onclick=()=>{
   $('#detail').textContent=name;
   $('dialog img').src=id+'.webp';
   $('dialog img').alt=name;
   $('dialog p').textContent=desc;
   modal.showModal();modal.scrollTop=0;
  };
  $('#grid').append(button);
 });
}
modal.onclick=e=>{
 if(e.target!==modal)return;
 const r=modal.getBoundingClientRect();
 if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)modal.close();
};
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
 for(const el of document.querySelectorAll('.craft'))el.setAttribute('aria-label',el.querySelector('img').alt+(en?', drag or use arrow keys':', seret atau gunakan tombol panah'));
 gallery(en);
 try{localStorage.bahasa=lang}catch{}
}
document.querySelectorAll('.langs button').forEach(btn=>btn.onclick=()=>language(btn.lang));
let lang='id';
try{if(localStorage.bahasa==='en')lang='en'}catch{}
language(lang);
$('#theme').onclick=()=>{
 const dark=document.documentElement.classList.toggle('dark');
 try{localStorage.tema=dark?'gelap':'terang'}catch{}
};
function menu(open){
 $('nav').classList.toggle('open',open);
 $('#menu').setAttribute('aria-expanded',open);
}
document.addEventListener('click',e=>menu(!!e.target.closest('#menu')&&!$('nav').classList.contains('open')));
document.addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)});
// Derive a technical drawing from the original CAD projection, retaining part outlines.
function draw(el){
 const img=el.querySelector('img'),canvas=el.querySelector('canvas');
 const w=canvas.width=img.naturalWidth,h=canvas.height=img.naturalHeight;
 const ctx=canvas.getContext('2d');
 ctx.drawImage(img,0,0);
 const pixels=ctx.getImageData(0,0,w,h),data=pixels.data;
 const gray=new Float32Array(w*h);
 for(let i=0;i<gray.length;i++)gray[i]=(data[i*4]+data[i*4+1]+data[i*4+2])/3;
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){
  const i=y*w+x;
  let edge=0;
  if(x>2&&x<w-3&&y>2&&y<h-3){
   edge=Math.hypot(gray[i+2]-gray[i-2],gray[i+w*2]-gray[i-w*2]);
  }
  const ink=Math.min(245,Math.max(0,edge-4)*2.8+(255-gray[i])*.38);
  data[i*4]=data[i*4+1]=data[i*4+2]=255-ink;
 }
 ctx.putImageData(pixels,0,0);el.classList.add('ready');
}
const clamp=(x,a,b)=>Math.min(b,Math.max(a,x));
for(const el of document.querySelectorAll('.craft')){
 const img=el.querySelector('img'),tag=el.querySelector('.tag'),board=el.parentNode;
 img.decode().then(()=>draw(el)).catch(()=>{});
 let start;
 function move(x,y){
  const top=el.id==='usv',mid=board.clientHeight/2;
  const left=Math.min(0,tag.offsetLeft),right=Math.max(el.offsetWidth,tag.offsetLeft+tag.offsetWidth);
  el.style.left=clamp(x,-left,board.clientWidth-right)+'px';
  el.style.top=clamp(y,top?0:mid+3,(top?mid:mid*2)-el.offsetHeight-5)+'px';
 }
 el.onpointerdown=e=>{
  el.setPointerCapture(e.pointerId);start=[e.clientX-el.offsetLeft,e.clientY-el.offsetTop];
 };
 el.onpointermove=e=>{if(start&&el.hasPointerCapture(e.pointerId))move(e.clientX-start[0],e.clientY-start[1])};
 el.onlostpointercapture=()=>start=null;
 el.onkeydown=e=>{
  const delta={ArrowLeft:[-16,0],ArrowRight:[16,0],ArrowUp:[0,-10],ArrowDown:[0,10]}[e.key];
  if(delta){e.preventDefault();move(el.offsetLeft+delta[0],el.offsetTop+delta[1])}
 };
 new ResizeObserver(()=>{el.style.left='';el.style.top=''}).observe(board);
}
