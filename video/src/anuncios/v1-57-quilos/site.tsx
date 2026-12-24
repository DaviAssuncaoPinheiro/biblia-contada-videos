// Anúncio V1 — PRODUTO (H3, P1, P2): o mundo do site (branco/lavanda) com o celular grande e a gravação real do site.
// Um plano contínuo de celular com reenquadramentos a cada ~2,5 s; etiquetas no estilo do site (Figtree), uma por vez.
import React from "react";
import { Easing } from "remotion";
import { Celular } from "../../stories/01-site/comum";
import type { Clipe } from "../../stories/01-site/comum";
import { FIG, SITE, PASTA, w, T, c01, mix, f1, eo, back, suave, estrela4, hs, ir } from "./comum";
import type { Plano, Cam } from "./comum";

// ================================================================== TEMPOS
export const S = {
  ini: T.P1 - 0.04, bibliaP: w("P1", "Bíblia"), contada: w("P1", "Contada"), os: w("P1", "os"), sessenta: w("P1", "sessenta"), livros: w("P1", "livros"), cenas: w("P1", "cenas"),
  explicacao: w("P1", "explicação"), portugues: w("P1", "português"),
  p2: T.P2 - 0.03, mapa: w("P2", "mapa"), linha: w("P2", "linha"), quiz: w("P2", "quiz"), fixar: w("P2", "fixar"),
  o1: T.O1 - 0.04,
};

// ================================================================== CELULAR (tela 420 × 909 + barra 42; aparelho de x 312 a 768, y 392 a 1379)
export const CEL = { x: 330, y: 430, larg: 420 };
/** no P2 o celular vai para a esquerda e abre espaço para a lista */
const celX = (a: number) => CEL.x - 112 * suave(c01((a - (S.mapa - 0.4)) / 0.45));
const CLIPES: Clipe[] = [
  // "Você sabia?" já na tela no corte; o marca-texto amarelo passa logo depois (clipe: 2,07 s)
  { arq: "sabia", de: S.ini, ini: 1.64, vel: 1 },
  { arq: "biblioteca", de: S.os - 0.1, ini: 0, vel: 1.45 },
  { arq: "cenas", de: S.cenas - 0.14, ini: 0.2, vel: 1 },
  { arq: "mapa", de: S.p2 - 0.3, ini: 0, vel: 1.0 },
  { arq: "linha", de: S.linha - 0.04, ini: 0, vel: 1 },
  { arq: "quiz", de: S.quiz - 0.12, ini: 0, vel: 1 },
].map((c) => ({ ...c, pasta: PASTA }));

/** celular com as gravações; já está quase no lugar no corte do gancho (assenta em ~0,15 s) e sai descendo quando a oferta entra (saida 0→1) */
export const CelularSite: React.FC<{ a: number; saida?: number }> = ({ a, saida = 0 }) => {
  const sobe = back(c01((a - (S.ini - 0.2)) / 0.35));
  if (sobe <= 0.001 || saida >= 1) return null;
  const rot = -1.2 * (1 - sobe) + 0.5 * Math.sin(a * 1.2) - 6 * saida;
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920, transform: `translate(${-120 * saida}px, ${1300 * Easing.in(Easing.cubic)(saida)}px)` }}>
      <Celular a={a} x={celX(a)} y={CEL.y + 3 * Math.sin(a * 1.5)} larg={CEL.larg} rot={rot} k={sobe} clipes={CLIPES} />
    </div>
  );
};

