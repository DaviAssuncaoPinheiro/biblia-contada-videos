// Curto 01 — "3 tipos de pessoa que Deus manda você cortar da sua vida" (vertical 1080x1920, 30 fps, ~87 s). ESTILO MASCOTE (v2).
// A ovelha é "você"; cada pessoa está presa a ela por uma corda; no fim de cada item a tesoura corta a corda.
// Zona segura do Instagram/TikTok: nada importante acima de y=260 nem abaixo de y=1660.
import React from "react";
import { AbsoluteFill, Audio, Easing, staticFile, useCurrentFrame } from "remotion";
import words from "../../../episodios/curto-01-tres-pessoas/audio/words.json";
import { COR, FONTE, TintaDefs, Etiqueta } from "../../estilo/tintaPapel";
import { Defs2 } from "../../estilo/v2/base";
import { amassa } from "../../estilo/dinamica";
import { Ov, Ps } from "../../episodios/14-trombetas-nao-sao-o-fim/comum";
import { Halo } from "../../episodios/14-trombetas-nao-sao-o-fim/elenco";
import { Brilhos, CarimboGrande, Em, Impacto, ir, q } from "../../episodios/04-como-vai-ser-o-ceu/kit";
import { Interroga, PopIn, SacoDinheiro, pk } from "../../episodios/07-juizo-final/fx";
import { Celular as Celular5, Aviaozinho, NuvemTriste } from "../../episodios/05-o-que-o-diabo-nao-pode/elenco";
import { Balao } from "../../episodios/05-o-que-o-diabo-nao-pode/comum";
import { Cama, Coracao } from "../../episodios/15-deus-guarda-suas-lagrimas/elenco";
import { Fundo, Papel, Quadro, BibliaAberta, Celular } from "../../stories/01-site/comum";
import { DAVI2, MARTA2, PEDRO2, REI2 } from "../../estilo/v2/pessoa2";

export const FPS = 30;
type Pt = [number, number];
type Palavra = { text: string; start: number; end: number; block: string };
type Bloco = { id: string; start: number; end: number };
const W = words as { total: number; blocks: Bloco[]; words: Palavra[] };
export const DURACAO = Math.min(W.total + 0.6, 89.97);
export const QUADROS_CURTO1 = Math.round(DURACAO * FPS);
const norm = (s: string) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9-]/g, "");
/** início (s, absoluto) da n-ésima ocorrência da palavra no bloco */
const w = (b: string, txt: string, n = 1) => {
  const l = W.words.filter((x) => x.block === b && norm(x.text) === norm(txt));
  if (!l[n - 1]) throw new Error(`palavra não achada: ${b} ${txt} ${n}`);
  return l[n - 1].start;
};
const T = Object.fromEntries(W.blocks.map((b) => [b.id, b.start])) as Record<string, number>;
const fala = (a: number) => {
  const p = W.words.find((x) => a >= x.start && a <= x.end);
  return p ? 0.25 + 0.6 * Math.abs(Math.sin((a - p.start) * 15)) : 0;
};
const quica = (a: number, amp = 10, f = 1.6) => Math.sin(a * Math.PI * f) * amp;
const VERM = COR.verm, TINTA = COR.tinta, AMARELO = "#f6d98a";

// ------------------------------------------------------------------ marcas de tempo
const M = {
  cortar: w("H1", "cortar"), terceira: w("H1", "terceira"), perto: w("H1", "perto"), imagina: w("H1", "imagina"),
  manda: w("H2", "Manda"), hoje: w("H2", "hoje"),
  puxa: w("P1a", "puxa"), pecado: w("P1a", "pecado"), tirou: w("P1a", "tirou"),
  saiu: w("P1b", "saiu"), mas: w("P1b", "Mas"), liga: w("P1b", "liga"), fraca: w("P1b", "fraca"), chama: w("P1b", "chama"), ri: w("P1b", "ri"), naoP: w("P1b", "não"),
  diretaB: w("P1c", "direta"), mas2: w("P1c", "más"), corrompem: w("P1c", "corrompem"), bons: w("P1c", "bons"), primeira: w("P1c", "Primeira"), tres: w("P1c", "três"),
  aparece: w("P2a", "aparece"), pedir: w("P2a", "pedir"), some: w("P2a", "some"), precisa: w("P2a", "precisa"),
  dinheiro: w("P2b", "dinheiro"), favor: w("P2b", "favor"), tempo: w("P2b", "tempo"), masD: w("P2b", "Mas"), dor: w("P2b", "dor"), celular: w("P2b", "celular"), mudo: w("P2b", "mudo"),
  prov: w("P2c", "Provérbios"), naoF: w("P2c", "não"), divida: w("P2c", "dívida"), se: w("P2c", "Se"), levam: w("P2c", "levam"), cama: w("P2c", "cama"), voceC: w("P2c", "você"),
  riF: w("P3a", "ri"), fe: w("P3a", "fé"), casa: w("P3a", "casa"),
  salmo: w("P3b", "Salmo"), feliz: w("P3b", "feliz"), assenta: w("P3b", "assenta"), roda: w("P3b", "roda"), zomb: w("P3b", "zombadores"),
  rua: w("P3c", "rua"), ta2: w("P3c", "Tá", 2), mesa: w("P3c", "mesa"),
  odiar: w("P3d", "odiar"), amando: w("P3d", "amando"), orando: w("P3d", "orando"), so: w("P3d", "Só"), rodaD: w("P3d", "roda"), naoD: w("P3d", "Não", 3), decidir: w("P3d", "decidir"), feD: w("P3d", "fé"),
  site: w("F1", "site"), biblia: w("F1", "Bíblia"), livro: w("F1", "livro"), comenta: w("F1", "Comenta"), euquero: w("F1", "EU"), mando: w("F1", "mando"),
};

