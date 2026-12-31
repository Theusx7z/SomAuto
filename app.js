// ===== CONFIGURAÇÃO DA LOJA =====
const SUPABASE_URL = 'https://xggewsyrqrpbhtoegsoz.supabase.co';
const SUPABASE_KEY = 'sb_publishable_AJxG-FNcJ-OLnedyUtAVEw_kCgX1YX1';
const NOME_LOJA = 'AutoSound';
const WHATS_LOJA = '5518996377806';

const CARROS_RAPIDOS = [
  { nome: 'Corolla / Sedan', sub: 'Sedan' },
  { nome: 'Hilux / Toro', sub: 'Picape' },
  { nome: 'SUV / T-Cross', sub: 'SUV' },
  { nome: 'Hatch / Onix', sub: 'Hatch' }
];

const ICONES = {
  sub12: `<svg viewBox="0 0 40 40" width="32" height="32"><circle cx="20" cy="20" r="18" fill="#0f172a" stroke="#38bdf8" stroke-width="2"/><circle cx="20" cy="20" r="13" fill="#1e293b" stroke="#0284c7" stroke-width="1.5"/><circle cx="20" cy="20" r="6" fill="#0ea5e9"/><circle cx="7" cy="7" r="1.3" fill="#94a3b8"/><circle cx="33" cy="7" r="1.3" fill="#94a3b8"/><circle cx="7" cy="33" r="1.3" fill="#94a3b8"/><circle cx="33" cy="33" r="1.3" fill="#94a3b8"/></svg>`,
  kit2vias: `<svg viewBox="0 0 40 40" width="32" height="32"><circle cx="15" cy="23" r="11" fill="#0f172a" stroke="#38bdf8" stroke-width="2"/><circle cx="15" cy="23" r="4.5" fill="#0ea5e9"/><circle cx="30" cy="12" r="6.5" fill="#0f172a" stroke="#10b981" stroke-width="2"/><circle cx="30" cy="12" r="2.5" fill="#10b981"/></svg>`,
  modulo: `<svg viewBox="0 0 40 40" width="32" height="32"><rect x="4" y="10" width="32" height="20" rx="4" fill="#1e293b" stroke="#38bdf8" stroke-width="2"/><line x1="9" y1="15" x2="31" y2="15" stroke="#0ea5e9" stroke-width="2"/><line x1="9" y1="19" x2="31" y2="19" stroke="#0284c7" stroke-width="1.5"/><circle cx="10" cy="25" r="2" fill="#10b981"/><circle cx="16" cy="25" r="2" fill="#38bdf8"/></svg>`,
  multimidia: `<svg viewBox="0 0 40 40" width="32" height="32"><rect x="4" y="8" width="32" height="24" rx="4" fill="#0f172a" stroke="#38bdf8" stroke-width="2"/><rect x="8" y="11" width="24" height="18" rx="2" fill="#0284c7"/><circle cx="15" cy="20" r="3" fill="#fff"/><rect x="21" y="16" width="8" height="3" rx="1" fill="#bae6fd"/><rect x="21" y="21" width="6" height="3" rx="1" fill="#bae6fd"/></svg>`,
  camera: `<svg viewBox="0 0 40 40" width="32" height="32"><rect x="7" y="10" width="26" height="20" rx="5" fill="#1e293b" stroke="#94a3b8" stroke-width="2"/><circle cx="20" cy="20" r="6.5" fill="#090d16" stroke="#38bdf8" stroke-width="2"/><circle cx="20" cy="20" r="2.5" fill="#0ea5e9"/></svg>`,
  film: `<svg viewBox="0 0 40 40" width="32" height="32"><path d="M6 27 L12 13 L28 13 L34 27 Z" fill="#1e293b" stroke="#38bdf8" stroke-width="2"/><line x1="14" y1="24" x2="21" y2="16" stroke="#bae6fd" stroke-width="1.5"/></svg>`,
  alarme: `<svg viewBox="0 0 40 40" width="32" height="32"><rect x="11" y="17" width="18" height="15" rx="3" fill="#1e293b" stroke="#f59e0b" stroke-width="2"/><path d="M15 17 V12 A5 5 0 0 1 25 12 V17" fill="none" stroke="#f59e0b" stroke-width="2.2"/><circle cx="20" cy="24" r="2" fill="#f59e0b"/></svg>`,
  trio: `<svg viewBox="0 0 40 40" width="32" height="32"><rect x="5" y="6" width="30" height="28" rx="3" fill="#1e293b" stroke="#38bdf8" stroke-width="2"/><circle cx="15" cy="23" r="8" fill="#090d16" stroke="#38bdf8" stroke-width="2"/><circle cx="15" cy="23" r="3" fill="#0ea5e9"/><circle cx="28" cy="14" r="4" fill="#f59e0b"/><circle cx="28" cy="25" r="4" fill="#f59e0b"/></svg>`,
  bateria: `<svg viewBox="0 0 40 40" width="32" height="32"><rect x="6" y="11" width="28" height="20" rx="3" fill="#1e293b" stroke="#10b981" stroke-width="2"/><path d="M21 14 L16 21 H21 L19 28" fill="none" stroke="#fbbf24" stroke-width="2.2"/></svg>`,
  regulagem: `<svg viewBox="0 0 40 40" width="32" height="32"><line x1="11" y1="8" x2="11" y2="32" stroke="#475569" stroke-width="2.5"/><circle cx="11" cy="15" r="4" fill="#38bdf8"/><line x1="20" y1="8" x2="20" y2="32" stroke="#475569" stroke-width="2.5"/><circle cx="20" cy="25" r="4" fill="#10b981"/><line x1="29" y1="8" x2="29" y2="32" stroke="#475569" stroke-width="2.5"/><circle cx="29" cy="18" r="4" fill="#f59e0b"/></svg>`
};