// ================================================================== FUNDO DO SITE (lavanda chapada, morros, sol laranja, estrelinhas)
export const FundoSite: React.FC<{ a: number; sol?: boolean }> = ({ a, sol = true }) => (
  <g>
    <rect x={-400} y={-400} width={1880} height={2720} fill={SITE.lav3} />
    <path d="M-60 520 C-40 300 220 200 540 200 C860 200 1120 300 1140 520 L1140 1560 C1000 1700 80 1700 -60 1560 Z" fill={SITE.lav} />
    {sol && <circle cx={820} cy={520} r={150} fill="#f8c886" opacity={0.9} />}
    {sol && <circle cx={820} cy={520} r={110} fill="#fbd9a3" />}
    <path d="M-400 1330 C-100 1230 200 1290 460 1250 C720 1210 950 1280 1480 1230 L1480 2400 L-400 2400 Z" fill="#d9d1f3" />
    <path d="M-400 1450 C0 1380 300 1430 640 1400 C900 1380 1150 1440 1480 1410 L1480 2400 L-400 2400 Z" fill="#c4b8ec" />
    <path d="M-400 1580 C200 1530 500 1570 800 1550 C1000 1540 1200 1570 1480 1560 L1480 2400 L-400 2400 Z" fill="#a898e0" />
    {[[120, 430, 30, 0], [968, 860, 26, 1], [90, 1180, 22, 1], [1000, 300, 18, 0], [180, 760, 16, 1], [930, 1240, 34, 0], [60, 600, 14, 0]].map(([x, y, r, c], i) => {
      const k = 0.8 + 0.25 * Math.sin(a * 2.2 + i * 1.7);
      return <path key={i} transform={`translate(${x} ${y}) rotate(${f1(Math.sin(a * 0.7 + i) * 8)}) scale(${f1(k)})`} d={estrela4(r)} fill={c ? SITE.laranja : SITE.estrela} />;
    })}
    {/* pássaros */}
    {[0, 1].map((i) => {
      const x = 160 + i * 70 + ((a * 30) % 60), y = 300 + i * 26;
      return <path key={i} d={`M${x - 22} ${y} q11 -12 22 0 q11 -12 22 0`} stroke={SITE.tinta} strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.75} />;
    })}
  </g>
);

// ================================================================== ETIQUETAS no estilo do site
type Estilo = "escuro" | "lavanda" | "branco" | "roxo";
const EST: Record<Estilo, { bg: string; cor: string; borda?: string }> = {
  escuro: { bg: SITE.tinta, cor: "#ffffff" },
  lavanda: { bg: SITE.lav2, cor: SITE.tinta },
  branco: { bg: "#ffffff", cor: SITE.tinta, borda: "3px solid #e2dcf6" },
  roxo: { bg: SITE.roxoBotao, cor: "#ffffff" },
};
/** etiqueta (pílula) que pipoca em t e some em ate; x,y = centro; rot em graus */
export const Etq: React.FC<{ a: number; t: number; ate?: number; x: number; y: number; rot?: number; estilo?: Estilo; tam?: number; icone?: React.ReactNode; children: React.ReactNode }> = ({
  a, t, ate = 1e9, x, y, rot = 0, estilo = "lavanda", tam = 46, icone, children,
}) => {
  const k = back(c01((a - t) / 0.3));
  const sai = c01((a - (ate - 0.16)) / 0.16);
  if (k <= 0.001 || sai >= 1) return null;
  const e = EST[estilo];
  return (
    <div style={{
      position: "absolute", left: x, top: y, transform: `translate(-50%, -50%) rotate(${rot}deg) scale(${f1(k * (1 - sai))})`,
      display: "flex", alignItems: "center", gap: 14, whiteSpace: "nowrap", padding: `${tam * 0.36}px ${tam * 0.62}px`, borderRadius: 999,
      background: e.bg, color: e.cor, border: e.borda, fontFamily: FIG, fontWeight: 800, fontSize: tam, letterSpacing: -0.6, lineHeight: 1.05,
      boxShadow: "0 14px 34px rgba(46,32,110,0.22)",
    }}>
      {icone}{children}
    </div>
  );
};
const Lampada: React.FC<{ s?: number; cor?: string }> = ({ s = 40, cor = SITE.roxo }) => (
  <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={cor} strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round">
    <path d="M9 18h6M10 22h4M12 2a7 7 0 0 0-4 12.7c.6.5 1 1.2 1 2V17h6v-.3c0-.8.4-1.5 1-2A7 7 0 0 0 12 2z" />
  </svg>
);
const Check: React.FC<{ s?: number; cor?: string; fundo?: string }> = ({ s = 44, cor = "#ffffff", fundo = SITE.roxoBotao }) => (
  <svg width={s} height={s} viewBox="0 0 24 24"><circle cx={12} cy={12} r={12} fill={fundo} /><path d="M7 12.5l3.2 3.2L17 9" stroke={cor} strokeWidth={2.6} fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg>
);
export { Check };
/** logo do site: quadradinho preto com livro aberto + "Bíblia Contada" */
export const Logo: React.FC<{ tam?: number; cor?: string }> = ({ tam = 50, cor = SITE.tinta }) => (
  <div style={{ display: "flex", alignItems: "center", gap: tam * 0.3, fontFamily: FIG, fontWeight: 800, fontSize: tam, color: cor, letterSpacing: -1 }}>
    <svg width={tam * 1.25} height={tam * 1.25} viewBox="0 0 40 40">
      <rect width={40} height={40} rx={10} fill={SITE.tinta} />
      <path d="M8 12c4-1.6 8-1.6 12 .6 4-2.2 8-2.2 12-.6v16c-4-1.6-8-1.6-12 .6-4-2.2-8-2.2-12-.6z" fill="none" stroke="#fff" strokeWidth={2.8} strokeLinejoin="round" />
      <path d="M20 12.6v16" stroke="#fff" strokeWidth={2.8} />
    </svg>
    Bíblia Contada
  </div>
);

