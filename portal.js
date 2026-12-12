// Aqui jas minha sanidade
Object.assign(paths,{
  menu:'M3 5h18M3 12h18M3 19h18',
  busca:'M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0Zm-2 5 6 6',
  home:'M3 10l9-8 9 8v11h-7v-7h-4v7H3Z',
  vida:'m2 9 10-5 10 5-10 5Zm4 3v5q6 4 12 0v-5m4-3v8',
  grupo:'M2 20v-2q0-5 7-5t7 5v2M13 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0Zm4-3q6 3 0 6m1 4q4 1 4 6',
  maleta:'M3 7h18v14H3ZM8 7V3h8v4M3 12h18m-9-1v3',
  carteira:'M21 7H5a2 2 0 0 1 0-4h13v4M3 5v15h18V7m0 5h-6v4h6',
  abrir:'m6 9 6 6 6-6',
  fechar:'M5 5l14 14M5 19 19 5',
  qr:'M3 3h6v6H3zM15 3h6v6h-6zM3 15h6v6H3zM15 15h3v3h3m-6 3h1m5-6v1',
  id:'M2 5h20v14H2ZM5 16q3-5 6 0m-1-6a2 2 0 1 1-4 0 2 2 0 1 1 4 0Zm4 0h5m-5 4h4'
})
const academic = ['Dados cadastrais','Documentos de Matrícula','Minhas Solicitações','Renovação de Matrícula']
const finance = ['Acordos','Carteira digital','Contratos','Informe de Valores Pagos','Pagamentos','Notas fiscais']
const reduced = matchMedia('(prefers-reduced-motion: reduce)')
const mobile = matchMedia('(max-width: 900px)')
const requests = []
const joined = [new Set(), new Set()]
const notes = ['','']
let renewed = false
let currentPage = 'Início'
const $ = selector => document.querySelector(selector)

function navLink(name, symbol) {
  return `<button data-page="${name}">${symbol ? icon(symbol) : ''}${name}</button>`
}
function group(title,symbol,items) {
  return `<div class="group">
    <button class="trigger" aria-controls="items-${symbol}" aria-expanded="false">
      ${icon(symbol)}${title}${icon('abrir')}
    </button>
    <div class="fold" id="items-${symbol}" inert>
      <div>${items.map(name=>navLink(name)).join('')}</div>
    </div>
  </div>`
}

// O menu ainda tá fechando na tela, mas o Tab já pode pular os itens de dentro.
function expand(container, open) {
  const trigger = container.querySelector('.trigger')
  trigger.setAttribute('aria-expanded',String(open))
  trigger.nextElementSibling.inert = !open
}
function mountPortal() {
  app.innerHTML = `<header>
    <button id="menu" aria-controls="side" aria-label="Alternar menu" aria-expanded="${!mobile.matches}">${icon('menu')}</button>
    <button class="brand" data-page="Início" aria-label="Página inicial">${logo}</button>
    <span class="brandText">Ambiente Virtual de Aprendizagem</span>
    <button data-action="sino" class="${unread[role]?'dot':''}" aria-label="Notificações" title="Notificações">${icon('sino')}</button>
    <button data-action="config" aria-label="Configurações" title="Configurações">${icon('ajustes')}</button>
    <div id="profile">
      <button class="trigger" aria-label="Menu do perfil" aria-controls="account" aria-expanded="false"><b>${role?'DA':'MS'}</b>
      <span>${role?'Daniel Almeida':'Marina Silva'}<small>${roles[role]}</small></span>${icon('abrir')}</button>
      <div id="account" inert>${navLink('Minha conta','pessoa')}${navLink('Entrar no app com QR Code','qr')}
        ${role?navLink('Carteira de estudante','id'):''}
        <button data-action="inicio">${icon('sair')}Sair</button></div>
    </div>
  </header>
  <button id="shade" aria-label="Fechar menu" tabindex="-1"></button>
  <aside id="side" ${mobile.matches ? 'inert' : ''}>
    <label class="search">${icon('busca')}<input type="search" placeholder="Buscar no menu" aria-label="Buscar no menu"></label>
    <nav aria-label="Navegação principal">
      ${navLink('Início','home')}
      ${sections.map((name,i)=>navLink(name,icons[i])).join('')}
      <hr>
      ${role?group('Vida Acadêmica','vida',academic):''}
      ${navLink('Ferramentas','maleta')+navLink('Comunidades','grupo')}
      ${role?group('Financeiro','carteira',finance):''}
      <small id="empty" hidden>Nenhuma opção encontrada.</small>
    </nav>
    <button class="exit" data-action="inicio">${icon('sair')}Sair</button>
  </aside>
  <section id="page" tabindex="-1"></section>`
  $('#menu').onclick = ()=>toggleMenu($('#menu').getAttribute('aria-expanded')!=='true')
  $('#shade').onclick = ()=>toggleMenu(false)
  $('.search input').oninput = filterMenu
  home()
}
function toggleMenu(open) {
  document.body.classList.toggle('drawer',mobile.matches && open)
  app.classList.toggle('collapsed',!mobile.matches && !open)
  $('#menu').setAttribute('aria-expanded',open)
  $('#side').inert = !open
  $('#page').inert = mobile.matches && open
  if(mobile.matches) {
    if(open) $('.search input').focus({preventScroll:true})
    else $('#menu').focus()
  }
}
mobile.addEventListener('change',()=>{ if($('#menu')) toggleMenu(!mobile.matches) })

