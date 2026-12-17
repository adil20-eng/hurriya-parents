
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

messaging.onBackgroundMessage((payload) => {
  const title =
    payload.notification?.title || "إعدادية الحرية المهنية";

  const options = {
    body: payload.notification?.body || "لديك تبليغ جديد من إدارة المدرسة",
    icon: "./icon.png",
    data: {
      url: "https://adil20-eng.github.io/hurriya-parents/"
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
