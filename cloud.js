// Verbindet die Einkaufsliste mit Firebase (Firestore). Nur wer den geheimen Link hat, kennt den Pfad.
// Link: …/einkaufsliste/#t-<Schlüssel> (T) oder #v-<Schlüssel> (V). Der Schlüssel steht nie in diesem Quelltext.
(()=>{
const FB='https://www.gstatic.com/firebasejs/13.3.0/',STORE='einkauf-link';
let link=location.hash.slice(1);
if(!/^[tv]-[0-9a-f]{32}$/.test(link)){try{link=localStorage.getItem(STORE)||''}catch{link=''}}
const ok=/^[tv]-[0-9a-f]{32}$/.test(link),key=ok?link.slice(2):'',who=link[0];
if(ok){try{localStorage.setItem(STORE,link)}catch{}if(location.hash.slice(1)!==link)history.replaceState(null,'','#'+link)} // im Link lassen, damit das Symbol auf dem Startbildschirm ihn kennt
window.EINKAUF={key};
// Startbestand aus der alten Liste, mit dem Schlüssel verschlüsselt
const SEED='NcULN4ZBsZUgsp1RTQ0vM30xtLnyN9nYi4lj4RZd5DKvlD1DxpC8Y8DijXeiQn66+GilpTdQat4CCQBEQqdkv6to25ff/5h+pAKU0ULIrj+1lHV2tbQgf5myUYANu7yDKvSaHUpDiSBPikfi1YLVe/Oh2a0K9IBDfQ/O7OLdPWJThPhpSdLZbbHiQP2ZL8Fs2aacFKiemjVkFlfhX7GbVscOCroECOi1NORv+Hbb6/5tbDLWzPjLeR8F5/6RSo3YqvnqkhPWJBMeIGmMElqqRZmLSxYkVG4dYqtlrl5icLt05Rzgjw9iv51o+R1OUXwUo+tq1vGxCw1f3daKmVIFwpp5+BRoNHwQRA8M/IhPGbmdtG2Uv+nEtCYutlmXI8a2+9BEzHCB0+eaAWIgi0QR8r1LMVVV2PPZv0m3iDO0pkAzaeqkXE0mFMHhU/8YRwUPk0bvSQx6ZL8leCMnp4bv/p3zLscX3BRsHtM/b1Kri6QvVxiuZgZbab8JtwQ+ILSP48JvFmkDvYiO3kaJhhmtVCTyzsPGuhzbnv/dVoFdOxPSQvlTIufab03e0mxNs2mTiuVtgFxr9r/VjADvKYZoiZMjG6wxqVBFfD2lekJjeaJXZdu8+LP5q9HOvnPaAiRThp+yo+RI1TYxzbShSO0ANMy4oB3FtJytfotX5oQrRLlHL9FFvDHH/AJ1weVMNkiBBLjtssXSd1/8p0kZyVm63S3nmD18J9m+QSt0Qc48wUEX/Xh52YG7fp9q8sBg+loakMgIU8s2tz0YrCmxLFjQk/pk/mm50XAXhyQqbHzQtq9ZkynnvOt4DrC8o8krhplv6jmuQkJjxJOX5We9AnShr6aDOuVMbEy2ynqGEJGVQD7AyiRENEVkAekEtLIuLSx9GTcVQirAzNdKel672/08+eK7qTVIKzGn0KzJzlCXlAwN8uXFJ29Hdk7P0I9wy6Onw6NdVhObMap3Re1/uL8tqAAJ9LgksY6ptenSrvocZfI9vKF8SP/jGEOgYPKO+E8qdovPIikYYJRZ337eCH30NLHOls8otB2KEry6LbsoHypOQVUknMH5a7og5Zk6SwHPEu98HumPzPnNZUe8wqZ6Lsp8umsvY3lmGEOlJE+5rRnYTWPXgMb6LKQUR3bRTs2mY/SCec+KrbSBvXkwMQAT6wJv0H3oYOdknh+zf3FQTBtnKdjVJlmOzNph6kiTfGOk7SfavhdLMu1zJ06wCPlRI6mxBs1k8uyJdoOGsq2IFeHSNsUre9aJSXG83iNUQIZayRdvRIfgYYkLjpqis8XVC1RsnqbTa25sKj/CNpQTMrNIyeHdIg/pEUhttgfUmiBIU/rdFJ8ekBtn/iOT7akex7VxjbV1Eyc3+K2WriT0T//WnXV8uYzOY3EyKzbAY1Zj44bSFrSTt5sySCV8IUdJMy8IxBt4Ep11JGULxO2dsuZc/+7LnSiFormNLD8LQkhv3vUIuMeGzab+3RUYBUk=';
let api=null;
const load=async()=>{
  const [A,F]=await Promise.all([import(FB+'firebase-app.js'),import(FB+'firebase-firestore.js')]);
  const app=A.initializeApp(window.EINKAUF_FIREBASE,'einkauf');let fs;
  try{fs=F.initializeFirestore(app,{localCache:F.persistentLocalCache({tabManager:F.persistentMultipleTabManager()})})}catch{fs=F.getFirestore(app)}
  const at=p=>'einkauf/'+key+'/'+p;
  // Ohne Netz bestätigt Firestore nichts; die Änderung liegt trotzdem sicher auf dem Gerät und wird später gesendet.
  const soon=p=>Promise.race([p,new Promise(r=>setTimeout(r,3000))]);
  const doc=p=>({set:d=>soon(F.setDoc(F.doc(fs,at(p)),d)),delete:()=>soon(F.deleteDoc(F.doc(fs,at(p))))});
  const seed=async()=>{ // nur einmal: solange auf dem Server noch gar nichts liegt
    if(who!=='t')return;const s=await F.getDocFromServer(F.doc(fs,at('markets/globus'))).catch(()=>null);if(!s||s.exists())return;
    const i=await F.getDocsFromServer(F.collection(fs,at('items'))).catch(()=>null);if(!i||!i.empty)return;
    const raw=Uint8Array.from(atob(SEED),c=>c.charCodeAt(0)),h=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(key));
    const k=await crypto.subtle.importKey('raw',h,'AES-GCM',false,['decrypt']);
    const o=JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:raw.slice(0,12)},k,raw.slice(12))));
    const b=F.writeBatch(fs);for(const p in o)b.set(F.doc(fs,at(p)),o[p]);await b.commit()};
  seed().catch(console.error);
  return {doc,collection:c=>{const q=F.collection(fs,at(c));return{get:()=>F.getDocsFromServer(q),onSnapshot:(f,e)=>F.onSnapshot(q,f,e)}}}};
window.claude={use:async n=>n==='user'?{isOwner:async()=>who==='t',can:async()=>true}:n==='db'&&ok?(api=api||load()):null};
if('serviceWorker'in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});
addEventListener('hashchange',()=>location.reload());
})();
