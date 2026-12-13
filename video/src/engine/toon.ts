// Personagens da série "Bíblia Contada": figuras de túnica no estilo da referência (cabeça de feijão, membros de palito,
// mãos de ponto de tinta, contorno ameixa grosso-fino, crescente suave). Espaço 600 x 1000 unidades, solas em y = 975.
// Uma figura = Roupa (quem é) + Pose (o que faz). Tudo determinístico: mesma chave -> mesmo desenho.
import {
  Pen, INK, SKIN, WHITE, SH_SKIN, SH_CLOTH, SH_FELT, mul, mix, shade, blobPts, headBlob, thickAngle, Blob, Expr,
  rad, clamp, rnd, rotPts, curve, ellPts, rrect, taper, faceFront, faceSide, DEF_LIGHT, P2, C3,
} from "./toon_base";
export { Pen, INK, mix, shade, mul };
export type { Expr };

export type Roupa = {
  robe: string;                 // túnica (cor principal)
  manto?: string;               // sobre-túnica / manto por cima (ombros e frente)
  forro?: string;               // faixa interna do manto (frente aberta)
  pele?: string;
  barba?: { cor: string; tam: "longa" | "media" | "curta" };
  cabelo?: { cor: string; longo?: boolean };
  chapeu?: "cone" | "coroa" | "veu" | "turbante" | null;
  chapeuCor?: string; faixa?: string;
  cinto?: string;
  pelo?: boolean;               // textura de tufos (pelo de camelo)
  cajado?: boolean;
  /** gigante: Golias (1 Sm 17:4), tronco largo, pescoço grosso, cabeça pequena para o corpo; desenhe com s ≈ 1,6 */
  porte?: "adulto" | "forte" | "gigante";
  // ---- ep. 3 em diante (todos opcionais; ausentes = figura antiga) ----
  jovem?: boolean;              // rapaz: mais magro e baixo, sem barba, cabelo cacheado, túnica curta
  curta?: boolean;              // túnica curta (joelhos à mostra)
  saiote?: string;              // saiote (kilt) com franja/borlas abaixo do cinto, cor
  elmo?: string;                // capacete de bronze (domo + aba + protetores de face), cor
  penas?: string;               // coroa de penas (cor das penas); com elmo vira penacho
  crista?: string;              // crista baixa de crina (frente para trás) sobre o elmo, cor (ex.: "#9e2a1f")
  couraca?: string;             // couraça de escamas sobre o tronco (1 Sm 17:5), cor
  caneleiras?: string;          // caneleiras de bronze (17:6), cor
  lanca?: boolean;              // lança (no gigante: "como eixo de tecelão", 17:7) na mão principal
  escudo?: string;              // escudo (cor do couro/madeira)
  escudoForma?: "redondo" | "alto"; // redondo (no braço ou nas costas) / alto, à frente do corpo (escudeiro, 17:7)
  espada?: boolean;             // espada embainhada no cinto
  funda?: boolean;              // funda de Davi: cordão com bolsinha pendurado na mão
  bolsa?: string;               // alforje de pastor no quadril (17:40), cor
  armaduraGrande?: boolean;     // armadura de Saul grande demais (17:38-39): elmo cobre os olhos, couraça larga e comprida
};

export type Pose =
  | "pe" | "bracosCima" | "aponta" | "ora" | "zomba" | "jarro" | "derrama" | "grita" | "pula" | "anda" | "cajadoAlto"
  | "cava" | "prostrado" | "ajoelha" | "olhaCima"
  // ep. 3 (k = fase 0..1)
  | "corre" | "funda" | "arremessa" | "ri" | "ruge" | "cai" | "pegaPedra" | "cansado";

export type FigOpts = {
  pose?: Pose; expr?: Expr; facing?: -1 | 0 | 1; seed?: number; light?: number; blink?: number; t?: number; look?: number;
  /** derrama: inclinação do jarro 0..1; anda: fase do passo 0..1; pula: 0..1 encolhe as pernas; poses do ep. 3: fase 0..1 */
  k?: number;
  /** abertura da boca para lip-sync (0 fechada .. 1 bem aberta); quando definida substitui a boca da expressão */
  boca?: number;
};

const PORTE = { adulto: { a: 118, torso: 1.1, legs: 1.4, tw: 0.82 }, forte: { a: 120, torso: 1.15, legs: 1.32, tw: 0.95 },
  gigante: { a: 92, torso: 1.8, legs: 2.0, tw: 1.45 } };

const footStroke = (p: Pen, a: P2, b: P2, w: number, col: string) => { p.stroke([a, b], w + 3, INK); p.stroke([a, b], w, col); };

/** jarro de barro (centro em x,y, raio r), inclinação ang (rad) */
export const jarro = (p: Pen, x: number, y: number, r: number, ang = 0, ol = 5) => {
  const pts: P2[] = [];
  for (let i = 0; i <= 40; i++) {
    const t = (i / 40) * Math.PI * 2, c = Math.cos(t), s = Math.sin(t);
    const w = r * (s > 0 ? 1 : 0.9 + 0.1 * (1 + s));
    pts.push([x + c * w, y + s * r * 1.1]);
  }
  const neck: P2[] = [[x - r * 0.35, y - r * 1.0], [x + r * 0.35, y - r * 1.0], [x + r * 0.42, y - r * 1.45], [x - r * 0.42, y - r * 1.45]];
  const R = (q: P2[]) => rotPts(q, ang, x, y);
  p.poly(R(neck), "#b8643a", ol);
  p.gradFill(R(pts), "#c8744a", "#8a4428", -2.2);
  p.poly(R(pts), null, ol);
  p.stroke(R([[x - r * 0.75, y - r * 0.2], [x + r * 0.75, y - r * 0.2]]), ol * 0.7, "#e8a070");
};

/** figura de túnica, de frente / três quartos */
export const figura = (p: Pen, o: Roupa, opts: FigOpts) => {
  const { pose = "pe", expr = "neutral", facing = 0, seed = 1, light = DEF_LIGHT, blink = 0, k = 0, look = 0 } = opts;
  if (pose === "prostrado") return prostrado(p, o, seed, light, facing || 1, k);
  if (usaV2(o, pose)) return figuraV2(p, o, opts);
  const Bd = PORTE[o.porte ?? "adulto"], pele = o.pele ?? SKIN;
  const H = headBlob(seed, Bd.a, facing), W = 2 * H.a, HH = 2 * H.b, u = W / 100;
  const sole = 975, kneel = pose === "ora" || pose === "ajoelha";
  const jump = pose === "pula" ? k : 0;
  const legs = kneel ? 0.55 : Bd.legs;
  const torsoBot = sole - legs * HH - jump * 0.25 * HH;
  const chin = torsoBot - Bd.torso * HH, hc = chin - H.b;
  const thick = thickAngle(light), ow = 5 * u;
  const hipY = torsoBot - 0.12 * HH;
  const footCol = "#6b4a32", legCol = mix(o.robe, INK, 0.6);
  p.rot = null;
  // ---- pernas (abaixo da barra da túnica) ----
  const hem = kneel ? sole - 0.1 * HH : sole - 0.42 * HH - jump * 0.25 * HH; // barra da túnica
  if (!kneel) {
    const ph = pose === "anda" ? k : 0;
    for (const side of [-1, 1]) {
      const up = pose === "anda" ? Math.max(0, Math.sin(Math.PI * 2 * (ph + (side > 0 ? 0.5 : 0)))) * 22 * u : 0;
      const tuck = jump * 30 * u;
      const fx = 300 + side * (18 + jump * 6) * u, fy = sole - 4 * u - up - tuck - jump * 0.25 * HH;
      p.stroke([[300 + side * 13 * u, hem - 10 * u], [fx, fy]], 5.8 * u, legCol);
      footStroke(p, [fx - side * 3 * u, fy], [fx + side * 13 * u, fy + 0.5 * u], 7.5 * u, footCol);
    }
  }
  // ---- tronco + túnica (sino do ombro à barra) ----
  const lean = pose === "zomba" ? -3 * (facing || 1) : pose === "grita" ? 3 * Math.sin(seed) : 0;
  p.rot = lean ? [rad(lean), 300, hipY] : null;
  const top = chin - 0.22 * HH;
  const D: Blob = { a: 0.5 * W * (Bd.tw + 0.18), b: 0.5 * (hem - top), nTop: 2.0, nBot: 3.2, egg: 0.32, asym: 0.03 * facing, rot: 0, noise: 0.006, seed: seed + 9 };
  const dcx = 300 + 2 * u * facing, dcy = (hem + top) / 2;
  const dp = blobPts(dcx, dcy, D);
  const Ta = D.a * 0.82;
  const sh = (side: number): P2 => [dcx + side * 0.78 * Ta, chin + 0.14 * HH];
  // braços: [ombro, cotovelo, mão], front = desenhado por cima do corpo
  type Arm = { pts: [P2, P2, P2]; front: boolean };
  const arms: Arm[] = [];
  const hang = (side: number): [P2, P2, P2] => { const S = sh(side); return [S, [dcx + side * (1.1 * Ta + 4 * u), S[1] + 0.46 * HH], [dcx + side * (1.16 * Ta + 6 * u), chin + 1.0 * HH]]; };
  const up = (side: number, spread = 1, h = 1): [P2, P2, P2] => { const S = sh(side); return [S, [dcx + side * (1.15 * Ta + 14 * u * spread), S[1] - 0.25 * HH * h], [dcx + side * (1.2 * Ta + 26 * u * spread), S[1] - 0.72 * HH * h]]; };
  const s1 = facing || 1;
  let cajado: [P2, P2] | null = null, jar: { x: number; y: number; a: number } | null = null;
  switch (pose) {
    case "bracosCima": case "pula": case "ora":
      arms.push({ pts: up(-1, pose === "ora" ? 0.6 : 1), front: false }, { pts: up(1, pose === "ora" ? 0.6 : 1), front: false }); break;
    case "olhaCima": arms.push({ pts: hang(-1), front: false }, { pts: up(1, 0.5, 0.9), front: false }); break;
    case "grita": {
      const w = Math.sin(seed * 3.1 + (opts.t ?? 0) * 9);
      arms.push({ pts: up(-1, 0.7, 0.8 + 0.2 * w), front: false }, { pts: up(1, 0.8, 0.9 - 0.2 * w), front: false }); break;
    }
    case "aponta": {
      const S = sh(s1);
      arms.push({ pts: hang(-s1), front: false }, { pts: [S, [S[0] + s1 * 0.45 * HH, S[1] - 0.06 * HH], [S[0] + s1 * 0.95 * HH, S[1] - 0.2 * HH]], front: true });
      break;
    }
    case "zomba": {
      const S = sh(s1), M: P2 = [300 + s1 * 42 * u, hc + 26 * u];
      arms.push({ pts: hang(-s1), front: false }, { pts: [S, [S[0] + s1 * 22 * u, S[1] + 0.2 * HH], [M[0] + s1 * 14 * u, M[1]]], front: true });
      break;
    }
    case "jarro": case "derrama": {
      const S = sh(s1), kk = pose === "derrama" ? k : 0;
      const hx = dcx + s1 * (0.9 * Ta + 22 * u * (1 + kk)), hy = chin - 0.05 * HH - kk * 0.1 * HH;
      arms.push({ pts: [sh(-s1), [dcx - s1 * 0.2 * Ta, chin + 0.1 * HH], [hx + s1 * 4 * u, hy + 6 * u]], front: true });
      arms.push({ pts: [S, [S[0] + s1 * 30 * u, S[1] - 0.15 * HH], [hx + s1 * 14 * u, hy - 22 * u]], front: true });
      jar = { x: hx + s1 * 18 * u, y: hy - 40 * u, a: s1 * (0.35 + kk * 1.6) };
      break;
    }
    case "cajadoAlto": {
      const S = sh(s1), Hd: P2 = [dcx + s1 * (1.2 * Ta + 22 * u), S[1] - 0.8 * HH];
      arms.push({ pts: hang(-s1), front: false }, { pts: [S, [S[0] + s1 * 26 * u, S[1] - 0.3 * HH], Hd], front: true });
      cajado = [[Hd[0] - s1 * 4 * u, Hd[1] + 1.1 * HH], [Hd[0] + s1 * 6 * u, Hd[1] - 1.05 * HH]];
      break;
    }
    case "cava": {
      const S = sh(s1), Hd: P2 = [dcx + s1 * (1.1 * Ta + 10 * u), chin + 0.7 * HH];
      arms.push({ pts: [sh(-s1), [dcx, chin + 0.5 * HH], [Hd[0] - s1 * 6 * u, Hd[1] - 0.25 * HH]], front: true }, { pts: [S, [S[0] + s1 * 18 * u, S[1] + 0.35 * HH], Hd], front: true });
      cajado = [[Hd[0] - s1 * 30 * u, Hd[1] - 0.55 * HH], [Hd[0] + s1 * 30 * u, sole - 0.02 * HH]];
      break;
    }
    default:
      arms.push({ pts: hang(-1), front: false });
      if (o.cajado) {
        const S = sh(1), Hd: P2 = [dcx + 1.2 * Ta + 14 * u, chin + 0.62 * HH];
        arms.push({ pts: [S, [S[0] + 16 * u, S[1] + 0.32 * HH], Hd], front: true });
        cajado = [[Hd[0] + 2 * u, sole - 4 * u], [Hd[0] + 8 * u, Hd[1] - 1.05 * HH]];
      } else arms.push({ pts: hang(1), front: false });
  }
  const sleeve = o.manto ?? o.robe;
  const drawArm = (a: Arm) => {
    // manga larga até o cotovelo, antebraço de palito
    p.stroke(curve(a.pts[0], a.pts[1], a.pts[2]), 5.2 * u, mix(pele, INK, 0.55));
    const e = a.pts[1], s0 = a.pts[0];
    p.line([s0, [s0[0] + (e[0] - s0[0]) * 0.85, s0[1] + (e[1] - s0[1]) * 0.85]], sleeve, 13 * u, false);
    p.stroke([s0, [s0[0] + (e[0] - s0[0]) * 0.85, s0[1] + (e[1] - s0[1]) * 0.85]], 2.2 * u, INK);
    p.dot(a.pts[2][0], a.pts[2][1], 5.5 * u);
  };
  if (cajado && pose !== "cava") p.band(cajado, "#7a5230", 6 * u, 1.8 * u, "round");
  for (const a of arms) if (!a.front) drawArm(a);
  // túnica
  p.gradFill(dp, o.robe, mul(o.robe, SH_CLOTH), light);
  p.clip(dp, () => {
    if (o.manto) {
      // manto: duas abas da frente, abertas no meio, mostrando a túnica/forro
      const off = 16 * u;
      for (const s of [-1, 1]) {
        const flap: P2[] = [[dcx + s * off, top - 20], [dcx + s * D.a * 1.2, top - 20], [dcx + s * D.a * 1.2, hem + 20], [dcx + s * (off + 10 * u), hem + 20]];
        p.gradFill(flap, o.manto!, mul(o.manto!, SH_CLOTH), light);
        p.stroke([[dcx + s * off, top], [dcx + s * (off + 10 * u), hem + 10]], 2.6 * u, INK);
      }
      if (o.forro) for (const s of [-1, 1]) p.stroke([[dcx + s * (off + 4 * u), top + 30 * u], [dcx + s * (off + 13 * u), hem]], 5 * u, o.forro);
    }
    if (o.pelo) {
      // tufos de pelo: pequenos traços curvos em tom escuro
      for (let i = 0; i < 46; i++) {
        const x = dcx + (rnd(seed, 40 + i) - 0.5) * 2 * D.a, y = top + 30 * u + rnd(seed, 90 + i) * (hem - top - 30 * u);
        p.stroke([[x - 5 * u, y], [x, y + 4 * u], [x + 5 * u, y]], 2.2 * u, mul(o.manto ?? o.robe, [0.72, 0.68, 0.64]));
      }
    }
    if (o.cinto) p.band([[dcx - D.a * 1.3, torsoBot - 0.12 * HH], [dcx + D.a * 1.3, torsoBot - 0.12 * HH]], o.cinto, 0.09 * HH, 1.6 * u);
    // dobras verticais da túnica
    for (const s of [-0.45, 0.4]) p.stroke([[dcx + s * D.a, hem - 0.55 * (hem - top)], [dcx + s * D.a * 1.15, hem - 6 * u]], 1.8 * u, mul(o.robe, [0.7, 0.68, 0.72]));
  });
  p.inkRing(dp, ow, thick);
  for (const a of arms) if (a.front) drawArm(a);
  if (cajado && pose === "cava") p.band(cajado, "#7a5230", 5 * u, 1.6 * u, "round");
  if (jar) jarro(p, jar.x, jar.y, 26 * u, jar.a, 2.4 * u);
  // ---- cabeça ----
  const ht = pose === "olhaCima" || pose === "ora" ? -6 * (facing || 1) : pose === "zomba" ? 5 * s1 : 0;
  p.rot = lean || ht ? [rad(lean + ht), 300, chin] : null;
  cabeca(p, o, H, hc, W, HH, u, seed, light, facing, expr, look, blink, ow, thick, pele, opts.boca);
  p.rot = null;
};