// Digitou "matricula" sem acento? Teoricamente a busca tem que achar "Matrícula" do mesmo jeito.
const normalize = s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim()
function filterMenu() {
  const query = normalize($('.search input').value)
  let matches = 0
  for(const item of document.querySelectorAll('nav [data-page]')) {
    const title = item.closest('.group')?.querySelector('.trigger').textContent || ''
    item.hidden = !normalize(title+' '+item.textContent).includes(query)
    if(!item.hidden) matches++
  }
  for(const group of document.querySelectorAll('nav .group')) {
    group.hidden = !group.querySelector('[data-page]:not([hidden])')
    expand(group, !!query && !group.hidden)
  }
  $('#empty').hidden = !!matches
  $('nav hr').hidden = !!query
}
function displayPage(name, html) {
  if(dialog.open) dialog.close()
  expand($('#profile'),false)
  if(mobile.matches && document.body.classList.contains('drawer')) toggleMenu(false)
  if($('.search input').value) {
    $('.search input').value = ''
    filterMenu()
  }
  const previous = currentPage
  currentPage = name
  for(const item of document.querySelectorAll('nav [data-page]')) {
    const active = item.dataset.page === (courses.includes(name)?'Disciplinas':name)
    if(active) {
      item.setAttribute('aria-current','page')
      const parent = item.closest('.group')
      if(parent) expand(parent,true)
    } else item.removeAttribute('aria-current')
  }
  const page = $('#page')
  const body = name==='Início' ? html : `<div class="inner">
    <button class="link" data-page="Início">← Início</button><h1>${name}</h1>${html}</div>`
  const back = name==='Início' || (courses.includes(previous) && name==='Disciplinas')
  changeView(page,body,previous!==name,back)
  page.focus({preventScroll:true})
  window.scrollTo(0,0)
}
// A tela nova já aceita cliques enquanto a anterior some.
// Marquei uma tarefa na mesma página? Aí não faz sentido animar a tela inteira de novo.
function changeView(page,html,changed,back) {
  const old = page.firstElementChild
  const leaving = changed && old && !window.scrollY && !old.getAnimations?.().length
  page.innerHTML = `<div class="view">${html}</div>`
  if(!changed && old) return
  if(document.body.classList.contains('paused') || reduced.matches) return

  const next = page.firstElementChild
  if(!next.animate) return
  const offset = old ? `translateX(${back ? -14 : 14}px)` : 'translateY(8px)'
  next.animate([
    {opacity:0,transform:offset},
    {opacity:1,transform:'none'}
  ], {duration:260,easing:'cubic-bezier(.22,.72,.23,1)'})
  if(!leaving) return
  // Se eu clicar três vezes seguidas, vale o último clique. Nada de fila de animações... Se não, haja processamento
  old.className = 'view outgoing'
  old.inert = true
  old.setAttribute('aria-hidden','true')
  for(const field of old.querySelectorAll('[id]')) field.removeAttribute('id')
  page.append(old)
  const fade = old.animate([{opacity:1},{opacity:0}],{duration:110,easing:'ease-out'})
  fade.onfinish = fade.oncancel = () => old.remove()
}
function displayCourse(i) {
  displayPage(courses[i],taskList(i)+'<button class="back" data-action="secao" data-id="0">Voltar às disciplinas</button>')
}
function home() {
  const pending = tasks.filter(t=>!t.done).sort((a,b)=>a.day-b.day)
  const earned = role ? Number(tasks.some(t=>t.done))+Number(!pending.length) :
    Number(notices.length>1)+Number(tasks.length>3)
  const hints = [
    count(courses.length,'disciplina','disciplinas'),
    count(notices.length,'publicação','publicações'),
    'Conversa com '+names[1-role], earned+' de 2 desbloqueadas',
    'Dezembro de 2026',role? count(pending.length,'pendente','pendentes'):'Gerenciar tarefas'
  ]
  displayPage('Início',`<div class="hero">
    <div><strong>${role?'Área do universitário':'Área do educador'} · 2026/2</strong>
      <h1>Olá, ${names[role]}!</h1>
      <p>${role?(pending.length?'Você tem '+count(pending.length,'atividade pendente.','atividades pendentes.'):'Todas as atividades estão em dia!'):'Acompanhe as entregas e os avisos da turma.'}</p>
    </div><img src="assets/estudos.svg" alt="">
  </div>
  <h2>Acesso rápido</h2>
  <div class="grid">${sections.map((name,i)=>`
    <button class="tile" data-page="${name}">
      <i>${icon(icons[i])}</i><span>${name}<small>${hints[i]}</small></span>${icon('seta')}
    </button>`).join('')}</div>
  <div class="summary">
    <section><h2>Próximas entregas</h2>
      ${pending.slice(0,3).map(t=>`<button class="row" data-page="${courses[t.course]}">
      <time datetime="2026-12-${t.day}">${t.day}<small>DEZ</small></time>
      <span>${escapeText(t.title)}<small>${courses[t.course]}</small></span>${icon('seta')}</button>`).join('') || '<p>Sem entregas pendentes.</p>'}
      <button class="link" data-page="Calendário">Ver calendário →</button>
    </section>
    <section><h2>Último aviso</h2><strong>Prof.ª Marina Silva</strong>
      <p>${escapeText(notices[0])}</p><button class="link" data-page="Avisos">Ver avisos →</button>
    </section>
  </div>`)
}


