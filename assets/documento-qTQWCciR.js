import{a as v,d as h,b,h as i,P as l}from"./marca-dyxC66NZ.js";const p=`<img class="logo-publica" src="${l.logo}" alt="${l.alt}" width="240" height="174">`,f=document.getElementById("app"),u=a=>{f.innerHTML=String(a)},e=(a,t)=>u(i`<main class="entrada">${i([p])}<h1>${a}</h1><p class="texto-suave">${t}</p></main>`);async function $(){const[a,t]=location.hash.replace(/^#/,"").split(".");if(!a||!t)return e("Link incompleto","Abra o link exatamente como recebeu no WhatsApp.");let o;try{o=await(await v()).lerDocumento(a)}catch(d){return console.error(d),e("Link vencido ou indisponível","Este documento não está mais disponível. Peça um novo envio à sua psicóloga.")}if(!o)return e("Documento não encontrado","Este link venceu ou foi removido. Peça um novo envio à sua psicóloga.");const n=await h(t,o.iv,o.ct);if(!n)return e("Link incompleto","Não foi possível abrir o documento. Confira se o link foi copiado inteiro.");const s=o.meta&&await b(t,o.metaIv,o.meta)||{titulo:o.titulo||"Documento",arquivo:o.arquivo||"documento.pdf"},c=String(s.arquivo||"documento.pdf").replace(/[^\p{L}\p{N}._\- ]/gu,"_"),r=URL.createObjectURL(new Blob([n],{type:"application/pdf"})),m=new Date(o.expiraEm).toLocaleDateString("pt-BR");u(i`<main class="entrada">${i([p])}
    <p class="sobre">${o.profissional||"Sua psicóloga"}${o.crp?` · CRP ${o.crp}`:""}</p>
    <h1>${s.titulo}</h1>
    <div class="arquivo-pronto"><span><b>${c}</b><small>${Math.max(1,Math.round(n.byteLength/1024))} KB · disponível até ${m}</small></span></div>
    <div class="linha-botoes coluna" style="width:100%">
      <a class="btn primario" href="${r}" target="_blank" rel="noopener">Abrir PDF</a>
      <a class="btn secundario" href="${r}" download="${c}">Baixar PDF</a>
    </div>
    <p class="texto-suave">Documento sigiloso. Não compartilhe este link.</p>
  </main>`)}$();
