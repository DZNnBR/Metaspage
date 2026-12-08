// PREENCHA antes de publicar: DDI + DDD + número, só dígitos (ex.: 55849XXXXXXXX)
const WHATSAPP = "";

// o anel do logo se completa conforme a pessoa avança na página
const raiz = document.documentElement;
const anel = () => {
  const total = raiz.scrollHeight - innerHeight;
  raiz.style.setProperty("--p", total > 0 ? Math.min(1, scrollY / (total * 0.12)) : 1);
};
addEventListener("scroll", anel, { passive: true });
anel();

document.getElementById("form").addEventListener("submit", async (e) => {
  e.preventDefault();
  const d = new FormData(e.target);
  const texto = `Olá, Metas! Sou ${d.get("nome")}, da ${d.get("empresa")}. Nossa meta: ${d.get("meta")}`;
  const aviso = document.getElementById("aviso");
  if (WHATSAPP) {
    window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(texto)}`, "_blank", "noopener");
    aviso.textContent = "Abrimos o WhatsApp com a mensagem pronta. É só enviar.";
    return;
  }
  try {
    await navigator.clipboard.writeText(texto);
    aviso.textContent = "Mensagem copiada. Envie por direct para @metaspropaganda.";
  } catch {
    aviso.textContent = `Envie por direct para @metaspropaganda: ${texto}`;
  }
});

// fundo interativo: segue o mouse (desligado em toque e em movimento reduzido)
const luz = document.querySelector(".luz");
if (luz && matchMedia("(hover: hover) and (prefers-reduced-motion: no-preference)").matches) {
  let x = 0, y = 0, pedido = 0;
  addEventListener("pointermove", (e) => {
    x = e.clientX; y = e.clientY;
    luz.classList.add("ativa");
    if (!pedido) pedido = requestAnimationFrame(() => {
      luz.style.setProperty("--mx", x + "px");
      luz.style.setProperty("--my", y + "px");
      pedido = 0;
    });
  }, { passive: true });
  document.addEventListener("pointerleave", () => luz.classList.remove("ativa"));
}
