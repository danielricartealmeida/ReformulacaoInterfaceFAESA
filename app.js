const app = document.querySelector('#app')
const dialog = document.querySelector('dialog')
const content = document.querySelector('#conteudo')
const logo = '<img class="logo" src="assets/faesa.png" alt="FAESA Centro Universitário">'

// Ícones vetoriais locais
const paths = {
  seta:'M4 12h16m-7-7 7 7-7 7',
  pessoa:'M4 21v-2a8 6 0 0 1 16 0v2 M16 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0',
  chave:'M5 10h14v11H5z M8 10V7a4 4 0 1 1 8 0v3m-4 5v2',
  olho:'M2 12Q12-3 22 12 12 27 2 12Z M15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
  sair:'M10 4H3v16h7m-1-8h12m-5-5 5 5-5 5',
  sino:'M4 17h16l-2-4V9a6 6 0 0 0-12 0v4ZM10 20q2 3 4 0M12 2v1',
  ajustes:'M3 6h4m4 0h10M3 12h11m4 0h3M3 18h4m4 0h10M7 4h4v4H7zM14 10h4v4h-4zM7 16h4v4H7z',
  livros:'m2 7 10-4 10 4-10 4ZM2 12l10 4 10-4M2 17l10 4 10-4',
  aviso:'M3 9h5l12-5v15L8 14H3zM8 9v5m-3 0 2 6h3l-2-6',
  mensagem:'M3 4h18v13H9l-6 4ZM7 9h10M7 13h6',
  medalha:'M19 9a7 7 0 1 1-14 0 7 7 0 1 1 14 0ZM7 14l-2 8 7-4 7 4-2-8M9 9l2 2 4-4',
  agenda:'M3 5h18v16H3ZM7 3v4m10-4v4M3 10h18M8 14h1m4 0h1m-6 3h1m4 0h1',
  tarefa:'M8 5H4v16h16V5h-4M8 3h8v4H8zM8 14l3 3 5-6'
}
function icon(name) {
  return `<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="${paths[name]}"/></svg>`
}

const roles = ['Educador','Universitário']
const names = ['Marina','Daniel']
const courses = ['Redes de Computadores','Interface Humano-Computador','Arquitetura de Sistemas']
const tasks = [
  {title:'Desenhar uma rede local', course:0, day:14, done:false},
  {title:'Apresentar o protótipo do AVA', course:1, day:16, done:false},
  {title:'Comparar arquiteturas de software', course:2, day:10, done:true}
]
const notices = ['A apresentação dos protótipos será em 16 de dezembro. Reserve cinco minutos para demonstrar a navegação.']
const messages = [{author:1, text:'Professora, posso apresentar o protótipo direto no navegador?'}, {author:0, text:'Pode sim, Daniel! Mostre também como ele funciona no celular.'}]
let role = 1
let screen = 'inicio'
const unread = [false,true]
const sections = ['Disciplinas','Avisos','Mensagens','Conquistas','Calendário','Atividades']
const icons = ['livros','aviso','mensagem','medalha','agenda','tarefa']
const escapeText = text => text.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
const count = (n,one,many) => n + ' ' + (n === 1 ? one : many)

