
importScripts("https://www.gstatic.com/firebasejs/10.14.1/firebase-app-compat.js");
importScripts("https://www.gstatic.com/firebasejs/10.14.1/firebase-messaging-compat.js");

firebase.initializeApp({
  apiKey: "AIzaSyBjXJf6wKPFCe51nQ9VS1lX6xlSPGfnbkI",
  authDomain: "hurriya-parents.firebaseapp.com",
  projectId: "hurriya-parents",
  storageBucket: "hurriya-parents.firebasestorage.app",
  messagingSenderId: "892114702898",
  appId: "1:892114702898:web:d6f5ab4067b0c58055e22b"
});

const messaging = firebase.messaging();

const CACHE_NAME = "hurriya-school-v2";

const APP_FILES = [
  "./",
  "./index.html",
  "./manifest.json",
  "./icon-192.png",
  "./icon-512.png"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(APP_FILES))
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((key) => key !== CACHE_NAME)
          .map((key) => caches.delete(key))
      )
    )
  );
  self.clients.claim();
});

self.addEventListener("fetch", (event) => {
  const request = event.request;
  const url = new URL(request.url);

  if (
    request.method !== "GET" ||
    url.origin !== self.location.origin
  ) return;

  event.respondWith(
    fetch(request).catch(() => caches.match(request))
  );
});

messaging.onBackgroundMessage((payload) => {
  const title =
    payload.notification?.title || "إعدادية الحرية المهنية";

  const notificationUrl =
    payload.fcmOptions?.link ||
    payload.data?.url ||
    "https://adil20-eng.github.io/hurriya-parents/";

  const options = {
    body: payload.notification?.body || "لديك تبليغ جديد من إدارة المدرسة",
    icon: "./icon-192.png",
    data: {
      url: notificationUrl
    }
  };

  self.registration.showNotification(title, options);
});

self.addEventListener("notificationclick", (event) => {
  event.notification.close();

  const url =
    event.notification.data?.url ||
    "https://adil20-eng.github.io/hurriya-parents/";

  event.waitUntil(clients.openWindow(url));
});