// ---------------- cabeça (compartilhada pela figura antiga e pela v2) ----------------
type CabV2 = { jovem?: boolean; elmo?: string; penas?: string; crista?: string; faixa?: string; grande?: string; big?: boolean; s1: number };
const cabeca = (p: Pen, o: Roupa, H: Blob, hc: number, W: number, HH: number, u: number, seed: number, light: number, facing: number,
  expr: Expr, look: number, blink: number, ow: number, thick: number, pele: string, boca?: number, v2?: CabV2) => {
  const capacete = !!(v2?.elmo || v2?.grande);
  if (o.cabelo?.longo && !capacete) { // cabelo longo atrás dos ombros
    const hb = blobPts(300, hc + 0.18 * HH, { ...H, a: H.a * 1.12, b: H.b * 1.22, asym: 0, egg: 0.25, seed: seed + 5, rot: 0 });
    p.shadedFill(hb, o.cabelo.cor, mul(o.cabelo.cor, SH_FELT), light, H.a);
    p.inkRing(hb, ow * 0.85, thick);
  }
  if (o.chapeu === "veu" || o.chapeu === "turbante") { // véu cai atrás da cabeça até os ombros
    const vb = blobPts(300 - 3 * u * facing, hc + 0.12 * HH, { ...H, a: H.a * 1.2, b: H.b * 1.22, asym: 0, egg: 0.3, seed: seed + 3, rot: 0 });
    p.shadedFill(vb, o.chapeuCor ?? "#e6d6b5", mul(o.chapeuCor ?? "#e6d6b5", SH_CLOTH), light, H.a * 1.2);
    p.inkRing(vb, ow * 0.85, thick);
  }
  if (o.cabelo && !o.chapeu && !capacete && v2?.jovem) { // volume de cachos atrás da cabeça
    const col = o.cabelo.cor, vp: P2[] = [];
    for (let i = 0; i <= 60; i++) {
      const t = Math.PI * (0.9 + 1.2 * (i / 60)), b = 5.5 * u * Math.abs(Math.sin(t * 7 + 0.5));
      vp.push([300 + (H.a * 1.08 + b) * Math.cos(t), hc - 0.03 * HH + (H.b * 1.06 + b) * Math.sin(t)]);
    }
    p.shadedFill(vp, col, mul(col, [0.72, 0.6, 0.55]), light, H.a, 0.35);
    p.inkRing(vp, ow * 0.8, thick);
  }
  const hp = blobPts(300, hc, H);
  p.shadedFill(hp, pele, mul(pele, SH_SKIN), light, H.a);
  if (o.cabelo && !o.chapeu && !capacete && !v2?.jovem) { // cabelo no alto da cabeça
    const cut = hc - H.b + 0.3 * HH;
    const arc = hp.filter(([, y]) => y < cut).map(([x, y]) => [300 + (x - 300) * 1.03, hc + (y - hc) * 1.03] as P2);
    if (arc.length > 3) { arc.sort((a, b) => Math.atan2(a[1] - hc, a[0] - 300) - Math.atan2(b[1] - hc, b[0] - 300)); p.shadedFill(arc, o.cabelo.cor, mul(o.cabelo.cor, SH_FELT), light, H.a, 0.35); }
  }
  p.inkRing(hp, ow, thick);
  if (o.cabelo && !o.chapeu && !capacete && v2?.jovem) cabeloJovem(p, hp, hc, H, u, o.cabelo.cor, light, ow, thick, facing);
  // barba: forma que cobre o queixo e desce sobre o peito
  if (o.barba) {
    const L = o.barba.tam === "longa" ? 0.95 : o.barba.tam === "media" ? 0.55 : 0.28, fx = 6 * u * facing, bw = v2?.big ? 1.04 : 0.9;
    const bt = hc + 0.13 * HH;
    const bp: P2[] = [];
    for (let i = 0; i <= 30; i++) { // borda de cima acompanha a bochecha
      const a = Math.PI * (i / 30);
      bp.push([300 + fx + Math.cos(a) * H.a * bw, bt + Math.sin(a) * H.b * 0.75 + (Math.sin(a) > 0.6 ? Math.sin(a) * L * HH * 0.7 : 0)]);
    }
    for (let i = 0; i <= 12; i++) { const t = i / 12; bp.push([300 + fx + (-H.a * bw + t * 2 * H.a * bw), bt - 0.02 * HH + 6 * u * Math.sin(t * Math.PI)]); }
    p.shadedFill(bp, o.barba.cor, mul(o.barba.cor, [0.82, 0.8, 0.84]), light, H.a);
    if (o.barba.tam !== "curta") for (let i = 0; i < 5; i++) { const x = 300 + fx + (i - 2) * 16 * u; p.stroke([[x, bt + 0.3 * HH], [x + 2 * u, bt + (0.4 + L * 0.5) * HH]], 1.8 * u, mul(o.barba.cor, [0.7, 0.68, 0.72])); }
    p.inkRing(bp, ow * 0.8, thick);
    if (boca === undefined) p.ell(300 + 8 * u * facing, hc + 20 * u, 15 * u, 8 * u, pele, 0); // boca aparece na barba
    else { const b = clamp(boca, 0, 1); p.ell(300 + 8 * u * facing, hc + (20 + 5 * b) * u, (15 + 7 * b) * u, (8 + 9 * b) * u, pele, 0); }
  }
  // chapéu
  if (o.chapeu === "cone") {
    const yb = hc - H.b + 0.24 * HH, wb = 0.5 * W, ht2 = 1.25 * HH, col = o.chapeuCor ?? "#7E2A22";
    const cone: P2[] = [[300 - wb, yb + 4 * u], [300 - wb * 0.18, yb - ht2], [300 + wb * 0.22, yb - ht2 - 4 * u], [300 + wb, yb + 4 * u]];
    p.shadedFill(cone, col, mul(col, SH_FELT), light, wb, 0.4);
    p.clip(cone, () => p.band([[300 - wb - 10, yb - 0.12 * HH], [300 + wb + 10, yb - 0.12 * HH]], o.faixa ?? "#E9B949", 0.1 * HH, 1.4 * u));
    p.poly(cone, null, ow * 0.85);
    p.ell(300, yb + 3 * u, wb * 1.06, 0.05 * HH, mul(col, [0.8, 0.8, 0.85]), ow * 0.8);
  } else if (o.chapeu === "coroa") {
    const yb = hc - H.b + 0.2 * HH - (v2?.elmo ? 0.08 * HH : 0), wb = 0.36 * W, hh = 0.32 * HH, col = "#E9B949";
    const cr: P2[] = [[300 - wb, yb]];
    for (let i = 0; i <= 8; i++) cr.push([300 - wb + (i * 2 * wb) / 8, yb - (i % 2 ? hh * 0.55 : hh)]);
    cr.push([300 + wb, yb]);
    p.shadedFill(cr, col, "#b88a2a", light, wb, 0.4);
    p.poly(cr, null, ow * 0.8);
    for (const x of [-0.5, 0, 0.5]) p.dot(300 + x * wb, yb - 0.25 * hh, 3.5 * u, x ? "#c0353a" : "#3f6fb5");
  } else if (o.chapeu === "veu" || o.chapeu === "turbante") {
    const col = o.chapeuCor ?? "#e6d6b5";
    const vc = hc - H.b + 0.08 * HH, band: P2[] = [];
    for (let i = 0; i <= 24; i++) { const a = Math.PI * (1 + i / 24); band.push([300 + Math.cos(a) * H.a * 1.08, vc + 0.28 * HH + Math.sin(a) * H.b * 0.75]); }
    for (let i = 24; i >= 0; i--) { const a = Math.PI * (1 + i / 24); band.push([300 + Math.cos(a) * H.a * 1.02, vc + 0.34 * HH + Math.sin(a) * H.b * 0.42]); }
    p.shadedFill(band, col, mul(col, SH_CLOTH), light, H.a);
    p.poly(band, null, ow * 0.8);
    if (o.faixa) p.arc(300, vc + 0.34 * HH, H.a * 1.0, H.b * 0.42, 195, 345, 3 * u, o.faixa);
  }
  if (v2?.big) p.clip(hp, () => { // testa pesada: sombra do elmo sobre os olhos
    const g = p.g; g.save(); g.globalAlpha = 0.55;
    p.ell(300 + 7 * u * facing, hc - 9 * u, 44 * u, 14 * u, mul(pele, [0.62, 0.5, 0.52]), 0);
    g.restore();
  });
  if (v2?.elmo) elmoBronze(p, hp, hc, H, HH, u, v2.elmo, light, ow, thick, !!v2.big, !!(v2.penas || v2.crista));
  if (v2?.elmo && v2.crista) cristaCrina(p, hc, H, HH, u, v2.crista, v2.elmo, facing, !!v2.big, light, ow);
  if (v2?.penas) coroaPenas(p, hc, H, HH, u, v2.penas, v2.faixa, !!v2.elmo, light, ow);
  const brim = o.chapeu === "veu" || o.chapeu === "turbante" || o.chapeu === "cone" || !!v2?.elmo || !!v2?.penas;
  if (v2?.jovem) { // corado (1 Sm 16:12 "ruivo") e sardas
    const fx = 300 + 7 * u * facing, g = p.g;
    g.save(); g.globalAlpha = 0.32;
    for (const sd of [-1, 1]) p.ell(fx + sd * 25 * u, hc + 11 * u, 10 * u, 5.5 * u, "#ec5a40", 0);
    g.restore();
    for (const sd of [-1, 1]) for (const [dx, dy] of [[19, 6], [24, 9.5], [29, 6.5], [33, 10]]) p.dot(fx + sd * dx * u, hc + dy * u, 1.1 * u, "#b8583a");
  }
  if (v2?.grande && o.cabelo) for (const sd of [-1, 1]) for (const [dx, dy, r] of [[0.92, 0.2, 9], [1.04, 0.13, 8], [0.8, 0.27, 7]]) // cachos escapando do elmo
    p.ell(300 + sd * dx * H.a, hc + dy * HH, r * u, r * u * 0.9, o.cabelo.cor, 2 * u);
  faceFront(p, 300, hc, W, expr, facing, look, blink, brim, pele, undefined, false, boca, v2?.big ? 1.7 : v2?.jovem ? 1.15 : 1, v2?.big ? 1.35 : 1);
  if (v2?.grande) elmoGrande(p, hc, H, HH, u, v2.grande, light, ow, thick, v2.s1);
};

