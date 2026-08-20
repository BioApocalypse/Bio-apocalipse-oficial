const emotions = {
  feliz: {
    name: "FELIZ",
    code: "EMOTION 01",
    color: "#ffe000",
    rgb: "255, 224, 0",
    image: "https://cdn.discordapp.com/attachments/1538937818896793670/1539845444404781086/a45ebf4b-ab55-4759-bda7-35ffc4aac9ab-removebg-preview.png?ex=6a87cc52&is=6a867ad2&hm=3f8e4575d203ed13cae94dfb86c13f382ac9e9d0948334d5dfab23d126a7caaa&",
    description: "Estado de alegria, leveza e energia positiva. Pode favorecer ações mais rápidas e otimistas.",
    effect: "+ VELOCIDADE",
    effectText: "Melhora a locomoção e favorece ações positivas.",
    attributes: ["Velocidade +3", "Defesa -3"],
    evolution: [["Feliz", "Estado inicial"], ["Empolgado", "Equilíbrio emocional"], ["Animado", "Energia elevada"]]
  },
  triste: {
    name: "TRISTE",
    code: "EMOTION 02",
    color: "#1497ff",
    rgb: "20, 151, 255",
    image: "https://cdn.discordapp.com/attachments/1538937818896793670/1539845444740579388/762d410c-b251-4fbd-b518-87c54c903003-removebg-preview.png?ex=6a87cc52&is=6a867ad2&hm=a1290638644e3db1199b4de469883a06dd7a47b3055f2f136a2eb0b6318e9fb4&",
    description: "Estado de baixa energia e introspecção. A percepção do ambiente pode ficar mais cautelosa.",
    effect: "+ DEFESA",
    effectText: "Reduz a defesa, mas pode aumentar a cautela.",
    attributes: ["Defesa +3", "Ataque -3"],
    evolution: [["Triste", "Estado inicial"], ["Abalado", "Baixa energia"], ["Desprezível", "Apatia intensa"]]
  },
  raiva: {
    name: "RAIVA",
    code: "EMOTION 03",
    color: "#ff1717",
    rgb: "255, 23, 23",
    image: "https://cdn.discordapp.com/attachments/1538937818896793670/1539845445092909136/0403c2f2-d001-4429-baf5-8536968146a2-removebg-preview.png?ex=6a87cc53&is=6a867ad3&hm=81f0858c4ee22b02cc3c8a87cf2589e7243926922ea23e4dcfe99ad541986a43&",
    description: "Estado de forte irritação e agressividade. O indivíduo tende a priorizar ações ofensivas.",
    effect: "+ ATAQUE",
    effectText: "Aumenta o poder ofensivo, reduzindo a cautela.",
    attributes: ["Ataque +3", "Evasiva -3"],
    evolution: [["Raiva", "Estado inicial"], ["Nervoso", "Agressividade"], ["Furioso", "Pico de raiva"]]
  },
  medo: {
    name: "MEDO",
    code: "EMOTION 04",
    color: "#a900ff",
    rgb: "169, 0, 255",
    image: "https://cdn.discordapp.com/attachments/1538937818896793670/1539845442823528470/medo-removebg-preview.png?ex=6a87cc52&is=6a867ad2&hm=0d0d6b3a51e05efdd7a807be743eb4d1e0a313c507e64ca63dea62749eb68640&",
    description: "Estado de alerta provocado por ameaça ou incerteza. A sobrevivência se torna prioridade.",
    effect: "+ EVASIVA",
    effectText: "Aumenta a atenção e a tentativa de evitar perigos.",
    attributes: ["Evasiva +3", "Velocidade -3"],
    evolution: [["Medo", "Estado inicial"], ["Apavorado", "Alerta máximo"], ["Em pânivo", "Bloqueio emocional"]]
  },
  confiante: {
    name: "CONFIANTE",
    code: "EMOTION 05",
    color: "#ff7600",
    rgb: "255, 118, 0",
    image: "https://cdn.discordapp.com/attachments/1538937818896793670/1539845443255672853/confiante-removebg-preview.png?ex=6a87cc52&is=6a867ad2&hm=87592eb7de2e65c3141d008e77a6aaac07be4260d3e8ba6afa48c1d59ae48807&",
    description: "Estado de segurança e convicção. O indivíduo age com maior estabilidade diante de desafios.",
    effect: "+ PRECISÃO",
    effectText: "Aumenta a estabilidade e reduz hesitações.",
    attributes: ["Precisão +3", "Sorte -3"],
    evolution: [["Confiante", "Estado inicial"], ["Determinado", "Controle"], ["Imparável", "Convicção"]]
  },
  insano: {
    name: "INSANO",
    code: "EMOTION 06",
    color: "#ffffff",
    rgb: "255, 255, 255",
    image: "https://cdn.discordapp.com/attachments/1538937818896793670/1539845444082081852/20702d99-4cec-4d06-a89f-4c30d77810c8-removebg-preview.png?ex=6a87cc52&is=6a867ad2&hm=fd27db9caabf3b9fde8aab02a7a6bbbce975b46f8b8477970771d3826a55cc23&",
    description: "Estado extremo e instável. As decisões tornam-se imprevisíveis e difíceis de controlar.",
    effect: "- SANIDADE",
    effectText: "Pode gerar grandes vantagens ou desvantagens.",
    attributes: ["Ataque +3", "Sanidade -3"],
    evolution: [["Insano", "Estado inicial"], ["Maníaco", "Instabilidade"], ["Descontrolado", "Estado desconhecido"]]
  },
  motivado: {
    name: "MOTIVADO",
    code: "EMOTION 07",
    color: "#25e900",
    rgb: "37, 233, 0",
    image: "https://cdn.discordapp.com/attachments/1538937818896793670/1539845443674968084/motivado-removebg-preview.png?ex=6a87cc52&is=6a867ad2&hm=7e78033253f58042f9af7b53ea1f7fcdf8fa0a5db006c120d803e92fd3c08c7a&",
    description: "Estado de determinação e foco. O indivíduo mantém o objetivo mesmo sob pressão.",
    effect: "+ SORTE",
    effectText: "Aumenta o desempenho geral e a persistência.",
    attributes: ["Sorte +3", "Precisão -3"],
    evolution: [["Motivado", "Estado inicial"], ["Esperançoso", "Sente que pode ganhar"], ["Sortudo", "Sorte do caramba"]]
  }
};

