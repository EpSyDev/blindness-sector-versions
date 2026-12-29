// BLINDNESS SECTOR 0.14.0 — généré au build
const CACHE = 'bs-0.14.0';
const FICHIERS = ["./","./assets/embleme-CajaEklm.webp","./assets/titre-BjLpy4LP.webp","./assets/poste-CtMl-8aY.webp","./assets/sol-base-nor-DO74tDiL.webp","./assets/sol-base-coul-CPhXWeUQ.webp","./assets/mur-base-nor-Vf4o4Q_3.webp","./assets/sol-base-orm-CaDtLmQM.webp","./assets/mur-base-orm-CtKbdkBz.webp","./assets/plafond-base-coul-CXc0NyIw.webp","./assets/toit-coul-DuieTpJ9.webp","./assets/plafond-base-nor-CafyHw70.webp","./assets/plafond-base-orm-BwA5sLUw.webp","./assets/toit-orm-CaBnH21I.webp","./assets/mur-base-coul-BXXBR-M8.webp","./assets/toit-nor-S7aoGmiX.webp","./assets/panorama-CdId1iq2.webp","./assets/objets-DyF4kpBJ.glb","./assets/bibelots-CVT964LT.glb","./assets/scans-toit-CJ99oBHT.glb","./assets/structure-tAEPWZ8L.glb","./assets/livres-t4M3Va8f.glb","./assets/pupitre-BVkDRxLh.glb","./assets/gant-Dg9BDQ5t.glb","./assets/machines-Cly2cvPb.glb","./assets/reacteur-DHT9Crwl.glb","./assets/antenne-D07hvJoH.glb","./assets/mobilier-CwKyd8Xn.glb","./assets/paroi-coul-QGY3DpXO.webp","./assets/paroi-nor-1ObZKcbF.webp","./assets/paroi-orm-C1H6mtSI.webp","./assets/sol-coul-C31fX7Q2.webp","./assets/plafond-nor-CmL5srTB.webp","./assets/sol-orm-CdRSTwdq.webp","./assets/sol-nor-TEZx7fxG.webp","./assets/plafond-coul-BE6aDt9j.webp","./assets/plafond-orm-D0D_C5yt.webp","./assets/scans-station-Ddzgo-3A.glb","./assets/barlow-condensed-latin-500-normal-BZhxI-S8.woff2","./assets/ibm-plex-mono-latin-600-normal-rgB1DpUr.woff2","./assets/barlow-condensed-latin-700-normal-B9NQhHK3.woff2","./assets/ibm-plex-mono-latin-400-normal-Dm_PoFIZ.woff2","./assets/outils-CapzTSSH.glb","./assets/caveat-latin-700-normal-yP9URLHn.woff2","./assets/scans-base-1Iik6lBN.glb","./assets/ibm-plex-mono-latin-600-normal-DeXYNBV7.woff","./assets/barlow-condensed-latin-500-normal-CgFv4DbK.woff","./assets/ibm-plex-mono-latin-400-normal-O6-GRVqx.woff","./assets/barlow-condensed-latin-700-normal-IaWpoxiT.woff","./assets/index-B0ElQLzX.css","./assets/index-CN4PKsEw.js","./assets/hote.worker-BshP6dAk.js","./icone-192.png","./icone-512.png","./icone-masque-512.png","./manifest.webmanifest"];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FICHIERS))); self.skipWaiting(); });
self.addEventListener('activate', e => e.waitUntil(caches.keys()
  .then(k => Promise.all(k.filter(n => n.startsWith('bs-') && n !== CACHE).map(n => caches.delete(n))))
  .then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return;
  if (r.mode === 'navigate') { e.respondWith(fetch(r).catch(() => caches.match('./', { ignoreSearch: true }))); return; }
  // sons enregistrés : chargés à la demande puis gardés d'une version à l'autre (cache « sons ») ; manifeste réseau d'abord
  if (new URL(r.url).pathname.includes('/sons/')) {
    const manif = r.url.endsWith('manifeste.json');
    e.respondWith(caches.open('sons').then(c => (manif ? Promise.reject() : c.match(r)).then(m => m || Promise.reject())
      .catch(() => fetch(r).then(rep => {
        if (rep.ok) {
          const chemin = new URL(r.url).pathname;
          c.keys().then(k => k.filter(q => new URL(q.url).pathname === chemin && q.url !== r.url).forEach(q => c.delete(q)));
          c.put(r, rep.clone());
        }
        return rep;
      }).catch(() => c.match(r, { ignoreSearch: true })))));
    return;
  }
  e.respondWith(caches.match(r).then(m => m || fetch(r)));
});
