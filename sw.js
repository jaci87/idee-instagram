/* Service worker: salva in cache tutti i file, compreso regole-instagram.json. */
const VERSIONE = "idee-ig-v7";
const FILE = [
  "./",
  "./index.html",
  "./styles.css",
  "./app.js",
  "./ai-config.js",
  "./dati.js",
  "./regole-instagram.json",
  "./settori.json",
  "./pubblici.json",
  "./manifest.webmanifest",
  "./icone/icona-192.png",
  "./icone/icona-512.png",
  "./icone/icona-maskable-512.png",
  "./icone/icona.svg"
];

self.addEventListener("install", (evento) => {
  evento.waitUntil(
    caches
      .open(VERSIONE)
      /* Un file mancante non deve bloccare l'installazione degli altri. */
      .then((cache) => Promise.all(FILE.map((f) => cache.add(f).catch(() => null))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (evento) => {
  evento.waitUntil(
    caches
      .keys()
      .then((nomi) => Promise.all(nomi.filter((n) => n !== VERSIONE).map((n) => caches.delete(n))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (evento) => {
  const richiesta = evento.request;
  if (richiesta.method !== "GET") return;
  const url = new URL(richiesta.url);
  if (url.origin !== location.origin) return;
  /* ?rete=1 serve al controllo aggiornamenti: quella richiesta va sempre in rete. */
  if (url.searchParams.has("rete")) return;

  evento.respondWith(
    caches.match(richiesta, { ignoreSearch: true }).then((risposta) => {
      if (risposta) {
        // Aggiorna in background, ma serve subito la copia locale.
        fetch(richiesta)
          .then((nuova) => {
            if (nuova && nuova.ok) caches.open(VERSIONE).then((c) => c.put(richiesta, nuova.clone()));
          })
          .catch(() => {});
        return risposta;
      }
      return fetch(richiesta)
        .then((nuova) => {
          if (nuova && nuova.ok) {
            const copia = nuova.clone();
            caches.open(VERSIONE).then((c) => c.put(richiesta, copia));
          }
          return nuova;
        })
        .catch(() => caches.match("./index.html"));
    })
  );
});
