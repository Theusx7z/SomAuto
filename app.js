// ===== CONFIGURAÇÃO DA LOJA =====
const SUPABASE_URL = 'https://xggewsyrqrpbhtoegsoz.supabase.co';
const SUPABASE_KEY = 'sb_publishable_AJxG-FNcJ-OLnedyUtAVEw_kCgX1YX1';
const NOME_LOJA = 'AutoSound';
const WHATS_LOJA = '5518996377806';

// Ilustrações detalhadas estilo render PNG transparente para cada modelo
const ARTE_CARROS = {
  corolla: `<svg viewBox="0 0 180 72"><defs><linearGradient id="gPrata" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#f1f5f9"/><stop offset="50%" stop-color="#94a3b8"/><stop offset="100%" stop-color="#475569"/></linearGradient></defs><ellipse cx="90" cy="62" rx="76" ry="5" fill="rgba(0,0,0,0.65)"/><path d="M16 46 L22 33 L54 20 L114 20 L146 32 L166 37 L166 49 L144 51 L34 51 L16 49 Z" fill="url(#gPrata)"/><path d="M58 23 L111 23 L136 33 L54 33 Z" fill="#0f172a"/><path d="M148 35 L164 38 L158 41 L146 39 Z" fill="#38bdf8"/><circle cx="44" cy="50" r="12" fill="#090d16"/><circle cx="44" cy="50" r="7" fill="#cbd5e1"/><circle cx="44" cy="50" r="3" fill="#0f172a"/><circle cx="136" cy="50" r="12" fill="#090d16"/><circle cx="136" cy="50" r="7" fill="#cbd5e1"/><circle cx="136" cy="50" r="3" fill="#0f172a"/></svg>`,
  toro: `<svg viewBox="0 0 180 72"><defs><linearGradient id="gVinho" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#ef4444"/><stop offset="55%" stop-color="#991b1b"/><stop offset="100%" stop-color="#450a0a"/></linearGradient></defs><ellipse cx="90" cy="63" rx="78" ry="5" fill="rgba(0,0,0,0.65)"/><path d="M14 33 L74 33 L74 19 L118 19 L144 31 L166 35 L166 49 L14 49 Z" fill="url(#gVinho)"/><path d="M78 22 L115 22 L135 31 L78 31 Z" fill="#0f172a"/><path d="M150 34 L165 37 L159 40 L148 38 Z" fill="#fef08a"/><circle cx="42" cy="50" r="13" fill="#090d16"/><circle cx="42" cy="50" r="7.5" fill="#94a3b8"/><circle cx="138" cy="50" r="13" fill="#090d16"/><circle cx="138" cy="50" r="7.5" fill="#94a3b8"/></svg>`,
  saveiro: `<svg viewBox="0 0 180 72"><defs><linearGradient id="gBranco" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#ffffff"/><stop offset="60%" stop-color="#cbd5e1"/><stop offset="100%" stop-color="#64748b"/></linearGradient></defs><ellipse cx="90" cy="63" rx="76" ry="5" fill="rgba(0,0,0,0.65)"/><path d="M16 34 L86 34 L86 20 L118 20 L144 32 L164 36 L164 49 L16 49 Z" fill="url(#gBranco)"/><path d="M90 23 L115 23 L134 32 L90 32 Z" fill="#0f172a"/><circle cx="42" cy="50" r="12" fill="#090d16"/><circle cx="42" cy="50" r="7" fill="#38bdf8"/><circle cx="136" cy="50" r="12" fill="#090d16"/><circle cx="136" cy="50" r="7" fill="#38bdf8"/></svg>`,
  gol: `<svg viewBox="0 0 180 72"><defs><linearGradient id="gAzul" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#38bdf8"/><stop offset="55%" stop-color="#0284c7"/><stop offset="100%" stop-color="#0c4a6e"/></linearGradient></defs><ellipse cx="90" cy="62" rx="72" ry="5" fill="rgba(0,0,0,0.65)"/><path d="M24 47 L30 23 L106 21 L138 32 L158 37 L158 49 L24 49 Z" fill="url(#gAzul)"/><path d="M36 25 L103 24 L128 33 L36 33 Z" fill="#0f172a"/><circle cx="48" cy="50" r="12" fill="#090d16"/><circle cx="48" cy="50" r="7" fill="#cbd5e1"/><circle cx="132" cy="50" r="12" fill="#090d16"/><circle cx="132" cy="50" r="7" fill="#cbd5e1"/></svg>`,
  civic: `<svg viewBox="0 0 180 72"><defs><linearGradient id="gPreto" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#475569"/><stop offset="50%" stop-color="#1e293b"/><stop offset="100%" stop-color="#090d16"/></linearGradient></defs><ellipse cx="90" cy="62" rx="76" ry="5" fill="rgba(0,0,0,0.75)"/><path d="M16 46 L26 30 L60 19 L116 19 L148 32 L166 37 L166 49 L16 49 Z" fill="url(#gPreto)" stroke="#334155" stroke-width="1"/><path d="M62 22 L113 22 L138 32 L56 32 Z" fill="#020617"/><path d="M148 35 L164 38 L158 41 L146 39 Z" fill="#38bdf8"/><circle cx="44" cy="50" r="12" fill="#090d16"/><circle cx="44" cy="50" r="7" fill="#94a3b8"/><circle cx="136" cy="50" r="12" fill="#090d16"/><circle cx="136" cy="50" r="7" fill="#94a3b8"/></svg>`
};

