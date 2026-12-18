// From the repository root: node _tools/integrity.mjs
// After reviewing changes to JS or CSS, run with --write and commit the HTML too.
// Photos, PDFs and project text in the HTML do not require regenerating hashes.
import {createHash} from 'node:crypto';
import {readFileSync,writeFileSync} from 'node:fs';
import {resolve,dirname} from 'node:path';
import {fileURLToPath} from 'node:url';
import assert from 'node:assert/strict';

const root=fileURLToPath(new URL('../',import.meta.url));
const pages={
  'index.html':['style.css','boot.js','files.js','main.js','sea.js'],
  'kelola/index.html':['../style.css','kelola.css','../boot.js','../files.js','kelola.js']
};
for(const [page,allowed] of Object.entries(pages)){
  const path=resolve(root,page);
  const html=readFileSync(path,'utf8');
  const scripts=[],assets=[];
  const tags=/<(script src|link rel="stylesheet" href)="([^"?]+)(?:\?[^"]*)?"(?: integrity="[^"]*")?>/g;
  let out=html.replace(tags,(_,attr,file)=>{
    assert(allowed.includes(file),'Unexpected asset on '+page+': '+file);
    assets.push(file);
    const bytes=readFileSync(resolve(dirname(path),file));
    const hash=createHash('sha384').update(bytes).digest();
    const integrity='sha384-'+hash.toString('base64');
    if(attr==='script src')scripts.push("'"+integrity+"'");
    return '<'+attr+'="'+file+'?v='+hash.toString('hex').slice(0,12)+'" integrity="'+integrity+'">';
  });
  assert.deepEqual(assets,allowed);
  assert.equal((out.match(/<script\b/gi)||[]).length,scripts.length);
  assert.doesNotMatch(out,/<style\b|\son[a-z]+\s*=|\sstyle\s*=|unsafe-inline|unsafe-eval/i);
  const csp=/^<meta http-equiv="Content-Security-Policy" content="([^"]+)">/m.exec(out);
  assert(csp && csp.index<out.search(/<(?:script|link)\b/i),'Place the CSP before all resources');
  const dirs=csp[1].split('; ').filter(Boolean);
  for(const rule of ["default-src 'none'","base-uri 'none'","form-action 'none'","object-src 'none'",
    "script-src-attr 'none'","require-trusted-types-for 'script'","trusted-types 'none'"]){
    assert(dirs.includes(rule),'Missing directive: '+rule);
  }
  assert.equal(dirs.filter(d=>d.startsWith('script-src ')).length,1);
  out=out.replace(/script-src [^;]+;/,'script-src '+scripts.join(' ')+';');
  if(process.argv.includes('--write'))writeFileSync(path,out);
  else assert(out===html,'Integrity mismatch in '+page+'. Review the assets and run node _tools/integrity.mjs --write');
  console.log(page+': '+assets.length+' verified assets');
}