const CATALOGO = [
  { nome: 'Subwoofer 12" + Caixa', preco: 680, ico: 'sub12' },
  { nome: 'Kit 2 Vias / Falantes', preco: 350, ico: 'kit2vias' },
  { nome: 'Módulo 4 Canais', preco: 490, ico: 'modulo' },
  { nome: 'Multimídia CarPlay', preco: 850, ico: 'multimidia' },
  { nome: 'Câmera de Ré', preco: 180, ico: 'camera' },
  { nome: 'Insulfilm Completo', preco: 280, ico: 'film' },
  { nome: 'Alarme + Trava', preco: 320, ico: 'alarme' },
  { nome: 'Caixa Trio / Pancadão', preco: 1450, ico: 'trio' },
  { nome: 'Bateria Auxiliar / Cabos', preco: 420, ico: 'bateria' },
  { nome: 'Mão de Obra / Regulagem', preco: 150, ico: 'regulagem' }
];

const db = supabase.createClient(SUPABASE_URL, SUPABASE_KEY);
const $ = id => document.getElementById(id);
const moeda = v => Number(v || 0).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
const esc = v => String(v ?? '').replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);

function diz(t) {
  const el = $('msg');
  el.textContent = t;
  el.hidden = !t;
  if (t) setTimeout(() => { el.hidden = true; }, 4500);
}

let eu = null;
let selecionados = new Set();
let carroAtivo = -1;
let canalCliente = null;
let canalAdmin = null;
const statusConhecidos = new Map();
const STATUS_NOTIFICAVEIS = {
  'Orçamento Enviado': 'Seu orçamento chegou! Abra "Meu Carro" para confirmar.',
  'Agendado Confirmado': 'Seu agendamento foi confirmado pela AutoSound.',
  'Na Bancada / Instalando': 'Seu carro começou a receber a instalação na oficina.',
  'Pronto para Retirada': 'Seu carro está pronto! Você já pode combinar a retirada.'
};

