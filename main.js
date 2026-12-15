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
  button.innerHTML='<img loading="lazy" alt="" src="'+id+'.webp"><span aria-hidden="true"></span>'+name;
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
$('.feature').onclick=()=>$('#grid button').click();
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
 let start;
 function move(x,y){
  const top=el.id==='usv',mid=board.clientHeight/2;
  const left=Math.min(0,tag.offsetLeft),right=Math.max(el.offsetWidth,tag.offsetLeft+tag.offsetWidth);
  el.style.left=clamp(x,16-left,board.clientWidth-right-16)+'px';
  el.style.top=clamp(y,top?9:mid+15,(top?mid:mid*2)-el.offsetHeight-11)+'px';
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

// Render the two water layers once. Animate only the small surface ripples and bubbles.
function ocean(){
 const canvas=$('.ocean'),ctx=canvas.getContext('2d'),w=canvas.width,h=canvas.height;
 const frame=ctx.createImageData(w,h),rgb=frame.data;
 let seed=612;
 const rand=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);
 const table=Float32Array.from({length:65536},rand);
 const smooth=t=>t*t*(3-2*t),mix=(a,b,t)=>a+(b-a)*t;
 function noise(x,y){
  const ix=Math.floor(x),iy=Math.floor(y),j=ix+iy*256;
  const u=smooth(x-ix),v=smooth(y-iy);
  return mix(mix(table[j&65535],table[(j+1)&65535],u),mix(table[(j+256)&65535],table[(j+257)&65535],u),v);
 }
 function surf(x,y){
  const a=noise(x*3,y*2),b=noise(x*9,y*7);
  return .44*noise(x*10+a*2,y*29+a*3)+.29*noise(x*19+b,y*54+a*6)+.18*noise(x*42+b*4,y*107+b*6)+.09*noise(x*109+a*9,y*246+b*11);
 }
 for(let i=0;i<w;i++){
  const x=i/w;
  const line=.49+.008*Math.sin(18*x)+.01*noise(9*x,0)+.004*noise(58*x,9)+.002*rand();
  for(let j=0;j<h;j++){
   const y=j/h,d=y-line,k=(j*w+i)*4;
   let r,g,b;
   if(d<0){
    const wave=surf(x,y),light=Math.pow(1-x,1.7)*.38;
    const shade=(wave-.5)*1.45+light+.18*noise(x*3,y*6);
    const gleam=Math.pow(Math.max(0,wave-.54),3)*3900*(.2+light*3);
    r=23+shade*73+gleam;g=99+shade*102+gleam;b=126+shade*88+gleam;
   }else{
    const ray=x+d*.52+.035*noise(x*5,1);
    const beam=.52*noise(ray*14,1)+.27*noise(ray*36,5)+.15*noise(ray*77,5)+.06*noise(ray*157,3);
    const light=Math.exp(-d*4.4)*(.55+.96*beam)*(1.12-.43*x);
    const shine=Math.exp(-d*23)*(24+55*beam)+Math.exp(-d*80)*surf(x,1-d)*83;
    r=4+light*15+shine;g=35+light*99+shine;b=55+light*104+shine;
   }
   const glow=Math.exp(-Math.abs(d)*350)*(84+rand()*75),grain=(rand()-.5)*6;
   rgb[k]=r+glow+grain;rgb[k+1]=g+glow+grain;rgb[k+2]=b+glow+grain;rgb[k+3]=255;
  }
 }
 ctx.putImageData(frame,0,0);
 for(let i=0;i<550;i++){
  const x=rand()*w,y=(.55+.45*rand())*h;
  ctx.fillStyle='rgba(219,252,255,'+(.07+rand()*.37)+')';
  ctx.beginPath();ctx.arc(x,y,rand()*1.7,0,Math.PI*2);ctx.fill();
 }
 if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
  for(let i=0;i<14;i++){
   const bubble=document.createElement('i');
   bubble.className='bubble';
   bubble.style.cssText='left:'+(10+rand()*82)+'%;width:'+(2+rand()*5)+'px;animation-delay:-'+rand()*10+'s;animation-duration:'+(6+rand()*7)+'s';
   $('.board').append(bubble);
  }
 }
}
ocean();
