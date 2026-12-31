// ===== CONFIGURAÇÃO DA LOJA =====
const SUPABASE_URL = 'https://xggewsyrqrpbhtoegsoz.supabase.co';
const SUPABASE_KEY = 'sb_publishable_AJxG-FNcJ-OLnedyUtAVEw_kCgX1YX1';
const NOME_LOJA = 'AutoSound Pro';
const WHATS_LOJA = '5518996377806'; // Troque pelo 55 + DDD + Número do dono da loja

// Ilustrações vetoriais (estilo PNG transparente) para os carros
const SVG_CARROS = {
  sedan: `<svg viewBox="0 0 120 46"><path d="M12 30 L18 18 L42 12 L78 12 L98 20 L112 24 L112 33 L12 33 Z" fill="#3b82f6"/><path d="M44 15 L75 15 L91 21 L44 21 Z" fill="#0f172a"/><circle cx="30" cy="34" r="8" fill="#090d16" stroke="#94a3b8" stroke-width="2.5"/><circle cx="92" cy="34" r="8" fill="#090d16" stroke="#94a3b8" stroke-width="2.5"/></svg>`,
  pickup: `<svg viewBox="0 0 120 46"><path d="M10 21 L52 21 L52 12 L78 12 L96 21 L112 24 L112 33 L10 33 Z" fill="#60a5fa"/><path d="M55 15 L76 15 L90 21 L55 21 Z" fill="#0f172a"/><circle cx="28" cy="34" r="8.5" fill="#090d16" stroke="#94a3b8" stroke-width="2.5"/><circle cx="92" cy="34" r="8.5" fill="#090d16" stroke="#94a3b8" stroke-width="2.5"/></svg>`,
  hatch: `<svg viewBox="0 0 120 46"><path d="M18 30 L24 14 L74 13 L95 21 L108 25 L108 33 L18 33 Z" fill="#38bdf8"/><path d="M28 16 L71 16 L88 22 L28 22 Z" fill="#0f172a"/><circle cx="34" cy="34" r="8" fill="#090d16" stroke="#94a3b8" stroke-width="2.5"/><circle cx="88" cy="34" r="8" fill="#090d16" stroke="#94a3b8" stroke-width="2.5"/></svg>`
};

const CARROS_RAPIDOS = [
  { nome: 'Corolla / Sedan', tipo: 'sedan' },
  { nome: 'Saveiro / Strada', tipo: 'pickup' },
  { nome: 'Toro / Hilux', tipo: 'pickup' },
  { nome: 'Gol / Onix / Polo', tipo: 'hatch' },
  { nome: 'Civic / Cruze', tipo: 'sedan' },
  { nome: 'SUV / Compass', tipo: 'hatch' }
];

// Ícones vetoriais para cada equipamento
const ICONES = {
  sub12: `<svg viewBox="0 0 32 32" width="24" height="24"><circle cx="16" cy="16" r="14" fill="#1e293b" stroke="#3b82f6" stroke-width="2"/><circle cx="16" cy="16" r="9" fill="#090d16" stroke="#60a5fa" stroke-width="1.5"/><circle cx="16" cy="16" r="3.5" fill="#3b82f6"/></svg>`,
  kit2vias: `<svg viewBox="0 0 32 32" width="24" height="24"><circle cx="12" cy="18" r="9" fill="#1e293b" stroke="#3b82f6" stroke-width="2"/><circle cx="12" cy="18" r="3" fill="#3b82f6"/><circle cx="24" cy="10" r="5" fill="#1e293b" stroke="#10b981" stroke-width="1.5"/></svg>`,
  modulo: `<svg viewBox="0 0 32 32" width="24" height="24"><rect x="3" y="8" width="26" height="16" rx="3" fill="#1e293b" stroke="#60a5fa" stroke-width="2"/><line x1="8" y1="12" x2="24" y2="12" stroke="#3b82f6" stroke-width="2"/><circle cx="9" cy="19" r="1.5" fill="#10b981"/><circle cx="14" cy="19" r="1.5" fill="#10b981"/></svg>`,
  multimidia: `<svg viewBox="0 0 32 32" width="24" height="24"><rect x="3" y="6" width="26" height="20" rx="3" fill="#090d16" stroke="#3b82f6" stroke-width="2"/><rect x="6" y="9" width="20" height="14" rx="1" fill="#1d4ed8"/><circle cx="16" cy="16" r="2.5" fill="#fff"/></svg>`,
  camera: `<svg viewBox="0 0 32 32" width="24" height="24"><rect x="6" y="8" width="20" height="16" rx="4" fill="#1e293b" stroke="#94a3b8" stroke-width="2"/><circle cx="16" cy="16" r="5" fill="#090d16" stroke="#3b82f6" stroke-width="2"/></svg>`,
  film: `<svg viewBox="0 0 32 32" width="24" height="24"><path d="M5 22 L9 12 L23 12 L27 22 Z" fill="#1e293b" stroke="#60a5fa" stroke-width="2"/></svg>`,
  alarme: `<svg viewBox="0 0 32 32" width="24" height="24"><rect x="9" y="14" width="14" height="12" rx="2" fill="#1e293b" stroke="#f59e0b" stroke-width="2"/><path d="M12 14 V10 A4 4 0 0 1 20 10 V14" fill="none" stroke="#f59e0b" stroke-width="2"/></svg>`,
  trio: `<svg viewBox="0 0 32 32" width="24" height="24"><rect x="4" y="5" width="24" height="22" rx="2" fill="#1e293b" stroke="#3b82f6" stroke-width="2"/><circle cx="12" cy="18" r="6" fill="#090d16" stroke="#60a5fa" stroke-width="1.5"/><circle cx="22" cy="11" r="3" fill="#f59e0b"/><circle cx="22" cy="20" r="3" fill="#f59e0b"/></svg>`,
  bateria: `<svg viewBox="0 0 32 32" width="24" height="24"><rect x="5" y="9" width="22" height="16" rx="2" fill="#1e293b" stroke="#10b981" stroke-width="2"/><path d="M17 12 L13 17 H17 L15 22" fill="none" stroke="#f59e0b" stroke-width="2"/></svg>`,
  regulagem: `<svg viewBox="0 0 32 32" width="24" height="24"><line x1="9" y1="6" x2="9" y2="26" stroke="#60a5fa" stroke-width="2"/><circle cx="9" cy="12" r="3" fill="#3b82f6"/><line x1="16" y1="6" x2="16" y2="26" stroke="#60a5fa" stroke-width="2"/><circle cx="16" cy="20" r="3" fill="#10b981"/><line x1="23" y1="6" x2="23" y2="26" stroke="#60a5fa" stroke-width="2"/><circle cx="23" cy="14" r="3" fill="#f59e0b"/></svg>`
};

