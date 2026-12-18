// Run offline with node --test _tools/media.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
const source=readFileSync(new URL('../files.js',import.meta.url),'utf8');
function index(paths,ok=true){
  const window={};
  const fetch=async(url,options)=>{
    assert.equal(url,'/media.json');
    assert.equal(options.mode,'same-origin');
    assert.equal(options.credentials,'omit');
    assert.equal(options.redirect,'error');
    return {ok,json:async()=>paths};
  };
  runInNewContext(source,{window,fetch});
  return window.portfolioFiles;
}
test('keep only supported portfolio files and show the latest portrait first',async()=>{
  const files=await index([
    '/media/profil/0000-cv.webp','/media/profil/2026-12-17.webp',
    '/media/profil/cv.pdf','/media/other/test.jpg','/media/asv/sub/test.png',
    '/media/asv/.test.png','/media/asv/movie.mp4','/media/navikara/outline.svg',
    '/media/navikara/file\\name.pdf','/media/lever/notes\u202e.png',
    '/other/asv/item.webp','https://example.org/a.png',null,42,{},['/media/profil/file.jpg']
  ]);
  assert.deepEqual(Array.from(files,f=>f.file),['2026-12-17.webp','0000-cv.webp']);
});
test('public filenames remain single URL segments',async()=>{
  const [file]=await index(['/media/dokumen/Final #2 & 3.PDF']);
  assert.equal(file.url,'/media/dokumen/Final%20%232%20%26%203.PDF');
  assert.equal(file.type,'pdf');
});
test('malformed and unavailable indexes fail closed',async()=>{
  await assert.rejects(index({}),/Invalid media index/);
  await assert.rejects(index([],false),/unavailable/);
});