// ------------------------------------------------------------------ peças
/** tesoura aberta em `ab` (0 fechada .. 1 aberta); lâminas para +x */
const Tesoura: React.FC<{ ab: number }> = ({ ab }) => {
  const ang = 4 + 22 * ab;
  const metade = (sinal: number) => (
    <g transform={`scale(1 ${sinal}) rotate(${-ang})`} stroke={TINTA} strokeWidth={5} strokeLinejoin="round">
      <path d="M-16 -9 L190 -16 Q200 -10 190 -2 L-16 9 Z" fill="#dfe5ea" />
      <path d="M10 -6 L176 -11" stroke="#ffffff" strokeWidth={3} opacity={0.8} />
      <ellipse cx={-74} cy={-22} rx={50} ry={34} fill="none" stroke={TINTA} strokeWidth={26} />
      <ellipse cx={-74} cy={-22} rx={50} ry={34} fill="none" stroke={VERM} strokeWidth={16} />
    </g>
  );
  return (<g>{metade(1)}{metade(-1)}<circle r={10} fill="#a9b3bb" stroke={TINTA} strokeWidth={4} /></g>);
};
/** corda de p0 a p1 com barriga `sag`; `corte` = tempo do corte (as duas pontas caem e somem) */
const Corda: React.FC<{ a: number; p0: Pt; p1: Pt; sag?: number; corte?: number; tensa?: number }> = ({ a, p0, p1, sag = 60, corte, tensa = 0 }) => {
  const cor = "#9a6a3f";
  const traco = (d: string, op = 1) => (
    <g opacity={op} fill="none" strokeLinecap="round">
      <path d={d} stroke={TINTA} strokeWidth={17} />
      <path d={d} stroke={cor} strokeWidth={9} />
      <path d={d} stroke="#c99a68" strokeWidth={3} strokeDasharray="10 14" />
    </g>
  );
  const s = sag * (1 - tensa);
  if (corte === undefined || a < corte) {
    const mx = (p0[0] + p1[0]) / 2, my = (p0[1] + p1[1]) / 2 + s;
    return traco(`M${p0[0]} ${p0[1]} Q${mx} ${my} ${p1[0]} ${p1[1]}`);
  }
  const k = ir(a, corte, corte + 0.55, 0, 1, Easing.out(Easing.cubic));
  const op = ir(a, corte + 0.5, corte + 0.9, 1, 0);
  const mx = (p0[0] + p1[0]) / 2, my = (p0[1] + p1[1]) / 2 + s * 0.5;
  const ponta = (p: Pt) => { const x = p[0] + (mx - p[0]) * (0.92 - 0.45 * k); const y = p[1] + (my - p[1]) * (0.92 - 0.45 * k) + 160 * k; return [x, y] as Pt; };
  const e = ponta(p0), d = ponta(p1);
  return (
    <>
      {traco(`M${p0[0]} ${p0[1]} Q${(p0[0] + e[0]) / 2} ${(p0[1] + e[1]) / 2 + 30} ${e[0]} ${e[1]}`, op)}
      {traco(`M${p1[0]} ${p1[1]} Q${(p1[0] + d[0]) / 2} ${(p1[1] + d[1]) / 2 + 30} ${d[0]} ${d[1]}`, op)}
    </>
  );
};
/** tesoura entra perto de (x,y), abre e fecha no tempo `corte` */
const Corte: React.FC<{ a: number; corte: number; x: number; y: number; rot?: number; s?: number }> = ({ a, corte, x, y, rot = -20, s = 1.15 }) => {
  const t0 = corte - 0.55;
  if (a < t0 || a > corte + 0.95) return null;
  const ent = ir(a, t0, t0 + 0.3, 1, 0, Easing.out(Easing.back(1.4)));
  const ab = a < corte - 0.18 ? 1 : ir(a, corte - 0.18, corte, 1, 0, Easing.in(Easing.quad));
  const sai = ir(a, corte + 0.6, corte + 0.95, 0, 1, Easing.in(Easing.cubic));
  return (
    <>
      <g transform={`translate(${x - 320 * ent + 260 * sai} ${y - 40 * ent - 120 * sai}) rotate(${rot}) scale(${s})`} opacity={1 - sai}>
        <g transform="translate(-188 0)"><Tesoura ab={ab} /></g>
      </g>
      <Impacto a={a} de={corte} x={x} y={y} r={90} />
    </>
  );
};
/** mesa de jantar (centro do tampo na origem) */
const Mesa: React.FC<{ w?: number }> = ({ w = 720 }) => (
  <g stroke={TINTA} strokeWidth={5} strokeLinejoin="round">
    <path d={`M${-w / 2 + 40} 20 L${-w / 2 + 50} 250 M${w / 2 - 40} 20 L${w / 2 - 50} 250`} strokeWidth={22} stroke="#7a4f2e" />
    <path d={`M${-w / 2} -16 L${w / 2} -16 L${w / 2 + 10} 34 L${-w / 2 - 10} 34 Z`} fill="#a37450" />
    <path d={`M${-w / 2 + 6} -18 L${w / 2 - 6} -18 L${w / 2 - 20} 70 Q${w / 4} 84 0 70 Q${-w / 4} 84 ${-w / 2 + 20} 70 Z`} fill="#f3e2bd" />
    <ellipse cx={-150} cy={-24} rx={70} ry={14} fill="#fffaf0" />
    <ellipse cx={150} cy={-24} rx={70} ry={14} fill="#fffaf0" />
    <path d="M-40 -30 Q0 -80 40 -30 Z" fill="#d9a35f" />
    <path d="M-160 -34 Q-150 -56 -136 -34 M140 -34 Q152 -58 168 -34" fill="#c9884a" />
    <path d="M230 -20 L236 -84 L274 -84 L280 -20 Z" fill="#b5654f" />
  </g>
);
/** relógio de bolso (tempo) */
const Relogio: React.FC = () => (
  <g stroke={TINTA} strokeWidth={5}>
    <rect x={-12} y={-82} width={24} height={20} rx={5} fill="#c9a34a" />
    <circle r={64} fill="#f6d98a" />
    <circle r={50} fill="#fffaf0" strokeWidth={3} />
    <path d="M0 0 L0 -34 M0 0 L24 10" strokeWidth={6} strokeLinecap="round" />
  </g>
);
/** "FAVOR": mão aberta pedindo */
const Favor: React.FC = () => (
  <g>
    <path d="M-70 -40 L70 -40 L76 40 L-76 40 Z" fill={AMARELO} stroke={TINTA} strokeWidth={5} strokeLinejoin="round" />
    <text y={18} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={52} fill={TINTA}>FAVOR</text>
  </g>
);
/** tela do celular com texto */
const Fone: React.FC<{ txt: string[]; cor?: string; a?: number; vibra?: number }> = ({ txt, cor = TINTA, a = 0, vibra = 0 }) => (
  <g transform={`translate(${Math.sin(a * 70) * 7 * vibra} 0) rotate(${Math.sin(a * 55) * 4 * vibra})`}>
    <Celular5>
      {txt.map((t, i) => <text key={i} y={-30 + i * 40} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={t.length > 7 ? 24 : 30} fill={cor}>{t}</text>)}
    </Celular5>
    {vibra > 0 && <g stroke={TINTA} strokeWidth={5} strokeLinecap="round" fill="none" opacity={vibra}>
      <path d="M-80 -60 q-14 30 0 60 M-100 -80 q-24 50 0 100 M80 -60 q14 30 0 60 M100 -80 q24 50 0 100" />
    </g>}
  </g>
);