// Até o financeiro é simulado. Pode abrir Pagamentos sem medo do boleto kkkkk
const record = (title,detail)=>`<article><strong>${title}</strong><p>${detail}</p></article>`
const finances = {
  'Acordos': ['Sem acordos em aberto','As parcelas de outubro e novembro estão quitadas.'],
  'Carteira digital': ['Saldo disponível · R$ 0,00','Nenhum meio de pagamento cadastrado.'],
  'Contratos': ['Prestação de serviços educacionais · 2026/2','Situação ativa até dezembro de 2026.'],
  'Informe de Valores Pagos': ['Total do semestre · R$ 2.250,00','Cinco mensalidades de R$ 450,00, de julho a novembro.'],
  'Pagamentos': ['Dezembro · R$ 450,00','Vencimento em 15/12/2026 · Em aberto'],
  'Notas fiscais': ['Novembro · R$ 450,00','NFS-e de exemplo nº 005 · Emitida em 05/11/2026']
}
function service(name) {
  const profile = record(role?'Daniel Almeida':'Marina Silva',roles[role]+' · Ensino a distância')+
    record('Ambiente de demonstração',names[role].toLowerCase()+'.demo · Sem vínculo com o portal oficial')
  let html
  if(finance.includes(name)) {
    html = '<p>Valores fictícios para demonstração. Nenhuma cobrança é gerada.</p>'+record(...finances[name])
    if(name==='Pagamentos') html += record('Novembro · R$ 450,00','Pago em 05/11/2026')
  } else switch(name) {
    case 'Minha conta': case 'Dados cadastrais':
      html = profile + (role ? record('Análise e Desenvolvimento de Sistemas','4º período · Matrícula DEMO-001'):'')
      break
    case 'Entrar no app com QR Code':
      html = '<p>Simulação de acesso pelo celular. Este QR Code contém apenas um texto demonstrativo e não inicia uma sessão.</p><img class="qr" src="assets/demo-qr.svg" alt="QR Code com aviso de demonstração">'
      break
    case 'Carteira de estudante':
      html = '<div class="student"><strong>DEMONSTRAÇÃO · SEM VALIDADE</strong><h2>Daniel Almeida</h2>Análise e Desenvolvimento de Sistemas<br>DEMO-001 · 2026/2</div>'
      break
    case 'Documentos de Matrícula':
      html = record('Documento de identificação','Conferido')+record('Histórico escolar','Conferido')+record('Comprovante de residência','Em análise')
      break
    case 'Minhas Solicitações':
      html = editor('pedido','Solicitação de exemplo · Use dados fictícios','Simular solicitação')+
        (requests.map((r,i)=>record('Protocolo DEMO-'+(requests.length-i)+' · Em análise',escapeText(r))).join('')||'<p>Nenhuma solicitação nesta sessão.</p>')
      break
    case 'Renovação de Matrícula':
      html = record('Semestre 2027/1',renewed?'Simulação concluída. Nenhuma matrícula real foi alterada.':'Disponível para simulação até 20/12/2026.')+
        `<button class="primary" id="renew">${renewed?'Desfazer simulação':'Simular renovação'}</button>`
      break
    case 'Ferramentas':
      html = `<article><label for="notes">Bloco de notas</label><textarea id="notes" rows="6" placeholder="O que preciso revisar?">${escapeText(notes[role])}</textarea>
      <small>Suas notas ficam neste perfil até recarregar a página.</small></article>
      <article><strong>Roteiros de estudo</strong>${courses.map(c=>navLink(c,'livros')).join('')}</article>`
      break
    case 'Comunidades':
      html = ['Grupo de estudos de Redes','Laboratório de interfaces','Clube de programação'].map((c,i)=>`
        <article><strong>${c}</strong><p>${joined[role].has(i)?'Você participa desta comunidade.':'Aberta à turma de tecnologia.'}</p>
        <button class="link" data-join="${i}">${joined[role].has(i)?'Sair do grupo':'Participar'}</button></article>`).join('')
      break
    default: return home()
  }
  displayPage(name,html)
}
app.addEventListener('input',event=>{
  if(event.target.id==='notes') notes[role]=event.target.value
})
document.addEventListener('click',event=>{
  const profile = $('#profile')
  if(!profile) return
  if(document.body.classList.contains("drawer") && event.target.closest("header") && !event.target.closest("#menu")) toggleMenu(false)
  if(!profile.contains(event.target)) expand(profile,false)
  const trigger = event.target.closest('.trigger')
  if(trigger) {
    expand(trigger.parentElement,trigger.getAttribute('aria-expanded')!=='true')
    return
  }
  const button = event.target.closest('button')
  if(!button) return
  if(button.id==='renew') {
    renewed=!renewed
    service(currentPage)
  }
  if(button.hasAttribute('data-join')) {
    const i=Number(button.dataset.join)
    const group=joined[role]
    if(group.has(i)) group.delete(i)
    else group.add(i)
    service(currentPage)
    $('[data-join="'+i+'"]').focus()
  }
  const name=button.dataset.page
  if(!name) return
  if(sections.includes(name)) return openSection(sections.indexOf(name))
  if(courses.includes(name)) return displayCourse(courses.indexOf(name))
  if(name==='Início') return home()
  service(name)
})
document.addEventListener('keydown',event=>{
  if(!$('#menu')||dialog.open) return
  if(event.key==='Escape') {
    if($('#profile .trigger').getAttribute('aria-expanded')==='true') {
      expand($('#profile'),false)
      $('#profile .trigger').focus()
    } else if(document.body.classList.contains('drawer')) toggleMenu(false)
  }
  if(event.key==='Enter' && event.target.matches('.search input')) {
    $('nav [data-page]:not([hidden])')?.click()
  }
})

// O mouse me dá a posição na tela. Tiro a distância até o canto do botão e pronto, o brilho fica embaixo do cursor.
const motion = matchMedia('(hover: hover) and (prefers-reduced-motion: no-preference)')
app.addEventListener('pointermove',event=>{
  if(!motion.matches || event.pointerType==='touch' || document.body.classList.contains('paused')) return
  const target = event.target.closest('.tile, .role')
  if(!target) return
  const rect = target.getBoundingClientRect()
  target.style.setProperty('--x',(event.clientX-rect.left)+'px')
  target.style.setProperty('--y',(event.clientY-rect.top)+'px')
})
// Como eu sobrevivi a Javascript????????