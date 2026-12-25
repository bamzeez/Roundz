const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto');
const root=__dirname,publicDir=path.join(root,'public'),assets=path.join(publicDir,'assets');
const candidates=[process.env.EVOYCE_SOURCE,path.resolve(root,'../design-review/mockup/evoyce.fragment.html'),path.resolve(root,'../../outputs/evoyce-claude-fixes/design-review/mockup/evoyce.fragment.html')].filter(Boolean);
const sourcePath=candidates.find(p=>fs.existsSync(p));if(!sourcePath)throw new Error('R3 source missing. Set EVOYCE_SOURCE to design-review/mockup/evoyce.fragment.html.');
const source=fs.readFileSync(sourcePath,'utf8'),scripts=[...source.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m=>m[1]),styles=[...source.matchAll(/<style>([\s\S]*?)<\/style>/g)].map(m=>m[1]);
if(scripts.length!==3||styles.length!==4)throw new Error('Unexpected R3 source structure.');
let markup=source.replace(/<script>[\s\S]*?<\/script>/g,'').replace(/<style>[\s\S]*?<\/style>/g,'');
const read=name=>fs.readFileSync(path.join(root,'src',name),'utf8');
let mobile=scripts[0],admin=scripts[1];
const initMarker="(()=>{\nconst root=document.getElementById('ev-mobile-concept')";
if(!mobile.includes(initMarker))throw new Error('Mobile initialization marker missing.');
mobile=mobile.replace(initMarker,'window.evPrototypeStore.hydrate();\n'+initMarker);
const bootStart=mobile.indexOf('if(!window.openai?.widgetState?.modelContent?.mode){S.cpBooting=true;'),bootEnd=mobile.indexOf('\nif(globalThis.Tweak)',bootStart);
if(bootStart<0||bootEnd<0)throw new Error('Mobile boot marker missing.');
mobile=mobile.slice(0,bootStart)+read('mobile-runtime.js')+'\n'+mobile.slice(bootEnd);
mobile=mobile.replace(/^if\(globalThis.Tweak\).*$/gm,'');
const adminBoot="renderQueue();renderReport();renderDepts();select('wifi',false);const saved=";
const adminStart=admin.indexOf(adminBoot),adminEnd=admin.indexOf('\nif(globalThis.Tweak)',adminStart);
if(adminStart<0||adminEnd<0)throw new Error('Administration boot marker missing.');
admin=admin.slice(0,adminStart)+read('admin-runtime.js')+"\nrenderQueue();renderReport();renderDepts();select('wifi',false);\n"+admin.slice(adminEnd);
admin=admin.replace(/^if\(globalThis.Tweak\).*$/gm,'');
// Host state is deliberately not part of the functional app's persistence contract.
mobile=mobile.replaceAll('window.openai?.widgetState','null');admin=admin.replaceAll('window.openai?.widgetState','null');
for(const [oldText,newText]of [['in this preview','in this demo workspace'],['local preview','local demo workspace'],['Listening · Preview','Listening · Demo'],['Dictate this answer','Try sample dictation']]){mobile=mobile.replaceAll(oldText,newText);admin=admin.replaceAll(oldText,newText);markup=markup.replaceAll(oldText,newText);}
markup=markup.replaceAll('Design preview · Fictional data','Functional demo · Fictional data').replaceAll('Local preview only. No file is sent to a server.','Stored on this browser. No file is sent to a server.');
fs.mkdirSync(assets,{recursive:true});
fs.writeFileSync(path.join(assets,'mobile-core.js'),mobile);fs.writeFileSync(path.join(assets,'admin-core.js'),admin);fs.writeFileSync(path.join(assets,'product.css'),styles.join('\n'));
for(const file of ['store.js','app-shell.js','app.css'])fs.copyFileSync(path.join(root,'src',file),path.join(assets,file));
const icon=path.join(publicDir,'vendor/lucide.min.js');if(!fs.existsSync(icon))throw new Error('Bundled Lucide is missing.');
const html=`<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><meta name="theme-color" content="#5f43b8"><meta name="description" content="eVoyce mobile rounding and employee experience — persistent local demo"><title>eVoyce</title><link rel="icon" type="image/svg+xml" href="./icon.svg"><link rel="manifest" href="./manifest.webmanifest"><link rel="apple-touch-icon" href="./icon.svg"><link rel="stylesheet" href="./assets/product.css"><link rel="stylesheet" href="./assets/app.css"><script src="./vendor/lucide.min.js" defer></script><script src="./assets/store.js" defer></script><script src="./assets/mobile-core.js" defer></script><script src="./assets/admin-core.js" defer></script><script src="./assets/app-shell.js" defer></script></head><body>${markup}\n${read('shell.html')}\n<noscript>This prototype requires JavaScript to run its interactive workflows.</noscript></body></html>`;
fs.writeFileSync(path.join(publicDir,'index.html'),html);
const files=['./','./index.html','./manifest.webmanifest','./icon.svg','./vendor/lucide.min.js',...fs.readdirSync(assets).map(f=>'./assets/'+f)];
const version=crypto.createHash('sha256').update(files.filter(f=>f!=='./').map(f=>fs.readFileSync(path.join(publicDir,f))).join('')).digest('hex').slice(0,12);
fs.writeFileSync(path.join(publicDir,'sw.js'),`const CACHE='evoyce-functional-${version}';const ASSETS=${JSON.stringify(files)};\nself.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS)).then(()=>self.skipWaiting())));\nself.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('evoyce-functional-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));\nself.addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==self.location.origin)return;e.respondWith(fetch(e.request).catch(()=>caches.match(e.request).then(c=>c||(e.request.mode==='navigate'?caches.match('./index.html'):Response.error()))));});\n`);
fs.writeFileSync(path.join(root,'build-info.json'),JSON.stringify({version:'0.1.0',sourceCommit:'c9e785dd2ad9de81ffbddfd80287ff0c13dcea54',sourceSha256:crypto.createHash('sha256').update(source).digest('hex'),cacheVersion:version,mobileSections:45,adminSections:17},null,2)+'\n');
console.log(JSON.stringify({source:sourcePath,cacheVersion:version,files:files.length,htmlBytes:Buffer.byteLength(html)}));
