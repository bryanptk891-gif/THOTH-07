self.addEventListener("install", () => {
    self.skipWaiting();
});

self.addEventListener("activate", event => {
    event.waitUntil(self.clients.claim());
});

self.addEventListener("notificationclick", event => {
    event.notification.close();

    const relativeURL = event.notification.data?.url || "./";
    const targetURL = new URL(relativeURL, self.registration.scope).href;

    event.waitUntil(
        self.clients
            .matchAll({
                type: "window",
                includeUncontrolled: true
            })
            .then(clientList => {
                for (const client of clientList) {
                    if ("focus" in client) {
                        client.navigate(targetURL);
                        return client.focus();
                    }
                }

                return self.clients.openWindow(targetURL);
            })
    );
});