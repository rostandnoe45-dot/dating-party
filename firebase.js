const firebaseConfig = {
  apiKey: "AIzaSyAbCCsiecxq3ZhPm9XHEz5YC86fAdqWRc0",
  authDomain: "dating-party-a2138.firebaseapp.com",
  projectId: "dating-party-a2138",
  storageBucket: "dating-party-a2138.firebasestorage.app",
  messagingSenderId: "87942177521",
  appId: "1:87942177521:web:064678743773197f1f3f50"
};

firebase.initializeApp(firebaseConfig);
const auth = firebase.auth();
const db = firebase.firestore();

// CACHE: save data on phone, don't download again every time
db.enablePersistence({ synchronizeTabs: true }).catch(function(err){
  console.log("Cache:", err.code);
});

// Compress photo SMALLER to save data
function compressImage(file, maxSize = 700) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = e => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        let w = img.width, h = img.height;
        if (w > h && w > maxSize) { h = h * maxSize / w; w = maxSize; }
        if (h >= w && h > maxSize) { w = w * maxSize / h; h = maxSize; }
        canvas.width = w; canvas.height = h;
        canvas.getContext('2d').drawImage(img, 0, 0, w, h);
        resolve(canvas.toDataURL('image/jpeg', 0.6)); // 0.6 = smaller
      };
      img.onerror = reject;
      img.src = e.target.result;
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}
