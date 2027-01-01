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

// Compress photo small so it fits in Firestore (free, no Storage)
function compressImage(file, maxSize = 800) {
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
        resolve(canvas.toDataURL('image/jpeg', 0.7));
      };
      img.onerror = reject;
      img.src = e.target.result;
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}
