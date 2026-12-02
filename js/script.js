/* ===== CONFIGURAÇÃO: troque pelo número real (código do país + DDD + número, só dígitos) ===== */
const WHATSAPP_NUMBER = "5511999999999"; // número FICTÍCIO

const destinos = [
 ["Trancoso","Bahia","Casario colorido no Quadrado e praias de águas calmas.","trancoso.jpg"],
 ["Paraty","Rio de Janeiro","Centro histórico de pedras e passeios de barco pela baía.","paraty.jpg"],
 ["Fernando de Noronha","Pernambuco","Arquipélago de mergulho cristalino e praias premiadas.","noronha.jpg"],
 ["Salvador","Bahia","Pelourinho, música e a cozinha baiana mais saborosa.","salvador.jpg"],
 ["Rio de Janeiro","Rio de Janeiro","Cristo, Pão de Açúcar e o mar na porta da cidade.","rio.jpg"]
];
const avaliacoes = [
 ["Mariana Lopes","Campinas, SP","Poltrona leito confortável, dormi a viagem toda. Chegamos descansados!"],
 ["Rafael Almeida","Belo Horizonte, MG","Pontualidade e atendimento excelentes. Já planejei a próxima."],
 ["Camila Duarte","Curitiba, PR","O double decker é lindo e a vista lá de cima é um passeio à parte."],
 ["Bruno Teixeira","Salvador, BA","Processo simples, equipe atenciosa e ônibus muito limpo."],
 ["Ana Beatriz","Rio de Janeiro, RJ","Viajei com a família e todos adoraram o espaço e a tranquilidade."]
];
const $ = (s, c = document) => c.querySelector(s);

/* Conteúdo dinâmico */
$("#track").innerHTML = destinos.map(([n,e,d,img]) => `
 <article class="card"><div class="ph"><img src="assets/images/${img}" alt="${n}, ${e}" loading="lazy"></div>
 <div class="b"><h3>${n}</h3><small>${e}</small><p>${d}</p><a class="btn" href="#contato" data-dest="${n}">Conhecer destino</a></div></article>`).join("");
$("#reviews").innerHTML = avaliacoes.map(([n,c,t]) => `
 <article class="rev reveal"><div class="who"><span class="av" aria-hidden="true">${n[0]}</span><div><strong>${n}</strong><br><small>${c}</small></div></div>
 <div class="stars" role="img" aria-label="5 de 5 estrelas">★★★★★</div><p>“${t}”</p></article>`).join("");
$("select[name=destino]").insertAdjacentHTML("beforeend", destinos.map(d => `<option>${d[0]} – ${d[1]}</option>`).join(""));

/* Imagens quebradas: mostram o degradê azul de fundo */
document.querySelectorAll("img").forEach(i => {
 const hide = () => (i.style.opacity = 0);
 i.addEventListener("error", hide);
 if (i.complete && !i.naturalWidth) hide();
});

/* Menu mobile */
const burger = $(".burger"), nav = $("#nav");
burger.onclick = () => burger.setAttribute("aria-expanded", nav.classList.toggle("open"));
nav.onclick = e => { if (e.target.tagName === "A") { nav.classList.remove("open"); burger.setAttribute("aria-expanded", false); } };

/* Carrossel */
const track = $("#track");
const step = () => track.querySelector(".card").offsetWidth + 22;
$(".prev").onclick = () => track.scrollBy({ left: -step(), behavior: "smooth" });
$(".next").onclick = () => track.scrollBy({ left: step(), behavior: "smooth" });
track.addEventListener("keydown", e => { if (e.key === "ArrowRight") $(".next").click(); if (e.key === "ArrowLeft") $(".prev").click(); });
track.addEventListener("click", e => {
 const d = e.target.dataset.dest;
 if (d) { const sel = $("select[name=destino]"); const o = [...sel.options].find(o => o.text.startsWith(d)); if (o) sel.value = o.value; }
});

/* Animações de entrada */
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: .15 });
document.querySelectorAll(".reveal").forEach(el => io.observe(el));

