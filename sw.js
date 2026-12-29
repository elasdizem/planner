// Aplicativo instalável: guarda o planner no aparelho para abrir sem internet.
// __VERSAO__ e __ARQUIVOS__ são preenchidos ao gerar o site (vite.config.ts).
// Só entram aqui arquivos do próprio site; dados e chamadas ao Supabase nunca são guardados neste cache.
const PREFIXO = 'planner-2027-', CACHE = PREFIXO + 'e493318cf390', ARQUIVOS = ["assets/Archive-BqdJzu69.js","assets/Calendar-Cx00BJek.js","assets/Dashboard-DvjeAT3l.js","assets/DataPage-CC4q02LH.js","assets/Finance-C7coihHQ.js","assets/Goals-CAuG4GJr.js","assets/Habits-2403GRss.js","assets/Library-DZjapTbR.js","assets/Notes-CYV5vQP5.js","assets/Personalize-BSwMj6gw.js","assets/Preferences-CFUt8mob.js","assets/ProjectPage-Dh57nLOt.js","assets/Projects-CKfLlB1Y.js","assets/Retro-CQ-2b9Ef.js","assets/Stats-RgI1hUeY.js","assets/Studies-D0cmb930.js","assets/SubjectPage-JOhSulWw.js","assets/Tasks-BLjdu7m4.js","assets/altar-D5DsJmcJ.webp","assets/archive-arrow-up-CJ13nTWn.js","assets/asa-D-QX1vWs.webp","assets/borboleta-DfdQeidN.webp","assets/borboleta-vinho-T6GHlFE_.webp","assets/charts-By2F3S1S.js","assets/chevron-right-CwfY5YFi.js","assets/cormorant-garamond-extra-500-italic-D_gpDoXF.woff2","assets/cormorant-garamond-extra-500-normal-DRFtOtZp.woff2","assets/cormorant-garamond-extra-600-normal-Bx2i_AdU.woff2","assets/cormorant-garamond-latin-500-italic-7HhluNuV.woff2","assets/cormorant-garamond-latin-500-normal-X0buVreZ.woff2","assets/cormorant-garamond-latin-600-normal-BJ_2uknN.woff2","assets/cormorant-garamond-latin-ext-500-italic-oH98wB3d.woff2","assets/cormorant-garamond-latin-ext-500-normal-CsR3HZSk.woff2","assets/cormorant-garamond-latin-ext-600-normal-Dbp57tU8.woff2","assets/escamas-Dda7WvHl.webp","assets/escamas-vinho-DZjrBzLH.webp","assets/eye-off-D4MgXcA7.js","assets/felinos-BFx4u-zt.webp","assets/hanken-grotesk-extra-wght-normal-BG6FhH5l.woff2","assets/hanken-grotesk-latin-ext-wght-normal-dVlIs5W7.woff2","assets/hanken-grotesk-latin-wght-normal-BBq6WAQ2.woff2","assets/hibisco-D2rwarkj.webp","assets/index-Bg5tdLOP.css","assets/index-D48DtbaH.js","assets/items-Do8fHle2.js","assets/laca-DN8nRN2c.webp","assets/leopardo-CnWWMNIK.webp","assets/leque-RGlTJ9hw.webp","assets/lirio-Bgoy9-69.webp","assets/lotus-DWIsaVv9.webp","assets/minus-BqDtwsKl.js","assets/notes-BpZqaF2g.js","assets/orquidea-ButptoA5.webp","assets/orquideas-00ZasZ15.webp","assets/ouro-BcZBt8Va.webp","assets/palmeiras-DQcjwibT.webp","assets/palmeiras-vinho-Ml-3S92B.webp","assets/pantera-CnexvxF_.webp","assets/pluma-CdHOiM-7.webp","assets/pluma-vinho-DOOBVkms.webp","assets/samambaia-BHZukA_1.webp","assets/tartarugas-CjakOzCC.webp","assets/tigre-BTTxzjth.webp","assets/tigre-rio-B1nMP-Dw.webp","assets/vitoria-regia-C50-UOPf.webp","assets/with-selector-mQmKLOh0.js","favicon.svg","icones/apple-180.png","icones/icone-192.png","icones/icone-512.png","icones/recorte-512.png","index.html","manifest.webmanifest"]
const INICIO = new URL('index.html', self.registration.scope).href

self.addEventListener('install', (e) => e.waitUntil((async () => {
  const novo = await caches.open(CACHE)
  await Promise.all(ARQUIVOS.map(async (a) => {
    const url = new URL(a, self.registration.scope).href
    // o nome dos arquivos em assets/ muda com o conteúdo: o que já está no aparelho é reaproveitado
    const velho = a.startsWith('assets/') && (await caches.match(url))
    const r = velho || (await fetch(url, { cache: 'reload' }))
    if (!r.ok) throw new Error(`${r.status} em ${a}`)
    await novo.put(url, r)
  }))
})()))

self.addEventListener('activate', (e) => e.waitUntil((async () => {
  for (const k of await caches.keys()) if (k.startsWith(PREFIXO) && k !== CACHE) await caches.delete(k)
  await self.clients.claim()
})()))

self.addEventListener('message', (e) => { if (e.data === 'atualizar') self.skipWaiting() })

self.addEventListener('fetch', (e) => {
  const { request } = e
  if (request.method !== 'GET' || !request.url.startsWith(self.registration.scope)) return
  e.respondWith((async () => {
    const c = await caches.open(CACHE)
    const achado = await c.match(request.mode === 'navigate' ? INICIO : request.url)
    return achado || fetch(request)
  })())
})

self.addEventListener('notificationclick', (e) => {
  e.notification.close()
  e.waitUntil((async () => {
    const [aberta] = await self.clients.matchAll({ type: 'window' })
    return aberta ? aberta.focus() : self.clients.openWindow(self.registration.scope)
  })())
})
