// uso: node grava.cjs <pasta> '<json de passos>'  — grava quadro a quadro (30 fps) a navegação do site em tela de celular 390x844 @2x
const { chromium } = require("playwright");
const fs = require("fs");
const [, , dir, passosJson] = process.argv;
const passos = JSON.parse(passosJson);
const BASE = process.env.BASE || "http://localhost:3111"; // BASE=https://biblia-contada.vercel.app grava o site público
(async () => {
  const b = await chromium.launch();
  const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, reducedMotion: "reduce",
    userAgent: "Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1" });
  if (!process.env.BASE) await ctx.addCookies([{ name: "bc_comprou", value: "1", url: BASE }]);
  // a sincronização de progresso fica pendurada no site local (sem banco) e impede o "networkidle"
  await ctx.route("**/api/progresso", (r) => r.abort());
  // ESCONDE_PRECO=1: some com tudo que mostra preço (botão "66 livros · R$ 27", cartão de compra) antes de cada foto
  if (process.env.ESCONDE_PRECO) await ctx.addInitScript(() => {
    const esconde = () => {
      document.querySelectorAll('a[href="/comprar"]').forEach((a) => { a.style.visibility = "hidden"; });
      const tw = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
      for (let n = tw.nextNode(); n; n = tw.nextNode()) {
        if (!/R\$/.test(n.nodeValue)) continue;
        if (n.parentElement.closest('a[href="/comprar"]')) continue;
        let e = n.parentElement;
        while (e.parentElement && e.parentElement !== document.body && e.parentElement.getBoundingClientRect().height < 460) e = e.parentElement;
        e.style.display = "none";
      }
    };
    document.addEventListener("DOMContentLoaded", () => { esconde(); new MutationObserver(esconde).observe(document.body, { childList: true, subtree: true, characterData: true }); });
  });
  const p = await ctx.newPage();
  fs.rmSync(dir, { recursive: true, force: true }); fs.mkdirSync(dir, { recursive: true });
  let n = 0, tap = null, ultimo = null;
  const arq = () => `${dir}/${String(n++).padStart(4, "0")}.jpg`;
  const foto = async () => {
    await p.evaluate((t) => {
      let d = document.getElementById("__tap");
      if (!d) { d = document.createElement("div"); d.id = "__tap"; d.style.cssText = "position:fixed;z-index:99999;pointer-events:none;border-radius:50%;background:rgba(60,45,110,.30);border:2px solid rgba(60,45,110,.55);display:none"; document.body.appendChild(d); }
      if (!t) { d.style.display = "none"; return; }
      const r = 20 + 16 * t.k; d.style.display = "block"; d.style.width = d.style.height = 2 * r + "px"; d.style.left = t.x - r + "px"; d.style.top = t.y - r + "px"; d.style.opacity = String(1 - t.k * 0.75);
    }, tap);
    ultimo = arq(); await p.screenshot({ path: ultimo, type: "jpeg", quality: 96 });
  };
  const parado = async (s) => { await foto(); for (let i = 1; i < Math.round(s * 30); i++) fs.copyFileSync(ultimo, arq()); };
  const rolar = async (para, s) => {
    const y0 = await p.evaluate(() => window.scrollY), N = Math.round(s * 30);
    for (let i = 1; i <= N; i++) { const k = i / N, e = k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2; await p.evaluate((y) => window.scrollTo(0, y), y0 + (para - y0) * e); await foto(); }
  };
  const alvo = (sel) => (sel.endsWith("|ultimo") ? p.locator(sel.replace("|ultimo", "")).last() : p.locator(sel).first());
  for (const st of passos) {
    if (st.ir) { await p.goto(BASE + st.ir, { waitUntil: "networkidle" }); await p.waitForTimeout(400); }
    if (st.p) await parado(st.p);
    if (st.rolarAte) { const el = alvo(st.rolarAte); const bb = await el.boundingBox(); const y = (await p.evaluate(() => window.scrollY)) + bb.y - (st.folga ?? 380); await rolar(Math.max(0, y), st.s); }
    if (st.rolar !== undefined) await rolar(st.rolar, st.s);
    if (st.toque) {
      const el = alvo(st.toque); const bb = await el.boundingBox(); const x = bb.x + bb.width / 2, y = bb.y + bb.height / 2, N = Math.round((st.s ?? 0.3) * 30);
      for (let i = 0; i < N; i++) { tap = { x, y, k: i / N }; await foto(); }
      tap = null;
      if (st.navega) { const u = p.url(); await el.click(); await p.waitForURL((x) => x.toString() !== u, { timeout: 15000 }); await p.waitForLoadState("networkidle"); await p.waitForTimeout(500); }
      else { await el.click(); await p.waitForTimeout(350); }
    }
  }
  console.log(dir, n, "quadros", (n / 30).toFixed(2) + "s");
  await b.close();
})();
