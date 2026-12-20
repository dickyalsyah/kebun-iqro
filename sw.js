const cacheName = 'kebun-iqro-v2'
const files = ['./','index.html','style.css','app.js','animals.js','lessons.js',
  'app.webmanifest','icon.svg','icon.png','naskh.ttf','nunito.ttf']
self.addEventListener('install', event=>{
  event.waitUntil(caches.open(cacheName).then(cache=>cache.addAll(files)))
})
self.addEventListener('activate', event=>{
  event.waitUntil((async()=>{
    for(const key of await caches.keys()) {
      if(key.startsWith('kebun-iqro-') && key!==cacheName) await caches.delete(key)
    }
    await self.clients.claim()
  })())
})
self.addEventListener('fetch', event=>{
  if(event.request.method==='GET') event.respondWith(
    caches.match(event.request,{cacheName}).then(response=>response || fetch(event.request))
  )
})