// ---------------- peças do ep. 3 ----------------
const BRONZE = "#c8913f", FERRO = "#9aa3a8";
const SH_BRONZE: C3 = [0.62, 0.52, 0.46];
const bronzeLuz = (c: string) => mix(c, "#fff4d0", 0.45);

/** cabelo de rapaz: calota com franja de cachos e tufos sobre as orelhas */
const cabeloJovem = (p: Pen, hp: P2[], hc: number, H: Blob, u: number, col: string, light: number, ow: number, thick: number, facing: number) => {
  const cut = hc - 33 * u;
  const arc = hp.filter(([, y]) => y < cut).map(([x, y]) => [300 + (x - 300) * 1.07, hc + (y - hc) * 1.07 - 2 * u] as P2);
  if (arc.length < 4) return;
  arc.sort((a, b) => Math.atan2(a[1] - hc, a[0] - 300) - Math.atan2(b[1] - hc, b[0] - 300));
  const xl = arc[0][0], xr = arc[arc.length - 1][0], yl = arc[0][1], yr = arc[arc.length - 1][1];
  const pts: P2[] = [[xl - 2 * u, yl + 16 * u], ...arc, [xr + 2 * u, yr + 16 * u]];
  // franja: cachos pendurados (da direita para a esquerda), varrida para o lado em que olha
  const N = 5;
  for (let j = 0; j <= N * 16; j++) {
    const t = j / (N * 16), x = xr - (xr - xl) * t, b = Math.pow(Math.abs(Math.sin(Math.PI * N * t)), 0.6);
    const sw = 1 - 0.6 * Math.abs(t - (facing > 0 ? 0.3 : facing < 0 ? 0.7 : 0.5));
    pts.push([x, cut + 2 * u + (3 + 4 * sw) * u * b + (t < 0.08 || t > 0.92 ? 12 * u : 0)]);
  }
  p.shadedFill(pts, col, mul(col, [0.72, 0.6, 0.55]), light, H.a, 0.35);
  p.clip(pts, () => p.arc(300 - 0.1 * H.a, hc - 0.55 * H.b, 0.6 * H.a, 0.3 * H.b, 200, 300, 5 * u, mix(col, "#ffd0a0", 0.4)));
  p.inkRing(pts, ow * 0.8, thick);
  const dk = mul(col, [0.68, 0.55, 0.5]);
  for (const [dx, dy] of [[-0.5, -0.66], [0.1, -0.84], [0.55, -0.6]] as P2[]) p.arc(300 + dx * H.a, hc + dy * H.b, 6 * u, 4.5 * u, 150, 330, 2 * u, dk);
};

/** capacete de bronze: domo acima das sobrancelhas, aba rebitada e protetores de face */
const elmoBronze = (p: Pen, hp: P2[], hc: number, H: Blob, HH: number, u: number, col: string, light: number, ow: number, thick: number, big: boolean, comPenas: boolean) => {
  const rim = hc - 23 * u, sc = 1.09;
  const dk = mul(col, SH_BRONZE);
  for (const s of [-1, 1]) { // protetores de face
    const g: P2[] = [[300 + s * 0.74 * H.a, rim], [300 + s * 1.1 * H.a, rim], [300 + s * 1.08 * H.a, hc + 8 * u], [300 + s * 0.97 * H.a, hc + 19 * u], [300 + s * 0.8 * H.a, hc + 15 * u]];
    p.gradFill(g, col, dk, light); p.poly(g, null, ow * 0.7);
  }
  const arc = hp.filter(([, y]) => y < rim).map(([x, y]) => [300 + (x - 300) * sc, hc + (y - hc) * sc] as P2);
  arc.sort((a, b) => Math.atan2(a[1] - hc, a[0] - 300) - Math.atan2(b[1] - hc, b[0] - 300));
  const dome: P2[] = [[arc[0][0], rim + 2 * u], ...arc, [arc[arc.length - 1][0], rim + 2 * u]];
  p.shadedFill(dome, col, dk, light, H.a, 0.35);
  p.clip(dome, () => { // reflexo e nervura central
    p.arc(300, hc - 0.05 * HH, 0.75 * H.a, 0.8 * H.b, 205, 255, 6 * u, bronzeLuz(col));
    if (!comPenas) p.stroke([[300, rim - 4 * u], [300, hc - H.b * 1.2]], 3 * u, dk);
  });
  p.inkRing(dome, ow * 0.85, thick);
  const band: P2[] = [[arc[0][0] - 2 * u, rim + 2 * u], [300, rim + 6 * u], [arc[arc.length - 1][0] + 2 * u, rim + 2 * u]];
  p.band(curve(band[0], band[1], band[2]), dk, 7 * u, 1.8 * u, "round");
  for (let i = -3; i <= 3; i++) p.dot(300 + i * 0.27 * H.a, rim + 4.6 * u - Math.abs(i) * 0.25 * u, 1.6 * u, bronzeLuz(col));
  if (big && !comPenas) p.ell(300, hc - H.b * sc - 2 * u, 7 * u, 5 * u, col, ow * 0.6);
};

/** crista baixa de crina de cavalo correndo de frente para trás no alto do elmo (vista 3/4): base de bronze e cerdas */
const cristaCrina = (p: Pen, hc: number, H: Blob, HH: number, u: number, col: string, bronze: string, facing: number, big: boolean, light: number, ow: number) => {
  const R = H.a * 1.09, Rb = H.b * 1.09, span = big ? 0.68 : 0.6, h = (big ? 0.21 : 0.14) * HH, fx = facing * 5 * u, N = 22;
  const base: P2[] = [], topE: P2[] = [];
  for (let i = 0; i <= N; i++) {
    const t = -1 + (2 * i) / N, x = 300 + fx + t * span * R;
    const y = hc - Rb * Math.sqrt(Math.max(0, 1 - (t * span) ** 2)) + 5 * u;
    base.push([x, y]);
    const hh = h * (1 - 0.3 * t * t) * (1 + 0.06 * Math.sin(i * 2.7));
    topE.push([x + t * 4 * u, y - hh - (i % 2 ? 0 : 3.5 * u)]);
  }
  const pts: P2[] = [...base, ...topE.reverse()];
  p.shadedFill(pts, col, mul(col, [0.68, 0.6, 0.62]), light, span * R, 0.4);
  const dk = mul(col, [0.62, 0.52, 0.55]), lt = mix(col, "#ffb08a", 0.35);
  p.clip(pts, () => {
    for (let i = 1; i < N; i += 1) { const [x, y] = base[i]; p.stroke([[x, y], [x + (i / N - 0.5) * 6 * u, y - h * 0.95]], 1.6 * u, i % 3 ? dk : lt); }
  });
  p.poly(pts, null, ow * 0.7);
  p.band(base.slice(1, N), mul(bronze, SH_BRONZE), 5 * u, 1.6 * u, "round");
};

/** coroa de penas filisteia: faixa na testa com penas em leque; com elmo vira penacho no alto do domo */
const coroaPenas = (p: Pen, hc: number, H: Blob, HH: number, u: number, col: string, faixa: string | undefined, elmo: boolean, light: number, ow: number) => {
  const n = elmo ? 9 : 11, baseY = elmo ? hc - H.b * 1.02 + 0.06 * HH : hc - 25 * u;
  const span = elmo ? 0.5 * H.a : 0.95 * H.a, len = elmo ? 0.5 * HH : 0.56 * HH;
  const order = Array.from({ length: n }, (_, i) => i).sort((a, b) => Math.abs(b - (n - 1) / 2) - Math.abs(a - (n - 1) / 2));
  const sp = mul(col, [0.78, 0.74, 0.72]);
  for (const i of order) {
    const t = (i / (n - 1)) * 2 - 1, ang = t * (elmo ? 38 : 16), L = len * (1 - 0.18 * t * t);
    const x0 = 300 + t * span, dx = Math.sin(rad(ang)), dy = -Math.cos(rad(ang));
    const cx = x0 + dx * L * 0.5, cy = baseY + dy * L * 0.5;
    p.ell(cx, cy, 6.5 * u, L * 0.5, i % 2 ? col : mix(col, "#ffffff", 0.25), 2.4 * u, 0, 360, ang);
    p.stroke([[x0 + dx * L * 0.15, baseY + dy * L * 0.15], [x0 + dx * L * 0.85, baseY + dy * L * 0.85]], 1.6 * u, sp);
  }
  const bc = faixa ?? (elmo ? "#a8742e" : "#3f6fb5");
  if (elmo) { p.ell(300, baseY + 2 * u, span + 8 * u, 7 * u, bc, ow * 0.6); return; }
  const band = curve([300 - 1.0 * H.a, baseY + 4 * u], [300, baseY + 8 * u], [300 + 1.0 * H.a, baseY + 4 * u]);
  p.band(band, bc, 12 * u, 2 * u, "round");
  for (let i = -4; i <= 4; i++) p.ell(300 + i * 0.2 * H.a, baseY + 7 * u - Math.abs(i) * 0.35 * u, 2.2 * u, 2.2 * u, mix(bc, "#ffffff", 0.6), 0);
  void light;
};

/** elmo de Saul grande demais na cabeça de Davi: escorrega por cima dos olhos */
const elmoGrande = (p: Pen, hc: number, H: Blob, HH: number, u: number, col: string, light: number, ow: number, thick: number, s1: number) => {
  const cx = 300 + 4 * u * s1, cy = hc + 0.1 * HH, rx = 1.36 * H.a, ry = 1.3 * H.b, rot = -10 * s1;
  const dk = mul(col, SH_BRONZE);
  const dome = ellPts(cx, cy, rx, ry, 180, 360, rot);
  p.shadedFill(dome, col, dk, light, rx, 0.35);
  p.clip(dome, () => {
    p.arc(cx - 0.1 * rx, cy - 0.15 * ry, 0.75 * rx, 0.75 * ry, 205, 255, 7 * u, bronzeLuz(col));
    p.stroke(rotPts([[cx, cy], [cx, cy - ry * 1.1]], rad(rot), cx, cy), 4 * u, dk);
  });
  p.inkRing(dome, ow, thick);
  const band = rotPts([[cx - rx * 1.04, cy], [cx + rx * 1.04, cy]], rad(rot), cx, cy);
  p.band(band, dk, 10 * u, 2 * u, "round");
  for (let i = -4; i <= 4; i++) { const [x, y] = rotPts([[cx + i * 0.22 * rx, cy]], rad(rot), cx, cy)[0]; p.dot(x, y, 1.8 * u, bronzeLuz(col)); }
  const [tx, ty] = rotPts([[cx, cy - ry]], rad(rot), cx, cy)[0];
  p.ell(tx, ty - 4 * u, 8 * u, 6 * u, col, ow * 0.6);
};

/** escamas de bronze: fileiras de cima sobrepõem as de baixo (como na couraça de escamas, 17:5). Cada escama é uma placa
 *  em "U" com borda escura, sombreada pela luz e com reflexo; use dentro de um clip */
const escamas = (p: Pen, x0: number, x1: number, y0: number, y1: number, u: number, col: string, big = false, light = DEF_LIGHT, c: P2 = [(x0 + x1) / 2, (y0 + y1) / 2], R = (x1 - x0) / 2) => {
  const dx = (big ? 11 : 11) * u, dy = (big ? 7.5 : 8) * u, dk = mul(col, SH_BRONZE), lt = bronzeLuz(col), edge = mul(col, [0.5, 0.4, 0.34]);
  const lx = Math.cos(light), ly = Math.sin(light);
  const rows: number[] = []; for (let y = y0; y < y1 + dy; y += dy) rows.push(y);
  for (let r = rows.length - 1; r >= 0; r--) {
    const y = rows[r];
    for (let x = x0 - (r % 2) * dx * 0.5; x < x1 + dx; x += dx) {
      const d = clamp(((x - c[0]) * lx + (y - c[1]) * ly) / (R || 1), -1, 1);
      const fill = mix(col, dk, clamp(0.45 - 0.65 * d, 0, 1));
      const sc: P2[] = [[x - dx * 0.5, y - dy * 0.4]];
      for (let i = 0; i <= 8; i++) { const a = Math.PI * (i / 8); sc.push([x - Math.cos(a) * dx * 0.5, y + Math.sin(a) * dy * 1.15]); }
      sc.push([x + dx * 0.5, y - dy * 0.4]);
      p.poly(sc, fill, 0);
      p.arc(x, y, dx * 0.5, dy * 1.15, 10, 170, (big ? 1.6 : 1.4) * u, edge);
      if (d > -0.2) p.arc(x - dx * 0.08, y + dy * 0.25, dx * 0.24, dy * 0.42, 195, 265, 1.3 * u, lt);
    }
  }
};