// Evita que a string "false" seja interpretada como verdadeiro.
function valorBooleano(valor) {
  return valor === true || valor === 1 || valor === '1' ||
    (typeof valor === 'string' && valor.trim().toLowerCase() === 'true');
}

function souAdmin() {
  return !!eu && valorBooleano(eu.admin);
}

function notificar(titulo, corpo) {
  diz(corpo);
  if ('Notification' in window && Notification.permission === 'granted') {
    navigator.serviceWorker?.ready
      .then(r => r.showNotification(titulo, { body: corpo, icon: './icone-180.png' }))
      .catch(() => {});
  }
}

// Esconde o botão depois que a permissão foi concedida
function atualizarBotaoNotificacoes() {
  const b = document.getElementById('btnNotificacoes');
  if (b) b.hidden = 'Notification' in window && Notification.permission === 'granted';
}
atualizarBotaoNotificacoes();
navigator.serviceWorker?.register('./sw.js').catch(() => {});

async function ativarNotificacoes() {
  if (!('Notification' in window)) return diz('No iPhone: toque em Compartilhar, "Adicionar à Tela de Início" e abra o app pelo ícone.');
  if (!window.isSecureContext) return diz('As notificações exigem HTTPS.');
  try {
    const permissao = await Notification.requestPermission();
    atualizarBotaoNotificacoes();
    diz(permissao === 'granted'
      ? 'Notificações ativadas neste dispositivo.'
      : 'Permissão não concedida. Você ainda pode acompanhar os status pelo app.');
  } catch (e) { diz('Não foi possível ativar notificações neste navegador.'); }
}

async function observarAtualizacoesCliente() {
  if (canalCliente) db.removeChannel(canalCliente);
  const { data: atuais } = await db.from('servicos_som').select('id,status').eq('cliente_id', eu.id);
  (atuais || []).forEach(p => statusConhecidos.set(String(p.id), p.status));
  canalCliente = db.channel(`status-cliente-${eu.id}`)
    .on('postgres_changes', {
      event: 'UPDATE', schema: 'public', table: 'servicos_som',
      filter: `cliente_id=eq.${eu.id}`
    }, payload => {
      const novoStatus = payload.new?.status;
      const idPedido = String(payload.new?.id || '');
      const antigoStatus = statusConhecidos.get(idPedido) || payload.old?.status;
      if (novoStatus && antigoStatus && novoStatus !== antigoStatus && STATUS_NOTIFICAVEIS[novoStatus]) {
        notificar('AutoSound Pro • Atualização do veículo', STATUS_NOTIFICAVEIS[novoStatus]);
        carregarMeusPedidos();
      }
      if (idPedido && novoStatus) statusConhecidos.set(idPedido, novoStatus);
    })
    .subscribe();
}

$('dataAgenda').min = new Date().toISOString().split('T')[0];

function montarCarros() {
  $('listaCarros').replaceChildren(...CARROS_RAPIDOS.map((c, idx) => {
    const div = document.createElement('div');
    div.className = 'carro-card' + (carroAtivo === idx ? ' ativo' : '');
    div.innerHTML = `<strong>${c.nome}</strong><span>${c.sub}</span>`;
    div.onclick = () => {
      carroAtivo = idx;
      window.carro3d?.tipo(idx);
      $('veiculo').value = `${c.nome} (${c.sub})`;
      montarCarros();
    };
    return div;
  }));
}

function montarCatalogo() {
  $('listaPecas').replaceChildren(...CATALOGO.map((item, idx) => {
    const div = document.createElement('div');
    div.className = 'peca' + (selecionados.has(idx) ? ' ativa' : '');
    div.innerHTML = `
      <div>
        <div class="peca-visual">${ICONES[item.ico]}</div>
        <strong>${item.nome}</strong>
      </div>
      
    `;
    div.onclick = () => {
      selecionados.has(idx) ? selecionados.delete(idx) : selecionados.add(idx);
      montarCatalogo();
      atualizarTotal();
    };
    return div;
  }));
}

