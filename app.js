// ===== CONFIGURAÇÃO DA LOJA (EDITE AQUI) =====
const SUPABASE_URL = 'https://xggewsyrqrpbhtoegsoz.supabase.co';
const SUPABASE_KEY = 'sb_publishable_AJxG-FNcJ-OLnedyUtAVEw_kCgX1YX1';
const NOME_LOJA = 'AutoSound Pro';
const WHATS_LOJA = '5518996377806'; // Troque pelo 55 + DDD + Número do dono da loja

// Catálogo de itens e preços médios de referência (editável)
const CATALOGO = [
  { nome: 'Kit 2 Vias / Falantes Porta', preco: 350 },
  { nome: 'Subwoofer 12" + Caixa', preco: 680 },
  { nome: 'Módulo Amplificador 4 Canais', preco: 490 },
  { nome: 'Central Multimídia Android/CarPlay', preco: 850 },
  { nome: 'Câmera de Ré + Instalação', preco: 180 },
  { nome: 'Insulfilm Completo', preco: 280 },
  { nome: 'Alarme + Trava Elétrica', preco: 320 },
  { nome: 'Caixa Trio / Pancadão Completa', preco: 1450 },
  { nome: 'Bateria Auxiliar / Cabos RCA', preco: 420 },
  { nome: 'Mão de Obra / Regulagem', preco: 150 }
];

const db = supabase.createClient(SUPABASE_URL, SUPABASE_KEY);
const $ = id => document.getElementById(id);
const diz = t => $('msg').textContent = t;
const moeda = v => Number(v || 0).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

let eu = null;
let selecionados = new Set();

$('nomeLoja').textContent = NOME_LOJA;
$('dataAgenda').min = new Date().toISOString().split('T')[0];

// Renderiza grade de peças
function montarCatalogo() {
  $('listaPecas').replaceChildren(...CATALOGO.map((item, idx) => {
    const div = document.createElement('div');
    div.className = 'peca' + (selecionados.has(idx) ? ' ativa' : '');
    div.innerHTML = `<strong>${item.nome}</strong><small>${moeda(item.preco)}</small>`;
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

// Navegação de abas do cliente
document.querySelectorAll('.tabs button').forEach(btn => {
  btn.onclick = () => {
    document.querySelectorAll('.tabs button').forEach(b => b.classList.remove('on'));
    btn.classList.add('on');
    $('tabMontar').hidden = btn.dataset.tab !== 'tabMontar';
    $('tabMeus').hidden = btn.dataset.tab !== 'tabMeus';
    if (btn.dataset.tab === 'tabMeus') carregarMeusPedidos();
  };
});

// Autenticação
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
  } else {
    $('areaCliente').hidden = false;
    $('areaAdmin').hidden = true;
    montarCatalogo();
  }
}

// Salvar pedido e abrir WhatsApp da loja
$('btnAgendar').onclick = async () => {
  const veiculo = $('veiculo').value.trim();
  const data_agendada = $('dataAgenda').value;
  if (!veiculo || !data_agendada) return diz('Informe o modelo do veículo e a data.');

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
    observacoes
  });

  if (error) return diz(error.message);

  const msgZap = `Olá, *${NOME_LOJA}*! Fiz um pré-agendamento pelo app:\n\n` +
    `👤 *Cliente:* ${eu.nome}\n` +
    `🚗 *Veículo:* ${veiculo}\n` +
    `🔊 *Projeto:* ${categoria}\n` +
    `📦 *Itens:* ${itensTexto}\n` +
    `📅 *Data:* ${data_agendada.split('-').reverse().join('/')} (${turno})\n` +
    `💰 *Estimativa:* ${moeda(valor_estimado)}\n` +
    (observacoes ? `📝 *Obs:* ${observacoes}` : '');

  diz('Agendamento salvo! Abrindo WhatsApp...');
  window.open(`https://wa.me/${WHATS_LOJA}?text=${encodeURIComponent(msgZap)}`, '_blank');
  selecionados.clear();
  montarCatalogo();
  atualizarTotal();
};

// Histórico e status do carro do cliente
async function carregarMeusPedidos() {
  const { data, error } = await db.from('servicos_som').select('*').eq('cliente_id', eu.id).order('criado_em', { ascending: false });
  if (error) return diz(error.message);
  if (!data.length) return $('meusPedidos').innerHTML = '<div class="card"><p class="sub">Você ainda não tem projetos ou agendamentos.</p></div>';

  $('meusPedidos').replaceChildren(...data.map(p => {
    const d = document.createElement('div');
    d.className = 'card';
    const cls = p.status.includes('Pronto') ? 'pronto' : p.status.includes('Bancada') ? 'bancada' : '';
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

// Painel do Dono da Loja (Admin)
$('filtroStatus').onchange = carregarAdmin;

async function carregarAdmin() {
  const filtro = $('filtroStatus').value;
  let q = db.from('servicos_som').select('*').order('data_agendada', { ascending: true });
  if (filtro !== 'todos') q = q.eq('status', filtro);

  const { data, error } = await q;
  if (error) return diz(error.message);

  const pendentes = data.filter(x => x.status.includes('Pendente')).length;
  const naLoja = data.filter(x => x.status.includes('Bancada') || x.status.includes('Testando')).length;
  const prontos = data.filter(x => x.status.includes('Pronto')).length;

  $('adminStats').innerHTML = `
    <div class="stat"><strong>${pendentes}</strong><small>Pendentes</small></div>
    <div class="stat"><strong>${naLoja}</strong><small>Na Oficina</small></div>
    <div class="stat"><strong>${prontos}</strong><small>Prontos</small></div>
  `;

  if (!data.length) return $('listaAdmin').innerHTML = '<div class="card"><p class="sub">Nenhum serviço neste filtro.</p></div>';

  $('listaAdmin').replaceChildren(...data.map(p => {
    const d = document.createElement('div');
    d.className = 'card';
    const statusOpcoes = ['Orçamento / Pendente', 'Agendado', 'Na Bancada / Instalando', 'Testando / Regulando', 'Pronto para Retirada']
      .map(s => `<option value="${s}" ${p.status === s ? 'selected' : ''}>${s}</option>`).join('');

    d.innerHTML = `
      <h3>${p.veiculo} • ${p.cliente_nome}</h3>
      <p class="sub">📅 ${p.data_agendada.split('-').reverse().join('/')} (${p.turno})</p>
      <p style="font-size:13px"><strong>${p.categoria}:</strong> ${p.itens}</p>
      ${p.observacoes ? `<p class="sub">Obs: ${p.observacoes}</p>` : ''}
      <label style="font-size:12px;color:#94a3b8">Atualizar Status do Carro:</label>
      <select class="selStatus">${statusOpcoes}</select>
      <div class="row">
        <button class="zap mini">Avisar Cliente no Whats</button>
        <button class="del mini">Excluir</button>
      </div>
    `;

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
