import{a as m,d,b as v,h as r}from"./cripto-GRSNWv_c.js";const h=document.getElementById("app"),l=a=>{h.innerHTML=String(a)},t=(a,e)=>l(r`<main class="entrada"><h1>${a}</h1><p class="texto-suave">${e}</p></main>`);async function b(){const[a,e]=location.hash.replace(/^#/,"").split(".");if(!a||!e)return t("Link incompleto","Abra o link exatamente como recebeu no WhatsApp.");let o;try{o=await(await m()).lerDocumento(a)}catch(u){return console.error(u),t("Link vencido ou indisponível","Este documento não está mais disponível. Peça um novo envio à sua psicóloga.")}if(!o)return t("Documento não encontrado","Este link venceu ou foi removido. Peça um novo envio à sua psicóloga.");const n=await d(e,o.iv,o.ct);if(!n)return t("Link incompleto","Não foi possível abrir o documento. Confira se o link foi copiado inteiro.");const i=o.meta&&await v(e,o.metaIv,o.meta)||{titulo:o.titulo||"Documento",arquivo:o.arquivo||"documento.pdf"},s=String(i.arquivo||"documento.pdf").replace(/[^\p{L}\p{N}._\- ]/gu,"_"),c=URL.createObjectURL(new Blob([n],{type:"application/pdf"})),p=new Date(o.expiraEm).toLocaleDateString("pt-BR");l(r`<main class="entrada">
    <p class="sobre">${o.profissional||"Sua psicóloga"}${o.crp?` · CRP ${o.crp}`:""}</p>
    <h1>${i.titulo}</h1>
    <div class="arquivo-pronto"><span><b>${s}</b><small>${Math.max(1,Math.round(n.byteLength/1024))} KB · disponível até ${p}</small></span></div>
    <div class="linha-botoes coluna" style="width:100%">
      <a class="btn primario" href="${c}" target="_blank" rel="noopener">Abrir PDF</a>
      <a class="btn secundario" href="${c}" download="${s}">Baixar PDF</a>
    </div>
    <p class="texto-suave">Documento sigiloso. Não compartilhe este link.</p>
  </main>`)}b();
