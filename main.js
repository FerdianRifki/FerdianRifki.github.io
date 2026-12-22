// A single record per project keeps the gallery and its deep link in sync.
const projects=[
 {
  route:'navikara',image:64,group:'marine',
  title:['Navikara Smart Life Buoy','Navikara Smart Life Buoy'],
  note:['Pelampung penyelamat dengan kendali nirkabel dan navigasi GPS.','A remotely controlled rescue buoy with GPS return-to-launch.'],
  description:[
   'Penolong yang masuk ke air ikut berisiko tenggelam. Navikara memungkinkan tim SAR mengirim pelampung dari tepi perairan dan menarik korban kembali. Lambung berbentuk U menyediakan ruang untuk berpegangan. Empat pendorong T200 memungkinkan pelampung bergerak ke samping tanpa memutar haluan.',
   'Rescuers who enter the water put themselves at risk. Navikara lets a SAR team send a buoy from shore and tow the victim back. The U-shaped fiberglass hull provides a handhold. Four T200 thrusters let the buoy move sideways without turning, and GPS guides its return to the launch point.'
  ],
  facts:[
   ['Kontribusi','Contribution','Perancangan lambung, integrasi sistem kendali, dan uji lapangan.','Hull design, control system integration and field testing.'],
   ['Uji tarik','Towing test','Kecepatan stabil 0,38 m/s saat menarik beban 83,10 kg.','Maintained 0.38 m/s while towing 83.10 kg.'],
   ['Uji komunikasi','Radio test','Jangkauan kendali mencapai 172,94 m tanpa penghalang.','Reached a line-of-sight range of 172.94 m.']
  ]
 },
 {
  route:'mini-erov',image:57,group:'marine',
  title:['Mini eROV V1','Mini eROV V1'],
  note:['Robot bawah air untuk inspeksi bagian dalam pipa berdiameter 60 cm.','An underwater inspection robot designed for pipes 60 cm in diameter.'],
  description:[
   'Robot ini dirancang untuk inspeksi pipa berdiameter 60 cm, sehingga lebar robot dan ruang manuvernya sangat terbatas. Desain Mini eROV V1 menempatkan komponen elektronik di dalam satu tabung kedap air. Tujuh pendorong di sekeliling tabung mengatur arah gerak dan menjaga orientasi kamera.',
   'Built to inspect pipes 60 cm in diameter, the vehicle has tight limits on its width and room to steer. Mini eROV V1 houses its electronics in a single watertight cylinder. Seven thrusters around the cylinder control movement and keep the camera aligned with the pipe.'
  ],
  facts:[
   ['Kontribusi','Contribution','Desain mekanik 3D, tata letak pendorong, dan rancangan penutup tabung.','3D mechanical design, thruster layout and cylinder end caps.'],
   ['Sistem optik','Optics','Kubah transparan melindungi kamera depan tanpa menghalangi pandangan.','A transparent dome protects the forward camera while preserving its field of view.'],
   ['Program','Competition','TEKNOFEST 2026, kategori lanjutan sistem bawah air nirawak.','TEKNOFEST 2026, Unmanned Underwater Systems, Advanced Category.']
  ]
 },
 {
  route:'eauv',image:40,group:'marine',
  title:['eAUV 2024 V2.1','eAUV 2024 V2.1'],
  note:['Robot bawah air otonom dengan dua kamera dan mekanisme pelepas muatan.','An autonomous underwater vehicle with two cameras and a payload release mechanism.'],
  description:[
   'Tim EMOSVER PENS mengembangkan eAUV untuk mengenali sasaran dan melepaskan muatan di bawah air. Dua dudukan kamera memperluas bidang pandang. Posisi tabung baterai dan elektronik disesuaikan untuk menjaga keseimbangan saat robot bermanuver.',
   'The EMOSVER PENS team developed this vehicle to locate underwater targets and release a payload. Two camera mounts extend its field of view. The battery and electronics housings are positioned to keep the vehicle balanced as it maneuvers.'
  ],
  facts:[
   ['Kontribusi','Contribution','Perancangan dudukan kamera dan mekanisme pelepas muatan.','Designed the dual-camera mounting system and payload release mechanism.'],
   ['Kompetisi','Competition','Kontes Robot Bawah Air Indonesia 2024.','Indonesian Underwater Robot Contest, 2024.']
  ]
 },
 {
  route:'asv',image:46,group:'marine',
  title:['ASV Pemantau Tumpahan Minyak','Oil Spill Monitoring ASV'],
  note:['Katamaran otonom yang dapat bergeser tanpa mengubah arah haluan.','An autonomous catamaran that can move laterally while holding its heading.'],
  description:[
   'Dua lambung menopang sensor pemantauan kualitas air. Empat pendorong dalam konfigurasi X memungkinkan kapal bergeser ke samping saat mendekati titik pengamatan. Perangkat navigasi dan komunikasi berada di atas garis air agar terlindung dari percikan.',
   'Twin hulls provide a stable platform for water quality sensors. Four thrusters in an X configuration allow the vessel to move sideways as it approaches a sampling point. A raised enclosure keeps the navigation and radio equipment above the waterline.'
  ],
  facts:[
   ['Peran','Role','Ketua tim PKM-KC 2024. Saya merancang lambung, mengatur posisi pendorong, dan mengintegrasikan sensor.','I led the 2024 PKM-KC team, designed the hull, laid out the thrusters and integrated the sensors.'],
   ['Pendanaan','Funding','Program Kreativitas Mahasiswa bidang Karsa Cipta (PKM-KC), 2024.','PKM-KC student innovation research grant, 2024.'],
   ['Poster','Poster','Saya ikut membuat poster sistem navigasi berbasis ArduPilot untuk pemantauan tumpahan minyak. PENS memegang hak cipta poster tersebut.','I co-created a poster on ArduPilot navigation for oil spill monitoring. PENS holds the copyright to the poster.']
  ]
 },
 {
  route:'micromill',image:29,group:'industry',
  title:['Panel Kontrol Denford Micromill','Denford Micromill Control Panel'],
  note:['Tata letak panel CNC yang mempertimbangkan pendinginan dan akses perawatan.','A CNC panel layout designed around airflow and service access.'],
  description:[
   'Ruang di dalam panel CNC harus menampung catu daya, penggerak motor stepper, dan terminal kabel. Kipas diarahkan ke komponen yang menghasilkan panas. Terminal pada rel DIN memudahkan pemeriksaan kabel saat perawatan.',
   'The CNC enclosure must fit a power supply, stepper motor drives and terminal blocks in a confined space. Fans direct airflow across the drives and power supply. DIN rail terminals keep wiring accessible for maintenance.'
  ],
  facts:[
   ['Kontribusi','Contribution','Pemodelan 3D boks panel, penempatan komponen, dan perencanaan jalur kabel.','3D enclosure modeling, component layout and cable routing.'],
   ['Aplikasi','Application','Pembaruan sistem kontrol mesin CNC Denford Micromill.','Control system retrofit for a Denford Micromill CNC machine.']
  ]
 },
 {
  route:'lever',image:60,group:'industry',
  title:['Tuas Kendali Kereta Cepat','High-Speed Train Control Lever'],
  note:['Prototipe tuas dengan mekanisme roda gigi dan rumah modular hasil cetak 3D.','A geared control lever prototype with a modular 3D-printed housing.'],
  description:[
   'Rangkaian roda gigi memberi tahanan mekanis saat tuas digerakkan. Rumah tuas terdiri dari beberapa bagian yang dapat dicetak dan dibongkar secara terpisah sehingga perubahan desain dapat diuji tanpa membuat ulang seluruh prototipe.',
   'A gear train provides tactile resistance as the lever moves. The housing splits into parts that can be printed and removed separately, allowing design changes to be tested without rebuilding the entire prototype.'
  ],
  facts:[
   ['Kontribusi','Contribution','Perancangan roda gigi, dudukan, dan rumah tuas serta pembuatan prototipe.','Gear design, mounting brackets, housing design and prototyping.'],
   ['Fabrikasi','Fabrication','Cetak 3D dengan metode fused deposition modeling (FDM).','Fused deposition modeling (FDM) for the 3D-printed parts.']
  ]
 }
];
const $=s=>document.querySelector(s);
const modal=$('dialog[aria-labelledby="detail"]');
const routes=projects.map(p=>p.route);
let current=0;
let mediaList=[];
let group='all';
function gallery(en){
 const grid=$('#grid');
 const lang=Number(en);
 grid.replaceChildren();
 projects.forEach((project,i)=>{
  if(group!=='all'&&group!==project.group)return;
  const button=$('#project-card').content.firstElementChild.cloneNode(true);
  button.dataset.project=project.route;
  button.querySelector('img').src=project.image+'.webp';
  button.querySelector('strong').prepend(document.createTextNode(project.title[lang]));
  button.querySelector('.description > span').textContent=project.note[lang];
  button.onclick=()=>openProject(i,group);
  grid.append(button);
 });
}
const filters=document.querySelectorAll('.filters button');
for(const filter of filters)filter.onclick=()=>{
 group=filter.dataset.group;
 for(const item of filters)item.setAttribute('aria-pressed',item===filter);
 gallery(document.documentElement.lang==='en');
};
// A gallery selection limits the pager. The independent hero links open the full collection.
function projectOrder(){
 const selected=history.state?.category;
 return projects.flatMap((project,i)=>!selected||selected==='all'||selected===project.group?[i]:[]);
}
function display(i){
 current=i;
 const {image,title,description,facts}=projects[i];
 const lang=Number(document.documentElement.lang==='en');
 const order=projectOrder();
 $('#count').textContent=(lang?'Project ':'Proyek ')+(order.indexOf(i)+1)+' / '+order.length;
 $('#detail').textContent=title[lang];
 modal.querySelector('img').src=image+'.webp';
 modal.querySelector('img').alt=title[lang];
 modal.querySelector('p').textContent=description[lang];
 const list=modal.querySelector('.facts');
 list.replaceChildren();
 for(const fact of facts){
  const row=document.createElement('div');
  const dt=document.createElement('dt'),dd=document.createElement('dd');
  dt.textContent=fact[lang];
  dd.textContent=fact[lang+2];
  row.append(dt,dd);
  list.append(row);
 }
 renderFiles(routes[i],$(".story .files"));
 if(!modal.open)modal.showModal();
 $('.story').scrollTop=0;
}
function openProject(i,category='all'){
 history.pushState({fromGallery:true,category},'','#project-'+routes[i]);
 display(i);
}
function navigate(step){
 const order=projectOrder();
 const i=order[(order.indexOf(current)+step+order.length)%order.length];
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
// Each link is a static, privacy-reviewed excerpt. Modified clicks keep native behavior.
const proof=$('#proof-viewer');
const proofImage=$('#proof-image');
for(const link of document.querySelectorAll('a[data-proof]')){
 if(typeof proof.showModal!=='function')break;
 link.setAttribute('aria-haspopup','dialog');
 link.addEventListener('click',e=>{
  if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey||e.button!==0)return;
  e.preventDefault();
  const heading=link.querySelector('strong')?.textContent;
  const caption=heading||link.closest('dd').previousElementSibling.textContent+
    (link.parentElement.childElementCount>1?' · '+link.textContent:'');
  $('#proof-title').textContent=caption;
  proofImage.alt=caption+' – Ahmad Rifki Ferdian';
  proofImage.src=link.href;
  $('#proof-full').href=link.href;
  proof.showModal();
 });
}
$('#proof-close').onclick=()=>proof.close();
proof.addEventListener('click',e=>{
 if(e.target!==proof)return;
 const box=proof.getBoundingClientRect();
 if(e.clientX<box.left||e.clientX>box.right||e.clientY<box.top||e.clientY>box.bottom)proof.close();
});