/** seta curvinha desenhada (roxa) de (x0,y0) a (x1,y1) */
const SetaSite: React.FC<{ x0: number; y0: number; x1: number; y1: number; k: number; curva?: number }> = ({ x0, y0, x1, y1, k, curva = 0.3 }) => {
  if (k <= 0.001) return null;
  const mx = (x0 + x1) / 2 - (y1 - y0) * curva, my = (y0 + y1) / 2 + (x1 - x0) * curva;
  const ang = Math.atan2(y1 - my, x1 - mx);
  const len = 600;
  return (
    <svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
      <path d={`M${x0} ${y0} Q${f1(mx)} ${f1(my)} ${x1} ${y1}`} stroke={SITE.roxo} strokeWidth={9} fill="none" strokeLinecap="round" strokeDasharray={len} strokeDashoffset={f1(len * (1 - k))} />
      {k > 0.85 && <path d={`M${x1} ${y1} l${f1(Math.cos(ang + 2.6) * 30)} ${f1(Math.sin(ang + 2.6) * 30)} M${x1} ${y1} l${f1(Math.cos(ang - 2.6) * 30)} ${f1(Math.sin(ang - 2.6) * 30)}`} stroke={SITE.roxo} strokeWidth={9} strokeLinecap="round" />}
    </svg>
  );
};

// ================================================================== LISTA "mapa · linha do tempo · quiz" (vai enchendo)
const ListaExtras: React.FC<{ a: number }> = ({ a }) => {
  const itens: [string, number][] = [["Mapa", S.mapa], ["Linha do tempo", S.linha], ["Quiz", S.quiz]];
  const k0 = back(c01((a - (S.mapa - 0.2)) / 0.3));
  if (k0 <= 0.001) return null;
  return (
    <div style={{
      position: "absolute", left: 672, top: 760, transform: `rotate(3deg) scale(${f1(k0)})`, transformOrigin: "0 0", background: "#fff", borderRadius: 34, padding: "24px 26px",
      boxShadow: "0 18px 44px rgba(46,32,110,0.22)", border: "3px solid #e2dcf6", display: "flex", flexDirection: "column", gap: 18, fontFamily: FIG,
    }}>
      {itens.map(([t, tt], i) => {
        const k = back(c01((a - (tt - 0.08)) / 0.28));
        return (
          <div key={i} style={{ display: "flex", alignItems: "center", gap: 12, fontWeight: 800, fontSize: 35, color: SITE.tinta, letterSpacing: -0.6, whiteSpace: "nowrap", opacity: 0.25 + 0.75 * c01(k) }}>
            <div style={{ transform: `scale(${f1(0.4 + 0.6 * k)})` }}><Check s={42} fundo={k > 0.2 ? SITE.roxoBotao : "#cfc7ee"} /></div>{t}
          </div>
        );
      })}
    </div>
  );
};

