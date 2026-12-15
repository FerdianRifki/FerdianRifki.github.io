const $=s=>document.querySelector(s);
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
const clamp=(x,a,b)=>Math.min(b,Math.max(a,x));
for(const el of document.querySelectorAll('.craft')){
 let start;
 const move=(x,y)=>{
  const water=$('.water'),rov=el.id==='rov',w=water.clientWidth;
  el.style.left=clamp(x,rov?10:80,w-el.clientWidth-(rov?72:8))+'px';
  if(rov)el.style.top=clamp(y,water.offsetTop+10,water.offsetTop+water.clientHeight-el.clientHeight-56)+'px';
 };
 el.onpointerdown=e=>{
  el.setPointerCapture(e.pointerId);
  start=[e.clientX-el.offsetLeft,e.clientY-el.offsetTop];
 };
 el.onpointermove=e=>{if(start&&el.hasPointerCapture(e.pointerId))move(e.clientX-start[0],e.clientY-start[1])};
 el.onlostpointercapture=()=>start=null;
 el.onkeydown=e=>{
  let delta={ArrowLeft:[-18,0],ArrowRight:[18,0],ArrowUp:[0,-14],ArrowDown:[0,14]}[e.key];
  if(delta){e.preventDefault();move(el.offsetLeft+delta[0],el.offsetTop+delta[1])}
 };
 window.addEventListener('resize',()=>{el.style.left='';el.style.top=''});
}
const projects=[
[64,'Navikara Smart Life Buoy','Saya merancang pelampung penyelamat berbentuk U dari komposit fiberglass. Empat pendorong T200 memungkinkan pelampung bergerak ke berbagai arah. Dalam pengujian, Navikara menarik beban 83,10 kg dengan kecepatan stabil 0,38 m/s. Jangkauan kendali nirkabel mencapai 172,94 m dalam kondisi tanpa penghalang.'],
[57,'Mini eROV V1','Untuk inspeksi bagian dalam pipa, saya merancang robot ringkas dengan tujuh pendorong. Kamera navigasi berada di balik kubah transparan di ujung tabung kedap air. Konfigurasi pendorong membantu pilot menjaga arah di ruang sempit.'],
[40,'eAUV 2024 V2.1','Bersama tim EMOSVER PENS, saya mengembangkan robot bawah air otonom untuk KRBAI 2024. Saya merancang dudukan dua kamera dan mekanisme pelepas muatan, serta menata tabung elektronik dan baterai agar robot tetap seimbang.'],
[46,'ASV Pemantau Tumpahan Minyak','Pada proyek PKM-KC 2024, saya merancang kapal katamaran untuk memantau tumpahan minyak. Dua lambung menopang perangkat pemantauan, sementara susunan pendorong memungkinkan kapal bergerak menyamping tanpa perlu memutar haluan.'],
[29,'Panel Denford Micromill','Saya menata catu daya, driver motor stepper dan terminal di dalam boks kontrol mesin CNC Denford Micromill. Saya menempatkan kipas di dekat komponen penghasil panas dan memasang terminal pada rel DIN agar teknisi mudah menjangkau kabel.'],
[60,'Tuas Kendali Kereta Cepat','Saya membuat prototipe tuas dengan mekanisme roda gigi yang memberi tahanan saat tuas digerakkan. Saya membagi rumah tuas menjadi beberapa bagian agar mudah dicetak dengan printer 3D FDM, dirakit, dan dibongkar kembali.']
];
const modal=$('dialog');
for(const [id,name,desc] of projects){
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
}
modal.onclick=e=>{if(e.target===modal){const r=modal.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)modal.close()}};