const strings=[...document.querySelectorAll('[data-en]')].map(el=>[el,el.textContent,el.dataset.en]);
function language(lang){
 const en=lang==='en';
 document.documentElement.lang=lang;
 document.title='Ahmad Rifki Ferdian — '+(en?'Mechatronics & Robotics':'Mekatronika & Robotika');
 strings.forEach(([el,id,eng])=>el.textContent=en?eng:id);
 for(const link of document.querySelectorAll('.proof-links a')){
  link.setAttribute('aria-label',link.textContent+' · '+link.closest('dd').previousElementSibling.textContent);
 }
 $('#language').title=en?'Bahasa Indonesia':'English';
 $('#language').setAttribute('aria-label',$('#language').title);
 $('#cv').download=en?'CV-Ferdian-EN.pdf':'CV-Ferdian.pdf';
 $('#cv').href=$('#cv').download+'?v=cv20261217';
 $('#theme').setAttribute('aria-label',en?'Toggle theme':'Ganti tema');
 $('#replay').title=en?'Replay intro':'Ulangi intro';
 $('#replay').setAttribute('aria-label',$('#replay').title);
 modal.querySelector('button').setAttribute('aria-label',en?'Close':'Tutup');
 for(const el of document.querySelectorAll('.craft')){
  const name=el.id==='usv'?'Navikara USV':'Mini eROV V1';
  el.setAttribute('aria-label',name+(en?', move with arrow keys':', gerakkan dengan tombol panah'));
  el.title=name;
 }
 gallery(en);
 document.dispatchEvent(new Event('languagechange'));
 try{localStorage.bahasa=lang}catch{}
}
$('#language').onclick=()=>language(document.documentElement.lang==='en'?'id':'en');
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
// Keep the navigation highlight in sync with the visible section and direct links.
const navigation=[...document.querySelectorAll('nav a')];
function activeSection(){
 const end=window.scrollY+window.innerHeight>=document.documentElement.scrollHeight-3;
 const currentLink=end?navigation.at(-1):navigation.filter(a=>$(a.hash).getBoundingClientRect().top<=135).at(-1);
 for(const link of navigation){
  if(link===currentLink){
   if(!link.hasAttribute('aria-current'))link.setAttribute('aria-current','location');
  }else link.removeAttribute('aria-current');
 }
}
window.addEventListener('scroll',activeSection,{passive:true});
window.addEventListener('resize',activeSection);
activeSection();

// Attach approved media formats only. File names are plain text, never HTML.

function renderFiles(folder,container){
 container.replaceChildren();
 for(const file of mediaList||[]){
  if(file.folder!==folder)continue;
  const a=document.createElement('a');
  a.href=file.url;a.target='_blank';a.rel='noopener noreferrer';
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
  img.classList.toggle('original',portrait.file==='0000-cv.webp');
  img.src=portrait.url;
 }
 renderFiles('dokumen',$('#resources .files'));
 $('#resources').hidden=!$('#resources .files').childElementCount;
 if(modal.open)renderFiles(routes[current],$('.story .files'));
}).catch(()=>{});
