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

  r.outputEncoding = T.sRGBEncoding;
  cena.add(new T.AmbientLight(0xffffff, .5));
  const aviso = document.createElement('div');
  aviso.className = 'aviso3d';
  aviso.textContent = 'Carregando 3D...';
  box.appendChild(aviso);
  if (T.GLTFLoader) new T.GLTFLoader().load('./hilux2.glb', g => {
    const m = g.scene;
    m.scale.setScalar(.85);
    m.rotation.y = Math.PI / 2; // frente do carro para +x
    m.position.x = .2;
    cena.add(m);
    aviso.remove();
  }, e => { if (e.total) aviso.textContent = `Carregando 3D... ${Math.round(e.loaded / e.total * 100)}%`; },
  () => aviso.textContent = 'Não foi possível carregar o 3D.');
  else aviso.textContent = '3D indisponível.';

  // nome, posição do falante [x,y,z], ângulo da câmera, altura, distância. Lado esquerdo = z negativo
  const LOCAIS = [
    ['Porta diant. esquerda', [.6, .85, -.84], -Math.PI / 2 + .35, .15, 3.6],
    ['Porta diant. direita', [.6, .85, .84], Math.PI / 2 - .35, .15, 3.6],
    ['Porta tras. esquerda', [-.25, .85, -.84], -Math.PI / 2 - .35, .15, 3.6],
    ['Porta tras. direita', [-.25, .85, .84], Math.PI / 2 + .35, .15, 3.6],
    ['Painel', [.85, 1.25, 0], 1.2, .7, 4],
    ['Caçamba', [-1.55, 1.15, 0], Math.PI - .5, .7, 4.2]
  ];
  const escolhidos = new Set();
  const falantes = LOCAIS.map(([, p]) => {
    const g = new T.Group();
    g.renderOrder = 10;
    const aro = new T.Mesh(new T.TorusGeometry(.2, .04, 12, 32), mat(0x0ea5e9, { emissive: 0x0ea5e9, depthTest: false, transparent: true }));
    const cone = new T.Mesh(new T.CircleGeometry(.17, 32), mat(0x0f172a, { side: T.DoubleSide, depthTest: false, transparent: true }));
    g.add(aro, cone);
    g.position.set(...p);
    if (Math.abs(p[2]) < .1) g.rotation.x = -Math.PI / 2;
    g.visible = false;
    cena.add(g);
    return g;
  });

  // piso de showroom
  [[new T.CircleGeometry(3.6, 64), 0x070d18, 0], [new T.RingGeometry(3.45, 3.55, 64), 0x0ea5e9, .01]].forEach(([geo, cor, y]) => {
    const piso = new T.Mesh(geo, new T.MeshBasicMaterial({ color: cor }));
    piso.rotation.x = -Math.PI / 2;
    piso.position.y = y - .02;
    cena.add(piso);
  });
  // pontos tocáveis sobre o carro
  const pontos = LOCAIS.map(([nome], i) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'ponto';
    b.setAttribute('aria-label', nome);
    b.onclick = () => escolher(i);
    box.appendChild(b);
    return b;
  });
  const info = document.createElement('p');
  info.className = 'info-som';
  info.textContent = 'Toque nos pontos do carro para escolher os alto-falantes.';
  const v = new T.Vector3();
  const GERAL = { a: .9, e: .3, d: 7.6, x: 0, y: .9, z: 0 };
  const atual = { ...GERAL };
  let alvo = { ...GERAL }, ativo = -1, toqueX = null;

  const barra = document.getElementById('locaisSom');
  barra.after(info);
  const botoes = ['🔄 Ver carro todo'].map((nome, n) => {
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
    info.textContent = [...escolhidos].map(k => LOCAIS[k][0]).join(' • ') || 'Toque nos pontos do carro para escolher os alto-falantes.';
    falantes.forEach((f, n) => f.visible = escolhidos.has(n) || n === ativo);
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
    pontos.forEach((b, i) => {
      const p = LOCAIS[i][1];
      v.set(...p).project(cam);
      b.hidden = (Math.abs(p[2]) > .1 && cam.position.z * p[2] < 0) || v.z > 1;
      b.style.left = `${(v.x + 1) * w / 2}px`;
      b.style.top = `${(1 - v.y) * h / 2}px`;
      b.classList.toggle('ativo', escolhidos.has(i));
      b.textContent = escolhidos.has(i) ? '✓' : '+';
    });
  })();

  window.carro3d = {
    tipo: () => {},
    texto: () => [...escolhidos].map(i => LOCAIS[i][0]).join(', '),
    limpar: () => { escolhidos.clear(); escolher(-1); }
  };
})();
document.getElementById('carro3d')?.insertAdjacentHTML('beforeend', '<span style="position:absolute;top:10px;right:12px;font-size:11px;color:#38bdf8">v5</span>');