// ------------------------------------------------------------------ elenco (as 3 pessoas)
const P1_ = { ...PEDRO2, tunica: "#6d5a7a", faixa: "#2f2433", manto: { tipo: "faixa" as const, cor: "#3a2d40" } };
const P2_ = { ...MARTA2, tunica: "#b98a4a", faixa: "#6b4a2a" };
const P3_ = { ...REI2, cabeca: "nenhum" as const, manto: undefined, tunica: "#8f4a3a", faixa: "#5a2d22", barba: "curta" as const };
void DAVI2;

// ------------------------------------------------------------------ texto de apoio (embaixo, centro)
type Ap = { t: number; txt: string; ate?: number };
const APOIO: Ap[] = [
  { t: T.P1b, txt: "VOCÊ *SAIU* DAQUELA VIDA" },
  { t: M.mas, txt: "MAS TEM GENTE QUE *LIGA*…" },
  { t: M.fraca - 0.5, txt: "…NA SUA *HORA FRACA*" },
  { t: M.chama, txt: "CHAMA PRO *MESMO LUGAR*" },
  { t: M.ri - 0.25, txt: "E *RI* QUANDO VOCÊ DIZ NÃO", ate: T.P1c - 0.1 },
  { t: M.dinheiro - 0.25, txt: "PEDE *DINHEIRO*…" },
  { t: M.favor - 0.3, txt: "PEDE *FAVOR*…" },
  { t: M.tempo - 0.45, txt: "PEDE O SEU *TEMPO*", ate: M.masD - 0.1 },
  { t: M.masD, txt: "MAS NO DIA DA *SUA DOR*…" },
  { t: M.celular - 0.15, txt: "…O CELULAR FICA *MUDO*", ate: T.P2c - 0.1 },
  { t: M.se, txt: "SE NÃO TIVER COM QUE PAGAR…" },
  { t: M.levam, txt: "…LEVAM ATÉ A *CAMA*", ate: T.P3a - 0.1 },
  { t: T.P3c, txt: "O ZOMBADOR *NÃO TÁ NA RUA*" },
  { t: M.ta2 - 0.05, txt: "TÁ NA *SUA MESA*", ate: T.P3d - 0.1 },
  { t: T.P3d, txt: "CORTAR *NÃO É ODIAR*" },
  { t: M.amando - 0.6, txt: "CONTINUA *AMANDO* E *ORANDO*" },
  { t: M.so - 0.05, txt: "SÓ NÃO SENTA MAIS *NA RODA*" },
  { t: M.naoD - 0.05, txt: "NÃO DEIXA A ZOMBARIA…" },
  { t: M.decidir - 0.15, txt: "…*DECIDIR A SUA FÉ*", ate: T.F1 - 0.1 },
];
const APOIO_F = APOIO.map((x, i) => {
  const prox = APOIO[i + 1]?.t ?? Infinity;
  const ate = Math.min(x.ate ?? Infinity, prox - 0.03);
  return { ...x, ate, emenda: ate >= prox - 0.03 };
});
const partes = (s: string) => s.split("*").map((p, i) => ({ p, d: i % 2 === 1 })).filter((x) => x.p);
const Apoio: React.FC<{ a: number }> = ({ a }) => {
  const i = APOIO_F.findIndex((x) => a >= x.t - 0.03 && a < x.ate);
  if (i < 0) return null;
  const x = APOIO_F[i];
  const n = x.txt.replace(/\*/g, "").length;
  const tam = Math.min(66, 980 / (n * 0.5 + 1.1));
  const k = pk(a, x.t, 0.28);
  const sai = x.emenda ? 1 : ir(a, x.ate - 0.12, x.ate, 1, 0);
  const wd = n * tam * 0.5 + tam * 1.1, h = tam * 1.36, rot = i % 2 ? 1.2 : -1.4;
  return (
    <g filter="url(#tinta)" transform={`translate(540 1585) rotate(${rot}) scale(${0.65 + 0.35 * Math.min(1.1, k)})`} opacity={Math.min(1, k * 2) * sai}>
      <path d={`M${-wd / 2 - 4} ${-h / 2 + 3} L${wd / 2 + 2} ${-h / 2 - 2} L${wd / 2 + 5} ${h / 2 + 1} L${-wd / 2 - 2} ${h / 2 + 4} Z`} fill={COR.papelClaro} stroke={TINTA} strokeWidth={5} strokeLinejoin="round" />
      <text x={0} y={tam * 0.36} fontFamily={FONTE.titulo} fontSize={tam} textAnchor="middle" letterSpacing={1}>
        {partes(x.txt).map((p, j) => <tspan key={j} fill={p.d ? VERM : TINTA}>{p.p}</tspan>)}
      </text>
    </g>
  );
};

/** cabeçalho de item: selo com o número + quadro com o tipo de pessoa */
const Cabec: React.FC<{ a: number; t: number; n: string; l1: string; l2: string; ate?: number }> = ({ a, t, n, l1, l2, ate }) => {
  const sai = ate === undefined ? 1 : ir(a, ate - 0.15, ate, 1, 0);
  const k = pk(a, t, 0.34) * sai;
  if (k <= 0.001) return null;
  return (
    <g>
      <Quadro x={560} y={430} rot={-1.5} k={k} linhas={[{ t: l1, tam: 66 }, { t: l2, tam: 84, cor: VERM }]} />
      <g transform={`translate(130 300) rotate(-8) scale(${pk(a, t + 0.12, 0.34) * sai})`} filter="url(#tintaFixa)">
        <circle r={86} fill={VERM} stroke={TINTA} strokeWidth={8} />
        <text y={42} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={124} fill={COR.papelClaro}>{n}</text>
      </g>
    </g>
  );
};

// ------------------------------------------------------------------ planos
type Cam = [number, number, number];
type Plano = { de: number; html?: (a: number) => React.ReactNode; fundo?: string; cx?: number; escuro?: (a: number) => number; cam?: (a: number, de: number, ate: number) => Cam; cena: (a: number) => React.ReactNode; hud?: (a: number) => React.ReactNode };
const leve = (z0 = 1, z1 = 1.06, x = 540, y = 1100): Plano["cam"] => (a, de, ate) => [ir(a, de, ate, z0, z1), x, y];

/** grupo de 3 pessoas atrás da ovelha, cada uma presa por uma corda */
const Grupo: React.FC<{ a: number; foco3?: number; perto?: number }> = ({ a, foco3 = 0, perto = 0 }) => {
  const x3 = 900 - 210 * perto;
  const op = 1 - 0.65 * foco3;
  const ov: Pt = [540, 1330];
  return (
    <>
      <g opacity={op}>
        <Ps id="g1" a={a} x={170} y={1240} s={1.05} {...P1_} expr="sorri" maoD={[80, -150]} olho={[12, 6]} />
        <Corda a={a} p0={[170 + 84 * 1.05, 1240 - 150 * 1.05]} p1={ov} sag={70} />
      </g>
      <g opacity={op}>
        <Ps id="g2" a={a + 0.4} x={540} y={1150} s={0.95} {...P2_} expr="calmo" maoD={[60, -120]} maoE={[-80, -170]} />
      </g>
      <Ps id="g3" a={a + 0.8} x={x3} y={1240} s={1.05 + 0.1 * perto} {...P3_} expr={perto > 0.5 ? "sorri" : "calmo"} maoE={[-80, -150]} esp olho={[-12, 6]} />
      <Corda a={a} p0={[x3 - 84 * (1.05 + 0.1 * perto), 1240 - 150 * (1.05 + 0.1 * perto)]} p1={ov} sag={70 - 40 * perto} />
    </>
  );
};

