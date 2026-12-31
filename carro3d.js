// Carro 3D: gira sozinho e a câmera voa até o alto-falante escolhido
(() => {
  const box = document.getElementById('carro3d');
  if (!box || !window.THREE) { if (box) box.textContent = '3D indisponível neste aparelho.'; return; }
  const T = THREE;
  let r;
  try { r = new T.WebGLRenderer({ antialias: true, alpha: true }); }
  catch (_) { box.textContent = '3D indisponível neste aparelho.'; return; }
  r.setPixelRatio(Math.min(devicePixelRatio, 2));
  box.appendChild(r.domElement);
  const cena = new T.Scene();
  const cam = new T.PerspectiveCamera(38, 1, 0.1, 100);
  cena.add(new T.HemisphereLight(0xffffff, 0x223355, 1));
  const sol = new T.DirectionalLight(0xffffff, 0.8);
  sol.position.set(4, 6, 3);
  cena.add(sol);

  const mat = (cor, extra) => new T.MeshStandardMaterial(Object.assign({ color: cor, metalness: 0.5, roughness: 0.35 }, extra));
  const lataria = mat(0xcfd6df, { transparent: true });
  const vidro = mat(0x1e3a5f, { transparent: true, opacity: 0.75 });

  // Perfil lateral [x, y] de cada tipo (frente = +x), na ordem dos cartões
  const TIPOS = [
    [[-1.5, 1], [-.85, 1.5], [.35, 1.5], [1, 1.02]],   // sedan
    [[-.45, 1], [-.35, 1.65], [.55, 1.65], [1.05, 1.08]], // picape
    [[-2.05, 1.1], [-1.9, 1.72], [.45, 1.72], [1.05, 1.1]], // SUV
    [[-1.85, 1.05], [-1.5, 1.55], [.35, 1.55], [1, 1.02]]  // hatch
  ];

  function extrudar(pontos, largura, material) {
    const s = new T.Shape(pontos.map(p => new T.Vector2(p[0], p[1])));
    const g = new T.ExtrudeGeometry(s, { depth: largura, bevelEnabled: true, bevelSize: .06, bevelThickness: .06, bevelSegments: 3 });
    g.translate(0, 0, -largura / 2);
    return new T.Mesh(g, material);
  }

  let carro;
  function montar(i) {
    if (carro) { cena.remove(carro); carro.traverse(o => o.geometry && o.geometry.dispose()); }
    carro = new T.Group();
    carro.add(extrudar([[-2.15, .45], [2.15, .45], [2.2, .8], [1.9, .98], [1, 1.08], [-2.15, 1.08]], 1.7, lataria));
    carro.add(extrudar(TIPOS[i] || TIPOS[0], 1.45, vidro));
    [-1.4, 1.4].forEach(x => [-.88, .88].forEach(z => {
      [[.43, .28, 0x0b0d12], [.25, .3, 0x9aa4b2]].forEach(([raio, esp, cor]) => {
        const roda = new T.Mesh(new T.CylinderGeometry(raio, raio, esp, 28), mat(cor));
        roda.rotation.x = Math.PI / 2;
        roda.position.set(x, .43, z);
        carro.add(roda);
      });
    }));
    cena.add(carro);
  }

  // nome, posição do falante [x,y,z], ângulo da câmera, altura, distância. Lado esquerdo = z negativo
  const LOCAIS = [
    ['Porta diant. esquerda', [.55, .75, -.95], Math.PI - .25, .15, 3.6],
    ['Porta diant. direita', [.55, .75, .95], .25, .15, 3.6],
    ['Porta tras. esquerda', [-.55, .75, -.95], Math.PI + .25, .15, 3.6],
    ['Porta tras. direita', [-.55, .75, .95], -.25, .15, 3.6],
    ['Painel', [.85, 1.12, 0], 1.2, .8, 4],
    ['Porta-malas', [-1.7, 1.1, 0], -1.35, .6, 4.2]
  ];
  const escolhidos = new Set();
  const falantes = LOCAIS.map(([, p]) => {
    const g = new T.Group();
    const aro = new T.Mesh(new T.TorusGeometry(.2, .04, 12, 32), mat(0x0ea5e9, { emissive: 0x0ea5e9 }));
    const cone = new T.Mesh(new T.CircleGeometry(.17, 32), mat(0x0f172a, { side: T.DoubleSide }));
    g.add(aro, cone);
    g.position.set(...p);
    if (Math.abs(p[2]) < .1) g.rotation.x = -Math.PI / 2;
    g.visible = false;
    cena.add(g);
    return g;
  });

  const GERAL = { a: .9, e: .3, d: 7.6, x: 0, y: .9, z: 0 };
  const atual = { ...GERAL };
  let alvo = { ...GERAL }, ativo = -1, toqueX = null;

  const barra = document.getElementById('locaisSom');
  const botoes = ['🔄 Ver carro todo', ...LOCAIS.map(l => l[0])].map((nome, n) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'local-som';
    b.textContent = nome;
    b.onclick = () => escolher(n - 1);
    barra.appendChild(b);
    return b;
  });

  function escolher(i) {
    // 1º toque mostra e marca; tocar de novo no mesmo desmarca
    if (i >= 0) {
      if (i === ativo && escolhidos.has(i)) escolhidos.delete(i);
      else escolhidos.add(i);
    }
    ativo = i;
    if (i < 0) alvo = { ...GERAL, a: atual.a };
    else {
      const [, p, a, e, d] = LOCAIS[i];
      // caminho mais curto até o novo ângulo
      const volta = Math.round((atual.a - a) / (2 * Math.PI)) * 2 * Math.PI;
      alvo = { a: a + volta, e, d, x: p[0], y: p[1], z: p[2] };
    }
    botoes.forEach((b, n) => b.classList.toggle('ativo', escolhidos.has(n - 1)));
    falantes.forEach((f, n) => f.visible = escolhidos.has(n) || n === ativo);
    lataria.opacity = i < 0 ? 1 : .55;
  }

  r.domElement.addEventListener('pointerdown', e => toqueX = e.clientX);
  addEventListener('pointerup', () => toqueX = null);
  addEventListener('pointercancel', () => toqueX = null);
  r.domElement.addEventListener('pointermove', e => {
    if (toqueX === null) return;
    alvo.a += (e.clientX - toqueX) * .01;
    toqueX = e.clientX;
  });

  let larg = 0;
  (function animar() {
    requestAnimationFrame(animar);
    const w = box.clientWidth, h = box.clientHeight;
    if (!w) return;
    if (w !== larg) { larg = w; r.setSize(w, h); cam.aspect = w / h; cam.updateProjectionMatrix(); }
    if (ativo < 0 && toqueX === null) alvo.a += .005;
    for (const k in atual) atual[k] += (alvo[k] - atual[k]) * .07;
    const { a, e, d, x, y, z } = atual;
    cam.position.set(x + d * Math.cos(e) * Math.cos(a), y + d * Math.sin(e), z + d * Math.cos(e) * Math.sin(a));
    cam.lookAt(x, y, z);
    r.render(cena, cam);
  })();

  montar(0);
  window.carro3d = {
    tipo: montar,
    texto: () => [...escolhidos].map(i => LOCAIS[i][0]).join(', '),
    limpar: () => { escolhidos.clear(); escolher(-1); montar(0); }
  };
})();
