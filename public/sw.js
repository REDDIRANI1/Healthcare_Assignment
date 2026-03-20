self.addEventListener("install", () => {
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener("message", (event) => {
  if (event.data?.type !== "SHOW_NOTIFICATION") {
    return;
  }

  const title = event.data.title || "Healthcare Update";
  const body = event.data.body || "A new event has occurred.";
  self.registration.showNotification(title, {
    body,
    icon: "/vite.svg",
  });
});