const PLANOS: Plano[] = [
  // 1 · gancho: "Três tipos de pessoa que Deus manda você cortar da sua vida."
  {
    de: 0, fundo: "ceuTarde", cx: 960, escuro: () => 0.18, cam: leve(1.0, 1.05, 540, 1150),
    hud: (a) => (
      <Quadro x={540} y={470} rot={-2} k={pk(a, 0.02, 0.32)} larg={860} linhas={[
        { t: "3 TIPOS DE PESSOA", tam: 96 },
        { t: "QUE DEUS MANDA", tam: 72 },
        { t: "VOCÊ CORTAR", tam: 128, cor: VERM, k: pk(a, M.cortar - 0.05, 0.3) },
      ]} />
    ),
    cena: (a) => (
      <>
        <Grupo a={a} />
        <Ov a={a} x={540} y={1500} s={1.75} expr={a < M.cortar ? "medo" : "surpresa"} olho={[0, -10]} maoE={[-60, -90]} maoD={[60, -90]} ss={amassa(a, [M.cortar + 0.3], 0.12)} />
        <Corte a={a} corte={M.cortar + 0.3} x={730} y={1150} rot={-28} />
      </>
    ),
  },
  // 2 · "E a terceira tá mais perto do que você imagina." — a 3ª pessoa chega do lado da ovelha
  {
    de: T.H1 + 3.7, fundo: "ceuTarde", cx: 960, escuro: (a) => 0.18 + 0.25 * ir(a, M.perto - 0.3, M.perto + 0.4, 0, 1),
    cam: (a) => [ir(a, M.terceira - 0.3, M.imagina + 0.3, 1.0, 1.22, Easing.inOut(Easing.cubic)), ir(a, M.terceira, M.imagina, 540, 640), ir(a, M.terceira, M.imagina, 1150, 1200)],
    hud: (a) => (
      <Quadro x={540} y={440} rot={1.5} k={pk(a, T.H1 + 3.75, 0.3)} linhas={[
        { t: "E A 3ª TÁ MAIS PERTO", tam: 76 },
        { t: "DO QUE VOCÊ IMAGINA", tam: 76, cor: VERM, k: pk(a, M.perto - 0.1, 0.3) },
      ]} />
    ),
    cena: (a) => {
      const perto = ir(a, M.perto - 0.35, M.perto + 0.35, 0, 1, Easing.inOut(Easing.cubic));
      return (
        <>
          <Grupo a={a} foco3={ir(a, M.terceira, M.terceira + 0.4, 0, 1)} perto={perto} />
          <Ov a={a} x={540} y={1500} s={1.75} expr="medo" olho={[14 * perto, -6]} maoE={[-60, -90]} maoD={[60, -90]} orelha={0.4 * perto} />
          <PopIn a={a} t={M.imagina} x={860} y={820 + quica(a, 8)} rot={14}><Interroga s={1.5} /></PopIn>
        </>
      );
    },
  },
  // 3 · "Manda pra quem precisa ouvir isso hoje."
  {
    de: T.H2 - 0.1, fundo: "ceuClaro", cx: 1180, cam: leve(1.0, 1.05, 540, 1200),
    hud: (a) => (
      <Quadro x={540} y={460} rot={-2} k={pk(a, T.H2 - 0.05, 0.3)} linhas={[
        { t: "MANDA PRA QUEM", tam: 92 },
        { t: "PRECISA OUVIR", tam: 92 },
        { t: "ISSO HOJE", tam: 120, cor: VERM, k: pk(a, M.hoje - 0.1, 0.3) },
      ]} />
    ),
    cena: (a) => {
      const t0 = M.manda + 0.1, t1 = t0 + 1.2;
      const k = ir(a, t0, t1, 0, 1, Easing.inOut(Easing.cubic));
      const x = 640 + 380 * k, y = 1170 - 420 * k + Math.sin(k * Math.PI) * -120;
      return (
        <>
          <Ov a={a} x={480} y={1520} s={1.9} expr="fala" boca={fala(a)} olho={[18, -16]} maoE={[-60, -90]} maoD={[86, -150]}
            objD={<g transform="rotate(10) scale(0.62)"><Fone txt={["ENVIAR"]} cor={VERM} /></g>} />
          {a >= t0 && a < t1 + 0.4 && <Em x={x} y={y} rot={-30 * k} s={1.3}><Aviaozinho /></Em>}
          <Brilhos a={a} pts={a > t1 ? [[930, 720, 16], [1000, 860, 12]] : []} />
        </>
      );
    },
  },
  // 4 · item 1: "Primeira: quem te puxa de volta pro pecado que Deus já te tirou."
  {
    de: T.P1a - 0.2, fundo: "abismo", cx: 1250, escuro: () => 0.12, cam: leve(1.0, 1.06, 540, 1250),
    hud: (a) => <Cabec a={a} t={T.P1a - 0.15} n="1" l1="QUEM TE PUXA DE VOLTA" l2="PRO PECADO" />,
    cena: (a) => {
      const puxoes = [M.puxa, M.puxa + 0.55, M.pecado + 0.2, M.tirou];
      const desl = puxoes.reduce((s, t) => s + 38 * ir(a, t, t + 0.18, 0, 1, Easing.out(Easing.cubic)), 0);
      const tranco = puxoes.some((t) => a >= t && a < t + 0.2);
      const ox = 790 - desl;
      return (
        <>
          <rect x={-100} y={1380} width={520} height={260} fill="#1c1a2a" opacity={0.25} filter="url(#nev2)" />
          {a > M.pecado - 0.1 && <Etiqueta texto="PECADO" de={q(M.pecado - 0.1)} x={230} y={1640} tam={62} rot={-4} cor={COR.papelClaro} fundo="#2b1d17" />}
          <Ps id="p1" a={a} x={260} y={1420} s={1.25} {...P1_} expr="sorri" incl={-0.08} maoD={[90, -140]} maoE={[60, -150]} olho={[14, 4]} />
          <Corda a={a} p0={[260 + 95 * 1.25, 1420 - 145 * 1.25]} p1={[ox - 40, 1360]} sag={30} tensa={tranco ? 1 : 0.6} />
          <Ov a={a} x={ox} y={1520} s={1.75} expr="medo" incl={0.12} orelha={0.6} olho={[-20, 0]} maoE={[-70, -100]} maoD={[80, -40]}
            ss={amassa(a, puxoes, 0.08, 0.2)} vira={-0.4} />
        </>
      );
    },
  },
  // 5 · "Você saiu daquela vida. Mas tem gente que liga… chama pro mesmo lugar e ri quando você diz não."
  {
    de: T.P1b - 0.12, fundo: "campo", cx: 1100,
    escuro: (a) => 0.42 * ir(a, M.fraca - 0.5, M.fraca + 0.3, 0, 1) * (1 - ir(a, M.naoP, M.naoP + 0.3, 0, 0.6)),
    cam: leve(1.0, 1.08, 540, 1250),
    cena: (a) => {
      const anda = ir(a, T.P1b, M.mas, 0, 1, Easing.out(Easing.quad));
      const tocando = a > M.liga - 0.1 && a < M.chama;
      const triste = a > M.fraca - 0.2;
      const naoT = M.naoP - 0.05;
      const ox = 300 + 200 * anda;
      return (
        <>
          <Halo x={940} y={1000} r={260} op={0.5 * (1 - ir(a, M.fraca - 0.5, M.fraca, 0, 1))} />
          <Ov a={a} x={ox} y={1520} s={1.8} passo={a < M.mas ? a * 6 : 0}
            expr={a < M.mas ? "feliz" : a < M.fraca - 0.2 ? "surpresa" : a < naoT ? "triste" : "firme"} boca={a > naoT ? fala(a) : undefined}
            olho={a > M.liga ? [22, -18] : [10, -4]} maoE={[-60, -80]} maoD={a > M.liga - 0.2 ? [86, -150] : [60, -80]} orelha={triste && a < naoT ? 0.5 : 0}
            objD={a > M.liga - 0.2 ? <g transform="rotate(12) scale(0.62)"><Fone a={a} vibra={tocando ? 1 : 0} txt={a < M.chama ? ["LIGANDO", "…"] : ["BORA?"]} cor={a < M.chama ? TINTA : VERM} /></g> : undefined} />
          <Balao x={720} y={900} texto={"BORA? SÓ HOJE…"} k={pk(a, M.chama, 0.3) * (1 - ir(a, M.ri - 0.1, M.ri, 0, 1))} tam={58} cauda={[-70, 140]} />
          <Balao x={740} y={900} texto={"KKKKKK"} k={pk(a, M.ri, 0.3)} tam={74} cauda={[-80, 140]} cor={VERM} rot={3} />
          <CarimboGrande texto="NÃO" a={a} de={naoT} x={720} y={1200} rot={-8} s={0.9} />
        </>
      );
    },
  },
  // 6 · "A Bíblia é direta: as más companhias corrompem os bons costumes. 1 Coríntios 15:33." + corte
  {
    de: T.P1c - 0.1, fundo: "ceuTarde", cx: 900, cam: leve(1.0, 1.03, 540, 1000),
    hud: (a) => (
      <>
        <Quadro x={540} y={560} rot={-1.5} k={pk(a, T.P1c, 0.3)} larg={880} pad={40} linhas={[
          { t: "A BÍBLIA É DIRETA:", tam: 60, mao: true },
          { t: "“AS MÁS COMPANHIAS", tam: 82, k: pk(a, M.mas2 - 0.1, 0.3) },
          { t: "CORROMPEM", tam: 120, cor: VERM, k: pk(a, M.corrompem - 0.1, 0.3) },
          { t: "OS BONS COSTUMES”", tam: 82, k: pk(a, M.bons - 0.1, 0.3) },
        ]} />
        {a > M.primeira - 0.1 && <Etiqueta texto="1 CORÍNTIOS 15:33" de={q(M.primeira - 0.1)} x={600} y={865} tam={64} rot={3} cor={COR.papelClaro} fundo={VERM} />}
      </>
    ),
    cena: (a) => {
      const corte = M.tres + 0.15;
      const livre = a > corte;
      const pd: Pt = [230 + 84 * 1.05, 1440 - 150 * 1.05];
      return (
        <>
          <Ps id="p1b" a={a} x={230} y={1440} s={1.05} {...P1_} expr={livre ? "espanto" : "sorri"} maoD={[84, -150]} olho={[12, 4]} />
          <Corda a={a} p0={pd} p1={[760, 1360]} sag={50} corte={corte} />
          <Ov a={a} x={800} y={1520} s={1.6} expr={livre ? "feliz" : "firme"} olho={[-14, -10]} maoE={[-60, -90]} maoD={[60, -90]} pulo={livre ? 40 * Math.max(0, Math.sin((a - corte) * 9)) * ir(a, corte, corte + 0.8, 1, 0) : 0}
            objFrente={<g transform="translate(0 -96)"><BibliaAberta s={0.9} /></g>} />
          <Corte a={a} corte={corte} x={540} y={1330} rot={-90} s={1.0} />
          <Brilhos a={a} pts={livre ? [[700, 1120, 14], [920, 1160, 16], [860, 1000, 12]] : []} />
        </>
      );
    },
  },
  // 7 · item 2: "Segunda: quem só aparece pra pedir, e some quando você precisa."
  {
    de: T.P2a - 0.25, fundo: "ceuClaro", cx: 1180, cam: leve(1.0, 1.05, 540, 1250),
    hud: (a) => <Cabec a={a} t={T.P2a - 0.2} n="2" l1="QUEM SÓ APARECE PRA PEDIR" l2="E SOME QUANDO VOCÊ PRECISA" />,
    cena: (a) => {
      const some = ir(a, M.some, M.some + 0.3, 1, 0, Easing.in(Easing.back(1.6)));
      return (
        <>
          {some > 0.001 && <PopIn a={a} t={M.aparece - 0.1} x={280} y={1460}>
            <g transform={`scale(${some})`}><Ps id="p2" a={a} x={0} y={0} s={1.2} {...P2_} expr="sorri" maoD={[130, -150]} maoE={[-70, -140]} olho={[14, 0]} boca={a > M.pedir - 0.1 && a < M.some ? 0.5 : undefined} /></g>
          </PopIn>}
          <Balao x={380} y={830} texto={"ME AJUDA?"} k={pk(a, M.pedir - 0.05, 0.3) * (1 - ir(a, M.some - 0.1, M.some, 0, 1))} tam={64} cauda={[-40, 140]} />
          <Impacto a={a} de={M.some + 0.2} x={280} y={1250} r={140} n={10} />
          <Ov a={a} x={770} y={1520} s={1.7} expr={a < M.some + 0.2 ? "feliz" : "triste"} olho={a < M.some ? [-18, -8] : [-24, 6]} maoE={[-60, -90]} maoD={[60, -90]} orelha={a > M.precisa ? 0.5 : 0} />
          <PopIn a={a} t={M.precisa} x={540} y={1050 + quica(a, 8)} rot={-10}><Interroga s={1.3} /></PopIn>
        </>
      );
    },
  },
  // 8 · "Pede dinheiro, pede favor, pede o seu tempo."
  {
    de: T.P2b - 0.15, fundo: "ceuClaro", cx: 1180, cam: leve(1.02, 1.08, 540, 1250),
    cena: (a) => {
      const itens: [number, React.ReactNode][] = [[M.dinheiro, <SacoDinheiro key="s" />], [M.favor, <Favor key="f" />], [M.tempo, <Relogio key="r" />]];
      return (
        <>
          <Ps id="p2b" a={a} x={260} y={1440} s={1.2} {...P2_} expr="sorri" maoD={[130, -150]} maoE={[-70, -140]} olho={[14, 0]} boca={fala(a) * 0.6} />
          {itens.map(([t, el], i) => {
            const k = ir(a, t + 0.25, t + 0.9, 0, 1, Easing.inOut(Easing.cubic));
            if (a < t - 0.05) return null;
            const x = 760 - 330 * k, y = 1180 - 170 * i * (1 - k) - Math.sin(k * Math.PI) * 140 + 60 * k;
            return <PopIn key={i} a={a} t={t - 0.05} x={x} y={y} s={1.1 - 0.35 * k}>{el}</PopIn>;
          })}
          <Ov a={a} x={800} y={1520} s={1.7} expr={a < M.tempo ? "doce" : "surpresa"} olho={[-22, -12]} maoE={[-90, -120]} maoD={[60, -90]} />
        </>
      );
    },
  },
  // 9 · "Mas no dia da sua dor, o celular dessa pessoa fica mudo."
  {
    de: M.masD - 0.08, fundo: "ceuTarde", cx: 900, escuro: () => 0.3, cam: leve(1.0, 1.12, 540, 1300),
    cena: (a) => {
      const mudo = a > M.mudo - 0.05;
      return (
        <>
          <Em x={520} y={930} s={1.7}><NuvemTriste a={a} k={Math.min(1, pk(a, M.dor - 0.2, 0.4))} /></Em>
          <Ov a={a} x={540} y={1530} s={1.85} expr="chora" lagrima={1} orelha={0.6} olho={[18, -12]} maoE={[-60, -90]} maoD={[86, -150]}
            objD={<g transform="rotate(10) scale(0.7)"><Fone txt={mudo ? ["SEM", "RESPOSTA"] : ["CHAMANDO", "…"]} cor={mudo ? VERM : TINTA} /></g>} />
          {mudo && <PopIn a={a} t={M.mudo} x={720} y={1060}><g stroke={VERM} strokeWidth={18} strokeLinecap="round"><path d="M-50 -50 L50 50 M50 -50 L-50 50" /></g></PopIn>}
        </>
      );
    },
  },
  // 10 · Provérbios 22: "não fique de fiador... levam até a cama debaixo de você" + corte
  {
    de: T.P2c - 0.15, fundo: "ep15/quarto", cx: 900, cam: leve(1.0, 1.04, 540, 1150),
    hud: (a) => (
      <>
        <Quadro x={540} y={540} rot={-1.5} k={pk(a, T.P2c - 0.1, 0.3) * (1 - ir(a, M.levam - 0.2, M.levam, 0, 1))} larg={860} pad={40} linhas={[
          { t: "PROVÉRBIOS 22 AVISA:", tam: 60, mao: true },
          { t: "“NÃO FIQUE DE FIADOR", tam: 80, k: pk(a, M.naoF - 0.1, 0.3) },
          { t: "DA DÍVIDA", tam: 116, cor: VERM, k: pk(a, M.divida - 0.15, 0.3) },
          { t: "DOS OUTROS”", tam: 80, k: pk(a, M.divida + 0.3, 0.3) },
        ]} />
        {a > M.prov && <Etiqueta texto="PROVÉRBIOS 22:26-27" de={q(M.prov + 0.6)} x={560} y={830} tam={58} rot={3} cor={COR.papelClaro} fundo={VERM} />}
      </>
    ),
    cena: (a) => {
      const puxa = ir(a, M.cama - 0.15, M.cama + 0.45, 0, 1, Easing.in(Easing.cubic));
      const cai = ir(a, M.cama + 0.2, M.cama + 0.5, 0, 1, Easing.in(Easing.quad));
      const corte = M.voceC + 0.35;
      const camaX = 450 + 330 * puxa;
      const pd: Pt = [880, 1230];
      return (
        <>
          <Em x={camaX} y={1520} s={0.95}><Cama w={640} /></Em>
          <Corda a={a} p0={[camaX + 290, 1400]} p1={pd} sag={40} corte={corte} />
          <Ps id="p2c" a={a} x={950} y={1480} s={1.0} {...P2_} expr="sorri" maoE={[-90, -150]} esp olho={[-10, 4]} />
          <Ov a={a} x={430} y={1520 - 200 * (1 - cai) + 0} s={1.5} sentada={cai < 1} expr={cai > 0 ? "surpresa" : "doce"} olho={[10, -10]} rot={-20 * cai * (1 - ir(a, M.cama + 0.6, M.cama + 0.9, 0, 1))}
            ss={amassa(a, [M.cama + 0.5], 0.2)} maoE={[-80, -120]} maoD={[80, -120]} />
          <Corte a={a} corte={corte} x={830} y={1330} rot={-60} s={1.0} />
        </>
      );
    },
  },
  // 11 · item 3: "E a terceira: quem ri da sua fé dentro da sua própria casa."
  {
    de: T.P3a - 0.25, fundo: "ep15/quarto", cx: 760, cam: leve(1.0, 1.05, 540, 1300),
    hud: (a) => <Cabec a={a} t={T.P3a - 0.2} n="3" l1="QUEM RI DA SUA FÉ" l2="DENTRO DA SUA CASA" />,
    cena: (a) => <CenaMesa a={a} ri={M.riF} />,
  },
  // 12 · "Salmo 1:1: feliz o homem que não se assenta na roda dos zombadores."
  {
    de: T.P3b - 0.15, fundo: "ceuClaro", cx: 1180, cam: leve(1.0, 1.04, 540, 1100),
    hud: (a) => (
      <>
        <Quadro x={540} y={600} rot={1.5} k={pk(a, T.P3b - 0.1, 0.3)} larg={880} pad={40} linhas={[
          { t: "“FELIZ O HOMEM", tam: 84, k: pk(a, M.feliz - 0.1, 0.3) },
          { t: "QUE NÃO SE ASSENTA", tam: 76, k: pk(a, M.assenta - 0.3, 0.3) },
          { t: "NA RODA DOS", tam: 76, k: pk(a, M.roda - 0.1, 0.3) },
          { t: "ZOMBADORES”", tam: 118, cor: VERM, k: pk(a, M.zomb - 0.1, 0.3) },
        ]} />
        <Etiqueta texto="SALMO 1:1" de={q(M.salmo)} x={540} y={330} tam={76} rot={-3} cor={COR.papelClaro} fundo={VERM} />
      </>
    ),
    cena: (a) => (
      <>
        <Halo x={540} y={1300} r={300} op={0.6} />
        <Ov a={a} x={540} y={1540} s={1.75} expr="doce" olho={[0, 18]} maoE={[-54, -92]} maoD={[54, -92]}
          objFrente={<g transform="translate(0 -100)"><BibliaAberta s={1.05} /></g>} />
      </>
    ),
  },
  // 13 · "Às vezes o zombador não tá na rua."
  {
    de: T.P3c - 0.15, fundo: "ep15/portao", cx: 960, cam: leve(1.0, 1.06, 540, 1200),
    cena: (a) => (
      <>
        <PopIn a={a} t={M.rua - 0.1} x={540} y={1200}><g stroke={VERM} strokeWidth={26} strokeLinecap="round" filter="url(#tintaFixa)"><path d="M-130 -130 L130 130 M130 -130 L-130 130" /></g></PopIn>
        <PopIn a={a} t={T.P3c + 0.2} x={300} y={1100 + quica(a, 8)} rot={-12}><Interroga s={1.2} /></PopIn>
        <PopIn a={a} t={T.P3c + 0.5} x={800} y={1050 + quica(a + 0.4, 8)} rot={12}><Interroga s={1.5} /></PopIn>
      </>
    ),
  },
  // 14 · "Tá na sua mesa." — zoom no zombador
  {
    de: M.ta2 - 0.08, fundo: "ep15/quarto", cx: 760, escuro: () => 0.22,
    cam: (a) => [ir(a, M.ta2, M.mesa + 0.4, 1.0, 1.35, Easing.inOut(Easing.cubic)), 300, 1200],
    cena: (a) => (
      <>
        <CenaMesa a={a} ri={M.ta2 - 0.3} />
        {a > M.mesa && (() => {
          const k = ir(a, M.mesa, M.mesa + 0.45, 0, 1);
          const L = 1500;
          return <ellipse cx={290} cy={1150} rx={230} ry={320} fill="none" stroke={VERM} strokeWidth={14} strokeDasharray={L} strokeDashoffset={L * (1 - k)} filter="url(#tintaFixa)" transform="rotate(-8 290 1150)" />;
        })()}
      </>
    ),
  },
  // 15 · "Cortar, aqui, não é odiar. Você continua amando e orando por essa pessoa."
  {
    de: T.P3d - 0.15, fundo: "ep15/quarto", cx: 760, cam: leve(1.0, 1.05, 540, 1250),
    cena: (a) => {
      const reza = a > M.orando - 0.15;
      return (
        <>
          <CenaMesa a={a} ri={-10} sentada={false} rezando={reza} calmo={a > M.amando} />
          {[0, 1, 2].map((i) => {
            const t0 = M.amando + i * 0.8;
            const k = ir(a, t0, t0 + 1.4, 0, 1, Easing.inOut(Easing.cubic));
            if (a < t0 || k >= 1) return null;
            return <Em key={i} x={780 - 470 * k} y={1100 - 160 * Math.sin(k * Math.PI)} s={0.9} op={Math.min(1, (1 - k) * 4)}><Coracao s={0.9} /></Em>;
          })}
        </>
      );
    },
  },
  // 16 · "Só não senta mais na roda." — a ovelha levanta e sai; a tesoura corta a última corda
  {
    de: M.so - 0.12, fundo: "ep15/quarto", cx: 760, cam: leve(1.0, 1.04, 540, 1250),
    cena: (a) => {
      const corte = M.rodaD + 0.15;
      const anda = ir(a, M.so + 0.1, M.rodaD + 0.6, 0, 1, Easing.inOut(Easing.cubic));
      return <CenaMesa a={a} ri={-10} sentada={false} sai={anda} corte={corte} />;
    },
  },
  // 17 · "Não deixa a zombaria decidir a sua fé."
  {
    de: M.naoD - 0.1, fundo: "gloria", cx: 960, cam: leve(1.0, 1.06, 540, 1200),
    cena: (a) => (
      <>
        <Halo x={540} y={1200} r={380 + 30 * Math.sin(a * 2)} op={0.8} />
        <Ov a={a} x={540} y={1560} s={2.0} expr="firme" olho={[0, -14]} maoE={[-54, -92]} maoD={[54, -92]} ss={amassa(a, [M.feD], 0.1)}
          objFrente={<g transform="translate(0 -100) rotate(-3)"><BibliaAberta s={1.1} /></g>} />
        <Brilhos a={a} pts={a > M.decidir ? [[260, 980, 18], [820, 940, 20], [880, 1240, 14], [210, 1260, 14]] : []} />
      </>
    ),
  },
  // 18 · CTA: "Eu fiz um site com a Bíblia inteira pra você ler, livro por livro. Comenta EU QUERO que eu te mando o link."
  // mostra a gravação do site no celular (é texto, não vídeo)
  {
    de: T.F1 - 0.15, fundo: "ceuClaro", cx: 700, cam: () => [1, 540, 960],
    html: (a) => (
      <Celular a={a} x={350} y={560} larg={380} k={ir(a, T.F1 - 0.1, T.F1 + 0.35, 0, 1, Easing.out(Easing.back(1.2)))} rot={ir(a, T.F1, T.F1 + 0.6, 5, 1.5)} clipes={[
        { arq: "A", de: M.site - 0.2, ini: 0.3, vel: 1.4 },
        { arq: "B1", de: M.livro - 0.1, ini: 0.45, vel: 2.1 },
        { arq: "B3", de: M.comenta, ini: 0.15, vel: 1.2 },
      ]} />
    ),
    hud: (a) => (
      <>
        <Quadro x={540} y={360} rot={-2} k={pk(a, T.F1 - 0.1, 0.3)} larg={820} linhas={[
          { t: "EU FIZ UM SITE", tam: 84 },
          { t: "COM A BÍBLIA INTEIRA", tam: 80, cor: VERM, k: pk(a, M.biblia - 0.1, 0.3) },
        ]} />
        <Quadro x={560} y={1470} rot={-2} k={pk(a, M.livro - 0.1, 0.3) * (1 - ir(a, M.comenta - 0.12, M.comenta, 0, 1))} pad={24} fundo={AMARELO} linhas={[{ t: "PRA LER, LIVRO POR LIVRO", tam: 60 }]} />
        <g transform={`translate(540 1400) rotate(-3) scale(${1 + 0.04 * Math.sin(Math.max(0, a - M.euquero) * 7)})`}>
          <Quadro x={0} y={0} rot={0} k={pk(a, M.comenta - 0.05, 0.32)} fundo={VERM} pad={30} linhas={[
            { t: "COMENTA", tam: 70, cor: COR.papelClaro },
            { t: "EU QUERO", tam: 140, cor: COR.papelClaro, k: pk(a, M.euquero - 0.05, 0.3) },
          ]} />
        </g>
        <Quadro x={540} y={1610} rot={1.5} k={pk(a, M.mando - 0.1, 0.3)} pad={20} linhas={[{ t: "QUE EU TE MANDO O LINK", tam: 54 }]} />
      </>
    ),
    cena: () => null,
  },
];

