const SHELL='pvz-lucas-shell-v1';
const root=new URL('./',self.location.href);
self.addEventListener('install',e=>{e.waitUntil(caches.open(SHELL).then(c=>c.addAll(['./index.html','./manifest.json','./icon.png','./icon.svg'])).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(self.clients.claim());});
self.addEventListener('fetch',e=>{
 const u=new URL(e.request.url);
 if(e.request.method!=='GET'||u.origin!==root.origin||!u.pathname.startsWith(root.pathname))return;
 if(e.request.mode==='navigate'&&(u.pathname===root.pathname||u.pathname===root.pathname+'index.html')){
 e.respondWith((async()=>{try{const r=await fetch(e.request);if(r.ok){try{const c=await caches.open(SHELL);await c.put(new URL('index.html',root).href,r.clone());}catch(_){}return r;}throw Error('offline');}catch(_){return (await caches.match(new URL('index.html',root).href,{cacheName:SHELL}))||Response.error();}})());}
});