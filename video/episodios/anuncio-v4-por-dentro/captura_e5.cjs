// Imagem E5 — captura real da explicação de Golias (site local, celular de 320 px a 4x) com o trecho grifado.
const { chromium } = require("playwright");
(async () => {
  const b = await chromium.launch(), c = await b.newContext({ viewport: { width: 320, height: 600 }, deviceScaleFactor: 4 });
  await c.addInitScript(() => localStorage.setItem("bc_medicao_v1", "sim"));
  const p = await c.newPage();
  await p.goto((process.env.BASE || "http://localhost:3100") + "/livros/1-samuel/davi-golias", { waitUntil: "networkidle" });
  await p.evaluate(() => {
    const alvo = "5 mil siclos de bronze, uns 57 quilos", tw = document.createTreeWalker(document.body, 4);
    while (tw.nextNode()) { const n = tw.currentNode, i = n.data.indexOf(alvo); if (i < 0 || !n.parentElement.offsetParent) continue;
      const r = document.createRange(); r.setStart(n, i); r.setEnd(n, i + alvo.length);
      const m = document.createElement("mark"); m.style.cssText = "background:#ffe08a;color:inherit;font-weight:700;border-radius:4px;box-decoration-break:clone;-webkit-box-decoration-break:clone"; r.surroundContents(m); break; }
    const nav = [...document.querySelectorAll("nav")].find((x) => getComputedStyle(x).position === "fixed"); if (nav) nav.style.display = "none";
    const m = document.querySelector("mark"); scrollBy(0, m.getBoundingClientRect().top - 178);
  });
  await p.waitForTimeout(500);
  await p.screenshot({ path: process.argv[2] }); await b.close();
})();
