self.addEventListener('install', event => {
    self.skipWaiting(); // Paksa SW aktif langsung tanpa menunggu tab ditutup
});

self.addEventListener('fetch', event => {});

self.addEventListener('push', event => {
    const options = {
        body: 'You are hacked by SHADOW-06',
        icon: 'https://cdn-icons-png.flaticon.com/512/1068/1068666.png',
        badge: 'https://cdn-icons-png.flaticon.com/512/1068/1068666.png'
    };
    event.waitUntil(
        self.registration.showNotification('SYSTEM ALERT', options)
    );
});