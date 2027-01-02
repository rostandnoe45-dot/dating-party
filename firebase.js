const firebaseConfig = {
  apiKey: "PASTE YOURS",
  authDomain: "PASTE YOURS",
  projectId: "PASTE YOURS",
  storageBucket: "PASTE YOURS",
  messagingSenderId: "PASTE YOURS",
  appId: "PASTE YOURS"
};

if (!firebase.apps.length) {
  firebase.initializeApp(firebaseConfig);
}
const auth = firebase.auth();
const db = firebase.firestore();

// Cache ON, but never block the app if it fails
try {
  db.enablePersistence({ synchronizeTabs: true }).catch(function(e){
    console.log("Cache off:", e.code);
  });
} catch(e) {
  console.log("Cache error", e);
}

function compressImage(file, maxSize) {
  maxSize = maxSize || 700;
  return new Promise(function(resolve, reject){
    const reader = new FileReader();
    reader.onload = function(e){
      const img = new Image();
      img.onload = function(){
        const canvas = document.createElement('canvas');
        let w = img.width, h = img.height;
        if (w > h && w > maxSize) { h = h * maxSize / w; w = maxSize; }
        if (h >= w && h > maxSize) { w = w * maxSize / h; h = maxSize; }
        canvas.width = w; canvas.height = h;
        canvas.getContext('2d').drawImage(img, 0, 0, w, h);
        resolve(canvas.toDataURL('image/jpeg', 0.6));
      };
      img.onerror = reject;
      img.src = e.target.result;
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

async function sendNotification(toUid, type, text){
  if(!toUid || !auth.currentUser || toUid === auth.currentUser.uid) return;
  try{
    await db.collection('notifications').add({
      to: toUid,
      from: auth.currentUser.uid,
      type: type,
      text: text,
      read: false,
      createdAt: firebase.firestore.FieldValue.serverTimestamp()
    });
  }catch(e){ console.log(e); }
}