/** cena da mesa (item 3): zombador à esquerda rindo e apontando; ovelha à direita com a Bíblia */
const CenaMesa: React.FC<{ a: number; ri: number; sentada?: boolean; rezando?: boolean; calmo?: boolean; sai?: number; corte?: number }> = ({ a, ri, sentada = true, rezando, calmo, sai = 0, corte }) => {
  const rindo = a > ri && !calmo && corte === undefined;
  const ox = 790 + 260 * sai;
  const pz: Pt = [300 + 110 * 1.15, 1330 - 150 * 1.15];
  return (
    <>
      <Ps id="z" a={a} x={300} y={1330} s={1.15} {...P3_} expr={rindo ? "sorri" : calmo ? "calmo" : "fala"} dedoD={rindo} maoD={[120, -170]} maoE={[-70, rindo ? -230 : -140]}
        boca={rindo ? 0.4 + 0.4 * Math.abs(Math.sin(a * 14)) : undefined} incl={rindo ? Math.sin(a * 12) * 0.03 : 0} olho={[16, 4]} />
      {corte !== undefined && <Corda a={a} p0={pz} p1={[ox - 60, 1330]} sag={60} corte={corte} />}
      <Em x={540} y={1400} s={1}><Mesa w={760} /></Em>
      <Ov a={a} x={ox} y={sentada ? 1440 : 1520} s={1.55} sentada={sentada} expr={rezando ? "reza" : rindo ? "triste" : calmo ? "doce" : "firme"} esp
        olho={[16, -6]} orelha={rindo ? 0.5 : 0} passo={sai > 0 && sai < 1 ? a * 6 : 0}
        maoE={rezando ? [-10, -110] : [-54, -92]} maoD={rezando ? [10, -110] : [54, -92]}
        objFrente={!rezando && sai === 0 ? <g transform="translate(0 -100)"><BibliaAberta s={0.85} /></g> : undefined} />
      <Balao x={420} y={780} texto={"KKK… VAI ORAR\nDE NOVO?"} k={pk(a, ri + 0.15, 0.3) * (rindo ? 1 : 0)} tam={58} cauda={[-60, 150]} cor={VERM} />
      {corte !== undefined && <Corte a={a} corte={corte} x={600} y={1240} rot={-70} s={1.0} />}
    </>
  );
};

