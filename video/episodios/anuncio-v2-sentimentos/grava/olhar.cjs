// fotos rápidas de conferência (comprador, sem aviso de cookies): node olhar.cjs <saida_dir> <rota> [<rota>...]
const { chromium } = require("playwright");
const [, , dir, ...rotas] = process.argv;
const BASE = process.env.BASE || "http://localhost:3100";
(async () => {
  const b = await chromium.launch();
  const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, reducedMotion: "reduce" });
  await ctx.addCookies([{ name: "bc_comprou", value: "1", url: BASE }]);
  await ctx.addInitScript(() => { try { localStorage.setItem("bc_medicao_v1", "sim"); sessionStorage.setItem("bc_acesso_conferido", "1"); } catch {} });
  await ctx.route("**/api/acesso", (r) => r.fulfill({ status: 200, contentType: "application/json", body: '{"acesso":true,"assina":false}' }));
  await ctx.route("**/api/progresso", (r) => r.abort());
  const p = await ctx.newPage();
  require("fs").mkdirSync(dir, { recursive: true });
  let i = 0;
  for (const r of rotas) {
    const [rota, rolar] = r.split("@");
    await p.goto(BASE + rota, { waitUntil: "networkidle" }); await p.waitForTimeout(500);
    if (rolar) await p.evaluate((y) => window.scrollTo(0, y), Number(rolar));
    await p.waitForTimeout(200);
    await p.screenshot({ path: `${dir}/o${i++}.png` });
    console.log(rota, await p.evaluate(() => document.body.scrollHeight));
  }
  await b.close();
})();