/* WhatsApp */
function waLink(text) { return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`; }
$("#wpp").href = waLink("Olá! Quero saber mais sobre as viagens da TripBus.");
$("#form").addEventListener("submit", e => {
 e.preventDefault();
 const f = e.target, v = n => f[n].value.trim();
 if (!v("nome") || !/^\S+@\S+\.\S+$/.test(v("email")) || !v("destino")) { $("#err").textContent = "Preencha nome, um e-mail válido e o destino desejado."; return; }
 $("#err").textContent = "";
 window.open(waLink(`Olá! Meu nome é ${v("nome")}.\nE-mail: ${v("email")}\nDestino: ${v("destino")}\nMensagem: ${v("msg") || "-"}`), "_blank", "noopener");
});

/* ===== Miniônibus 3D (Three.js) sincronizado com o scroll ===== */
(function () {
 if (!window.THREE) { console.warn("TripBus: Three.js não carregou (internet, bloqueador de anúncios ou CDN). O ônibus 3D não será exibido."); return; }
 const canvas = $("#bus3d");
 const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
 renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
 const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(35, 1, .1, 100);
 cam.position.z = 12;
 scene.add(new THREE.HemisphereLight(0xffffff, 0x3355aa, 1.1));
 const sun = new THREE.DirectionalLight(0xffffff, .9); sun.position.set(4, 6, 6); scene.add(sun);

 const M = (c, o = {}) => new THREE.MeshStandardMaterial(Object.assign({ color: c, roughness: .4, metalness: .2 }, o));
 const blue = M(0x1d4ed8), white = M(0xffffff), navy = M(0x0a1f44), glass = M(0x9ed0ff, { metalness: .6, roughness: .1 });
 const bus = new THREE.Group(), wheels = [];
 const box = (w, h, d, m, x, y, z) => { const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); b.position.set(x, y, z); bus.add(b); return b; };
 box(3.2, 1.0, 1.3, blue, 0, .8, 0);
 box(3.24, .22, 1.34, white, 0, .55, 0);
 box(3.1, .14, 1.28, white, 0, 1.38, 0);
 box(3.0, .05, 1.2, navy, 0, .27, 0);
 [-1.1, -.55, 0, .55, 1.1].forEach(x => [-1, 1].forEach(s => box(.42, .38, .02, glass, x, 1.0, s * .66)));
 box(.04, .5, 1.1, glass, 1.61, .98, 0);
 [-.45, .45].forEach(z => box(.05, .14, .24, M(0xfff7c2, { emissive: 0xffe680 }), 1.62, .5, z));
 [-1, 1].forEach(x => [-1, 1].forEach(s => {
  const w = new THREE.Mesh(new THREE.CylinderGeometry(.3, .3, .22, 24), navy);
  w.rotation.x = Math.PI / 2; w.position.set(x, .3, s * .62); bus.add(w); wheels.push(w);
  const hub = new THREE.Mesh(new THREE.CylinderGeometry(.14, .14, .24, 12), white);
  hub.rotation.x = Math.PI / 2; hub.position.copy(w.position); bus.add(hub);
 }));
 scene.add(bus);

 let h = 1, small = false, cur = 0, prevP = 0;
 function resize() {
  const w = innerWidth; h = innerHeight; small = w < 700;
  renderer.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix();
 }
 addEventListener("resize", resize); resize();

 function frame() {
  const max = document.documentElement.scrollHeight - h;
  const target = max > 0 ? scrollY / max : 0;
  cur += (target - cur) * .08;
  const halfH = Math.tan(cam.fov * Math.PI / 360) * cam.position.z, halfW = halfH * cam.aspect;
  const sc = small ? .3 : .5;                        // tamanho do ônibus
  bus.scale.setScalar(sc);
  const offsetPx = 280;                               // deslocamento extra, em pixels, para o canto
  bus.position.x = Math.min(halfW * (small ? .45 : .4) + offsetPx * (2 * halfW / innerWidth), halfW - 1.3 * sc - .1); // o min() impede de sair da tela
  bus.position.y = halfH * .0 - cur * halfH * .85;   // começa na altura do texto e desce em linha reta
  bus.rotation.y = -1.1;                             // visto de frente, vindo na direção do visitante
  bus.rotation.z = 0;
  const d = (cur - prevP) * 400; prevP = cur;
  wheels.forEach(x => (x.rotation.z -= d));
  renderer.render(scene, cam);
  requestAnimationFrame(frame);
 }
 frame();
})();