function render(page) {
  screen = page
  document.body.classList.toggle('panel',page === 'painel')
  if (page === 'inicio') {
    app.innerHTML = `<section class="center">${logo}
      <h1>Boas-vindas!</h1><p>Como você quer acessar o AVA?</p>
      <div class="roles">${roles.map((title,i)=>`
        <button class="role" data-action="perfil" data-id="${i}">
          <img src="assets/${i ? 'universitario':'educador'}.svg" alt="">
          <span>${title} ${icon('seta')}</span>
        </button>`).join('')}</div></section>`
  } else if (page === 'acesso') {
    app.innerHTML = `<section class="center access">${logo}
      <h1>Área do ${roles[role]}</h1>
      <p>Conta fictícia para demonstração</p>
      <div class="fields">
        <div class="field">${icon('pessoa')}<div><small>Usuário</small>${names[role].toLowerCase()}.demo</div></div>
        <div class="field">${icon('chave')}<div><small>Senha</small><span id="senha">••••••••</span></div>
        <button data-action="ver" aria-label="Exibir senha fictícia" aria-pressed="false">${icon('olho')}</button></div>
        <button class="primary" data-action="painel">Entrar na demonstração ${icon('seta')}</button>
      </div>
      <button class="link" data-action="ajuda">Esqueci o usuário</button> ou
      <button class="link" data-action="ajuda">esqueci a senha</button>
      <button class="back" data-action="inicio">${icon('seta')} Trocar perfil</button></section>`
  } else {
    const done = tasks.filter(t=>t.done).length
    const pending = tasks.length - done
    const hints = [count(courses.length,'disciplina','disciplinas'), count(notices.length,'publicação','publicações'),
      'Conversa com '+names[1-role], role ? count(done,'entrega','entregas') : count(notices.length,'aviso publicado','avisos publicados'),
      'Dezembro de 2026',role ? count(pending,'pendente','pendentes') : 'Gerenciar tarefas']
    app.innerHTML = `<header>${logo}<nav>${['Notificações','Configurações','Sair'].map((name,i)=>`
      <button class="${!i && unread[role]?'dot':''}" data-action="${['sino','config','inicio'][i]}" title="${name}" aria-label="${name}">${icon(['sino','ajustes','sair'][i])}</button>`).join('')}</nav></header>
      <section class="dashboard"><div class="greeting">
      <span class="avatar">${role?'DA':'MS'}</span><div><h1>Olá, ${names[role]}!</h1><p>O que vamos fazer hoje?</p></div></div>
      <div class="grid">${sections.map((name,i)=>`
        <button class="tile" data-action="secao" data-id="${i}">${icon(icons[i])}<span>${name}<small>${hints[i]}</small></span>${icon('seta')}</button>`).join('')}</div></section>`
  }
  app.focus({preventScroll:true})
  window.scrollTo(0,0)
}

function show(title,html) {
  document.querySelector('#titulo').textContent = title
  content.innerHTML = html
  if (!dialog.open) dialog.showModal()
  dialog.scrollTop = 0
}
function editor(type,label,submit) {
  return `<form data-type="${type}"><label>${label}<textarea name="texto" required maxlength="300" rows="2"></textarea></label><button class="primary">${submit}</button></form>`
}
function taskList(course) {
  return tasks.map((task,i)=> course !== undefined && task.course !== course ? '' : `
    <article><small>${courses[task.course]} · ${task.day}/12/2026</small>
    <strong>${escapeText(task.title)}</strong>
    <p>${task.done?'✓ Concluída':'Pendente'}</p>
    ${role?`<button class="link" data-action="concluir" data-id="${i}">${task.done?'Desfazer conclusão':'Marcar como concluída'}</button>`:''}</article>`).join('')
}
function openSection(i) {
  let html
  switch(i) {
    case 0:
      html = courses.map((name,j)=>{
        const list = tasks.filter(t=>t.course===j)
        const done = list.filter(t=>t.done).length
        return `<article><strong>${name}</strong><p>${done} de ${list.length} concluídas</p>
          <progress aria-label="${name}" value="${done}" max="${list.length}"></progress>
          <button class="link" data-action="curso" data-id="${j}">Ver atividades →</button></article>`
      }).join('')
      break
    case 1:
      html = (role?'':editor('aviso','Novo aviso','Publicar aviso')) + notices.map(n=>`<article><small>Prof.ª Marina</small><p>${escapeText(n)}</p></article>`).join('')
      break
    case 2:
      html = messages.map(m=>`<article><strong>${m.author===role?'Você':names[m.author]}</strong><p>${escapeText(m.text)}</p></article>`).join('') + editor('mensagem','Mensagem para '+names[1-role],'Enviar')
      break
    case 3:
      const goals = role ? [['Primeira entrega',tasks.some(t=>t.done)],['Tudo em dia',tasks.every(t=>t.done)]] :
        [['Voz da turma',notices.length>1],['Nova proposta',tasks.length>3]]
      html = goals.map(([name,ok],j)=>`<article>${icon('medalha')} <strong>${name}</strong><p>${ok?'Conquistada!':(role?['Conclua uma atividade.','Conclua todas as atividades.']:['Publique um aviso.','Crie uma atividade.'])[j]}</p></article>`).join('')
      break
    case 4:
      html = '<p>Dezembro de 2026</p>'+[...tasks].sort((a,b)=>a.day-b.day).map(t=>`<article><strong>Dia ${t.day} · ${escapeText(t.title)}</strong><p>${courses[t.course]} · ${t.done?'Concluída':'Pendente'}</p></article>`).join('')
      break
    case 5:
      html = (role?'':editor('tarefa','Nova atividade de Redes · Prazo em 18/12','Criar atividade')) + taskList()
  }
  show(sections[i],html)
  if (i===2) dialog.scrollTop = dialog.scrollHeight
}

