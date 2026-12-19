/* Стара адреса /crm/: платформа переїхала на /platform/.
   Цей службовий скрипт замінює старий: знімає себе і переводить відкриті вікна на нову адресу. */
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil((async () => {
  await self.registration.unregister();
  for (const c of await self.clients.matchAll({ type: 'window' })) {
    try { await c.navigate(c.url.replace('/crm/', '/platform/')); } catch (_) {}
  }
})()));