function atualizarTotal() {
  let soma = 0;
  selecionados.forEach(i => soma += CATALOGO[i].preco);
  $('totalEst').textContent = moeda(soma);
  return soma;
}

function abrirAba(tabId) {
  if (tabId === 'tabAdmin' && !souAdmin()) tabId = 'tabMontar';
  document.querySelectorAll('.nav-btn').forEach(b => b.classList.toggle('active', b.dataset.tab === tabId));
  $('tabMontar').hidden = tabId !== 'tabMontar';
  $('tabMeus').hidden = tabId !== 'tabMeus';
  $('tabAdmin').hidden = tabId !== 'tabAdmin';
  if (tabId === 'tabMeus') carregarMeusPedidos();
  if (tabId === 'tabAdmin') carregarAdmin();
}

document.querySelectorAll('.nav-btn').forEach(btn => {
  btn.onclick = () => abrirAba(btn.dataset.tab);
});

let modoCadastro = false;

function alternarModoAuth(cadastro) {
  modoCadastro = cadastro;
  $('camposCadastro').hidden = !cadastro;
  $('btnEntrar').hidden = cadastro;
  $('btnCriar').hidden = !cadastro;
  $('textoAuth').textContent = cadastro ? 'Já tem uma conta?' : 'Não tem uma conta?';
  $('btnAlternarAuth').textContent = cadastro ? 'Entrar' : 'Criar conta';
  $('senha').autocomplete = cadastro ? 'new-password' : 'current-password';
  diz('');
}

$('btnAlternarAuth').onclick = () => alternarModoAuth(!modoCadastro);

$('btnEntrar').onclick = async () => {
  const email = $('email').value.trim();
  const senha = $('senha').value;
  if (!email || !senha) return diz('Informe seu e-mail e sua senha.');
  const botao = $('btnEntrar');
  botao.disabled = true; botao.textContent = 'Entrando...';
  try {
    const { error } = await db.auth.signInWithPassword({ email, password: senha });
    if (error) diz(error.message);
    else await iniciar();
  } catch (e) { diz(`Falha ao entrar: ${e.message || 'verifique sua conexão e tente novamente.'}`); }
  finally { botao.disabled = false; botao.textContent = 'Entrar no App'; }
};

$('btnCriar').onclick = async () => {
  const email = $('email').value.trim();
  const senha = $('senha').value;
  if (!$('nome').value.trim() || !$('whats').value.trim()) return diz('Preencha seu nome e WhatsApp.');
  if (!email || !senha) return diz('Informe seu e-mail e crie uma senha.');
  const botao = $('btnCriar');
  botao.disabled = true; botao.textContent = 'Criando...';
  try {
    const { data, error } = await db.auth.signUp({
      email,
      password: senha,
      options: { data: { nome: $('nome').value.trim(), whatsapp: $('whats').value.trim() } }
    });
    if (error) return diz(error.message);
    if (data.session) await iniciar();
    else diz('Conta criada! Confira seu e-mail, se a confirmação estiver ativada, e depois entre.');
  } catch (e) { diz(`Falha ao criar conta: ${e.message || 'tente novamente.'}`); }
  finally { botao.disabled = false; botao.textContent = 'Criar conta'; }
};

$('sair').onclick = async () => { if (canalCliente) db.removeChannel(canalCliente); if (canalAdmin) db.removeChannel(canalAdmin); await db.auth.signOut(); location.reload(); };
if ($('btnNotificacoes')) $('btnNotificacoes').onclick = ativarNotificacoes;