/** câmera vertical: zoom z em torno de (x,y) */
const camCssV = ([z, x, y]: Cam): React.CSSProperties => {
  const cx = Math.min(Math.max(x, 540 / z), 1080 - 540 / z);
  const cy = Math.min(Math.max(y, 960 / z), 1920 - 960 / z);
  return { transform: `translate(540px, 960px) scale(${z}) translate(${-cx}px, ${-cy}px)`, transformOrigin: "0 0" };
};

const Cena: React.FC<{ p: Plano; a: number; ate: number }> = ({ p, a, ate }) => {
  const cam = p.cam ? p.cam(a, p.de, ate) : ([1, 540, 960] as Cam);
  const esc = p.escuro?.(a) ?? 0;
  return (
    <AbsoluteFill style={{ background: COR.papel, overflow: "hidden" }}>
      <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920, ...camCssV(cam) }}>
        <Fundo n={p.fundo ?? "ceuClaro"} cx={p.cx ?? 1180} />
        <svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
          {esc > 0 && <rect x={-400} y={-400} width={1880} height={2720} fill="#1c1a2a" opacity={esc} />}
          {p.cena(a)}
        </svg>
      </div>
    </AbsoluteFill>
  );
};

export const Curto1: React.FC<{ semAudio?: boolean }> = ({ semAudio }) => {
  const a = useCurrentFrame() / FPS;
  let i = 0;
  while (i + 1 < PLANOS.length && PLANOS[i + 1].de <= a) i++;
  const p = PLANOS[i], ate = PLANOS[i + 1]?.de ?? DURACAO;
  const flash = ir(a, p.de, p.de + 0.12, 0.35, 0);
  return (
    <AbsoluteFill style={{ background: COR.papel }}>
      <svg width={0} height={0} style={{ position: "absolute" }}><TintaDefs /><Defs2 /></svg>
      <Cena p={p} a={a} ate={ate} />
      {p.html?.(a)}
      <svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
        {p.hud?.(a)}
        <Apoio a={a} />
        {i > 0 && flash > 0 && <rect width={1080} height={1920} fill="#fffaf0" opacity={flash} />}
      </svg>
      <Papel />
      {!semAudio && <Audio src={staticFile("curtos/01-tres-pessoas/mix.wav")} />}
    </AbsoluteFill>
  );
};