const CATALOGO = [
  { nome: 'Subwoofer 12" + Caixa', preco: 680, ico: 'sub12' },
  { nome: 'Kit 2 Vias / Falantes Porta', preco: 350, ico: 'kit2vias' },
  { nome: 'Módulo Amplificador 4 Canais', preco: 490, ico: 'modulo' },
  { nome: 'Central Multimídia CarPlay', preco: 850, ico: 'multimidia' },
  { nome: 'Câmera de Ré + Instalação', preco: 180, ico: 'camera' },
  { nome: 'Insulfilm Completo', preco: 280, ico: 'film' },
  { nome: 'Alarme + Trava Elétrica', preco: 320, ico: 'alarme' },
  { nome: 'Caixa Trio / Pancadão', preco: 1450, ico: 'trio' },
  { nome: 'Bateria Auxiliar / Cabos', preco: 420, ico: 'bateria' },
  { nome: 'Mão de Obra / Regulagem', preco: 150, ico: 'regulagem' }
];

const db = supabase.createClient(SUPABASE_URL, SUPABASE_KEY);
const $ = id => document.getElementById(id);
const diz = t => $('msg').textContent = t;
const moeda = v => Number(v || 0).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

let eu = null;
let selecionados = new Set();
let carroAtivo = -1;

$('nomeLoja').textContent = NOME_LOJA;
$('dataAgenda').min = new Date().toISOString().split('T')[0];