async function iniciar() {
  const { data: { session } } = await db.auth.getSession();
  $('telaLogin').hidden = !!session;
  $('appMain').hidden = !session;
  $('bottomNav').hidden = !session;
  $('sair').hidden = !session;
  if (!session) return;

  const { data, error } = await db.from('perfis_som').select('*').eq('id', session.user.id).single();
  if (error) return diz(error.message);
  eu = data;

  montarCarros();
  montarCatalogo();

  $('navAdminBtn').hidden = !souAdmin();
  $('navAdminBtn').style.display = souAdmin() ? '' : 'none';
  $('tabAdmin').hidden = true;

  if (souAdmin()) {
    abrirAba('tabAdmin');
    if (canalAdmin) db.removeChannel(canalAdmin);
    canalAdmin = db.channel('pedidos-novos')
      .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'servicos_som' }, payload => {
        const novo = payload.new;
        $('alertaNovo').hidden = false;
        $('alertaNovo').textContent = `🔔 Novo pedido: ${novo.veiculo} (${novo.cliente_nome})!`;
        carregarAdmin();
      })
      .subscribe();
  } else {
    observarAtualizacoesCliente();
    abrirAba('tabMontar');
  }
}

$('btnAgendar').onclick = async () => {
  const veiculo = $('veiculo').value.trim();
  const data_agendada = $('dataAgenda').value;
  if (!veiculo || !data_agendada) return diz('Escolha ou digite o veículo e a data.');

  const itensLista = [...selecionados].map(i => CATALOGO[i].nome);
  const itensTexto = itensLista.length ? itensLista.join(', ') : 'Avaliação / Projeto personalizado';
  const valor_estimado = 0; // o admin define no orçamento
  const categoria = $('categoria').value;
  const turno = $('turno').value;
  const locais = window.carro3d?.texto();
  const observacoes = [$('obs').value.trim(), locais && `Alto-falantes: ${locais}`].filter(Boolean).join(' | ');

  const { error } = await db.from('servicos_som').insert({
    cliente_id: eu.id,
    cliente_nome: eu.nome,
    cliente_whats: eu.whatsapp || '',
    veiculo,
    categoria,
    itens: itensTexto,
    data_agendada,
    turno,
    valor_estimado,
    status: 'Aguardando Orçamento',
    observacoes
  });

  if (error) return diz(error.message);

  selecionados.clear();
  window.carro3d?.limpar();
  window.irPasso?.(0);
  carroAtivo = -1;
  montarCarros();
  montarCatalogo();
  atualizarTotal();
  diz('Pedido enviado! Aguarde o orçamento em "Meu Carro".');
  abrirAba('tabMeus');
};

function linhaTempo(status) {
  const etapas = ['Aguardando Orçamento', 'Orçamento Enviado', 'Agendado Confirmado', 'Na Bancada / Instalando', 'Testando / Regulando', 'Pronto para Retirada'];
  const atual = status === 'Aguardando Confirmação' ? 0 : etapas.indexOf(status);
  return `<div class="linha">${['Pedido', 'Orçamento', 'Agendado', 'Instalando', 'Testando', 'Pronto']
    .map((n, i) => `<span class="${i <= atual ? 'ok' : ''}">${n}</span>`).join('')}</div>`;
}