document.addEventListener('click',event=>{
  const button = event.target.closest('[data-action]')
  if (!button) return
  const id = Number(button.dataset.id)
  switch(button.dataset.action) {
    case 'inicio': case 'painel': render(button.dataset.action); break
    case 'perfil': role=id; render('acesso'); break
    case 'ver':
      const reveal = button.getAttribute('aria-pressed')==='false'
      button.setAttribute('aria-pressed',String(reveal))
      document.querySelector('#senha').textContent = reveal?'demo2026':'••••••••'
      break
    case 'sobre': show('Sobre o projeto','<p>Proposta independente de Daniel Ricarte Almeida para o AVA da FAESA. Este protótipo não é o portal oficial.</p><p>As contas são fictícias. Tudo fica nesta aba até você recarregar a página.</p>'); break
    case 'ajuda': show('Acesso de demonstração','<p>O perfil já está preenchido. Clique em “Entrar na demonstração” para continuar. Para recuperar uma conta real, procure o portal oficial da instituição.</p>'); break
    case 'fechar': dialog.close(); break
    case 'secao': openSection(id); break
    case 'curso': show(courses[id],taskList(id)+'<button class="back" data-action="secao" data-id="0">Voltar às disciplinas</button>'); break
    case 'concluir':
      tasks[id].done = !tasks[id].done
      unread[0]=true
      render(screen)
      openSection(5)
      content.querySelector('[data-id="'+id+'"]').focus()
      break
    case 'config': show('Configurações',`<label><input type="checkbox" id="tema" ${document.body.classList.contains('dark')?'checked':''}>Tema escuro</label><p>Atualize a página para reiniciar a demonstração.</p>`); break
    case 'sino':
      unread[role]=false
      button.classList.remove('dot')
      show('Notificações',`<article>Última mensagem de ${names[1-role]}<p>${escapeText(messages.filter(m=>m.author!==role).at(-1).text)}</p><button class="link" data-action="secao" data-id="2">Abrir conversa</button></article>
        <article>${role?escapeText(notices[0]):count(tasks.filter(t=>t.done).length,'atividade concluída','atividades concluídas')}<br><button class="link" data-action="secao" data-id="${role?1:5}">${role?'Ver avisos':'Ver atividades'}</button></article>`)
  }
})
dialog.addEventListener('change',event=>{
  if(event.target.id==='tema') document.body.classList.toggle('dark',event.target.checked)
})
dialog.addEventListener('submit',event=>{
  event.preventDefault()
  const form = event.target
  const text = form.elements.texto.value.trim()
  if(!text) return form.elements.texto.focus()
  const type = form.dataset.type
  if(type==='mensagem') messages.push({author:role,text})
  if(type==='aviso') notices.unshift(text)
  if(type==='tarefa') tasks.unshift({title:text,course:0,day:18,done:false})
  unread[1-role]=true
  render(screen)
  openSection({mensagem:2,aviso:1,tarefa:5}[type])
})
render('inicio')