/** contador 0 → 66 */
const Conta66: React.FC<{ a: number }> = ({ a }) => {
  const v = Math.round(66 * eo(c01((a - S.sessenta) / 0.55)));
  return <span style={{ display: "inline-block", minWidth: 62, textAlign: "right" }}>{v}</span>;
};

// ================================================================== CENA (mesma em todos os planos; os planos só mudam a câmera)
export const CenaSite: React.FC<{ a: number }> = ({ a }) => (
  <g>
    <FundoSite a={a} />
  </g>
);
export const EtiquetasSite: React.FC<{ a: number }> = ({ a }) => (
  <>
    {/* abertura do produto: "Você sabia?" apontando o quadro da gravação */}
    <Etq a={a} t={S.ini + 0.04} ate={S.os - 0.1} x={350} y={640} rot={-5} estilo="branco" tam={40} icone={<Lampada s={40} />}>Você sabia?</Etq>
    <SetaSite x0={290} y0={688} x1={334} y1={760} k={ir(a, S.ini + 0.12, S.ini + 0.42, 0, 1) * (a < S.os - 0.1 ? 1 : 0)} curva={-0.25} />
    {/* P1: logo e 66 livros */}
    <div style={{ position: "absolute", left: 0, top: 0 }}>
      {(() => {
        const k = back(c01((a - (S.contada - 0.12)) / 0.3)), sai = c01((a - (S.cenas - 0.3)) / 0.16);
        if (k <= 0.001 || sai >= 1) return null;
        return (
          <div style={{ position: "absolute", left: 540, top: 470, transform: `translate(-50%, -50%) rotate(-3deg) scale(${f1(k * (1 - sai))})`, background: "#fff", borderRadius: 999, padding: "18px 34px", boxShadow: "0 16px 40px rgba(46,32,110,0.25)" }}>
            <Logo tam={52} />
          </div>
        );
      })()}
    </div>
    <Etq a={a} t={S.sessenta - 0.1} ate={S.cenas - 0.05} x={846} y={900} rot={5} estilo="escuro" tam={64}><Conta66 a={a} /> livros</Etq>
    <Etq a={a} t={S.cenas - 0.08} ate={S.explicacao - 0.08} x={712} y={640} rot={4} estilo="roxo" tam={46}>Cenas ilustradas</Etq>
    <Etq a={a} t={S.explicacao - 0.08} ate={S.portugues - 0.12} x={370} y={900} rot={-4} estilo="branco" tam={44}>Explicação do lado</Etq>
    <Etq a={a} t={S.portugues - 0.1} ate={S.p2 - 0.05} x={310} y={1090} rot={3} estilo="escuro" tam={44}>Português simples</Etq>
    <ListaExtras a={a} />
  </>
);

// ================================================================== PLANOS (cortes de câmera dentro do mesmo cenário)
const camSite = (z0: number, z1: number, x0: number, y0: number, x1 = x0, y1 = y0) => (a: number, de: number, ate: number): Cam =>
  [mix(z0, z1, suave(c01((a - de) / Math.max(0.1, ate - de)))), mix(x0, x1, suave(c01((a - de) / Math.max(0.1, ate - de)))), mix(y0, y1, suave(c01((a - de) / Math.max(0.1, ate - de))))];
const base = (de: number, cam: Plano["cam"], flash = false): Plano => ({
  de, mundo: "site", flash, cam,
  cena: (a) => <CenaSite a={a} />,
  cenaHtml: (a) => <><CelularSite a={a} /><EtiquetasSite a={a} /></>,
});
export const PLANOS_SITE: Plano[] = [
  // corte seco do gancho para o produto (sem clarão)
  base(S.ini, camSite(1.44, 1.5, 560, 850, 560, 836)),
  base(S.os - 0.1, camSite(1.04, 1.0, 540, 930, 540, 960)),
  base(S.cenas - 0.14, camSite(1.3, 1.34, 560, 800, 560, 790)),
  base(S.explicacao - 0.1, camSite(1.2, 1.16, 520, 960, 520, 970)),
  base(S.portugues - 0.12, camSite(1.06, 1.1, 500, 1000, 500, 990)),
  base(S.p2, camSite(1.0, 1.06, 540, 960, 540, 930)),
];
export { hs };