async function carregarMeusPedidos() {
  const { data, error } = await db.from('servicos_som').select('*').eq('cliente_id', eu.id).order('criado_em', { ascending: false });
  if (error) return diz(error.message);
  data.forEach(p => statusConhecidos.set(String(p.id), p.status));
  if (!data.length) return $('meusPedidos').innerHTML = '<div class="glass-card"><p style="color:#94a3b8;margin:0">Você ainda não tem projetos agendados.</p></div>';

  $('meusPedidos').replaceChildren(...data.map(p => {
    const d = document.createElement('div');
    d.className = 'glass-card';
    const cls = p.status.includes('Pronto') || p.status.includes('Confirmado') ? 'pronto' : /Aguardando|Orçamento/.test(p.status) ? 'pendente' : '';
    d.innerHTML = `
      <span class="badge ${cls}">${esc(p.status)}</span>
      <h3 style="margin:0 0 6px">${esc(p.veiculo)}</h3>
      ${linhaTempo(p.status)}
      <p style="color:#38bdf8;font-size:13px;margin:0 0 6px;font-weight:600">${esc(p.categoria)}</p>
      <p style="color:#94a3b8;font-size:12px;margin:0 0 10px">📅 ${esc(p.data_agendada.split('-').reverse().join('/'))} • ${esc(p.turno)}</p>
      <p style="font-size:13px;line-height:1.4;margin:0 0 10px">${esc(p.itens)}</p>
      ${p.observacoes ? `<p style="color:#94a3b8;font-size:12px">${esc(p.observacoes)}</p>` : ''}
      ${p.valor_estimado > 0 ? `<strong style="color:#10b981;font-size:18px">Valor: ${moeda(p.valor_estimado)}</strong>` : ''}
      ${p.status === 'Orçamento Enviado' ? '<div class="row" style="margin-top:12px"><button class="btn-aprovar" data-ok="1">✅ Confirmar</button><button class="btn-del" data-ok="">Recusar</button></div>' : ''}
    `;
    d.querySelectorAll('[data-ok]').forEach(b => b.onclick = async () => {
      const aceitar = !!b.dataset.ok;
      if (!aceitar && !confirm('Recusar este orçamento?')) return;
      b.disabled = true;
      const { error } = await db.rpc('responder_orcamento', { p_id: String(p.id), p_aceitar: aceitar });
      if (error) { b.disabled = false; return diz(error.message); }
      diz(aceitar ? 'Agendamento confirmado!' : 'Orçamento recusado.');
      carregarMeusPedidos();
    });
    return d;
  }));
}

$('filtroStatus').onchange = carregarAdmin;
$('btnAtualizarAdmin').onclick = () => { $('alertaNovo').hidden = true; carregarAdmin(); };

