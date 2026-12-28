/* No caching or background market-data collection. Only notification clicks. */
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',event=>event.waitUntil(self.clients.claim()));
self.addEventListener('notificationclick',event=>{
  event.notification.close();
  event.waitUntil((async()=>{
    const tabs=await self.clients.matchAll({type:'window',includeUncontrolled:true});
    const scope=self.registration.scope;
    for(const tab of tabs){if(tab.url.startsWith(scope)&&'focus' in tab){await tab.focus();return}}
    await self.clients.openWindow(scope);
  })());
});