/** lança: haste de madeira, anel de bronze e ponta de ferro em folha. a = pé da haste, b = ponta */
const lancaDraw = (p: Pen, a: P2, b: P2, w: number, u: number) => {
  const dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy), ux = dx / L, uy = dy / L, nx = -uy, ny = ux;
  const hl = Math.max(26 * u, w * 5.2), hw = Math.max(9 * u, w * 1.25);
  const hb: P2 = [b[0] - ux * hl, b[1] - uy * hl];
  p.band([a, hb], "#8a5a32", w, Math.max(1.6 * u, w * 0.18), "round");
  p.stroke([[a[0] + nx * w * 0.2, a[1] + ny * w * 0.2], [hb[0] + nx * w * 0.2, hb[1] + ny * w * 0.2]], w * 0.25, "#a8784a");
  const head: P2[] = [];
  for (let i = 0; i <= 12; i++) { const t = i / 12; head.push([hb[0] + ux * hl * t + nx * hw * Math.sin(Math.PI * Math.pow(t, 0.7)) * (1 - t * 0.15), hb[1] + uy * hl * t + ny * hw * Math.sin(Math.PI * Math.pow(t, 0.7)) * (1 - t * 0.15)]); }
  for (let i = 12; i >= 0; i--) { const t = i / 12; head.push([hb[0] + ux * hl * t - nx * hw * Math.sin(Math.PI * Math.pow(t, 0.7)) * (1 - t * 0.15), hb[1] + uy * hl * t - ny * hw * Math.sin(Math.PI * Math.pow(t, 0.7)) * (1 - t * 0.15)]); }
  p.poly(head, FERRO, Math.max(2.2 * u, w * 0.3));
  p.stroke([[hb[0] + ux * hl * 0.1, hb[1] + uy * hl * 0.1], [hb[0] + ux * hl * 0.85, hb[1] + uy * hl * 0.85]], Math.max(1.4 * u, w * 0.15), "#6e767b");
  p.band([[hb[0] - ux * w * 0.6, hb[1] - uy * w * 0.6], [hb[0] + ux * w * 0.5, hb[1] + uy * w * 0.5]], BRONZE, w * 1.45, Math.max(1.4 * u, w * 0.15));
  // pé de bronze
  p.band([[a[0] - ux * w * 0.1, a[1] - uy * w * 0.1], [a[0] + ux * w * 1.2, a[1] + uy * w * 1.2]], BRONZE, w * 1.2, Math.max(1.4 * u, w * 0.15));
};

/** escudo redondo: couro/madeira, aro e umbo de bronze */
const escudoRedondo = (p: Pen, cx: number, cy: number, r: number, col: string, u: number, light: number, ow: number) => {
  const pts = ellPts(cx, cy, r, r * 1.02);
  p.gradFill(pts, col, mul(col, SH_CLOTH), light);
  p.ell(cx, cy, r * 0.72, r * 0.73, null, 2 * u);
  for (let i = 0; i < 8; i++) { const a = (i / 8) * Math.PI * 2 + 0.3; p.dot(cx + Math.cos(a) * r * 0.86, cy + Math.sin(a) * r * 0.86, 2 * u, bronzeLuz(BRONZE)); }
  p.ell(cx, cy, r * 0.26, r * 0.26, BRONZE, 2.4 * u);
  p.dot(cx - r * 0.07, cy - r * 0.08, r * 0.07, bronzeLuz(BRONZE));
  p.ell(cx, cy, r, r * 1.02, null, ow * 0.9);
  p.ell(cx, cy, r * 0.95, r * 0.97, null, 2.6 * u, 0, 360);
  p.arc(cx, cy, r * 0.97, r * 0.99, 0, 360, 4 * u, BRONZE);
  p.ell(cx, cy, r, r * 1.02, null, ow * 0.9);
};

/** escudo alto (de corpo inteiro), de vime com aro de bronze */
const escudoAlto = (p: Pen, cx: number, y0: number, y1: number, w: number, col: string, u: number, light: number, ow: number, thick: number) => {
  const B: Blob = { a: w / 2, b: (y1 - y0) / 2, nTop: 2.6, nBot: 3.4, egg: 0.06, asym: 0, rot: 0, noise: 0.004, seed: 3 };
  const pts = blobPts(cx, (y0 + y1) / 2, B);
  p.gradFill(pts, col, mul(col, SH_CLOTH), light);
  p.clip(pts, () => {
    for (let x = cx - w / 2 + 12 * u; x < cx + w / 2; x += 14 * u) p.stroke([[x, y0], [x, y1]], 2 * u, mul(col, [0.72, 0.66, 0.6]));
    for (let y = y0 + 20 * u; y < y1; y += 22 * u) p.stroke([[cx - w, y], [cx + w, y]], 1.4 * u, mul(col, [0.8, 0.75, 0.7]));
    p.band([[cx - w, (y0 + y1) / 2], [cx + w, (y0 + y1) / 2]], BRONZE, 9 * u, 1.8 * u);
  });
  p.ell(cx, (y0 + y1) / 2, 15 * u, 15 * u, BRONZE, 2.6 * u);
  p.dot(cx - 4 * u, (y0 + y1) / 2 - 4 * u, 3.5 * u, bronzeLuz(BRONZE));
  p.inkRing(pts, ow, thick);
};

/** cordão da funda (dois fios) da mão até a bolsinha, com pedra opcional */
const fundaCordao = (p: Pen, h: P2, b: P2, u: number, pedra = true, solto = false) => {
  const dx = b[0] - h[0], dy = b[1] - h[1], L = Math.hypot(dx, dy) || 1, nx = -dy / L, ny = dx / L, w = 4.5 * u;
  const mid: P2 = [(h[0] + b[0]) / 2 + nx * L * 0.06, (h[1] + b[1]) / 2 + ny * L * 0.06];
  p.stroke(curve(h, mid, [b[0] + nx * w, b[1] + ny * w]), 1.9 * u, "#5a3a22");
  if (!solto) p.stroke(curve(h, mid, [b[0] - nx * w, b[1] - ny * w]), 1.9 * u, "#5a3a22");
  else p.stroke(curve([b[0] - nx * w, b[1] - ny * w], [b[0] - dx * 0.3 - nx * L * 0.25, b[1] - dy * 0.3 - ny * L * 0.25], [b[0] - dx * 0.55 + nx * L * 0.1, b[1] - dy * 0.55 + ny * L * 0.1]), 1.9 * u, "#5a3a22");
  const ang = (Math.atan2(dy, dx) * 180) / Math.PI;
  p.ell(b[0], b[1], 4.2 * u, 7 * u, "#8a5a32", 1.8 * u, 0, 360, ang);
  if (pedra) p.ell(b[0] + (dx / L) * 1.5 * u, b[1] + (dy / L) * 1.5 * u, 3 * u, 3.4 * u, "#b8b2a6", 1.4 * u);
};

/** pedrinha lisa no chão/na mão (pegaPedra) */
const seixo = (p: Pen, x: number, y: number, r: number, u: number) => { p.ell(x, y, r * 1.3, r, "#b8b2a6", 1.8 * u); p.arc(x - r * 0.3, y - r * 0.3, r * 0.5, r * 0.35, 200, 280, 1.4 * u, "#e8e4da"); };

/** membro musculoso afilado (gigante): largura w0 -> w1 ao longo do caminho, com volume (bíceps/panturrilha) em `at`,
 *  pontas arredondadas, contorno de tinta e faixa de sombra do lado oposto à luz */
const membro = (p: Pen, path: P2[], w0: number, w1: number, at: number, bulge: number, col: string, rim: number, light: number) => {
  const n = path.length, Lf: P2[] = [], Rt: P2[] = [], ws: number[] = [];
  for (let i = 0; i < n; i++) {
    const t = i / (n - 1), a = path[Math.max(0, i - 1)], b = path[Math.min(n - 1, i + 1)];
    let dx = b[0] - a[0], dy = b[1] - a[1]; const l = Math.hypot(dx, dy) || 1; dx /= l; dy /= l;
    const w = 0.5 * (w0 + (w1 - w0) * t) + 0.5 * bulge * Math.exp(-(((t - at) / 0.2) ** 2));
    ws.push(w); Lf.push([path[i][0] - dy * w, path[i][1] + dx * w]); Rt.push([path[i][0] + dy * w, path[i][1] - dx * w]);
  }
  const cap = (c: P2, from: P2, w: number, out: P2[]) => { const a0 = Math.atan2(from[1] - c[1], from[0] - c[0]); for (let j = 1; j < 8; j++) { const a = a0 + (Math.PI * j) / 8; out.push([c[0] + Math.cos(a) * w, c[1] + Math.sin(a) * w]); } };
  const pts: P2[] = [...Lf]; cap(path[n - 1], Lf[n - 1], ws[n - 1], pts); pts.push(...Rt.slice().reverse()); cap(path[0], Rt[0], ws[0], pts);
  p.poly(pts, col, 0);
  p.clip(pts, () => { const dx = -Math.cos(light), dy = -Math.sin(light); p.stroke(path.map(([x, y], i) => [x + dx * ws[i] * 0.85, y + dy * ws[i] * 0.85] as P2), Math.max(...ws) * 0.7, mul(col, SH_SKIN)); });
  p.poly(pts, null, rim * 2);
};

/** IK de 2 ossos: cotovelo/joelho para o lado `dir`; devolve [junta, ponta (aproximada se fora de alcance)] */
const ik = (a: P2, b: P2, l1: number, l2: number, dir: P2): [P2, P2] => {
  let dx = b[0] - a[0], dy = b[1] - a[1], d = Math.hypot(dx, dy) || 1e-6;
  const mx = (l1 + l2) * 0.9995;
  if (d > mx) { b = [a[0] + (dx / d) * mx, a[1] + (dy / d) * mx]; dx = b[0] - a[0]; dy = b[1] - a[1]; d = mx; }
  const x = (l1 * l1 - l2 * l2 + d * d) / (2 * d), h = Math.sqrt(Math.max(0, l1 * l1 - x * x));
  const ux = dx / d, uy = dy / d; let nx = -uy, ny = ux;
  if (nx * dir[0] + ny * dir[1] < 0) { nx = -nx; ny = -ny; }
  return [[a[0] + ux * x + nx * h, a[1] + uy * x + ny * h], b];
};

const NOVAS = new Set<Pose>(["corre", "funda", "arremessa", "ri", "ruge", "cai", "pegaPedra", "cansado"]);
const usaV2 = (o: Roupa, pose: Pose) => NOVAS.has(pose) || o.porte === "gigante" || !!(o.jovem || o.curta || o.saiote || o.elmo || o.penas || o.crista
  || o.couraca || o.caneleiras || o.lanca || o.escudo || o.espada || o.funda || o.bolsa || o.armaduraGrande);
const EXPR_POSE: Partial<Record<Pose, Expr>> = { ri: "laugh", ruge: "furia", cai: "dazed", cansado: "pained", funda: "determinado", arremessa: "determinado", corre: "determinado" };
const JOVEM = { a: 104, torso: 1.0, legs: 1.52, tw: 0.6 };

/** figura v2 (ep. 3+): pernas com joelho (IK), lean de corpo inteiro, armaduras, armas e as poses novas.
 *  Mesmo estilo e mesmo espaço 600 x 1000 da figura antiga. */