const CARROS_RAPIDOS = [
  { nome: 'Corolla', sub: 'Sedan', arte: 'corolla' },
  { nome: 'Toro / Hilux', sub: 'Picape Média', arte: 'toro' },
  { nome: 'Saveiro / Strada', sub: 'Picape Leve', arte: 'saveiro' },
  { nome: 'Gol / Onix', sub: 'Hatch', arte: 'gol' },
  { nome: 'Civic / Cruze', sub: 'Sedan Sport', arte: 'civic' }
];

// Ícones detalhados dos equipamentos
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

function diz(t) {
  const el = $('msg');
  el.textContent = t;
  el.hidden = !t;
  if (t) setTimeout(() => { el.hidden = true; }, 4500);
}

let eu = null;
let selecionados = new Set();
let carroAtivo = -1;

$('dataAgenda').min = new Date().toISOString().split('T')[0];

function montarCarros() {
  $('listaCarros').replaceChildren(...CARROS_RAPIDOS.map((c, idx) => {
    const div = document.createElement('div');
    div.className = 'carro-card' + (carroAtivo === idx ? ' ativo' : '');
    div.innerHTML = `${ARTE_CARROS[c.arte]}<strong>${c.nome}</strong><span>${c.sub}</span>`;
    div.onclick = () => {
      carroAtivo = idx;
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
      <small>${moeda(item.preco)}</small>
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

// Navegação pela barra fixa inferior
function abrirAba(tabId) {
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

$('btnEntrar').onclick = async () => {
  const { error } = await db.auth.signInWithPassword({ email: $('email').value, password: $('senha').value });
  error ? diz(error.message) : iniciar();
};

$('btnCriar').onclick = async () => {
  if (!$('nome').value.trim() || !$('whats').value.trim()) return diz('Preencha seu nome e WhatsApp.');
  const { data, error } = await db.auth.signUp({
    email: $('email').value,
    password: $('senha').value,
    options: { data: { nome: $('nome').value.trim(), whatsapp: $('whats').value.trim() } }
  });
  if (error) return diz(error.message);
  data.session ? iniciar() : diz('Conta criada! Agora toque em Entrar.');
};

$('sair').onclick = async () => { await db.auth.signOut(); location.reload(); };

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

  // Mostra o botão "Confirmações" na barra inferior se for Admin
  $('navAdminBtn').hidden = !eu.admin;

  if (eu.admin) {
    abrirAba('tabAdmin');
    db.channel('pedidos-novos')
      .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'servicos_som' }, payload => {
        const novo = payload.new;
        $('alertaNovo').hidden = false;
        $('alertaNovo').textContent = `🔔 Novo pedido: ${novo.veiculo} (${novo.cliente_nome})!`;
        carregarAdmin();
      })
      .subscribe();
  } else {
    abrirAba('tabMontar');
  }
}

$('btnAgendar').onclick = async () => {
  const veiculo = $('veiculo').value.trim();
  const data_agendada = $('dataAgenda').value;
  if (!veiculo || !data_agendada) return diz('Escolha ou digite o veículo e a data.');

  const itensLista = [...selecionados].map(i => `${CATALOGO[i].nome} (${moeda(CATALOGO[i].preco)})`);
  const itensTexto = itensLista.length ? itensLista.join(', ') : 'Avaliação / Projeto personalizado';
  const valor_estimado = atualizarTotal();
  const categoria = $('categoria').value;
  const turno = $('turno').value;
  const observacoes = $('obs').value.trim();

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
    status: 'Aguardando Confirmação',
    observacoes
  });

  if (error) return diz(error.message);

  selecionados.clear();
  carroAtivo = -1;
  montarCarros();
  montarCatalogo();
  atualizarTotal();
  diz('Agendamento enviado para confirmação!');
  abrirAba('tabMeus');
};

async function carregarMeusPedidos() {
  const { data, error } = await db.from('servicos_som').select('*').eq('cliente_id', eu.id).order('criado_em', { ascending: false });
  if (error) return diz(error.message);
  if (!data.length) return $('meusPedidos').innerHTML = '<div class="glass-card"><p style="color:#94a3b8;margin:0">Você ainda não tem projetos agendados.</p></div>';

  $('meusPedidos').replaceChildren(...data.map(p => {
    const d = document.createElement('div');
    d.className = 'glass-card';
    const cls = p.status.includes('Pronto') || p.status.includes('Confirmado') ? 'pronto' : p.status.includes('Aguardando') ? 'pendente' : '';
    d.innerHTML = `
      <span class="badge ${cls}">${p.status}</span>
      <h3 style="margin:0 0 6px">${p.veiculo}</h3>
      <p style="color:#38bdf8;font-size:13px;margin:0 0 6px;font-weight:600">${p.categoria}</p>
      <p style="color:#94a3b8;font-size:12px;margin:0 0 10px">📅 ${p.data_agendada.split('-').reverse().join('/')} • ${p.turno}</p>
      <p style="font-size:13px;line-height:1.4;margin:0 0 10px">${p.itens}</p>
      <strong style="color:#10b981;font-size:15px">Estimativa: ${moeda(p.valor_estimado)}</strong>
    `;
    return d;
  }));
}

$('filtroStatus').onchange = carregarAdmin;
$('btnAtualizarAdmin').onclick = () => { $('alertaNovo').hidden = true; carregarAdmin(); };

async function carregarAdmin() {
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
    const isPendente = p.status.includes('Aguardando');
    const statusOpcoes = ['Aguardando Confirmação', 'Agendado Confirmado', 'Na Bancada / Instalando', 'Testando / Regulando', 'Pronto para Retirada']
      .map(s => `<option value="${s}" ${p.status === s ? 'selected' : ''}>${s}</option>`).join('');

    d.innerHTML = `
      <span class="badge ${isPendente ? 'pendente' : 'pronto'}">${p.status}</span>
      <h3 style="margin:0 0 4px">${p.veiculo} • ${p.cliente_nome}</h3>
      <p style="color:#94a3b8;font-size:12px;margin:0 0 8px">📅 ${p.data_agendada.split('-').reverse().join('/')} (${p.turno})</p>
      <p style="font-size:13px;margin:0 0 10px"><strong>${p.categoria}:</strong> ${p.itens}</p>
      ${p.observacoes ? `<p style="color:#94a3b8;font-size:12px;margin:0 0 10px">Obs: ${p.observacoes}</p>` : ''}
      ${isPendente ? `<button class="btn-aprovar">✅ Confirmar Agendamento</button>` : ''}
      <label style="font-size:11px;color:#94a3b8;display:block;margin-bottom:4px">Mudar status na oficina:</label>
      <select class="selStatus">${statusOpcoes}</select>
      <div class="row">
        <button class="btn-zap">WhatsApp Cliente</button>
        <button class="btn-del">Excluir</button>
      </div>
    `;

    const btnConf = d.querySelector('.btn-aprovar');
    if (btnConf) {
      btnConf.onclick = async () => {
        await db.from('servicos_som').update({ status: 'Agendado Confirmado' }).eq('id', p.id);
        diz('Agendamento confirmado!');
        carregarAdmin();
      };
    }

    d.querySelector('.selStatus').onchange = async e => {
      await db.from('servicos_som').update({ status: e.target.value }).eq('id', p.id);
      diz('Status atualizado!');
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

iniciar();
