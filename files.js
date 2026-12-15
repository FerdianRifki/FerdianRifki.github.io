// GitHub Pages rebuilds this index when the owner commits new media.
window.portfolioFiles = (async () => {
 const response = await fetch('/media.json',{cache:'no-cache'});
 if(!response.ok) throw Error('Media index unavailable');
 const paths = await response.json();
 if(!Array.isArray(paths)) throw Error('Invalid media index');
 return paths.flatMap(path=>{
  const match=/^[/]media[/]([a-z-]+)[/]([^/]+)[.](jpg|jpeg|png|webp|pdf)$/i.exec(path);
  if(!match)return [];
  const [,folder,name,ext]=match;
  const type=ext.toLowerCase();
  if(folder==='profil'&&type==='pdf')return [];
  return [{folder,name:name.replace(/[-_]+/g,' '),file:name+'.'+ext,type,
   url:path.split('/').map(encodeURIComponent).join('/')}];
 }).sort((a,b)=>b.file.localeCompare(a.file,'en',{numeric:true}));
})();
window.portfolioFiles.catch(()=>{});
