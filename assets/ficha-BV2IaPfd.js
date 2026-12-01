import{a as E,$ as g,l as y,c as q,e as C,h as n}from"./cripto-MNYG0eFl.js";import{E as u,p as P,O as w}from"./escalas-BfyDwffk.js";const k=document.getElementById("app"),v=a=>{k.innerHTML=String(a),window.scrollTo(0,0)},p=(a,t)=>v(n`<main class="entrada"><h1>${a}</h1><p class="texto-suave">${t}</p></main>`),$=(a,t,o)=>n`<fieldset class="campo-opcoes"><legend>${t}</legend>
  <div class="segmentado compacto"><label><input type="radio" name="${a}" value="Não"><span>Não</span></label><label><input type="radio" name="${a}" value="Sim"><span>Sim</span></label></div>
  <textarea name="${a}Det" rows="2" placeholder="${o}"></textarea></fieldset>`;function D(a){const t=a.itens.includes("ficha"),o=a.itens.filter(s=>u[s]);return n`
    <main class="tela publica-tela">
      <header class="topo-publico">
        <p class="sobre">${a.profissional||"Sua psicóloga"}${a.crp?` · CRP ${a.crp}`:""}</p>
        <h1>Olá, <em>${a.nome}</em>!</h1>
        <p class="texto-suave">${t?"Esta ficha ajuda a preparar nosso primeiro encontro. Leva uns 5 minutos.":"Responda pensando nas últimas 2 semanas. Leva uns 3 minutos."}
        Suas respostas são <b>cifradas no seu celular</b> e só a psicóloga consegue ler.</p>
      </header>
      <form id="form" class="formulario" novalidate>
        ${t?n`
        <section class="cartao secao-publica"><h2>Seus dados</h2>
          <label>Nome completo<input name="nome" required autocomplete="name"></label>
          <div class="duas"><label>Data de nascimento<input name="nascimento" type="date" required></label>
          <label>CPF <small>(para o recibo)</small><input name="cpf" inputmode="numeric" autocomplete="off"></label></div>
          <div class="duas"><label>WhatsApp<input name="telefone" type="tel" inputmode="tel" autocomplete="tel"></label>
          <label>E-mail<input name="email" type="email" inputmode="email" autocomplete="email"></label></div>
          <label>Cidade / bairro<input name="endereco" autocomplete="address-level2"></label>
          <div class="duas"><label>Profissão<input name="profissao"></label>
          <label>Estado civil<input name="estadoCivil"></label></div>
          <label>Contato de emergência <small>(nome e telefone)</small><input name="contatoEmergencia"></label>
          <label>Responsável <small>(se for menor de idade: nome e CPF)</small><input name="responsavel"></label>
        </section>
        <section class="cartao secao-publica"><h2>Sobre a busca</h2>
          <label>O que te traz à terapia neste momento?<textarea name="queixa" rows="4"></textarea></label>
          ${$("terapiaAnterior","Já fez psicoterapia antes?","Quando e por quanto tempo")}
          ${$("medicacao","Usa alguma medicação?","Qual e quem prescreveu")}
          <label>Como chegou até aqui?<input name="comoSoube" placeholder="Indicação, Instagram, médico…"></label>
        </section>`:""}
        ${o.map(s=>{const r=u[s];return n`
        <section class="cartao secao-publica"><h2>${r.nome}</h2><p class="texto-suave">${r.enunciado}</p>
          ${r.itens.map((e,l)=>n`<fieldset class="campo-opcoes"><legend>${l+1}. ${e}</legend>
            <div class="opcoes-escala">${w.map((c,m)=>n`<label><input type="radio" name="${s}_${l}" value="${m}"><span>${c}</span></label>`)}</div></fieldset>`)}
        </section>`})}
        ${t?n`
        <section class="cartao secao-publica"><h2>Termo de consentimento</h2>
          <ul class="termo">${a.termo.map(s=>n`<li>${s}</li>`)}</ul>
          <label class="interruptor"><input type="checkbox" name="aceito"> <span>Li e concordo com os termos acima e autorizo o uso dos meus dados para o atendimento psicológico.</span></label>
          <label>Seu nome, como assinatura<input name="assinatura" autocomplete="name"></label>
        </section>`:""}
        <p class="alerta" id="erro" hidden></p>
        <button class="btn primario largo" type="submit">Enviar com segurança</button>
        <p class="texto-suave centro">Link pessoal. Não compartilhe.</p>
      </form>
    </main>`}async function A(){const a=location.hash.replace(/^#/,"");if(!a)return p("Link incompleto","Abra o link exatamente como recebeu no WhatsApp.");let t,o;try{t=await E(),o=await t.ler(a)}catch(r){return console.error(r),p("Sem conexão","Não foi possível abrir a ficha agora. Verifique a internet e tente de novo.")}if(!o)return p("Link não encontrado","Este link não existe mais. Peça um novo à sua psicóloga.");if(o.respondido)return p("Respostas recebidas","Obrigado! Suas respostas já foram enviadas.");if(o.expiraEm&&Date.now()>o.expiraEm)return p("Link expirado","Este link venceu. Peça um novo à sua psicóloga.");v(D(o));const s=g("#form");s.addEventListener("submit",async r=>{r.preventDefault();const e=y(s),l=g("#erro"),c=i=>{l.hidden=!1,l.textContent=i,l.scrollIntoView({behavior:"smooth",block:"center"})},m={};for(const i of o.itens.filter(b=>u[b])){const b=u[i].itens.map((h,x)=>s.querySelector(`[name=${i}_${x}]:checked`)?.value);if(b.some(h=>h==null))return c(`Responda todas as perguntas do ${u[i].nome}.`);m[i]=b.map(Number)}const f={escalas:m,respondidoEm:new Date().toISOString()};if(o.itens.includes("ficha")){if(!e.nome||!e.nascimento)return c("Preencha nome e data de nascimento.");if(!s.aceito.checked||!e.assinatura)return c("Para enviar, aceite o termo e escreva seu nome como assinatura.");f.dados={nome:e.nome,nascimento:e.nascimento,cpf:e.cpf,telefone:e.telefone,email:e.email,endereco:e.endereco,profissao:e.profissao,estadoCivil:e.estadoCivil,contatoEmergencia:e.contatoEmergencia,responsavel:e.responsavel,queixa:e.queixa,terapiaAnterior:e.terapiaAnterior,terapiaAnteriorDet:e.terapiaAnteriorDet,medicacao:e.medicacao,medicacaoDet:e.medicacaoDet,comoSoube:e.comoSoube},f.consentimento={aceitoEm:new Date().toISOString(),nome:e.assinatura}}const d=s.querySelector("[type=submit]");d.disabled=!0,d.textContent="Enviando…";try{const i=await q(o.chavePublica,JSON.stringify(f));await t.responder(a,{resposta:i,respondido:!0,respondidoEm:Date.now()})}catch(i){return console.error(i),d.disabled=!1,d.textContent="Enviar com segurança",c("Não foi possível enviar. Verifique a internet e tente de novo.")}const S=m.phq9&&P("phq9",m.phq9).alerta;v(n`<main class="entrada"><h1>Obrigado, <em>${C(o.nome)}</em>!</h1>
      <p class="texto-suave">Suas respostas foram enviadas com segurança para ${o.profissional||"sua psicóloga"}.</p>
      ${S?n`<div class="cartao"><p>Se você estiver passando por um momento difícil, não precisa esperar a sessão: o <b>CVV</b> atende de graça, 24 horas, pelo telefone <b>188</b> ou pelo chat em cvv.org.br. Em emergência, ligue <b>192</b>.</p></div>`:""}
      <p class="texto-suave">Pode fechar esta página.</p></main>`)})}A();