async function carregarAdmin() {
  if (!souAdmin()) { abrirAba('tabMontar'); return diz('Acesso restrito à equipe da oficina.'); }
  const filtro = $('filtroStatus').value;
  let q = db.from('servicos_som').select('*').order('criado_em', { ascending: false });
  if (filtro !== 'todos') q = q.eq('status', filtro);

  const { data, error } = await q;
  if (error) return diz(error.message);

  const pendentes = data.filter(x => x.status.includes('Aguardando')).length;
  const naLoja = data.filter(x => x.status.includes('Confirmado') || x.status.includes('Bancada') || x.status.includes('Testando')).length;
  const prontos = data.filter(x => x.status.includes('Pronto')).length;

  const badge = $('badgePendentes');
  badge.textContent = pendentes;
  badge.hidden = pendentes === 0;

  $('adminStats').innerHTML = `
    <div class="stat"><strong>${pendentes}</strong><small>A Confirmar</small></div>
    <div class="stat"><strong>${naLoja}</strong><small>Na Loja</small></div>
    <div class="stat"><strong>${prontos}</strong><small>Prontos</small></div>
  `;

  if (!data.length) return $('listaAdmin').innerHTML = '<div class="glass-card"><p style="color:#94a3b8;margin:0">Nenhum serviço neste filtro.</p></div>';

  $('listaAdmin').replaceChildren(...data.map(p => {
    const d = document.createElement('div');
    d.className = 'glass-card';
    const isPendente = p.status === 'Aguardando Confirmação';
    const orcar = p.status === 'Aguardando Orçamento' || p.status === 'Orçamento Enviado';
    const statusOpcoes = ['Aguardando Orçamento', 'Orçamento Enviado', 'Aguardando Confirmação', 'Agendado Confirmado', 'Na Bancada / Instalando', 'Testando / Regulando', 'Pronto para Retirada', 'Recusado']
      .map(s => `<option value="${s}" ${p.status === s ? 'selected' : ''}>${s}</option>`).join('');

    d.innerHTML = `
      <span class="badge ${isPendente ? 'pendente' : 'pronto'}">${esc(p.status)}</span>
      <h3 style="margin:0 0 4px">${esc(p.veiculo)} • ${esc(p.cliente_nome)}</h3>
      <p style="color:#94a3b8;font-size:12px;margin:0 0 8px">📅 ${esc(p.data_agendada.split('-').reverse().join('/'))} (${esc(p.turno)})</p>
      <p style="font-size:13px;margin:0 0 10px"><strong>${esc(p.categoria)}:</strong> ${esc(p.itens)}</p>
      ${p.observacoes ? `<p style="color:#94a3b8;font-size:12px;margin:0 0 10px">Obs: ${esc(p.observacoes)}</p>` : ''}
      ${orcar ? `<div class="orcamento"><strong>Marque o que tem disponível:</strong>
        ${String(p.itens).split(', ').map(i => `<label><input type="checkbox" checked value="${esc(i)}"> ${esc(i)}</label>`).join('')}
        <input class="valor" type="number" min="0" step="0.01" inputmode="decimal" placeholder="Valor total (R$)" value="${p.valor_estimado > 0 ? Number(p.valor_estimado) : ''}">
        <button class="btn-aprovar btn-orcar">Enviar orçamento</button></div>` : ''}
      ${isPendente ? `<button class="btn-aprovar">✅ Confirmar Agendamento</button>` : ''}
      <label style="font-size:11px;color:#94a3b8;display:block;margin-bottom:4px">Mudar status na oficina:</label>
      <select class="selStatus">${statusOpcoes}</select>
      <div class="row">
        <button class="btn-zap">WhatsApp Cliente</button>
        <button class="btn-del">Excluir</button>
      </div>
    `;

    const btnOrcar = d.querySelector('.btn-orcar');
    if (btnOrcar) btnOrcar.onclick = async () => {
      const caixas = [...d.querySelectorAll('.orcamento input[type=checkbox]')];
      const tem = caixas.filter(c => c.checked).map(c => c.value);
      const falta = caixas.filter(c => !c.checked).map(c => c.value);
      const valor = Number(d.querySelector('.valor').value);
      if (!tem.length || !(valor > 0)) return diz('Marque ao menos um item e informe o valor.');
      const obs = [p.observacoes, falta.length && `Indisponível: ${falta.join(', ')}`].filter(Boolean).join(' | ');
      const { error } = await db.from('servicos_som')
        .update({ itens: tem.join(', '), valor_estimado: valor, observacoes: obs, status: 'Orçamento Enviado' }).eq('id', p.id);
      if (error) return diz(error.message);
      diz('Orçamento enviado ao cliente!');
      carregarAdmin();
    };

    const btnConf = d.querySelector('.btn-aprovar:not(.btn-orcar)');
    if (btnConf) {
      btnConf.onclick = async () => {
        const { error } = await db.from('servicos_som').update({ status: 'Agendado Confirmado' }).eq('id', p.id);
        if (error) return diz(error.message);
        diz('Agendamento confirmado! O cliente receberá a atualização se estiver conectado.');
        carregarAdmin();
      };
    }

    d.querySelector('.selStatus').onchange = async e => {
      const { error } = await db.from('servicos_som').update({ status: e.target.value }).eq('id', p.id);
      if (error) return diz(error.message);
      diz('Status atualizado! O cliente receberá a atualização se estiver conectado.');
      carregarAdmin();
    };

    d.querySelector('.btn-zap').onclick = () => {
      const num = p.cliente_whats.replace(/\D/g, '');
      const fone = num.startsWith('55') ? num : '55' + num;
      const texto = `Olá, *${p.cliente_nome}*! Aqui é da *${NOME_LOJA}*.\n\nAtualização do seu *${p.veiculo}*:\nStatus atual: *${p.status}* 🔊🚗`;
      window.open(`https://wa.me/${fone}?text=${encodeURIComponent(texto)}`, '_blank');
    };

    d.querySelector('.btn-del').onclick = async () => {
      if (!confirm('Apagar este registro?')) return;
      await db.from('servicos_som').delete().eq('id', p.id);
      carregarAdmin();
    };

    return d;
  }));
}

alternarModoAuth(false);
iniciar();
