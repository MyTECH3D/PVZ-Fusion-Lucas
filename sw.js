// Offline shell and existing asset cache. Never clear game saves or user data.
const SHELL='pvz-lucas-shell-v2';
const BUILD='pvz-lucas-build-30662c8';
const root=new URL('./',self.location.href);
const shellURLs=['index.html','manifest.json','icon.png','icon.svg'].map(p=>new URL(p,root).href);
self.addEventListener('install',event=>{
  event.waitUntil((async()=>{
    const cache=await caches.open(SHELL);
    await cache.addAll(shellURLs.map(url=>new Request(url,{cache:'reload'})));
    await self.skipWaiting();
  })());
});
self.addEventListener('activate',event=>event.waitUntil(self.clients.claim()));
async function navigate(request){
  let cache;
  try{cache=await caches.open(SHELL)}catch(_){return fetch(request)}
  const ctrl=new AbortController(),timer=setTimeout(()=>ctrl.abort(),4500);
  try{
    const result=await fetch(request,{signal:ctrl.signal,cache:'no-cache'});
    if(!result.ok)throw Error('HTTP '+result.status);
    try{await cache.put(shellURLs[0],result.clone())}catch(_){}
    return result;
  }catch(_){
    return (await cache.match(shellURLs[0]))||Response.error();
  }finally{clearTimeout(timer)}
}
self.addEventListener('fetch',event=>{
  const request=event.request,url=new URL(request.url);
  if(request.method!=='GET'||url.origin!==root.origin||!url.pathname.startsWith(root.pathname))return;
  if(request.mode==='navigate'&&(url.pathname===root.pathname||url.pathname===root.pathname+'index.html')){
    event.respondWith(navigate(request));return;
  }
  // Build parts are installed and size-verified by the page, not duplicated here.
  if(url.pathname.startsWith(root.pathname+'Build/')&&!request.headers.has('Range')){
    event.respondWith((async()=> (await caches.match(url.href,{cacheName:BUILD}).catch(()=>null))||fetch(request))());return;
  }
  if(shellURLs.includes(url.href)){
    event.respondWith((async()=> (await caches.match(url.href,{cacheName:SHELL}).catch(()=>null))||fetch(request))());
  }
});