const figuraV2 = (p: Pen, o: Roupa, opts: FigOpts) => {
  const { pose = "pe", facing = 0, seed = 1, light = DEF_LIGHT, blink = 0, k = 0, look = 0, boca } = opts;
  const expr: Expr = opts.expr ?? EXPR_POSE[pose] ?? "neutral";
  const big = o.porte === "gigante", young = !!o.jovem && !big;
  const Bd = young && !o.porte ? JOVEM : PORTE[o.porte ?? "adulto"], pele = o.pele ?? SKIN;
  const H0 = headBlob(seed, Bd.a, facing);
  const H: Blob = big ? { ...H0, nBot: 3.0, egg: -0.02, rot: H0.rot * 0.3 } : H0;
  const W = 2 * H.a, HH = 2 * H.b, u = W / 100, sole = 975, s1 = facing || 1;
  const thick = thickAngle(light), ow = 5 * u;
  const kneel = pose === "ora" || pose === "ajoelha";
  const e = clamp(k, 0, 1), sm = e * e * (3 - 2 * e), ph = 2 * Math.PI * k;
  const legLen = Bd.legs * HH;
  // ---- rig: queda do quadril, inclinação do corpo (graus, + = para a frente), inclinação extra da cabeça ----
  let drop = 0, lean = 0, ht = 0;
  switch (pose) {
    case "corre": drop = 0.07 * HH + 0.045 * HH * Math.cos(2 * ph); lean = 20; ht = -12; break;
    case "funda": drop = 0.1 * HH; lean = -9 + 3 * Math.sin(ph); ht = -4; break;
    case "arremessa": drop = (0.12 + 0.2 * sm) * HH; lean = -16 + 38 * sm; ht = -6 - 8 * sm; break;
    case "ri": { const b = Math.abs(Math.sin(2 * ph)); drop = 0.02 * HH + 0.035 * HH * b; lean = -8 + 3 * b; ht = -16 + 5 * b; break; }
    case "ruge": drop = 0.1 * HH; lean = -8; ht = -10; break;
    case "cai": drop = 0.12 * HH * (1 - 0.5 * sm); lean = 6 + 24 * sm; ht = -14 + 26 * sm; break;
    case "pegaPedra": drop = 0.46 * legLen; lean = 16; ht = 20; break;
    case "cansado": drop = 0.13 * HH + 0.025 * HH * Math.sin(2 * ph); lean = 4 * Math.sin(ph) + 3; ht = 7 + 5 * Math.sin(ph + 1); break;
    case "zomba": lean = -3; ht = 5; break;
    case "olhaCima": ht = -6; break;
    case "pula": drop = -k * 0.25 * HH; break;
    default: if (kneel) drop = (Bd.legs - 0.55) * HH;
  }
  if (kneel) ht = -6;
  const torsoBot = sole - legLen + drop;
  const chin = torsoBot - Bd.torso * HH, hc = chin - H.b;
  const hipY = torsoBot - 0.12 * HH;
  const curta = !!(o.curta || young || o.saiote);
  const hem = kneel && !curta ? sole - 0.1 * HH : curta ? torsoBot + (big ? 0.46 : 0.5) * HH : torsoBot + (Bd.legs - 0.42) * HH;
  const top = big ? chin - 0.02 * HH : chin - 0.22 * HH;
  const D: Blob = { a: 0.5 * W * (Bd.tw + 0.18), b: 0.5 * (hem - top), nTop: big ? 3.2 : 2.0, nBot: big ? 2.6 : 3.2,
    egg: big ? -0.14 : curta ? 0.16 : 0.32, asym: 0.03 * facing, rot: 0, noise: 0.006, seed: seed + 9 };
  const dcx = 300 + 2 * u * facing, dcy = (hem + top) / 2;
  const Ta = D.a * 0.82;
  const halfW = (y: number) => D.a * (1 + D.egg * clamp((y - dcy) / D.b, -1, 1));
  const LR = rad(lean * s1), cL = Math.cos(LR), sL = Math.sin(LR);
  const toW = (q: P2): P2 => [300 + (q[0] - 300) * cL - (q[1] - hipY) * sL, hipY + (q[0] - 300) * sL + (q[1] - hipY) * cL];
  const toB = (q: P2): P2 => [300 + (q[0] - 300) * cL + (q[1] - hipY) * sL, hipY - (q[0] - 300) * sL + (q[1] - hipY) * cL];
  const legCol = curta || big ? mix(pele, INK, 0.55) : mix(o.robe, INK, 0.6), footCol = "#6b4a32";
  const rim = 2 * u;
  // ---- pernas (IK, joelho) ----
  const hipW = big ? 0.3 * D.a : (young ? 11 : 13) * u, base = sole - 4 * u;
  const hipJ = (side: number) => toW([300 + side * hipW, torsoBot - 0.06 * HH]);
  const dist0 = base - (sole - legLen - 0.06 * HH);
  const TH = dist0 * 0.505, SHN = dist0 * 0.505;
  type Ft = { f: P2; kd: P2; toe: number };
  const foot = (side: number): Ft => {
    const fwd = side === s1, hx = 300 + side * hipW, wide = big ? 1.5 : 1;
    switch (pose) {
      case "corre": {
        const f = ph + (fwd ? 0 : Math.PI), sx = Math.sin(f), c = Math.cos(f);
        return { f: [hx + s1 * 0.44 * legLen * sx, base - (c > 0 ? 0.46 * legLen * Math.pow(c, 0.7) * (1 - 0.45 * sx) : 0)], kd: [s1, 0.1], toe: s1 };
      }
      case "funda": return { f: [300 + s1 * (fwd ? 0.46 : -0.36) * HH * wide, base], kd: [s1, 0], toe: fwd ? s1 : -s1 };
      case "arremessa": return fwd ? { f: [300 + s1 * (0.24 + 0.5 * sm) * HH * wide, base - 0.1 * HH * (1 - sm)], kd: [s1, 0], toe: s1 }
        : { f: [300 - s1 * (0.3 + 0.42 * sm) * HH * wide, base - 0.05 * HH * sm], kd: [s1, 0], toe: s1 };
      case "ri": return { f: [300 + side * 0.17 * HH * wide, base], kd: [side, 0], toe: side };
      case "ruge": return { f: [300 + side * 0.3 * HH * wide, base], kd: [side, 0], toe: side };
      case "cai": return fwd ? { f: [300 + s1 * (0.34 - 0.12 * sm) * HH * wide, base], kd: [s1, 0], toe: s1 }
        : { f: [300 - s1 * (0.12 + 0.4 * sm) * HH * wide, base - 0.36 * HH * sm], kd: [s1, 0.3], toe: s1 };
      case "pegaPedra": return fwd ? { f: [300 + s1 * 0.36 * HH, base], kd: [s1, -0.3], toe: s1 }
        : { f: [300 - s1 * 0.42 * HH, base - 0.03 * HH], kd: [s1, 0.9], toe: s1 };
      case "cansado": return { f: [300 + side * 0.13 * HH * wide, base], kd: [-side, 0.1], toe: side };
      case "anda": {
        const up = Math.max(0, Math.sin(Math.PI * 2 * (k + (side > 0 ? 0.5 : 0)))) * 22 * u * wide;
        return { f: [hx + side * 5 * u, base - up], kd: [facing ? s1 : side, 0], toe: side };
      }
      case "pula": return { f: [hx + side * 11 * u, base - k * 30 * u - k * 0.25 * HH], kd: [side, 0], toe: side };
      default: return { f: [hx + side * (big ? 8 : 5) * u, base], kd: [facing ? s1 : side, 0], toe: side };
    }
  };
  const legW = big ? 27 * u : 5.8 * u;
  const drawLeg = (side: number) => {
    const hp0 = hipJ(side);
    if (kneel) { // ajoelhado: coxa até o joelho no chão, canela para trás escondida
      const K: P2 = [300 + side * (hipW + 4 * u), sole - 8 * u];
      if (big) { p.stroke([hp0, K], legW + 2 * rim, INK); p.stroke([hp0, K], legW, pele); } else p.stroke([hp0, K], 5.8 * u, legCol);
      return;
    }
    const F = foot(side);
    const [K, A] = ik(hp0, F.f, TH, SHN, F.kd);
    if (big) {
      membro(p, curve(hp0, K, A, 16), legW * 1.3, legW * 0.72, 0.7, legW * 0.25, pele, rim, light);
    } else p.stroke([hp0, K, A], legW, legCol);
    if (o.caneleiras) {
      const g0: P2 = [K[0] + (A[0] - K[0]) * 0.1, K[1] + (A[1] - K[1]) * 0.1], g1: P2 = [K[0] + (A[0] - K[0]) * 0.9, K[1] + (A[1] - K[1]) * 0.9];
      if (big) {
        const g2: P2 = [K[0] + (A[0] - K[0]) * 0.18, K[1] + (A[1] - K[1]) * 0.18];
        membro(p, [g2, [(g2[0] + g1[0]) / 2, (g2[1] + g1[1]) / 2], g1], legW * 1.06, legW * 0.8, 0.35, legW * 0.22, o.caneleiras, rim, light);
        const sx = (A[1] - K[1]) * 0.07, sy = -(A[0] - K[0]) * 0.07;
        p.stroke([[g2[0] - sx, g2[1] - sy + 6 * u], [g1[0] - sx, g1[1] - sy - 6 * u]], 2.6 * u, bronzeLuz(o.caneleiras));
        p.arc(K[0], K[1] + 0.03 * HH, legW * 0.45, legW * 0.3, 200, 340, 1.8 * u); // joelho
      } else {
        p.band([g0, g1], o.caneleiras, 11 * u, 1.8 * u, "round");
        const sx = (A[1] - K[1]) * 0.05, sy = -(A[0] - K[0]) * 0.08;
        p.stroke([[g0[0] - sx, g0[1] - sy], [g1[0] - sx, g1[1] - sy]], 2.4 * u, bronzeLuz(o.caneleiras));
        p.ell(K[0], K[1], 6 * u, 5 * u, o.caneleiras, 1.8 * u);
      }
    }
    const ground = A[1] >= base - 6 * u;
    let tx = F.toe, ty = 0;
    if (!ground) { const dx = A[0] - K[0], dy = A[1] - K[1], l = Math.hypot(dx, dy) || 1; tx = s1 * dy / l; ty = -s1 * dx / l; if (pose !== "corre" && pose !== "cai" && pose !== "arremessa") { tx = F.toe; ty = 0; } }
    const fs = big ? 2.3 : young ? 0.92 : 1;
    footStroke(p, [A[0] - tx * 3 * u * fs, A[1] - ty * 3 * u * fs], [A[0] + tx * 13 * u * fs, A[1] + ty * 13 * u * fs + 0.5 * u], 7.5 * u * fs, footCol);
  };
  // ---- braços (no referencial do tronco) ----
  type Arm = { pts: [P2, P2, P2]; front: boolean; livre?: boolean; side: number };
  const UA = (big ? 0.8 : 0.47) * HH, FA = (big ? 0.74 : 0.44) * HH, AL = UA + FA, gA = AL / (0.91 * HH);
  const shY = big ? top + 0.12 * HH : chin + 0.14 * HH;
  const sh = (side: number): P2 => [dcx + side * (big ? 0.84 * D.a : 0.78 * Ta), shY];
  const arm = (side: number, hand: P2, dir: P2, front: boolean, livre = false, st = 1): Arm => {
    const S = sh(side), [E, Hd] = ik(S, hand, UA * st, FA * st, dir);
    return { pts: [S, E, Hd], front, livre, side };
  };
  /** mão relativa ao ombro, em comprimentos de braço; dx positivo = para fora (lado do próprio braço) */
  const rel = (side: number, dx: number, dy: number): P2 => { const S = sh(side); return [S[0] + side * dx * AL, S[1] + dy * AL]; };
  const hang = (side: number, front = false): Arm => {
    const hy = shY + 0.93 * AL;
    return arm(side, [dcx + side * (halfW(hy) + (big ? 10 : 6) * u), hy], [side, 0.2], front || !!o.armaduraGrande, true);
  };
  const up = (side: number, spread = 1, h = 1): Arm => { const S = sh(side); return { pts: [S, [S[0] + side * (0.37 * Ta + 14 * u * spread) * gA, S[1] - 0.25 * HH * h * gA], [S[0] + side * (0.42 * Ta + 26 * u * spread) * gA, S[1] - 0.72 * HH * h * gA]], front: false, side }; };
  const arms: Arm[] = [];
  let lancaMao: { arm: Arm; ang: number; below: number } | null = null; // ang: graus a partir da vertical (+ = para a frente)
  let cajado: [P2, P2] | null = null, jar: { x: number; y: number; a: number } | null = null;
  let whirl: { h: P2; c: P2; rx: number; ry: number; th: number } | null = null;
  let cordaSolta: { arm: Arm; dir: P2; solto: boolean } | null = null;
  let pedraMao: P2 | null = null;
  let smear: { S: P2; L: number; a0: number; a1: number } | null = null;
  const holdsSpear = !!o.lanca;
  const spearArm = (side: number, hand: P2, ang = 0, below = -1, front = true) => { const a = arm(side, hand, [side, 0.4], front); arms.push(a); if (holdsSpear) lancaMao = { arm: a, ang, below }; return a; };
  switch (pose) {
    case "corre": {
      for (const side of [-s1, s1]) {
        const f = ph + (side === s1 ? 0 : Math.PI), a = rad(-72 * Math.sin(f) + 8), b = a + rad(100);
        const S = sh(side), E: P2 = [S[0] + s1 * UA * Math.sin(a), S[1] + UA * Math.cos(a)], Hd: P2 = [E[0] + s1 * FA * Math.sin(b), E[1] + FA * Math.cos(b)];
        const A: Arm = { pts: [S, E, Hd], front: side === s1, side };
        arms.push(A);
        if (side === s1 && holdsSpear) lancaMao = { arm: A, ang: 14, below: 0.22 };
      }
      break;
    }
    case "funda": {
      const S = sh(-s1);
      const wob = 0.05 * AL * Math.sin(ph), Hd: P2 = [S[0] - s1 * 0.42 * AL + wob, S[1] - 1.12 * AL + 0.04 * AL * Math.cos(ph)];
      arms.push(arm(-s1, Hd, [-s1, 0.6], false, false, 1.3));
      arms.push(arm(s1, rel(s1, 1.05, -0.16), [0, 1], true, false, 1.15));
      const hh = arms[0].pts[2];
      if (o.funda !== false) whirl = { h: hh, c: [hh[0] + s1 * 0.3 * HH, hh[1] - 0.14 * HH], rx: 0.95 * HH, ry: 0.26 * HH, th: ph };
      break;
    }
    case "arremessa": {
      const al = rad(-150 - 138 * sm), S = sh(-s1), st = 1.15 + 0.2 * Math.sin(Math.PI * sm);
      const ae = al + rad(14 - 10 * sm);
      const E: P2 = [S[0] + s1 * UA * st * Math.sin(ae), S[1] + UA * st * Math.cos(ae)], Hd: P2 = [E[0] + s1 * FA * st * Math.sin(al), E[1] + FA * st * Math.cos(al)];
      const A: Arm = { pts: [S, E, Hd], front: sm > 0.55, side: -s1 };
      if (sm > 0.12) smear = { S, L: (UA + FA) * st * 0.97, a0: al + rad(110 * Math.min(1, sm * 2)), a1: al };
      const bl = rad(95 - 165 * sm), S2 = sh(s1);
      const E2: P2 = [S2[0] + s1 * UA * Math.sin(bl - rad(12)), S2[1] + UA * Math.cos(bl - rad(12))], H2: P2 = [E2[0] + s1 * FA * Math.sin(bl), E2[1] + FA * Math.cos(bl)];
      arms.push({ pts: [S2, E2, H2], front: bl > 0, side: s1 }, A);
      if (o.funda !== false) {
        const out: P2 = [s1 * Math.sin(al), Math.cos(al)], trail: P2 = [s1 * Math.cos(al), -Math.sin(al)];
        cordaSolta = { arm: A, dir: [0.55 * out[0] + 0.85 * trail[0], 0.55 * out[1] + 0.85 * trail[1]], solto: sm > 0.55 };
      }
      break;
    }
    case "ri": {
      const b = Math.sin(2 * ph);
      arms.push(arm(-s1, [dcx + s1 * 0.05 * D.a, torsoBot - 0.3 * HH], [-s1, 0.3], true));
      spearArm(s1, rel(s1, big ? 0.62 : 0.7, -0.2 - 0.08 * b), 0, 0.5);
      if (!holdsSpear) arms[arms.length - 1].livre = false;
      break;
    }
    case "ruge":
      arms.push(arm(-s1, rel(-s1, big ? 0.64 : 0.75, -0.62), [-s1, 0.9], false));
      spearArm(s1, rel(s1, big ? 0.66 : 0.75, -0.6), 0, 0.42, false);
      break;
    case "cai": {
      for (const side of [-s1, s1]) {
        const a0 = rel(side, side * (-s1 * 0.8 + side * 0.08), -0.42 + (side === s1 ? 0.1 : 0)), a1 = rel(side, side * s1 * 0.86, -0.4 + (side === s1 ? 0.12 : -0.05));
        const hd: P2 = [a0[0] + (a1[0] - a0[0]) * sm, a0[1] + (a1[1] - a0[1]) * sm - Math.sin(Math.PI * sm) * 0.35 * AL];
        arms.push(arm(side, hd, [0, 1], side === s1 ? sm > 0.4 : false));
      }
      break;
    }
    case "pegaPedra": {
      const tgt = toB([300 + s1 * 0.7 * HH, sole - 0.05 * HH]);
      const A = arm(s1, tgt, [-s1 * 0.2, -1], true, false, 1.1); arms.push(A); pedraMao = A.pts[2];
      const fk = foot(s1), [K] = ik(hipJ(s1), fk.f, TH, SHN, fk.kd);
      arms.push(arm(-s1, toB([K[0] - s1 * 2 * u, K[1] - 8 * u]), [-s1, 0.2], true));
      break;
    }
    case "cansado":
      for (const side of [-1, 1]) arms.push(arm(side, rel(side, 0.24 + 0.03 * Math.sin(ph + side), 0.97), [side, 0], !!o.armaduraGrande || side === s1, true));
      break;
    case "bracosCima": case "pula": case "ora":
      arms.push(up(-1, pose === "ora" ? 0.6 : 1), up(1, pose === "ora" ? 0.6 : 1)); break;
    case "olhaCima": arms.push(hang(-1), up(1, 0.5, 0.9)); break;
    case "grita": {
      const w = Math.sin(seed * 3.1 + (opts.t ?? 0) * 9);
      arms.push(up(-1, 0.7, 0.8 + 0.2 * w), up(1, 0.8, 0.9 - 0.2 * w)); break;
    }
    case "aponta": {
      const S = sh(s1);
      if (holdsSpear) { const hy = shY + 0.62 * AL; spearArm(-s1, [dcx - s1 * (halfW(hy) + 0.12 * HH), hy], 0, -1, false); }
      else arms.push(hang(-s1));
      arms.push({ pts: [S, [S[0] + s1 * 0.45 * HH * gA, S[1] - 0.06 * HH * gA], [S[0] + s1 * 0.95 * HH * gA, S[1] - 0.2 * HH * gA]], front: true, side: s1 });
      break;
    }
    case "zomba": {
      const S = sh(s1), M: P2 = [300 + s1 * 42 * u, hc + 26 * u];
      arms.push(hang(-s1), { pts: [S, [S[0] + s1 * 22 * u * gA, S[1] + 0.2 * HH * gA], [M[0] + s1 * 14 * u, M[1]]], front: true, side: s1 });
      break;
    }
    case "jarro": case "derrama": {
      const S = sh(s1), kk = pose === "derrama" ? k : 0;
      const hx = dcx + s1 * (0.9 * Ta + 22 * u * (1 + kk)), hy = chin - 0.05 * HH - kk * 0.1 * HH;
      arms.push({ pts: [sh(-s1), [dcx - s1 * 0.2 * Ta, chin + 0.1 * HH], [hx + s1 * 4 * u, hy + 6 * u]], front: true, side: -s1 });
      arms.push({ pts: [S, [S[0] + s1 * 30 * u, S[1] - 0.15 * HH], [hx + s1 * 14 * u, hy - 22 * u]], front: true, side: s1 });
      jar = { x: hx + s1 * 18 * u, y: hy - 40 * u, a: s1 * (0.35 + kk * 1.6) };
      break;
    }
    case "cajadoAlto": {
      const S = sh(s1), Hd: P2 = [dcx + s1 * (1.2 * Ta + 22 * u), S[1] - 0.8 * HH];
      arms.push(hang(-s1), { pts: [S, [S[0] + s1 * 26 * u, S[1] - 0.3 * HH], Hd], front: true, side: s1 });
      cajado = [[Hd[0] - s1 * 4 * u, Hd[1] + 1.1 * HH], [Hd[0] + s1 * 6 * u, Hd[1] - 1.05 * HH]];
      break;
    }
    case "cava": {
      const S = sh(s1), Hd: P2 = [dcx + s1 * (1.1 * Ta + 10 * u), chin + 0.7 * HH];
      arms.push({ pts: [sh(-s1), [dcx, chin + 0.5 * HH], [Hd[0] - s1 * 6 * u, Hd[1] - 0.25 * HH]], front: true, side: -s1 }, { pts: [S, [S[0] + s1 * 18 * u, S[1] + 0.35 * HH], Hd], front: true, side: s1 });
      cajado = [[Hd[0] - s1 * 30 * u, Hd[1] - 0.55 * HH], [Hd[0] + s1 * 30 * u, sole - 0.02 * HH]];
      break;
    }
    default: { // pe, anda, ajoelha...
      if (o.cajado) {
        arms.push(hang(-s1));
        const hy = shY + 0.62 * AL, Hd: P2 = [dcx + s1 * (halfW(hy) + 14 * u), hy];
        const A = arm(s1, Hd, [s1, 0.5], true); arms.push(A);
        cajado = [[A.pts[2][0] + s1 * 2 * u, sole - 4 * u], [A.pts[2][0] + s1 * 8 * u, A.pts[2][1] - 1.05 * HH]];
      } else if (holdsSpear) {
        arms.push(hang(-s1));
        const hy = shY + 0.6 * AL;
        spearArm(s1, [dcx + s1 * (halfW(hy) + (big ? 0.16 : 0.12) * HH), hy], 0, -1, true);
      } else arms.push(hang(-1), hang(1));
    }
  }
  // ---- desenho ----
  const armW = big ? 23 * u : 5.2 * u;
  const sleeve = o.manto ?? o.robe;
  const drawArm = (a: Arm) => {
    const path = curve(a.pts[0], a.pts[1], a.pts[2]);
    const e0 = a.pts[1], s0 = a.pts[0];
    if (big) {
      membro(p, curve(a.pts[0], a.pts[1], a.pts[2], 16), armW * 1.15, armW * 0.8, 0.27, armW * 0.45, pele, rim, light);
      const sl: P2[] = [s0, [s0[0] + (e0[0] - s0[0]) * 0.3, s0[1] + (e0[1] - s0[1]) * 0.3]];
      p.band(sl, sleeve, armW * 1.4, 1.8 * u, "round");
      if (o.couraca) { const w0 = path[path.length - 3], w1 = path[path.length - 2]; p.band([w0, w1], o.couraca, armW * 0.95, 1.8 * u, "round"); p.stroke([w0, w1], armW * 0.16, bronzeLuz(o.couraca)); }
      p.ell(a.pts[2][0], a.pts[2][1], armW * 0.82, armW * 0.76, mul(pele, [0.9, 0.84, 0.82]), 2.6 * u);
      p.arc(a.pts[2][0], a.pts[2][1] - armW * 0.1, armW * 0.5, armW * 0.35, 200, 340, 1.8 * u);
    } else {
      p.stroke(path, 5.2 * u, mix(pele, INK, 0.55));
      const tip: P2 = [s0[0] + (e0[0] - s0[0]) * (curta ? 0.6 : 0.85), s0[1] + (e0[1] - s0[1]) * (curta ? 0.6 : 0.85)];
      p.line([s0, tip], sleeve, 13 * u, false);
      p.stroke([s0, tip], 2.2 * u, INK);
      p.dot(a.pts[2][0], a.pts[2][1], 5.5 * u);
    }
  };
  const spearDraw = () => {
    if (!lancaMao) return;
    const L = lancaMao as { arm: Arm; ang: number; below: number };
    const Hd = L.arm.pts[2], a = rad(L.ang * s1), dx = Math.sin(a), dy = -Math.cos(a);
    const tall = (big ? 1.12 : 1.18) * (sole - (hc - H.b));
    let below = L.below >= 0 ? L.below * tall : (sole - 6 * u - Hd[1]) / Math.max(0.3, -dy);
    let above = tall - below;
    const topY = Hd[1] + dy * above;
    if (topY < 18 && dy < 0) { above = (Hd[1] - 18) / -dy; below = Math.min(below, tall - above); }
    lancaDraw(p, [Hd[0] - dx * below, Hd[1] - dy * below], [Hd[0] + dx * above, Hd[1] + dy * above], big ? 10 * u : 4.2 * u, u);
  };
  const shieldFront = !!o.escudo && (o.escudoForma === "alto" ? !NOVAS.has(pose) || pose === "corre" || pose === "ruge" : arms.some((a) => a.livre && a.side === -s1) && pose !== "cansado");
  const lr = rad(lean * s1);
  p.rot = null;
  // pernas: a de trás primeiro
  for (const side of [-s1, s1]) drawLeg(side);
  p.rot = lean ? [lr, 300, hipY] : null;
  const top0 = top;
  const belt = torsoBot - 0.12 * HH;
  // vento/inércia: a barra da túnica fica para trás nas poses de ação
  const vento = pose === "corre" ? 0.3 : pose === "arremessa" ? 0.08 + 0.3 * sm : pose === "funda" ? 0.12 + 0.05 * Math.sin(ph) : pose === "cai" ? -0.1 * sm : 0;
  const shear = (pts: P2[]) => vento ? pts.map(([x, y]) => { const d = Math.max(0, y - belt + 0.1 * HH); return [x - s1 * vento * d * (1 + 0.15 * Math.sin(y * 0.05 + ph * 2)), y - Math.abs(vento) * d * 0.12] as P2; }) : pts;
  const dp = big ? blobPts(dcx, (belt + 0.08 * HH + top - 0.02 * HH) / 2, { ...D, a: D.a * 1.04, b: 0.5 * (belt + 0.08 * HH - top + 0.02 * HH), nTop: 3.6, nBot: 2.0, egg: -0.3 })
    : shear(blobPts(dcx, dcy, D));
  const kiltP: P2[] = [];
  if (big) {
    kiltP.push([dcx - 0.6 * D.a, belt - 0.04 * HH], [dcx + 0.6 * D.a, belt - 0.04 * HH]);
    for (let i = 0; i <= 16; i++) { const t = i / 16, x = dcx + (0.82 - 1.64 * t) * D.a; kiltP.push([x, hem + 0.03 * HH * Math.sin(Math.PI * t) + 3 * u * Math.sin(t * 40)]); }
  }
  // escudo nas costas
  if (o.escudo && !shieldFront) {
    if (o.escudoForma === "alto") escudoAlto(p, dcx - s1 * 0.4 * D.a, top0 + 0.05 * HH, hem + 0.1 * HH, 1.7 * D.a, o.escudo, u, light, ow, thick);
    else escudoRedondo(p, dcx - s1 * 0.75 * D.a, chin + 0.45 * HH * Bd.torso, 0.5 * HH * (big ? 1.4 : 1), o.escudo, u, light, ow);
  }
  if (cajado && pose !== "cava") p.band(cajado, "#7a5230", 6 * u, 1.8 * u, "round");
  // funda girando: metade de trás (acima/atrás da cabeça)
  const whirlHalf = (near: boolean) => {
    if (!whirl) return;
    const W2 = whirl, g = p.g, P = (t: number): P2 => [W2.c[0] + W2.rx * Math.cos(t), W2.c[1] + W2.ry * Math.sin(t)];
    // rastro (motion blur): arco que some para trás do movimento
    const N = 28;
    for (let i = 0; i < N; i++) {
      const t0 = W2.th - 4.2 * (1 - i / N), t1 = W2.th - 4.2 * (1 - (i + 1) / N);
      const mid = (t0 + t1) / 2; if ((Math.sin(mid) > 0) !== near) continue;
      const q = (i + 1) / N;
      g.save(); g.globalAlpha = 0.06 + 0.8 * q ** 1.5;
      p.stroke([P(t0), P(t1)], (4 + 9 * q) * u, "#fffaf0"); g.restore();
    }
    for (const dr of [1.12, 0.86]) { // linhas de velocidade
      const pts: P2[] = []; for (let j = 0; j <= 14; j++) { const t = W2.th - 0.25 - 1.9 * (j / 14); if ((Math.sin(t) > 0) === near) pts.push([W2.c[0] + W2.rx * dr * Math.cos(t), W2.c[1] + W2.ry * dr * Math.sin(t)]); }
      if (pts.length > 2) { g.save(); g.globalAlpha = 0.55; p.stroke(pts, 1.8 * u, INK); g.restore(); }
    }
    const pouch = P(W2.th);
    if ((Math.sin(W2.th) > 0) === near) fundaCordao(p, W2.h, pouch, u, true);
  };
  if (whirl && Math.sin((whirl as { th: number }).th) <= 0) { /* bolsa atrás: rastro e bolsa antes do corpo */ }
  whirlHalf(false);
  if (smear) { // borrão de movimento do braço que arremessa
    const Sm = smear as { S: P2; L: number; a0: number; a1: number }, g = p.g;
    for (let i = 0; i < 10; i++) {
      const t0 = i / 10, t1 = (i + 1) / 10, A0 = Sm.a0 + (Sm.a1 - Sm.a0) * t0, A1 = Sm.a0 + (Sm.a1 - Sm.a0) * t1;
      const seg: P2[] = []; for (let j = 0; j <= 3; j++) { const A = A0 + (A1 - A0) * j / 3; seg.push([Sm.S[0] + s1 * Sm.L * Math.sin(A), Sm.S[1] + Sm.L * Math.cos(A)]); }
      g.save(); g.globalAlpha = 0.08 + 0.55 * t1 * t1; p.stroke(seg, 16 * u * (0.4 + 0.6 * t1), "#ffffff"); g.restore();
    }
    for (const r of [0.62, 0.82]) { const seg: P2[] = []; for (let j = 0; j <= 12; j++) { const A = Sm.a0 + (Sm.a1 - Sm.a0) * (0.35 + 0.6 * j / 12); seg.push([Sm.S[0] + s1 * Sm.L * r * Math.sin(A), Sm.S[1] + Sm.L * r * Math.cos(A)]); } g.save(); g.globalAlpha = 0.5; p.stroke(seg, 1.8 * u, INK); g.restore(); }
  }
  for (const a of arms) if (!a.front) { if (lancaMao && (lancaMao as { arm: Arm }).arm === a) spearDraw(); drawArm(a); }
  // pescoço do gigante
  if (big) {
    const nk: P2[] = [[300 - 0.36 * W, hc + 0.1 * HH], [300 + 0.36 * W, hc + 0.1 * HH], [300 + 0.5 * W, top0 + 0.14 * HH], [300 - 0.5 * W, top0 + 0.14 * HH]];
    p.gradFill(nk, pele, mul(pele, SH_SKIN), light); p.poly(nk, null, ow * 0.8);
  }
  // tronco + túnica
  if (big) { // saiote do gigante (atrás do peitoral)
    const kc = o.saiote ?? o.robe;
    p.gradFill(kiltP, kc, mul(kc, SH_CLOTH), light);
    p.clip(kiltP, () => {
      const dk = mul(kc, [0.74, 0.7, 0.68]);
      for (let x = dcx - D.a; x < dcx + D.a; x += 15 * u) p.stroke([[x * 0.9 + dcx * 0.1, belt], [x, hem + 10]], 2 * u, dk);
      const ap: P2[] = [[dcx + s1 * 4 * u - 15 * u, belt], [dcx + s1 * 4 * u + 15 * u, belt], [dcx + s1 * 4 * u + 20 * u, hem + 10], [dcx + s1 * 4 * u - 20 * u, hem + 10]];
      p.poly(ap, mix(kc, o.faixa ?? o.robe, 0.85), 2 * u);
      for (let y = belt + 0.1 * HH; y < hem; y += 0.12 * HH) p.stroke([[dcx + s1 * 4 * u - 15 * u, y], [dcx + s1 * 4 * u + 15 * u, y]], 2.4 * u, mix(kc, BRONZE, 0.5));
    });
    p.inkRing(kiltP, ow, thick);
  }
  p.gradFill(dp, big && o.couraca ? o.couraca : o.robe, mul(big && o.couraca ? o.couraca : o.robe, big && o.couraca ? SH_BRONZE : SH_CLOTH), light);
  p.clip(dp, () => {
    if (o.saiote && !big) {
      const sk: P2[] = [[dcx - D.a * 1.4, belt], [dcx + D.a * 1.4, belt], [dcx + D.a * 1.4, hem + 20], [dcx - D.a * 1.4, hem + 20]];
      p.gradFill(sk, o.saiote, mul(o.saiote, SH_CLOTH), light);
      const dk = mul(o.saiote, [0.74, 0.7, 0.68]);
      for (let x = dcx - D.a * 1.3; x < dcx + D.a * 1.3; x += (big ? 15 : 13) * u) p.stroke([[x, belt + 4 * u], [x + 2 * u, hem]], 1.8 * u, dk);
      // avental da frente com borlas
      const ap: P2[] = [[dcx + s1 * 4 * u - 13 * u, belt], [dcx + s1 * 4 * u + 13 * u, belt], [dcx + s1 * 4 * u + 16 * u, hem - 2 * u], [dcx + s1 * 4 * u - 16 * u, hem - 2 * u]];
      p.poly(ap, mix(o.saiote, o.faixa ?? o.robe, 0.55), 2 * u);
    }
    if (o.couraca) {
      const cy1 = big ? belt + 0.1 * HH : o.saiote ? belt : belt + 0.04 * HH;
      const cr: P2[] = [[dcx - D.a * 1.4, top0 - 40], [dcx + D.a * 1.4, top0 - 40], [dcx + D.a * 1.4, cy1], [dcx - D.a * 1.4, cy1]];
      p.gradFill(cr, o.couraca, mul(o.couraca, SH_BRONZE), light, 0.3);
      escamas(p, dcx - D.a * 1.3, dcx + D.a * 1.3, top0 + 6 * u, cy1, u, o.couraca, big, light, [dcx, (top0 + cy1) / 2], D.a);
      if (!big) p.stroke([[dcx - D.a * 1.4, cy1], [dcx + D.a * 1.4, cy1]], 3 * u, INK);
      // gola
      p.arc(dcx, top0 + (big ? 0.06 : 0.12) * HH, (big ? 0.42 : 0.34) * W, 0.1 * HH, 15, 165, 6 * u, mul(o.couraca, SH_BRONZE));
    }
    if (o.manto) {
      const off = 16 * u;
      for (const s of [-1, 1]) {
        const flap: P2[] = [[dcx + s * off * (o.couraca ? 2.2 : 1), top0 - 20], [dcx + s * D.a * 1.2, top0 - 20], [dcx + s * D.a * 1.2, hem + 20], [dcx + s * (off * (o.couraca ? 2.2 : 1) + 10 * u), hem + 20]];
        p.gradFill(flap, o.manto, mul(o.manto, SH_CLOTH), light);
        p.stroke([[dcx + s * off * (o.couraca ? 2.2 : 1), top0], [dcx + s * (off * (o.couraca ? 2.2 : 1) + 10 * u), hem + 10]], 2.6 * u, INK);
      }
      if (o.forro) for (const s of [-1, 1]) p.stroke([[dcx + s * (off * (o.couraca ? 2.2 : 1) + 4 * u), top0 + 30 * u], [dcx + s * (off * (o.couraca ? 2.2 : 1) + 13 * u), hem]], 5 * u, o.forro);
    }
    if (o.pelo) for (let i = 0; i < 46; i++) {
      const x = dcx + (rnd(seed, 40 + i) - 0.5) * 2 * D.a, y = top0 + 30 * u + rnd(seed, 90 + i) * (hem - top0 - 30 * u);
      p.stroke([[x - 5 * u, y], [x, y + 4 * u], [x + 5 * u, y]], 2.2 * u, mul(o.manto ?? o.robe, [0.72, 0.68, 0.64]));
    }
    if (o.cinto) p.band([[dcx - D.a * 1.3, belt], [dcx + D.a * 1.3, belt]], o.cinto, (big ? 0.13 : 0.09) * HH, 1.6 * u);
    if (o.cinto && big) { for (const s of [-0.4, 0.4]) p.dot(dcx + s * D.a, belt, 3 * u, bronzeLuz(BRONZE)); p.ell(dcx + s1 * 3 * u, belt, 13 * u, 10 * u, BRONZE, 2 * u); p.dot(dcx + s1 * 1 * u, belt - 3 * u, 3 * u, bronzeLuz(BRONZE)); }
    if (big) { /* sem dobras */ } else if (!o.saiote && !o.couraca) for (const s of [-0.45, 0.4]) p.stroke([[dcx + s * D.a, hem - 0.55 * (hem - top0)], [dcx + s * D.a * 1.15, hem - 6 * u]], 1.8 * u, mul(o.robe, [0.7, 0.68, 0.72]));
    else if (!o.saiote) for (const s of [-0.45, 0.4]) p.stroke([[dcx + s * D.a, belt + 0.1 * HH], [dcx + s * D.a * 1.1, hem - 6 * u]], 1.8 * u, mul(o.robe, [0.7, 0.68, 0.72]));
  });
  p.inkRing(dp, ow, thick);
  if (o.saiote && !big) { // borlas na barra
    const bc = mix(o.saiote, o.faixa ?? o.robe, 0.7);
    for (let i = -2; i <= 2; i++) { const x = dcx + s1 * 4 * u + i * 6.5 * u; p.stroke([[x, hem - 2 * u], [x, hem + 9 * u]], 2.6 * u, INK); p.dot(x, hem + 10 * u, 2.6 * u, bc); }
  }
  if (big && o.saiote) for (let i = -2; i <= 2; i++) { const x = dcx + s1 * 4 * u + i * 8 * u; p.stroke([[x, hem + 8], [x, hem + 8 + 12 * u]], 3 * u, INK); p.dot(x, hem + 8 + 13 * u, 3.4 * u, mix(o.saiote, o.faixa ?? o.robe, 0.7)); }
  // alforje: alça diagonal + bolsa no quadril
  if (o.bolsa) {
    const S = sh(s1), bx = dcx - s1 * (halfW(belt) * 0.92), by = belt + 0.1 * HH;
    p.clip(dp, () => p.band([[S[0] - s1 * 4 * u, S[1] - 6 * u], [bx + s1 * 8 * u, by - 0.12 * HH]], mul(o.bolsa!, [0.8, 0.75, 0.7]), 6 * u, 1.4 * u));
    const bg = rrect(bx - 0.17 * HH, by - 0.12 * HH, bx + 0.17 * HH, by + 0.16 * HH, 9 * u);
    p.gradFill(bg, o.bolsa, mul(o.bolsa, SH_CLOTH), light); p.poly(bg, null, ow * 0.7);
    const fl: P2[] = [[bx - 0.17 * HH, by - 0.12 * HH], [bx + 0.17 * HH, by - 0.12 * HH], [bx + 0.14 * HH, by - 0.01 * HH], [bx, by + 0.03 * HH], [bx - 0.14 * HH, by - 0.01 * HH]];
    p.poly(fl, mul(o.bolsa, [0.86, 0.82, 0.78]), 2.2 * u);
    p.dot(bx, by + 0.02 * HH, 2.6 * u, "#e9d6a8");
  }
  // espada na bainha
  if (o.espada) {
    const sd = o.bolsa ? s1 : -s1, sc = o.armaduraGrande ? 1.25 : big ? 1.0 : 1;
    const x0 = dcx + sd * halfW(belt) * 0.7, y0 = belt;
    const len = (big ? 0.95 : 0.75) * HH * sc * (big ? 1 : 1.3);
    const tip: P2 = [x0 + sd * len * 0.38, y0 + len * 0.92];
    p.band([[x0, y0 + 4 * u], tip], "#5a3a22", (big ? 11 : 8) * u, 1.8 * u, "round");
    p.band([[tip[0] - sd * 3 * u, tip[1] - 8 * u], tip], BRONZE, (big ? 12 : 9) * u, 1.6 * u, "round");
    const hx: P2 = [x0 - sd * 0.06 * HH, y0 - 0.1 * HH];
    p.band([[x0 - sd * 12 * u * 0.2 - 10 * u, y0 + 2 * u], [x0 + 10 * u, y0 + 6 * u]], BRONZE, 4.5 * u, 1.6 * u, "round");
    p.band([[x0, y0 + 2 * u], hx], "#4a2c17", (big ? 7 : 5) * u, 1.6 * u, "round");
    p.ell(hx[0], hx[1], 4 * u, 4 * u, BRONZE, 1.6 * u);
  }
  // armadura de Saul grande demais
  if (o.armaduraGrande) {
    const col = o.couraca ?? "#c49546", w = 1.6 * D.a, y0 = top0 + 0.04 * HH, y1 = hem + 0.28 * HH;
    const PB: Blob = { a: w, b: (y1 - y0) / 2, nTop: 2.8, nBot: 2.4, egg: -0.08, asym: 0, rot: 0, noise: 0.004, seed: seed + 21 };
    const pp = blobPts(dcx, (y0 + y1) / 2, PB);
    p.gradFill(pp, col, mul(col, SH_BRONZE), light, 0.3);
    p.clip(pp, () => {
      escamas(p, dcx - w * 1.1, dcx + w * 1.1, y0 + 0.12 * HH, y1, u, col);
      p.band([[dcx - w * 1.2, belt + 0.12 * HH], [dcx + w * 1.2, belt + 0.12 * HH]], "#5a3720", 0.11 * HH, 1.6 * u);
    });
    p.inkRing(pp, ow, thick);
    for (const s of [-1, 1]) { const pa = ellPts(dcx + s * w * 0.88, y0 + 0.08 * HH, 0.3 * HH, 0.2 * HH, 0, 360, s * 12); p.gradFill(pa, col, mul(col, SH_BRONZE), light); p.inkRing(pa, ow * 0.8, thick); }
  }
  // escudo alto na frente (atrás dos braços da frente? não: na frente de tudo do corpo, braço por cima na borda)
  for (const a of arms) if (a.front) { if (lancaMao && (lancaMao as { arm: Arm }).arm === a) spearDraw(); drawArm(a); }
  if (big && o.couraca) for (const sd of [-1, 1]) { // ombreiras de bronze
    const S = sh(sd), pa = ellPts(S[0] + sd * 4 * u, S[1] + 2 * u, 0.2 * HH, 0.15 * HH, 0, 360, sd * 20);
    p.gradFill(pa, o.couraca, mul(o.couraca, SH_BRONZE), light); p.clip(pa, () => escamas(p, S[0] - 0.3 * HH, S[0] + 0.3 * HH, S[1] - 0.1 * HH, S[1] + 0.2 * HH, u, o.couraca!, true, light, S, 0.2 * HH));
    p.inkRing(pa, ow * 0.85, thick);
  }
  if (cajado && pose === "cava") p.band(cajado, "#7a5230", 5 * u, 1.6 * u, "round");
  if (jar) jarro(p, jar.x, jar.y, 26 * u, jar.a, 2.4 * u);
  if (pedraMao) seixo(p, pedraMao[0] + s1 * 2 * u, pedraMao[1] + 3 * u, 6 * u, u);
  // funda pendurada numa mão livre
  if (o.funda && !whirl && !cordaSolta && pose !== "pegaPedra") {
    const free = arms.filter((a) => a.livre).sort((a, b) => (a.side === -s1 ? -1 : 0) - (b.side === -s1 ? -1 : 0))[0];
    if (free) { const h = free.pts[2], sw = Math.sin(seed + k * 6.28) * 0.06; fundaCordao(p, h, [h[0] + (sw + 0.03 * free.side) * HH, h[1] + 0.5 * HH], u, true); p.dot(h[0], h[1], 5.5 * u); }
  }
  if (cordaSolta) {
    const C = cordaSolta as { arm: Arm; dir: P2; solto: boolean }, h = C.arm.pts[2], l = Math.hypot(C.dir[0], C.dir[1]) || 1, L = 0.62 * HH;
    fundaCordao(p, h, [h[0] + (C.dir[0] / l) * L, h[1] + (C.dir[1] / l) * L], u, !C.solto, C.solto);
    p.dot(h[0], h[1], 5.5 * u);
  }
  if (o.escudo && shieldFront) {
    if (o.escudoForma === "alto") {
      const y0 = chin + 0.12 * HH, y1 = sole - 0.18 * HH - drop * 0.5;
      escudoAlto(p, dcx + s1 * 0.25 * D.a, y0, y1, 2.0 * D.a, o.escudo, u, light, ow, thick);
      p.dot(dcx + s1 * 0.25 * D.a - s1 * 0.97 * D.a, y0 + 0.3 * HH, 6 * u);
    } else {
      const fa = arms.find((a) => a.livre && a.side === -s1)!;
      const h = fa.pts[2];
      escudoRedondo(p, h[0] + s1 * 0.04 * HH, h[1] - 0.18 * HH, 0.48 * HH * (big ? 1.4 : 1), o.escudo, u, light, ow);
    }
  }
  // ---- cabeça ----
  const C2 = toW([300, chin]);
  p.rot = lean || ht ? [lr + rad(ht * s1), 300, chin, C2[0] - 300, C2[1] - chin] : null;
  cabeca(p, o, H, hc, W, HH, u, seed, light, facing, expr, look, blink, ow, thick, pele, boca,
    { jovem: young, elmo: o.elmo, penas: o.penas, crista: o.crista, faixa: o.faixa, grande: o.armaduraGrande ? (o.couraca ?? "#c49546") : undefined, big, s1 });
  p.rot = lean ? [lr, 300, hipY] : null;
  whirlHalf(true);
  p.rot = null;
};

