// Anúncio V2 — grava o site como COMPRADOR (sem cadeado, sem aviso de cookies), quadro a quadro, 390x844 @2x, 30 fps.
// Mesmo motor de tools/grava_site.cjs, com três diferenças:
//  1) o cookie bc_comprou vai SEMPRE (o original só manda quando BASE não é passado);
//  2) /api/acesso responde {acesso:true} e sessionStorage já diz "conferido": o site local (sem Mercado Pago) não apaga a marca;
//  3) localStorage bc_medicao_v1 = "sim": o aviso "Usamos cookies" não aparece.
// uso: BASE=http://localhost:3100 node grava.cjs <pasta> '<json de passos>'
const { chromium } = require("playwright");
const fs = require("fs");
const [, , dir, passosJson] = process.argv;
const passos = JSON.parse(passosJson);
const BASE = process.env.BASE || "http://localhost:3100";
(async () => {
  const b = await chromium.launch();
  const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, reducedMotion: "reduce",
    userAgent: "Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1" });
  await ctx.addCookies([{ name: "bc_comprou", value: "1", url: BASE }]);
  await ctx.addInitScript(() => { try { localStorage.setItem("bc_medicao_v1", "sim"); sessionStorage.setItem("bc_acesso_conferido", "1"); } catch {} });
  await ctx.route("**/api/acesso", (r) => r.fulfill({ status: 200, contentType: "application/json", body: '{"acesso":true,"assina":false}' }));
  await ctx.route("**/api/progresso", (r) => r.abort());
  const p = await ctx.newPage();
  fs.rmSync(dir, { recursive: true, force: true }); fs.mkdirSync(dir, { recursive: true });
  let n = 0, tap = null, ultimo = null;
  const arq = () => `${dir}/${String(n++).padStart(4, "0")}.jpg`;
  const foto = async () => {
    await p.evaluate((t) => {
      let d = document.getElementById("__tap");
      if (!d) { d = document.createElement("div"); d.id = "__tap"; d.style.cssText = "position:fixed;z-index:99999;pointer-events:none;border-radius:50%;background:rgba(74,63,156,.30);border:3px solid rgba(74,63,156,.65);display:none"; document.body.appendChild(d); }
      if (!t) { d.style.display = "none"; return; }
      const r = 22 + 18 * t.k; d.style.display = "block"; d.style.width = d.style.height = 2 * r + "px"; d.style.left = t.x - r + "px"; d.style.top = t.y - r + "px"; d.style.opacity = String(1 - t.k * 0.7);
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
    if (st.ir) { await p.goto(BASE + st.ir, { waitUntil: "networkidle" }); await p.waitForTimeout(500); if (st.y) await p.evaluate((y) => window.scrollTo(0, y), st.y); }
    if (st.p) await parado(st.p);
    if (st.rolarAte) { const el = alvo(st.rolarAte); const bb = await el.boundingBox(); const y = (await p.evaluate(() => window.scrollY)) + bb.y - (st.folga ?? 380); await rolar(Math.max(0, y), st.s); }
    if (st.rolar !== undefined) await rolar(st.rolar, st.s);
    if (st.desce !== undefined) await rolar((await p.evaluate(() => window.scrollY)) + st.desce, st.s);
    if (st.toque) {
      const el = alvo(st.toque); const bb = await el.boundingBox(); const x = bb.x + bb.width / 2, y = bb.y + bb.height / 2, N = Math.round((st.s ?? 0.3) * 30);
      for (let i = 0; i < N; i++) { tap = { x, y, k: i / N }; await foto(); }
      tap = null;
      if (st.navega) { const u = p.url(); await el.click(); await p.waitForURL((x) => x.toString() !== u, { timeout: 15000 }); await p.waitForLoadState("networkidle"); await p.waitForTimeout(500); }
      else { await el.click(); await p.waitForTimeout(350); }
    }
  }
  // conferência: nada de cadeado nem aviso de cookies
  const txt = await p.evaluate(() => document.body.innerText);
  if (/acesso completo|Usamos cookies/i.test(txt)) console.log("ATENÇÃO: texto de não-comprador na página final");
  console.log(dir, n, "quadros", (n / 30).toFixed(2) + "s");
  await b.close();
})();