function montarCarros() {
  $('listaCarros').replaceChildren(...CARROS_RAPIDOS.map((c, idx) => {
    const div = document.createElement('div');
    div.className = 'carro-card' + (carroAtivo === idx ? ' ativo' : '');
    div.innerHTML = `${SVG_CARROS[c.tipo]}<span>${c.nome}</span>`;
    div.onclick = () => {
      carroAtivo = idx;
      $('veiculo').value = c.nome;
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
      <div class="peca-top">
        <div class="peca-ico">${ICONES[item.ico]}</div>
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

document.querySelectorAll('.tabs button').forEach(btn => {
  btn.onclick = () => {
    document.querySelectorAll('.tabs button').forEach(b => b.classList.remove('on'));
    btn.classList.add('on');
    $('tabMontar').hidden = btn.dataset.tab !== 'tabMontar';
    $('tabMeus').hidden = btn.dataset.tab !== 'tabMeus';
    if (btn.dataset.tab === 'tabMeus') carregarMeusPedidos();
  };
});

$('btnEntrar').onclick = async () => {
  const { error } = await db.auth.signInWithPassword({ email: $('email').value, password: $('senha').value });
  error ? diz(error.message) : (diz(''), iniciar());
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
  $('sair').hidden = !session;
  if (!session) return;

  const { data, error } = await db.from('perfis_som').select('*').eq('id', session.user.id).single();
  if (error) return diz(error.message);
  eu = data;

  if (eu.admin) {
    $('areaAdmin').hidden = false;
    $('areaCliente').hidden = true;
    carregarAdmin();
    // Escuta em tempo real novos pedidos chegando no painel do admin
    db.channel('pedidos-novos')
      .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'servicos_som' }, payload => {
        const novo = payload.new;
        $('alertaNovo').hidden = false;
        $('alertaNovo').textContent = `🔔 Novo agendamento recebido: ${novo.veiculo} (${novo.cliente_nome})!`;
        carregarAdmin();
      })
      .subscribe();
  } else {
    $('areaCliente').hidden = false;
    $('areaAdmin').hidden = true;
    montarCarros();
    montarCatalogo();
  }
}

// Salvar pedido direto no painel do Admin e levar o cliente para acompanhar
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
  diz('Agendamento enviado para a oficina! Acompanhe abaixo.');
  document.querySelector('[data-tab="tabMeus"]').click();
};

async function carregarMeusPedidos() {
  const { data, error } = await db.from('servicos_som').select('*').eq('cliente_id', eu.id).order('criado_em', { ascending: false });
  if (error) return diz(error.message);
  if (!data.length) return $('meusPedidos').innerHTML = '<div class="card"><p class="sub">Você ainda não tem projetos ou agendamentos.</p></div>';

  $('meusPedidos').replaceChildren(...data.map(p => {
    const d = document.createElement('div');
    d.className = 'card';
    const cls = p.status.includes('Pronto') || p.status.includes('Confirmado') ? 'pronto' : p.status.includes('Aguardando') ? 'pendente' : '';
    d.innerHTML = `
      <span class="badge ${cls}">${p.status}</span>
      <h3>${p.veiculo} — ${p.categoria}</h3>
      <p class="sub">📅 ${p.data_agendada.split('-').reverse().join('/')} • ${p.turno}</p>
      <p style="font-size:14px">${p.itens}</p>
      <strong>Estimativa: ${moeda(p.valor_estimado)}</strong>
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

  $('adminStats').innerHTML = `
    <div class="stat"><strong>${pendentes}</strong><small>A Confirmar</small></div>
    <div class="stat"><strong>${naLoja}</strong><small>Agendados/Loja</small></div>
    <div class="stat"><strong>${prontos}</strong><small>Prontos</small></div>
  `;

  if (!data.length) return $('listaAdmin').innerHTML = '<div class="card"><p class="sub">Nenhum serviço neste filtro.</p></div>';

  $('listaAdmin').replaceChildren(...data.map(p => {
    const d = document.createElement('div');
    d.className = 'card';
    const isPendente = p.status.includes('Aguardando');
    const statusOpcoes = ['Aguardando Confirmação', 'Agendado Confirmado', 'Na Bancada / Instalando', 'Testando / Regulando', 'Pronto para Retirada']
      .map(s => `<option value="${s}" ${p.status === s ? 'selected' : ''}>${s}</option>`).join('');

    d.innerHTML = `
      <span class="badge ${isPendente ? 'pendente' : 'pronto'}">${p.status}</span>
      <h3>${p.veiculo} • ${p.cliente_nome}</h3>
      <p class="sub">📅 ${p.data_agendada.split('-').reverse().join('/')} (${p.turno})</p>
      <p style="font-size:13px"><strong>${p.categoria}:</strong> ${p.itens}</p>
      ${p.observacoes ? `<p class="sub">Obs: ${p.observacoes}</p>` : ''}
      ${isPendente ? `<button class="confirmar mini">✅ Confirmar Agendamento</button>` : ''}
      <label style="font-size:12px;color:#94a3b8">Andamento na Oficina:</label>
      <select class="selStatus">${statusOpcoes}</select>
      <div class="row">
        <button class="zap mini">Avisar Cliente no Whats</button>
        <button class="del mini">Excluir</button>
      </div>
    `;

    const btnConf = d.querySelector('.confirmar');
    if (btnConf) {
      btnConf.onclick = async () => {
        await db.from('servicos_som').update({ status: 'Agendado Confirmado' }).eq('id', p.id);
        diz('Agendamento confirmado!');
        carregarAdmin();
      };
    }

    d.querySelector('.selStatus').onchange = async e => {
      const novoStatus = e.target.value;
      await db.from('servicos_som').update({ status: novoStatus }).eq('id', p.id);
      diz('Status atualizado!');
      carregarAdmin();
    };

    d.querySelector('.zap').onclick = () => {
      const num = p.cliente_whats.replace(/\D/g, '');
      const fone = num.startsWith('55') ? num : '55' + num;
      const texto = `Olá, *${p.cliente_nome}*! Aqui é da *${NOME_LOJA}*.\n\nAtualização do seu *${p.veiculo}*:\nStatus atual: *${p.status}* 🔊🚗`;
      window.open(`https://wa.me/${fone}?text=${encodeURIComponent(texto)}`, '_blank');
    };

    d.querySelector('.del').onclick = async () => {
      if (!confirm('Apagar este registro?')) return;
      await db.from('servicos_som').delete().eq('id', p.id);
      carregarAdmin();
    };

    return d;
  }));
}

iniciar();