/** início de cada plano (para folhas de contato) */
export const INICIOS_CURTO1 = PLANOS.map((p) => p.de);
/** capa vertical: a ovelha com as 3 cordas e a tesoura, título curto */
export const CapaCurto1: React.FC = () => {
  const a = 5;
  return (
    <AbsoluteFill style={{ background: COR.papel, overflow: "hidden" }}>
      <svg width={0} height={0} style={{ position: "absolute" }}><TintaDefs ferver={false} /><Defs2 /></svg>
      <Fundo n="ceuTarde" cx={960} />
      <svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0 }}>
        <rect width={1080} height={1920} fill="#1c1a2a" opacity={0.18} />
        <g transform="translate(540 1180) scale(0.82) translate(-540 -1250)">
          <Grupo a={a} />
          <Ov a={a} x={540} y={1500} s={1.75} expr="medo" olho={[0, -10]} maoE={[-60, -90]} maoD={[60, -90]} />
          <g transform="translate(800 1110) rotate(-62) scale(1.0) translate(-188 0)"><Tesoura ab={0.85} /></g>
        </g>
        <Quadro x={540} y={560} rot={-2} larg={760} linhas={[
          { t: "3 PESSOAS", tam: 104 },
          { t: "PRA CORTAR", tam: 104, cor: VERM },
          { t: "DA SUA VIDA", tam: 70 },
        ]} />
      </svg>
      <Papel />
    </AbsoluteFill>
  );
};
