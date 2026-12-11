// Penghubung Firebase (Realtime Database + Authentication).
// Dipakai index.html dan guru.html lewat window.FBR (Promise yang berisi API di bawah).
const V = '13.5.0', U = m => `https://www.gstatic.com/firebasejs/${V}/firebase-${m}.js`;
try {
  const [{ initializeApp }, A, D] = await Promise.all([import(U('app')), import(U('auth')), import(U('database'))]);
  const app = initializeApp(window.CBT_CONFIG.firebase, window.CBT_FB_APP || '[DEFAULT]');  // halaman siswa memakai nama app sendiri agar sesi login-nya terpisah dari guru
  const auth = A.getAuth(app), db = D.getDatabase(app);
  const r = p => D.ref(db, p);
  const userReady = new Promise(res => { const off = A.onAuthStateChanged(auth, u => { off(); res(u); }); });
  window.__fbResolve({
    ts: D.serverTimestamp(),
    user: async () => { await userReady; return auth.currentUser; },
    anon: async () => { await userReady; if (!auth.currentUser) await A.signInAnonymously(auth); return auth.currentUser.uid; },
    login: async (email, pass) => (await A.signInWithEmailAndPassword(auth, email, pass)).user,
    logout: () => A.signOut(auth),
    set: (p, v) => D.set(r(p), v),
    update: (p, v) => D.update(r(p), v),
    remove: p => D.remove(r(p)),
    get: async p => (await D.get(r(p))).val(),
    on: (p, cb, err) => D.onValue(r(p), s => cb(s.val()), err),
    serverOffset: cb => { D.goOnline(db); return D.onValue(D.ref(db, '.info/serverTimeOffset'), s => cb(s.val())); },
    connected: cb => D.onValue(r('.info/connected'), s => cb(!!s.val()))
  });
} catch (e) { window.__fbReject(e); }
