// Service worker بسيط: الشبكة أولًا دايمًا (عشان التحديثات توصل فورًا)، والنسخة المخزّنة بتستخدم بس لو مفيش نت.
// ما بيخزّنش أي بيانات من السيرفر (Supabase)، بس ملفات الواجهة.
const CACHE = "hr-shell-v113";
self.addEventListener("install", (e) => { self.skipWaiting(); });
self.addEventListener("activate", (e) => { e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener("fetch", (e) => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== "GET" || u.origin !== location.origin) return;
  e.respondWith(fetch(r).then((res) => { if (res.ok && /\.(js|css|html|png|jpg|webmanifest)$|\/$/.test(u.pathname)) { const c = res.clone(); caches.open(CACHE).then((x) => x.put(r, c)); } return res; })
    .catch(() => caches.match(r).then((m) => m || (r.mode === "navigate" ? caches.match("index.html") : Response.error()))));
});
