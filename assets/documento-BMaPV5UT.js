import{a as p,d as u,h as s}from"./cripto-MNYG0eFl.js";const m=document.getElementById("app"),r=a=>{m.innerHTML=String(a)},n=(a,e)=>r(s`<main class="entrada"><h1>${a}</h1><p class="texto-suave">${e}</p></main>`);async function d(){const[a,e]=location.hash.replace(/^#/,"").split(".");if(!a||!e)return n("Link incompleto","Abra o link exatamente como recebeu no WhatsApp.");let o;try{o=await(await p()).lerDocumento(a)}catch(l){return console.error(l),n("Link vencido ou indisponível","Este documento não está mais disponível. Peça um novo envio à sua psicóloga.")}if(!o)return n("Documento não encontrado","Este link venceu ou foi removido. Peça um novo envio à sua psicóloga.");const i=await u(e,o.iv,o.ct);if(!i)return n("Link incompleto","Não foi possível abrir o documento. Confira se o link foi copiado inteiro.");const t=URL.createObjectURL(new Blob([i],{type:"application/pdf"})),c=new Date(o.expiraEm).toLocaleDateString("pt-BR");r(s`<main class="entrada">
    <p class="sobre">${o.profissional||"Sua psicóloga"}${o.crp?` · CRP ${o.crp}`:""}</p>
    <h1>${o.titulo}</h1>
    <div class="arquivo-pronto"><span><b>${o.arquivo}</b><small>${Math.max(1,Math.round(i.byteLength/1024))} KB · disponível até ${c}</small></span></div>
    <div class="linha-botoes coluna" style="width:100%">
      <a class="btn primario" href="${t}" target="_blank" rel="noopener">Abrir PDF</a>
      <a class="btn secundario" href="${t}" download="${o.arquivo}">Baixar PDF</a>
    </div>
    <p class="texto-suave">Documento sigiloso. Não compartilhe este link.</p>
  </main>`)}d();
