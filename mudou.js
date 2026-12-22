// Endereço antigo do Lumi (GitHub Pages). Encaminha os links dos pacientes e limpa o que o Lumi deixou no navegador.
// O endereço é dividido com outros sites (WarpCode): só apaga o que é do Lumi.
const PROJETO = 'escuta-consultorio';
const API_KEY = 'AIzaSyBnPfd2O_aoRHTj0qo3ztOjm87Kb33_4lw'; // pública (src/firebase-config.js)
const ehDoLumi = k => k.startsWith('escuta-') || k.startsWith(`firebase:authUser:${API_KEY}:`);

const pedir = r => new Promise((ok, erro) => { r.onsuccess = () => ok(r.result); r.onerror = () => erro(r.error); });
const abrir = nome => pedir(indexedDB.open(nome));

/** Registros feitos sem internet que ainda não subiram para a nuvem. */
async function pendentes(nome) {
  const db = await abrir(nome);
  try { return db.objectStoreNames.contains('mutations') ? await pedir(db.transaction('mutations').objectStore('mutations').count()) : 0; }
  finally { db.close(); }
}

async function limpar() {
  const bancos = (await indexedDB.databases()).map(b => b.name);
  const doLumi = bancos.filter(n => n.startsWith('firestore/') && n.includes(`/${PROJETO}/`));
  for (const n of doLumi) if (await pendentes(n)) return false; // não perde nada que só existe aqui
  // dados do modo de teste também só existem aqui, a menos que já tenham ido para a nuvem
  if (!localStorage.getItem('escuta-local-migrado') && /[^{}]/.test(localStorage.getItem('escuta-local-pacientes') || '')) return false;

  for (const n of doLumi) await pedir(indexedDB.deleteDatabase(n));
  if (bancos.includes('firebaseLocalStorageDb')) {
    const db = await abrir('firebaseLocalStorageDb');
    if (db.objectStoreNames.contains('firebaseLocalStorage')) {
      const loja = db.transaction('firebaseLocalStorage', 'readwrite').objectStore('firebaseLocalStorage');
      for (const k of await pedir(loja.getAllKeys())) if (ehDoLumi(String(k))) await pedir(loja.delete(k));
    }
    db.close();
  }
  for (const s of [localStorage, sessionStorage]) for (const k of Object.keys(s)) if (ehDoLumi(k)) s.removeItem(k);
  for (const k of await caches.keys()) if (/^(lumi|escuta)-/.test(k)) await caches.delete(k);
  const aqui = new URL('./', location.href).href;
  for (const r of await navigator.serviceWorker.getRegistrations()) if (r.scope === aqui) await r.unregister();
  return true;
}

const link = document.querySelector('[data-encaminhar]');
if (link) {
  // paciente: a chave do documento vai depois do # e precisa ir junto
  link.href += location.hash;
  location.replace(link.href);
} else {
  limpar().catch(e => { console.error(e); return false; }).then(ok => {
    document.body.dataset.limpo = ok ? 'sim' : 'nao';
    if (!ok) document.getElementById('texto').textContent = 'Este navegador ainda guarda dados do Lumi que não consegui limpar ou que não subiram para a nuvem. Não apague nada e fale com quem cuida do sistema antes de continuar.';
  });
}
