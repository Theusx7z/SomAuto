// Passo a passo + barra de total fixa
(() => {
  const tab = document.getElementById('tabMontar');
  const barra = tab.querySelector('.checkout-bar');
  const agendar = document.getElementById('btnAgendar');
  const passos = [];
  let atual;
  [...tab.children].forEach(el => {
    // cada título abre um passo; o cartão das observações é o 4º
    if (el.classList.contains('section-title') || el.querySelector('#obs')) {
      atual = document.createElement('div');
      atual.className = 'passo';
      passos.push(atual);
    }
    atual.appendChild(el);
  });
  const topo = document.createElement('div');
  topo.className = 'progresso';
  const marcas = ['Carro', 'Estilo', 'Itens', 'Data'].map((nome, i) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.textContent = nome;
    b.onclick = () => ir(i);
    topo.appendChild(b);
    return b;
  });
  const botao = (texto, classe) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.textContent = texto;
    b.className = classe;
    return b;
  };
  const voltar = botao('←', 'btn-voltar');
  const seguir = botao('Continuar →', 'btn-confirmar-pedido');
  let n = 0;
  function ir(i) {
    n = Math.max(0, Math.min(i, passos.length - 1));
    passos.forEach((p, k) => p.hidden = k !== n);
    marcas.forEach((m, k) => m.classList.toggle('feito', k <= n));
    voltar.hidden = n === 0;
    seguir.hidden = n === passos.length - 1;
    agendar.hidden = !seguir.hidden;
    scrollTo({ top: 0, behavior: 'smooth' });
  }
  voltar.onclick = () => ir(n - 1);
  seguir.onclick = () => ir(n + 1);
  tab.append(topo, ...passos, barra);
  barra.insertBefore(voltar, barra.firstChild);
  barra.appendChild(seguir);
  window.irPasso = ir;
  ir(0);
})();
