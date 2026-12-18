const find=s=>document.getElementById(s),folder=find('folder'),root='https://github.com/FerdianRifki/FerdianRifki.github.io/';
const translations=[...document.querySelectorAll('[data-en]')].map(el=>[el,el.textContent,el.dataset.en]);
let en=false,previewURL;
try{en=localStorage.bahasa==='en'}catch{}
function render(){
 document.documentElement.lang=en?'en':'id';
 find('lang').textContent=en?'Indonesia':'English';
 translations.forEach(([el,id,eng])=>el.textContent=en?eng:id);
 const target=folder.value,portrait=target==='profil';
 find('upload').removeAttribute('href');
 find('manage').removeAttribute('href');
 if(!portfolioFolders.has(target))return;
 find('check').hidden=!portrait;
 find('tip').textContent=portrait?
 (en?'Use a 4:5 JPG, PNG or WebP portrait. Name it 2026-12-15.jpg using the upload date. If there are several photos, the highest filename in natural order is shown.':'Gunakan foto JPG, PNG atau WebP berasio 4:5. Beri nama sesuai tanggal unggah, misalnya 2026-12-15.jpg. Jika ada beberapa foto, situs menampilkan nama berkas terakhir dalam urutan abjad dan angka.'):
 (en?'Choose a PDF, JPG, PNG or WebP. The filename becomes the title. Use a descriptive name such as Prototype-testing.pdf.':'Gunakan PDF, JPG, PNG atau WebP. Nama berkas menjadi judul. Gunakan nama yang jelas, misalnya Pengujian-prototipe.pdf.');
 find('upload').href=root+'upload/main/media/'+target;
 find('manage').href=root+'tree/main/media/'+target;
 window.portfolioFiles.then(files=>{
  const items=find('items');items.replaceChildren();
  for(const f of files.filter(f=>f.folder===target)){
   const li=document.createElement('li'),a=document.createElement('a');a.href=f.url;a.textContent=f.file;a.target='_blank';a.rel='noopener noreferrer';li.append(a);
   if(portrait&&!items.childElementCount)li.append(en?' · Active':' · Aktif');
   items.append(li);
  }
  if(!items.childElementCount)items.textContent=en?'No files in this folder yet.':'Belum ada berkas di folder ini.';
 }).catch(()=>find('items').textContent=en?'Index unavailable. Check the folder on GitHub.':'Daftar belum tersedia. Periksa folder di GitHub.');
}
folder.onchange=render;find('lang').onclick=()=>{en=!en;render()};
find('photo').onchange=()=>{
 const file=find('photo').files[0],img=find('preview');
 if(previewURL)URL.revokeObjectURL(previewURL);
 img.removeAttribute('src');
 img.hidden=true;find('error').textContent='';
 if(!file)return;
 img.onerror=()=>find('error').textContent=en?'Choose a JPG, PNG or WebP image.':'Pilih gambar JPG, PNG atau WebP.';
 if(!/^image\/(jpeg|png|webp)$/.test(file.type))return img.onerror();
 img.onload=()=>img.hidden=false;
 previewURL=URL.createObjectURL(file);img.src=previewURL;
};
// Keep the controls unavailable in embedded pages, even if JavaScript is disabled.
if (window.self === window.top) {
  render();
  find('manager').hidden=false;
  find('standalone').hidden=true;
}
