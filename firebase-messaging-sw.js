// Cloudberry Ventures app: receives notifications (Firebase Cloud Messaging) while the app is closed.
// Notifications carry their own title, text and link, so Firebase shows them and opens the app when tapped.
importScripts('https://www.gstatic.com/firebasejs/10.14.1/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/10.14.1/firebase-messaging-compat.js');
firebase.initializeApp({
  "apiKey": "AIzaSyBCF0tDf-MInOD-O4GxkqvLlGUmYTt9m90",
  "authDomain": "cloudberry-app-515116.firebaseapp.com",
  "projectId": "cloudberry-app-515116",
  "messagingSenderId": "46282923393",
  "appId": "1:46282923393:web:be241e9054f0e95dc75c80"
});
firebase.messaging();
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