/** prostrado (rosto no chão), visto de lado, virado para `dir` (1 = direita): costas arredondadas, cabeça baixa à frente
 *  encostando no chão, braços estendidos. */
const prostrado = (p: Pen, o: Roupa, seed: number, light: number, dir: number, _k: number) => {
  const pele = o.pele ?? SKIN, thick = thickAngle(light), u = 2.36, sole = 975;
  const X = (x: number) => 300 + (x - 300) * dir;
  const M = (pts: P2[]) => pts.map(([x, y]) => [X(x), y] as P2);
  // braços à frente no chão
  p.stroke(M([[330, sole - 150], [440, sole - 60], [520, sole - 14]]), 5.2 * u, mix(pele, INK, 0.55));
  p.dot(X(520), sole - 14, 5.5 * u);
  const back: Blob = { a: 175, b: 150, nTop: 2.1, nBot: 3.6, egg: -0.05, asym: 0.0, rot: rad(-10 * dir), noise: 0.006, seed: seed + 9 };
  const bp = blobPts(250 + (dir < 0 ? 100 : 0), sole - 150, back);
  const fill = o.manto ?? o.robe;
  p.gradFill(bp, fill, mul(fill, SH_CLOTH), light);
  if (o.cinto) p.clip(bp, () => p.band(M([[300, sole - 300], [250, sole]]), o.cinto!, 14 * u, 1.5 * u));
  if (o.pelo) p.clip(bp, () => { for (let i = 0; i < 30; i++) { const x = 100 + rnd(seed, i) * 320, y = sole - 280 + rnd(seed, i + 50) * 270; p.stroke([[x - 10, y], [x, y + 8], [x + 10, y]], 5, mul(fill, [0.72, 0.68, 0.64])); } });
  p.inkRing(bp, 5 * u, thick);
  // cabeça baixa (vista do alto/trás), véu ou chapéu
  const H: Blob = { ...headBlob(seed, 105, dir as 1 | -1), rot: rad(35 * dir) };
  const hx = X(410), hy = sole - 95;
  if (o.chapeu === "veu" || o.chapeu === "turbante") {
    const vb = blobPts(X(392), hy - 12, { ...H, a: H.a * 1.18, b: H.b * 1.12, seed: seed + 3 });
    p.shadedFill(vb, o.chapeuCor ?? "#e6d6b5", mul(o.chapeuCor ?? "#e6d6b5", SH_CLOTH), light, H.a);
    p.inkRing(vb, 4.2 * u, thick);
  }
  const hp = blobPts(hx, hy, H);
  p.shadedFill(hp, o.chapeu === "veu" ? (o.chapeuCor ?? pele) : pele, mul(pele, SH_SKIN), light, H.a);
  if (o.cabelo) p.clip(hp, () => p.ell(X(380), hy - 30, 90, 70, o.cabelo!.cor, 0));
  p.inkRing(hp, 5 * u, thick);
  if (o.barba) p.ell(X(470), hy + 30, 40, 28, o.barba.cor, 4 * u);
  if (o.chapeu === "cone") p.poly(M([[380, hy - 40], [250, hy - 140], [330, hy - 90]]), o.chapeuCor ?? "#7E2A22", 4 * u);
};

