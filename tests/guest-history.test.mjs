// Τρέξιμο: node --test tests/   (Node 22.15 ή νεότερο)
import test from 'node:test';
import assert from 'node:assert/strict';
import { registerHooks } from 'node:module';

// Τα Firebase SDK φορτώνονται από CDN. Εδώ αντικαθίστανται με απλά ψεύτικα.
const stub = `
const calls = globalThis.__calls;
export const initializeApp=()=>({}), getAuth=()=>({currentUser:{uid:'U'}}), getFirestore=()=>({});
export const onAuthStateChanged=()=>{}, signInWithPopup=async()=>{}, signInWithEmailAndPassword=async()=>{}, createUserWithEmailAndPassword=async()=>{}, signOut=async()=>{};
export class GoogleAuthProvider{}
export const doc=(db,...path)=>path.join('/'), collection=doc, serverTimestamp=()=>0, setDoc=async()=>{}, getDocs=async()=>[];
export const deleteDoc=async ref=>{ if(globalThis.__failDelete) throw new Error('offline'); calls.push(ref); };`;
registerHooks({
  resolve: (s, c, next) => s.startsWith('https://www.gstatic.com/') ? { url: 'data:text/javascript,' + encodeURIComponent(stub), shortCircuit: true } : next(s, c),
  load: (url, c, next) => url.startsWith('file:') && url.includes('/js/') ? { ...next(url, { ...c, format: 'module' }), format: 'module' } : next(url, c),
});
const store = new Map();
globalThis.__calls = [];
globalThis.localStorage = { getItem: k => store.get(k) ?? null, setItem: (k, v) => store.set(k, v), removeItem: k => store.delete(k) };
const node = () => ({ classList: { add() {}, remove() {} }, style: {}, appendChild() {}, remove() {}, setAttribute() {}, addEventListener() {}, querySelector: () => null });
globalThis.document = { dispatchEvent() {}, addEventListener() {}, getElementById: node, createElement: node, querySelector: node, body: node() };
globalThis.CustomEvent ??= class {};

const { authState, setGuestMode } = await import('../js/auth.js');
const { appData, session } = await import('../js/state.js');
const data = await import('../js/data.js');
const { syncDeleteSessionHistory } = await import('../js/syncFirestore.js');

test('ο επισκέπτης δεν αφήνει τίποτα στον browser και κρατά το session στη μνήμη', () => {
  setGuestMode();
  appData.classes = [{ id: 'c1', name: 'Α1', students: [{ id: 's1' }, { id: 's2' }] }];
  data.initSessionForClass('c1'); data.saveData();
  session.called.push('s1'); data.saveSession();
  assert.equal(store.size, 0);
  data.restoreOrInitSession('c1');
  assert.deepEqual(session.called, ['s1']);
});

test('ο συνδεδεμένος χρήστης κρατά το session όπως πριν', () => {
  authState.mode = 'authenticated';
  data.initSessionForClass('c1');
  assert.equal(JSON.parse(store.get('sr_session')).classId, 'c1');
});

test('η διαγραφή ιστορικού φτάνει στο cloud και η αποτυχία δηλώνεται', async () => {
  authState.mode = 'authenticated';
  assert.equal(await syncDeleteSessionHistory('h1'), true);
  assert.deepEqual(globalThis.__calls, ['users/U/sessionHistory/h1']);
  globalThis.__failDelete = true;
  assert.equal(await syncDeleteSessionHistory('h2'), false);
  globalThis.__failDelete = false;
  authState.mode = 'guest';
  assert.equal(await syncDeleteSessionHistory('h3'), true);
  assert.equal(globalThis.__calls.length, 1);
});
