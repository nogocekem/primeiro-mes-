// Eloiza & Marcos — Nosso primeiro capítulo
const relationshipStart = new Date(2026, 10, 21, 19, 0, 0); // mês 10 = novembro
const unlockDate = new Date(2027, 0, 21, 0, 0, 0); // 21 de janeiro de 2027

function updateCounter() {
  const now = new Date();
  let diff = Math.max(0, now - relationshipStart);
  const days = Math.floor(diff / 86400000);
  const hours = Math.floor((diff % 86400000) / 3600000);
  const minutes = Math.floor((diff % 3600000) / 60000);
  const seconds = Math.floor((diff % 60000) / 1000);
  document.getElementById("days").textContent = days;
  document.getElementById("hours").textContent = String(hours).padStart(2, "0");
  document.getElementById("minutes").textContent = String(minutes).padStart(2, "0");
  document.getElementById("seconds").textContent = String(seconds).padStart(2, "0");
}
updateCounter();
setInterval(updateCounter, 1000);

// Menu mobile
const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");
menuToggle.addEventListener("click", () => mainNav.classList.toggle("open"));
mainNav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => mainNav.classList.remove("open")));

// Carta com desbloqueio por data
const openLetter = document.getElementById("openLetter");
const letterModal = document.getElementById("letterModal");
const unlockMessage = document.getElementById("unlockMessage");
function checkLetterDate() {
  const available = new Date() >= unlockDate;
  openLetter.disabled = !available;
  openLetter.textContent = available ? "Abrir minha cartinha ♡" : "O tempo ainda não chegou ♡";
  unlockMessage.innerHTML = available
    ? "Chegou o momento. Essa cartinha é sua. ♡"
    : "Esta cartinha está guardada até <strong>21 de janeiro de 2027</strong>.";
}
checkLetterDate();
openLetter.addEventListener("click", () => {
  if (new Date() >= unlockDate) letterModal.classList.add("show");
});
document.getElementById("closeModal").addEventListener("click", () => letterModal.classList.remove("show"));
letterModal.addEventListener("click", e => { if (e.target === letterModal) letterModal.classList.remove("show"); });

// Lista de aventuras com salvamento local neste navegador
const checks = [...document.querySelectorAll("#bucketList input")];
checks.forEach((box, i) => {
  box.checked = localStorage.getItem("eloiza-marcos-adventure-" + i) === "true";
  box.addEventListener("change", () => {
    localStorage.setItem("eloiza-marcos-adventure-" + i, box.checked);
    updateProgress();
  });
});
function updateProgress() {
  const done = checks.filter(c => c.checked).length;
  document.getElementById("progressText").textContent = `${done} de ${checks.length} realizadas`;
  document.getElementById("progressBar").style.width = `${done / checks.length * 100}%`;
}
updateProgress();

// Pote de motivos
const reasons = [
  "Porque seu sorriso consegue melhorar um dia inteiro.",
  "Porque até os momentos simples ficam especiais com você.",
  "Porque gosto de descobrir cada detalhe seu.",
  "Porque você é minha companhia favorita.",
  "Porque quero comemorar suas conquistas ao seu lado.",
  "Porque construir memórias com você é uma das minhas coisas favoritas.",
  "Porque estar com você faz o tempo passar diferente.",
  "Porque ainda temos tantos capítulos para escrever."
];
let lastReason = -1;
document.getElementById("drawNote").addEventListener("click", () => {
  let index;
  do { index = Math.floor(Math.random() * reasons.length); } while (index === lastReason && reasons.length > 1);
  lastReason = index;
  document.getElementById("jarNote").textContent = reasons[index];
});

// Um único coração: declaração centralizada e explosão de coraçõezinhos
const loveHeart = document.getElementById("loveHeart");
const loveOverlay = document.getElementById("loveOverlay");
const loveBurst = document.getElementById("loveBurst");
let loveOverlayTimer;
loveHeart.addEventListener("click", () => {
  loveBurst.innerHTML = "";
  for (let i = 0; i < 22; i++) {
    const heart = document.createElement("span");
    heart.className = "burst-heart";
    heart.textContent = Math.random() > 0.5 ? "♥" : "♡";
    const angle = (Math.PI * 2 * i) / 22;
    const distance = 75 + Math.random() * 95;
    heart.style.setProperty("--x", `${Math.cos(angle) * distance}px`);
    heart.style.setProperty("--y", `${Math.sin(angle) * distance}px`);
    heart.style.setProperty("--delay", `${Math.random() * 0.18}s`);
    loveBurst.appendChild(heart);
  }
  loveOverlay.classList.add("show");
  loveOverlay.setAttribute("aria-hidden", "false");
  clearTimeout(loveOverlayTimer);
  loveOverlayTimer = setTimeout(() => {
    loveOverlay.classList.remove("show");
    loveOverlay.setAttribute("aria-hidden", "true");
  }, 2300);
});