// ---------------- animais, ídolo, efeitos ----------------
/** boi deitado sobre o altar, de lado (olhos fechados), num cartão 600 x 1000: ocupa a faixa de baixo */
export const boi = (p: Pen, seed = 1, light = DEF_LIGHT) => {
  const thick = thickAngle(light), col = "#8a5a3a", u = 2.4;
  const body: Blob = { a: 210, b: 95, nTop: 2.2, nBot: 2.6, egg: 0, asym: 0.06, rot: 0, noise: 0.006, seed };
  const bp = blobPts(250, 860, body);
  for (const x of [130, 180, 320, 360]) p.stroke([[x, 900], [x + 30, 950]], 14, mix(col, INK, 0.5));
  p.gradFill(bp, col, mul(col, SH_CLOTH), light);
  p.clip(bp, () => { p.ell(210, 900, 70, 40, "#f1e6cf", 0); p.ell(310, 820, 40, 26, "#5e3a24", 0); });
  p.inkRing(bp, 12, thick);
  const hd: Blob = { a: 80, b: 62, nTop: 2.0, nBot: 2.4, egg: -0.15, asym: 0.1, rot: rad(10), noise: 0.006, seed: seed + 2 };
  const hp = blobPts(460, 800, hd);
  p.poly([[415, 750], [380, 700], [360, 712], [400, 765]], "#f1e6cf", 8); // chifres
  p.poly([[500, 748], [545, 700], [560, 716], [515, 768]], "#f1e6cf", 8);
  p.gradFill(hp, col, mul(col, SH_CLOTH), light);
  p.inkRing(hp, 11, thick);
  p.ell(500, 830, 30, 22, "#d9a07a", 6);
  p.dot(490, 830, 5); p.dot(512, 830, 5);
  p.arc(455, 785, 12, 7, 20, 160, 7);
  p.stroke([[40, 860], [20, 900], [28, 940]], 10, mix(col, INK, 0.5));
  void u;
};

