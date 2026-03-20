export async function registerServiceWorker(): Promise<void> {
  if (!("serviceWorker" in navigator)) {
    return;
  }
  await navigator.serviceWorker.register("/sw.js");
}

export async function requestPermissionAndNotify(): Promise<void> {
  if (!("Notification" in window)) {
    throw new Error("Notifications are not supported in this browser.");
  }

  const permission = await Notification.requestPermission();
  if (permission !== "granted") {
    throw new Error("Notification permission denied.");
  }

  const registration = await navigator.serviceWorker.getRegistration();
  if (registration) {
    registration.active?.postMessage({
      type: "SHOW_NOTIFICATION",
      title: "Healthcare Alert",
      body: "New patient vitals have been updated.",
    });
    return;
  }

  new Notification("Healthcare Alert", {
    body: "New patient vitals have been updated.",
  });
}
