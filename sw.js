// Mode hors ligne : réseau d'abord (pour avoir les dernières questions et positions), cache en secours.
const CACHE = 'affinites-v1';
const FICHIERS = ['./', 'index.html', 'questions.json', 'candidats.json', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png',
  'avatars/jean-bon.svg', 'avatars/sarah-croche.svg', 'avatars/alain-proviste.svg', 'avatars/annie-versaire.svg',
  'avatars/paul-ochon.svg', 'avatars/agathe-zeblouse.svg', 'avatars/jacques-celere.svg', 'avatars/anne-onyme.svg'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FICHIERS)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n !== CACHE).map(n => caches.delete(n)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin) return;
  e.respondWith(
    fetch(e.request).then(r => {
      const copie = r.clone();
      caches.open(CACHE).then(c => c.put(e.request, copie));
      return r;
    }).catch(() => caches.match(e.request, { ignoreSearch: true }))
  );
});