const order = ["feliz", "triste", "raiva", "medo", "confiante", "insano", "motivado"];

const root = document.documentElement;
const body = document.body;
const intro = document.getElementById("intro");
const app = document.getElementById("app");
const enterBtn = document.getElementById("enterBtn");
const menu = document.getElementById("emotionButtons");

function setTheme(key) {
  const e = emotions[key];
  root.style.setProperty("--accent", e.color);
  root.style.setProperty("--accent-rgb", e.rgb);
  body.dataset.emotion = key;
  document.querySelectorAll(".emotion-button").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.emotion === key);
  });

  document.getElementById("emotionImage").src = e.image;
  document.getElementById("emotionImage").alt = `Ícone da emoção ${e.name}`;
  document.getElementById("emotionCode").textContent = e.code;
  document.getElementById("emotionName").textContent = e.name;
  document.getElementById("emotionDescription").textContent = e.description;
  document.getElementById("effect").textContent = e.effect;
  document.getElementById("effectText").textContent = e.effectText;

  document.getElementById("attributes").innerHTML =
    e.attributes.map(a => `<span class="attribute-tag">${a}</span>`).join("");

  const track = document.getElementById("evolutionTrack");
  track.innerHTML = e.evolution.map((item, i) => `
    ${i ? '<span class="evolution-arrow">→</span>' : ""}
    <div class="evolution-node">
      <strong>${item[0]}</strong>
      <small>${item[1]}</small>
    </div>
  `).join("");

  document.querySelector(".intro-bg").style.background =
    `radial-gradient(circle at 50% 45%, rgba(${e.rgb}, .15), transparent 30%),
     linear-gradient(rgba(0,0,0,.66), rgba(0,0,0,.86)),
     url("${e.image}") center/cover no-repeat`;
}

order.forEach((key, index) => {
  const e = emotions[key];
  const button = document.createElement("button");
  button.className = "emotion-button";
  button.dataset.emotion = key;
  button.style.setProperty("--emotion-color", e.color);
  button.innerHTML = `<span class="emotion-dot"></span><span>${e.name}</span>`;
  button.addEventListener("click", () => setTheme(key));
  menu.appendChild(button);
});

enterBtn.addEventListener("click", () => {
  intro.classList.add("exit");
  setTimeout(() => {
    intro.style.display = "none";
    app.classList.remove("hidden");
  }, 800);
});

setTheme("feliz");
