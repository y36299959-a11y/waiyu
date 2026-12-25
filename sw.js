const prefix='waiyu-'+self.registration.scope+'-';
const cacheName=prefix+'17947acbb8022a47';
const root=new URL('./',self.location.href).href;
const files=['./','./index.html','./app.js','./style.css','./manifest.webmanifest',
  './assets/day.webp','./assets/night.webp','./assets/day-wide.webp','./assets/night-wide.webp',
  './assets/icon-192.png','./assets/icon-512.png'].map(file=>new URL(file,root).href);
self.addEventListener('install',event=>{
  event.waitUntil(caches.open(cacheName).then(store=>store.addAll(files.map(url=>new Request(url,{cache:'reload'})))).then(()=>self.skipWaiting()));
});
self.addEventListener('activate',event=>{
  event.waitUntil(caches.keys().then(names=>Promise.all(names.filter(n=>n.startsWith(prefix)&&n!==cacheName).map(n=>caches.delete(n)))).then(()=>self.clients.claim()));
});
self.addEventListener('fetch',event=>{
  const url=new URL(event.request.url);url.search='';url.hash='';
  if(event.request.method!=='GET'||!files.includes(url.href))return;
  event.respondWith(caches.open(cacheName).then(c=>c.match(url.href)).then(r=>r||fetch(event.request)));
});