/** ídolo de Baal: figura dourada de chifres num pedestal (cartão 600 x 1000) */
export const idolo = (p: Pen, light = DEF_LIGHT) => {
  const thick = thickAngle(light), g = "#E9B949", gs = "#a8781e";
  const ped = rrect(170, 760, 430, 975, 12);
  p.gradFill(ped, "#d8c8a8", "#9a8a72", light); p.poly(ped, null, 12);
  p.stroke([[170, 800], [430, 800]], 6); p.stroke([[170, 930], [430, 930]], 6);
  const body: Blob = { a: 95, b: 170, nTop: 2.2, nBot: 2.8, egg: 0.2, asym: 0, rot: 0, noise: 0.004, seed: 4 };
  const bp = blobPts(300, 590, body);
  p.gradFill(bp, g, gs, light); p.inkRing(bp, 12, thick);
  const hd: Blob = { a: 80, b: 72, nTop: 1.9, nBot: 2.4, egg: -0.1, asym: 0, rot: 0, noise: 0.004, seed: 5 };
  const hp = blobPts(300, 360, hd);
  p.poly([[240, 330], [170, 250], [185, 235], [262, 300]], g, 10);
  p.poly([[360, 330], [430, 250], [415, 235], [338, 300]], g, 10);
  p.shadedFill(hp, g, gs, light, 80); p.inkRing(hp, 11, thick);
  p.ell(272, 360, 9, 6, INK, 0); p.ell(328, 360, 9, 6, INK, 0);
  p.stroke([[280, 400], [320, 400]], 7);
  for (const s of [-1, 1]) p.stroke([[300 + s * 80, 500], [300 + s * 140, 470], [300 + s * 150, 410]], 14, gs);
  p.ell(300, 590, 30, 30, "#c0353a", 6);
};

/** balão "Zzz" (k = progresso 0..1) num cartão 400 x 400 */
export const zzz = (p: Pen, k: number) => {
  const g = p.g; g.font = "900 120px Montserrat, Arial Black, sans-serif"; g.lineJoin = "round";
  const L: [string, number, number, number][] = [["Z", 80, 330, 1], ["z", 200, 230, 0.8], ["z", 290, 140, 0.6]];
  L.forEach(([c, x, y, s], i) => {
    const a = clamp(k * 3 - i, 0, 1); if (a <= 0) return;
    g.save(); g.translate(x, y - a * 20); g.scale(s, s); g.globalAlpha = a;
    g.strokeStyle = INK; g.lineWidth = 22; g.strokeText(c, 0, 0); g.fillStyle = WHITE; g.fillText(c, 0, 0); g.restore();
  });
};

/** balão de pensamento com um camelo (viajando), cartão 500 x 400 */
export const balaoViagem = (p: Pen) => {
  p.ell(260, 170, 210, 140, WHITE, 10);
  p.ell(90, 330, 30, 24, WHITE, 8); p.ell(40, 375, 16, 13, WHITE, 6);
  // camelo de traços
  const c = "#c8945a";
  p.ell(260, 170, 90, 45, c, 8);
  p.ell(230, 125, 30, 28, c, 7); p.ell(290, 125, 30, 28, c, 7);
  p.stroke([[340, 160], [380, 100], [395, 90]], 18, INK); p.stroke([[340, 160], [380, 100], [395, 90]], 10, c);
  p.ell(405, 92, 22, 14, c, 7);
  for (const x of [200, 230, 300, 330]) p.stroke([[x, 200], [x + (x % 20 ? 8 : -8), 270]], 8, INK);
  p.stroke([[60, 285], [460, 285]], 6, "#c9b28a");
};

/** sombra de contato macia (128 x 128), cor de multiplicação no centro */
export const fxBlob = (p: Pen, col: string) => {
  const g = p.g;
  g.fillStyle = WHITE; g.fillRect(0, 0, 128, 128);
  const gr = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  for (const [r, kk] of [[0, 0], [0.5, 0.04], [0.64, 0.18], [0.76, 0.42], [0.87, 0.72], [0.95, 0.92], [1, 1]] as const) gr.addColorStop(r, mix(col, WHITE, kk));
  g.fillStyle = gr; g.fillRect(0, 0, 128, 128);
};

export { ellPts, rrect, taper, faceSide, shade as shadeHex, rotPts, SH_CLOTH, SH_FELT };
