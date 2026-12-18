// GitHub Pages builds the index. Only list files in the portfolio's media folders.
const portfolioFolders=new Set([
  'profil','dokumen','navikara','mini-erov','eauv','asv','micromill','lever'
]);

function portfolioFile(path){
  if(typeof path!=='string'||/[\x00-\x1f\x7f\\\u202a-\u202e\u2066-\u2069]/u.test(path))return null;
  const parts=path.split('/');
  if(parts.length!==4||parts[0]!==''||parts[1]!=='media')return null;
  const [,,folder,file]=parts;
  if(!portfolioFolders.has(folder)||file.startsWith('.')||file!==file.trim())return null;
  const match=/^(.+)\.(jpe?g|png|webp|pdf)$/i.exec(file);
  if(!match)return null;
  const type=match[2].toLowerCase();
  if(folder==='profil'&&type==='pdf')return null;
  // Treat the name as one literal URL segment, including any hashes or query characters.
  let segment;
  try{segment=encodeURIComponent(file)}catch{return null}
  return {folder,file,type,name:match[1].replace(/[-_]+/g,' '),url:'/media/'+folder+'/'+segment};
}

window.portfolioFiles=(async()=>{
  const response=await fetch('/media.json',{
    mode:'same-origin',credentials:'omit',redirect:'error',cache:'no-cache'
  });
  if(!response.ok)throw Error('Media index unavailable');
  const paths=await response.json();
  if(!Array.isArray(paths))throw Error('Invalid media index');
  return paths.map(portfolioFile).filter(Boolean)
    .sort((a,b)=>b.file.localeCompare(a.file,'en',{numeric:true}));
})();
window.portfolioFiles.catch(()=>{});
