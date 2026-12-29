// Anúncio V1 — gravador do site (variante de tools/grava_site.cjs só para este anúncio).
// uso: BASE=http://localhost:3100 node episodios/anuncio-v1-57-quilos/grava.cjs <pasta_quadros> '<json de passos>' [saida.mp4]
// Diferenças do tools/grava_site.cjs:
//  - sempre como COMPRADOR (cookie bc_comprou=1 + /api/acesso respondendo acesso: true) → sem cadeados nem chamadas de compra;
//  - aviso de cookies já respondido (localStorage bc_medicao_v1 = "sim") → sem a faixa "Usamos cookies…";
//  - passos extras: {js: "código"} roda no navegador; {toqueXY: [x, y], s} mostra o toque num ponto;
//    {rolarSuave: px, s} rola relativo; {espera: ms} espera sem gravar.
//  - se passar saida.mp4, junta os quadros num MP4 (H.264, 30 fps, 780x1688).
const { chromium } = require(process.env.PW || "/opt/node22/lib/node_modules/playwright");
const fs = require("fs");
const { execFileSync } = require("child_process");
const [, , dir, passosJson, saida] = process.argv;
const passos = JSON.parse(passosJson);
const BASE = process.env.BASE || "http://localhost:3100";
(async () => {
  const b = await chromium.launch();
  const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, reducedMotion: "reduce",
    userAgent: "Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1" });
  await ctx.addCookies([{ name: "bc_comprou", value: "1", url: BASE }]);
  await ctx.addInitScript(() => {
    try { localStorage.setItem("bc_medicao_v1", "sim"); } catch { /* */ }
    try { document.documentElement.setAttribute("data-acesso", "1"); } catch { /* */ }
  });
  await ctx.route("**/api/progresso", (r) => r.abort());
  await ctx.route("**/api/acesso", (r) => r.fulfill({ status: 200, contentType: "application/json", body: JSON.stringify({ acesso: true, assina: false }) }));
  const p = await ctx.newPage();
  fs.rmSync(dir, { recursive: true, force: true }); fs.mkdirSync(dir, { recursive: true });
  let n = 0, tap = null, ultimo = null;
  const arq = () => `${dir}/${String(n++).padStart(4, "0")}.jpg`;
  const foto = async () => {
    await p.evaluate((t) => {
      let d = document.getElementById("__tap");
      if (!d) { d = document.createElement("div"); d.id = "__tap"; d.style.cssText = "position:fixed;z-index:99999;pointer-events:none;border-radius:50%;background:rgba(74,63,156,.28);border:3px solid rgba(74,63,156,.6);display:none"; document.body.appendChild(d); }
      if (!t) { d.style.display = "none"; return; }
      const r = 22 + 18 * t.k; d.style.display = "block"; d.style.width = d.style.height = 2 * r + "px"; d.style.left = t.x - r + "px"; d.style.top = t.y - r + "px"; d.style.opacity = String(1 - t.k * 0.7);
    }, tap);
    ultimo = arq(); await p.screenshot({ path: ultimo, type: "jpeg", quality: 95 });
  };
  const parado = async (s) => { await foto(); for (let i = 1; i < Math.round(s * 30); i++) fs.copyFileSync(ultimo, arq()); };
  const rolar = async (para, s) => {
    const y0 = await p.evaluate(() => window.scrollY), N = Math.round(s * 30);
    for (let i = 1; i <= N; i++) { const k = i / N, e = k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2; await p.evaluate((y) => window.scrollTo(0, y), y0 + (para - y0) * e); await foto(); }
  };
  const alvo = (sel) => (sel.endsWith("|ultimo") ? p.locator(sel.replace("|ultimo", "")).last() : p.locator(sel).first());
  const tocar = async (x, y, s) => { const N = Math.round((s ?? 0.3) * 30); for (let i = 0; i < N; i++) { tap = { x, y, k: i / N }; await foto(); } tap = null; };
  for (const st of passos) {
    if (st.ir) {
      await p.goto(BASE + st.ir, { waitUntil: "networkidle" });
      await p.evaluate(() => document.documentElement.setAttribute("data-acesso", "1"));
      await p.waitForTimeout(500);
    }
    if (st.js) { await p.evaluate(st.js); await p.waitForTimeout(80); }
    if (st.espera) await p.waitForTimeout(st.espera);
    if (st.p) await parado(st.p);
    if (st.rolarAte) { const el = alvo(st.rolarAte); const bb = await el.boundingBox(); const y = (await p.evaluate(() => window.scrollY)) + bb.y - (st.folga ?? 380); await rolar(Math.max(0, y), st.s); }
    if (st.rolar !== undefined) await rolar(st.rolar, st.s);
    if (st.rolarSuave !== undefined) { const y0 = await p.evaluate(() => window.scrollY); await rolar(y0 + st.rolarSuave, st.s); }
    if (st.toqueXY) await tocar(st.toqueXY[0], st.toqueXY[1], st.s);
    if (st.toque) {
      const el = alvo(st.toque); await el.scrollIntoViewIfNeeded().catch(() => {}); const bb = await el.boundingBox();
      await tocar(bb.x + bb.width / 2, bb.y + bb.height / 2, st.s);
      if (st.navega) { const u = p.url(); await el.click(); await p.waitForURL((x) => x.toString() !== u, { timeout: 15000 }); await p.waitForLoadState("networkidle"); await p.evaluate(() => document.documentElement.setAttribute("data-acesso", "1")); await p.waitForTimeout(500); }
      else { await el.click(); await p.waitForTimeout(st.pausa ?? 350); }
    }
  }
  console.log(dir, n, "quadros", (n / 30).toFixed(2) + "s");
  await b.close();
  if (saida) {
    execFileSync("ffmpeg", ["-v", "error", "-y", "-framerate", "30", "-i", `${dir}/%04d.jpg`, "-c:v", "libx264", "-crf", "16", "-pix_fmt", "yuv420p", "-movflags", "+faststart", saida]);
    console.log("mp4", saida);
  }
})();
