// Curto 04 — TEMPLO: H1 (gancho) · N1 (deserto → Jerusalém → subida ao pináculo) · N2 (na borda: "pula", "está escrito", sonho dos anjos).
// Trecho: 0,00 s até T.N2b (22,88 s). Elenco e cenário do pináculo em ./elenco.tsx.
import { React, Easing, T, M, W, w, ir, pk, q, Ps, JESUS2, ANJO2, Quadro, Seta, Etiqueta, Brilhos, Impacto, tremor, VERM, TINTA, FONTE, L, COR } from "./comum";
import type { Plano, Pt } from "./comum";
import { PaginaSalmo, Tira, TIRA, PAG, TIRA_TXT } from "./pagina";
import { Tentador2, Garra, MaoT, CenaPinaculo, CeuAlto, Jerusalem, JER, PIN, TT } from "./elenco";
import type { ExprT } from "./elenco";
import { acao, congela, arco } from "../../estilo/dinamica";
import { Nuvem2, Pedra2, Tufos, Morro2 } from "../../estilo/v2/cenario2";

const lin = (x: number) => x;
const DEUS2 = w("N2", "Deus", 2); // 17,86 — "Deus vai mandar os anjos"
const io = Easing.inOut(Easing.cubic);
const out = Easing.out(Easing.cubic);
const c01 = (v: number) => Math.min(1, Math.max(0, v));
const hs = (i: number, k = 0) => { const v = Math.sin(i * 127.1 + k * 311.7 + 0.5) * 43758.5453; return v - Math.floor(v); };
const f1 = (n: number) => n.toFixed(1);

/** boca do Tentador: abre nas palavras faladas entre de e ate */
const fala = (a: number, de: number, ate: number) => {
  if (a < de || a > ate) return 0.1;
  const w = W.words.find((x) => a >= x.start - 0.03 && a < x.end);
  return w ? 0.35 + 0.65 * Math.abs(Math.sin((a - w.start) * 15 + 0.6)) : 0.12;
};
/** piscada do Tentador (0..1), defasada por k */
const piscaT = (a: number, k = 0) => { const f = (Math.floor(a * 30) + k * 37) % 103; return f < 2 ? 1 : f < 3 ? 0.6 : 0; };

type TP = React.ComponentProps<typeof Tentador2>;
/** Tentador posicionado: pés em (x,y), escala s */
const Tt: React.FC<TP & { x: number; y: number; s: number; rot?: number }> = ({ x, y, s, rot = 0, ...p }) => (
  <g transform={`translate(${f1(x)} ${f1(y)}) rotate(${f1(rot)}) scale(${s})`} filter="url(#t2)"><Tentador2 {...p} /></g>
);

/** letreiro grande de impacto (fonte título, contorno de tinta) */
const Grita: React.FC<{ x: number; y: number; txt: string; tam: number; k: number; cor?: string; rot?: number }> = ({ x, y, txt, tam, k, cor = VERM, rot = -4 }) => {
  if (k <= 0.001) return null;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${k})`} filter="url(#tintaFixa)">
      <text y={tam * 0.36} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={tam} fill={TINTA} stroke={TINTA} strokeWidth={30} strokeLinejoin="round" transform="translate(10 12)" opacity={0.3}>{txt}</text>
      <text y={tam * 0.36} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={tam} fill={cor} stroke={TINTA} strokeWidth={22} strokeLinejoin="round" paintOrder="stroke" letterSpacing={4}>{txt}</text>
    </g>
  );
};

/** rajada de areia/vento que cobre a tela (k 0..1) — transição deserto → Jerusalém */
const Rajada: React.FC<{ a: number; k: number; dir?: number }> = ({ a, k, dir = -1 }) => {
  if (k <= 0.005) return null;
  return (
    <g>
      <rect x={-400} y={-400} width={1880} height={2720} fill="#ead7a8" opacity={Math.pow(k, 1.6)} />
      {Array.from({ length: 22 }, (_, i) => {
        const v = 900 + hs(i, 1) * 900, y = -100 + hs(i, 2) * 2100;
        const x = 540 - dir * 1500 + dir * ((a * v + hs(i, 3) * 3000) % 3000);
        const r = (0.9 + hs(i, 4) * 1.4) * (0.5 + k);
        return (
          <g key={i} opacity={Math.min(1, k * 2.2)}>
            <Nuvem2 x={x} y={y} s={r} cor={i % 2 ? "#e2c98f" : "#ecd8a8"} espelha={dir > 0} />
          </g>
        );
      })}
      {Array.from({ length: 16 }, (_, i) => {
        const y = hs(i, 7) * 1920, x = 540 - dir * 900 + dir * ((a * 2600 + hs(i, 8) * 2400) % 2400);
        return <path key={`v${i}`} d={`M${f1(x)} ${f1(y)} q${-dir * 120} -30 ${-dir * 260} 0`} stroke={L} strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.55 * Math.min(1, k * 2)} />;
      })}
    </g>
  );
};

/** verso da tira com a escrita do outro lado vazando (espelhada e borrada: dá curiosidade, ninguém lê) */
const TiraVerso: React.FC<{ vira?: number }> = ({ vira = 0 }) => (
  <g>
    <Tira verso vira={vira} />
    <g transform={`scale(1 ${f1(1 - Math.abs(vira) * 0.85)})`}><text x={0} y={15} textAnchor="middle" fontFamily={FONTE.mao} fontSize={50} fill="#3a281d" opacity={0.2} transform="scale(-1 1)" filter="url(#tpBlur)">{TIRA_TXT}</text></g>
  </g>
);

/** fundo de papel morno com vinheta roxa (gancho) */
const FundoGancho: React.FC<{ a: number; raios?: number; soDefs?: boolean }> = ({ a, raios = 0, soDefs }) => (
  <g>
    <defs>
      <radialGradient id="tpVin" cx={540} cy={980} r={1150} gradientUnits="userSpaceOnUse">
        <stop offset={0.3} stopColor="#2f2140" stopOpacity={0} /><stop offset={1} stopColor="#2f2140" stopOpacity={0.62} />
      </radialGradient>
      <filter id="tpBlur" x="-20%" y="-60%" width="140%" height="220%"><feGaussianBlur stdDeviation={8} /></filter>
      <filter id="tpBlur2" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation={7} /></filter>
    </defs>
    {!soDefs && <g>
    <rect x={-400} y={-400} width={1880} height={2720} fill="#ecdcb8" />
    {raios > 0.01 && (
      <g transform={`translate(540 1000) rotate(${a * 6})`} opacity={raios}>
        {Array.from({ length: 18 }, (_, i) => <path key={i} d="M0 0 L-90 -1500 L90 -1500 Z" fill="#fff3cf" transform={`rotate(${i * 20})`} opacity={0.55} />)}
      </g>
    )}
    <circle cx={540} cy={1000} r={620} fill="#fff6de" opacity={0.6} filter="url(#nev2)" />
    <rect x={-400} y={-400} width={1880} height={2720} fill="url(#tpVin)" />
    </g>}
  </g>
);

// ================================================================== H1 — o gancho (começa em a = −0,4: abertura antes da voz)
// Quadro 0: no alto do templo. O Tentador em plano médio, sorriso torto, segura a página do Salmo 91 na mão direita e corta a
// linha com a tesoura na esquerda; Jesus sereno ao fundo, à esquerda. "pulou" (2,37) = snip: a tira sai voando de costas.
const SNIP = M.pulouH; // 2,37 — "pulou": a tira se solta
const A0 = -1.3; // início da "pré-roll" (o último plano do vídeo toca de −1,3 a −0,4 pra emendar o loop)
const TG = { x: 625, y: 1985, s: 2.85 }; // Tentador: pés (fora do quadro) e escala
const PG = { x: 872, y: 1185, s: 0.46 }; // página na mão dele
const rotPg = (aa: number) => 7 + Math.sin(aa * 1.6) * 1.4;
const yPg = (aa: number) => PG.y + Math.sin(aa * 1.6 + 0.8) * 8;
/** posição na tela de um ponto local da página */
const naTela = (p: Pt, aa: number): Pt => {
  const r = (rotPg(aa) * Math.PI) / 180;
  return [PG.x + (p[0] * Math.cos(r) - p[1] * Math.sin(r)) * PG.s, yPg(aa) + (p[0] * Math.sin(r) + p[1] * Math.cos(r)) * PG.s];
};
/** ponto da tela → coordenadas locais do Tentador */
const noT = ([x, y]: Pt): Pt => [(x - TG.x) / TG.s, (y - TG.y) / TG.s];
const corteH = (aa: number) => (aa >= SNIP ? 1 : ir(aa, A0, SNIP, 0.02, 0.985, lin));
const abreH = (aa: number) => {
  const osc = (t: number) => 0.5 + 0.45 * Math.cos(t * Math.PI * 2 * 2.7);
  if (aa < SNIP - 0.26) return osc(aa);
  if (aa < SNIP - 0.06) return ir(aa, SNIP - 0.26, SNIP - 0.1, osc(SNIP - 0.26), 1);
  return ir(aa, SNIP - 0.06, SNIP, 1, 0, lin);
};
const G_ROT = -12, G_S = 2.9; // garra dentro da página

/** a linha da tira ainda na página, com o texto escondido pela sombra da garra (ninguém lê no gancho) */
const TiraNaPagina: React.FC<{ corte: number }> = ({ corte }) => {
  const cx = -TIRA.w / 2 + TIRA.w * corte;
  return (
    <g transform={`translate(${TIRA.x} ${TIRA.y})`}>
      <rect x={-TIRA.w / 2} y={-TIRA.h / 2} width={TIRA.w} height={TIRA.h} fill="#fbf3df" />
      <text x={-PAG.w / 2 + 92 - TIRA.x} y={15} fontFamily={FONTE.mao} fontSize={50} fill="#3a281d" opacity={0.4} filter="url(#tpBlur)">{TIRA_TXT}</text>
      <ellipse cx={cx - 120} cy={6} rx={380} ry={74} fill="#2f2140" opacity={0.5} filter="url(#bri2)" />
      <path d={`M${-TIRA.w / 2} ${-TIRA.h / 2} L${cx} ${-TIRA.h / 2} M${-TIRA.w / 2} ${TIRA.h / 2} L${cx} ${TIRA.h / 2}`} stroke={L} strokeWidth={5} />
      <path d={`M${cx} ${-TIRA.h / 2} L${TIRA.w / 2} ${-TIRA.h / 2} M${cx} ${TIRA.h / 2} L${TIRA.w / 2} ${TIRA.h / 2}`} stroke={L} strokeWidth={4} strokeDasharray="12 12" opacity={0.6} />
    </g>
  );
};

/** alto do templo visto de perto: céu, morros, Jerusalém lá embaixo à direita, piso de pedra vindo até a câmera, mureta e coluna atrás */
const FundoAlto: React.FC<{ a: number }> = ({ a }) => {
  const ex = (y: number) => 980 + ((y - 1290) / 660) * 420; // borda do piso (à direita é o abismo)
  const piso = `M-300 1290 L${ex(1290)} 1290 L${ex(2000)} 2000 L-300 2000 Z`;
  return (
    <g>
      <CeuAlto a={a + 20} sol={false} />
      <circle cx={975} cy={640} r={160} fill="#fff3c8" opacity={0.55} filter="url(#nev2)" />
      <circle cx={975} cy={640} r={52} fill="#fbe2a0" stroke={L} strokeWidth={5} />
      <Morro2 d="M-300 1060 C-60 990 220 1010 460 975 C700 940 940 975 1400 1030 L1400 2400 L-300 2400 Z" cor="#cfd6b0" longe />
      <Morro2 d="M-300 1150 C40 1110 380 1135 640 1110 C880 1090 1100 1115 1400 1140 L1400 2400 L-300 2400 Z" cor="#dcd5a8" longe />
      <Jerusalem x={1010} y={1720} s={0.42} longe />
      <rect x={-300} y={1090} width={1700} height={1400} fill="#eef3f2" opacity={0.36} />
      {/* mureta com ameias + coluna do pórtico */}
      <g stroke={L} strokeWidth={4} strokeLinejoin="round">
        <path d={`M-300 1300 L-300 1196 ${Array.from({ length: 9 }, (_, i) => { const x = -300 + i * 92; return `L${x} 1196 L${x} 1160 L${x + 52} 1160 L${x + 52} 1196`; }).join(" ")} L520 1196 L520 1300 Z`} fill="#ecd9ae" />
        <path d="M-300 1246 L520 1246" stroke="#b99a68" strokeWidth={2.6} />
        <path d="M520 1196 L548 1182 L548 1290 L520 1300 Z" fill="#d2b884" />
        <rect x={0} y={-300} width={70} height={1496} fill="#f8eed6" />
        <path d="M18 -300 L18 1190 M50 -300 L50 1190" stroke="#b99a68" strokeWidth={2.6} opacity={0.6} />
        <rect x={-14} y={1166} width={98} height={30} fill="#e3b150" />
      </g>
      {/* piso de pedra vindo até a câmera */}
      <path d={piso} fill="#f6ead0" stroke={L} strokeWidth={5} strokeLinejoin="round" />
      <clipPath id="tpPiso"><path d={piso} /></clipPath>
      <g clipPath="url(#tpPiso)" stroke="#c9ad7c" strokeWidth={3} fill="none">
        {[1330, 1390, 1480, 1610, 1790].map((y) => <path key={y} d={`M-300 ${y} L1400 ${y}`} />)}
        {[-1.2, -0.7, -0.3, 0.1, 0.5, 0.9].map((k, i) => <path key={i} d={`M${540 + k * 500} 1290 L${540 + k * 1500} 2000`} />)}
      </g>
      <path d={`M${ex(1290)} 1290 L${ex(2000)} 2000`} stroke={L} strokeWidth={26} strokeLinecap="round" />
      <path d={`M${ex(1290)} 1290 L${ex(2000)} 2000`} stroke="#e3b150" strokeWidth={15} strokeLinecap="round" />
      <rect x={-400} y={-400} width={1880} height={2720} fill="url(#tpVin)" opacity={0.55} />
    </g>
  );
};

const cenaGancho = (a: number) => {
  const aa = congela(a, [SNIP], 3);
  const [tx, ty] = tremor(a, [SNIP], 20, 0.4);
  const rot = rotPg(aa), corte = corteH(aa);
  // garra (coordenadas da página)
  const gx = -TIRA.w / 2 + TIRA.w * corte, gy = TIRA.y - TIRA.h / 2;
  const sai = ir(a, SNIP + 0.12, SNIP + 0.45, 0, -520, Easing.in(Easing.cubic));
  const gr = (G_ROT * Math.PI) / 180;
  const palmaPg: Pt = [gx + sai + (-160 * Math.cos(gr) - 6 * Math.sin(gr)) * G_S, gy + (-160 * Math.sin(gr) + 6 * Math.cos(gr)) * G_S];
  const maoE = noT(naTela(palmaPg, aa));
  const maoD = noT(naTela([PAG.w / 2 + 30, -90], aa));
  // Tentador: olha a página cortando, encara a câmera no "diabo", ri no snip
  const encara = ir(a, M.diaboH - 0.2, M.diaboH + 0.1, 0, 1);
  const ri = a > SNIP ? Math.exp(-3 * (a - SNIP)) : 0;
  const vira = 0.25 * (1 - encara) + 0.12 * Math.sin(a * 2.1) - 0.15 * encara;
  const olhar = 0.8 * (1 - encara);
  // tira voando (de costas)
  const ini = naTela([0, TIRA.y], SNIP);
  const [fx, fy] = arco(a, SNIP + 0.1, SNIP + 0.5, ini, [1380, 560], 260, Easing.in(Easing.quad));
  const pv = c01((a - SNIP - 0.1) / 0.4);
  const olhoT: Pt = [TG.x + (-27 - 0.15 * 14) * 1.12 * TG.s + 6, TG.y - 334 * TG.s];
  return (
    <g transform={`translate(${f1(tx)} ${f1(ty)})`}>
      <FundoGancho a={a} soDefs />
      <FundoAlto a={a} />
      {/* Jesus sereno, ao fundo */}
      <Ps a={a} k={2} x={148} y={1346} s={1.55} id="jg" {...JESUS2} expr="calmo" olho={[20 + 6 * encara, -4]} />
      {a > SNIP && <Brilhos a={a} pts={[[120, 760, 18 * pk(a, SNIP + 0.15, 0.3)], [265, 740, 14 * pk(a, SNIP + 0.25, 0.3)]]} />}
      {/* o Tentador em plano médio */}
      <Tt x={TG.x} y={TG.y + 14 * ri} s={TG.s} id="tg" expr="sorri" vira={vira} olhar={olhar} incl={4 * Math.sin(a * 2.3) - 6 * ri + 3 * encara}
        piscar={a > SNIP + 0.03 && a < SNIP + 0.4 ? 0.75 : piscaT(a + 1.4, 1)} maoE={maoE} maoD={maoD} fechaE={1} rabo={Math.sin(a * 2)} />
      {/* a página na mão dele */}
      <g transform={`translate(${PG.x} ${f1(yPg(aa))}) rotate(${f1(rot)}) scale(${PG.s})`}>
        <g filter="url(#t2)"><PaginaSalmo corte={corte >= 1 ? 1 : corte} semTira /></g>
        {corte < 1 && <TiraNaPagina corte={corte} />}
        {a < SNIP + 0.12 && a >= SNIP && <g transform={`translate(0 ${TIRA.y - 10}) rotate(-2)`}><Tira verso vira={0.25} /></g>}
        {/* mão direita segurando a borda */}
        <g transform={`translate(${PAG.w / 2 + 30} -90) rotate(184) scale(${TG.s / PG.s})`} filter="url(#t2)"><MaoT l={-1} fecha={0.5} /></g>
        {/* garra com a tesoura cortando */}
        <g transform={`translate(${f1(gx + sai)} ${gy}) rotate(${G_ROT}) scale(${G_S})`} filter="url(#t2)"><Garra abre={abreH(aa)} braco={60} /></g>
      </g>
      {/* brilho no olho amarelo */}
      <Brilhos a={a * 2} pts={[[olhoT[0], olhoT[1], (a < M.diaboH ? 14 : 30 * pk(a, M.diaboH + 0.05, 0.3)) * (a > SNIP + 0.4 ? 0 : 1)]]} cor="#fff3a6" />
      {/* estalo do corte */}
      <Impacto a={a} de={SNIP} x={naTela([TIRA.w / 2, TIRA.y], SNIP)[0]} y={naTela([TIRA.w / 2, TIRA.y], SNIP)[1]} r={80} n={10} />
      {a > SNIP + 0.1 && pv < 1 && (
        <g transform={`translate(${f1(fx)} ${f1(fy)}) rotate(${f1(rot + pv * 320)}) scale(${f1(PG.s * (1 + pv * 1.1))})`} filter="url(#t2)">
          <TiraVerso vira={Math.sin(pv * Math.PI * 3) * 0.8} />
        </g>
      )}
    </g>
  );
};
const camGancho: Plano["cam"] = (a) => [ir(a, -0.4, 2.7, 1, 1.05), 560, 1020];
const hudGancho = (a: number) => {
  const bump = Math.exp(-6 * Math.max(0, a - SNIP)) * (a >= SNIP ? 1 : 0);
  const flash = a >= SNIP && a < SNIP + 0.1 ? 0.32 * (1 - (a - SNIP) / 0.1) : 0;
  return (
    <g>
      <Quadro x={540} y={392} rot={-2} k={1 + 0.015 * Math.sin(a * 5)} linhas={[{ t: "O PEDAÇO QUE O DIABO", tam: 66 }, { t: "CORTOU", tam: 118, cor: VERM, k: 1 + 0.28 * bump }]} />
      <Etiqueta texto="SALMO 91" de={-999} x={920} y={905} tam={44} rot={6} />
      {flash > 0 && <rect width={1080} height={1920} fill="#fffaf0" opacity={flash} />}
    </g>
  );
};
/**
 * O gancho reaproveitável pro LOOP do fim (cenasResposta, último plano): toque `cena`/`hud` com o tempo local
 * t = a − DURACAO − 0,4 (de −1,3 a −0,4): o último quadro do vídeo fica igual ao primeiro (a = −0,4). `cam` = câmera do plano.
 */
export const GANCHO = { cena: cenaGancho, hud: hudGancho, cam: camGancho, A0 } as const;

// ---- "quando citou pra Jesus": no alto do templo
const cenaCitou = (a: number) => {
  const kp = pk(a, M.citouH - 0.08, 0.35);
  const pag = kp > 0.01 ? <g transform={`translate(60 -60) rotate(-8) scale(${f1(0.15 * kp)})`}><PaginaSalmo corte={1} semTira /></g> : undefined;
  return (
    <CenaPinaculo a={a}>
      <Ps a={a} k={3} x={300} y={PIN.chao} s={PIN.escala} id="jc" {...JESUS2} expr="calmo" olho={[22, 0]} />
      <Tt x={650} y={PIN.chao} s={PIN.escala} id="tc" expr="fala" boca={fala(a, M.citouH - 0.2, 4.25)} vira={-0.75} olhar={-0.8} piscar={piscaT(a, 2)}
        maoE={kp > 0.01 ? [-96, -196] : [-58, -132]} objE={pag} maoD={[78 + 14 * Math.sin(a * 5), -210 - 20 * Math.abs(Math.sin(a * 4))]} dedoD rabo={Math.sin(a * 2)} />
      {a > M.jesusH && <Brilhos a={a} pts={[[300 - 60, PIN.chao - 560, 20], [300 + 70, PIN.chao - 600, 14]]} />}
    </CenaPinaculo>
  );
};

// ---- "E é exatamente o pedaço que fala de você": a tira (de costas) vem pra câmera
const T3 = T.H1 + 4.28;
const tiraVem = (a: number) => {
  const s = ir(a, T3, M.pedacoH2, 0.66, 1.42, out) * (1 + 0.08 * Math.exp(-5 * Math.max(0, a - M.pedacoH2)) * (a > M.pedacoH2 ? Math.sin((a - M.pedacoH2) * 18) : 0));
  const sai = ir(a, T.N1 - 0.32, T.N1, 1, 4.2, Easing.in(Easing.cubic));
  const y = ir(a, T3, M.pedacoH2, 1095, 1000, out);
  return { s: s * sai, y, rot: 9 * Math.sin(a * 2.2) * ir(a, T3, M.pedacoH2 + 0.4, 1, 0.35), vira: 0.3 * Math.sin(a * 3.1) };
};
const cenaFalaVoce = (a: number) => {
  const t = tiraVem(a);
  return (
    <g>
      <FundoGancho a={a} raios={ir(a, T3, T3 + 0.6, 0, 0.8)} />
      <g transform={`translate(540 1010) scale(0.55)`} opacity={ir(a, T3, M.pedacoH2, 0.9, 0.45)} filter="url(#tpBlur2)"><PaginaSalmo corte={1} semTira /></g>
      <ellipse cx={540} cy={t.y + 170} rx={300 * t.s} ry={40 * t.s} fill="#2b1d17" opacity={0.12} filter="url(#bri2)" />
      <g transform={`translate(540 ${f1(t.y)}) rotate(${f1(t.rot)}) scale(${f1(t.s)})`} filter="url(#t2)"><TiraVerso vira={t.vira} /></g>
      {a > M.pedacoH2 && <Brilhos a={a} pts={[[540 - 300 * t.s, t.y - 40, 22], [540 + 320 * t.s, t.y + 30, 16]]} />}
    </g>
  );
};
const hudFalaVoce = (a: number) => {
  const k = pk(a, M.falaH - 0.08, 0.35);
  return (
    <g>
      <Quadro x={540} y={430} rot={-2} k={k} linhas={[{ t: "FALA DE", tam: 92 }, { t: "VOCÊ", tam: 160, cor: VERM, k: pk(a, M.voceH - 0.06, 0.3) }]} />
      <Seta x0={790} y0={1130} x1={930} y1={1420} curva={-0.35} k={ir(a, M.voceH, M.voceH + 0.28, 0, 1, out)} />
    </g>
  );
};

// ================================================================== N1 — deserto → Jerusalém → pináculo
const cenaDeserto = (a: number) => {
  const braco = acao(a, M.leva, 0, 1, { prep: 0.2, dur: 0.16 });
  const kR = ir(a, M.leva + 0.15, T.N1 + 2.28, 0, 1, Easing.in(Easing.quad));
  const rolo = ir(a, M.deserto - 0.2, M.leva + 0.4, -200, 1300, lin);
  return (
    <g>
      {/* bola de mato seco rolando pelo deserto */}
      <g transform={`translate(${f1(rolo)} ${f1(1530 - Math.abs(Math.sin(a * 5)) * 40)}) rotate(${f1(rolo * 0.9)})`} filter="url(#t2)">
        <circle r={44} fill="#c9a56a" opacity={0.35} />
        <path d="M-40 0 C-30 -40 30 -44 40 -4 C44 30 0 46 -28 30 C-46 12 -20 -24 10 -20 C34 -14 30 20 4 22 C-14 22 -16 0 0 -4" stroke="#8a6440" strokeWidth={5} fill="none" strokeLinecap="round" />
      </g>
      <Ps a={a} k={1} x={330} y={1480} s={1.62} id="jd" {...JESUS2} larg={0.84} expr="calmo" olho={[20, 0]} />
      <Tt x={760} y={1480} s={1.62} id="td" expr="fala" boca={fala(a, T.N1, M.leva + 0.4)} vira={-0.6} olhar={-0.7} piscar={piscaT(a, 4)}
        maoE={[-58, -132]} maoD={[58 + 70 * braco, -132 - 210 * braco]} rabo={Math.sin(a * 2.4) + braco} />
      <Rajada a={a} k={kR} dir={-1} />
    </g>
  );
};

const cenaJerusalem = (a: number) => {
  const kR = ir(a, T.N1 + 2.26, T.N1 + 2.62, 1, 0, out);
  const nv = ir(a, M.jerusalem - 0.1, 11.0, 0, 1, lin);
  return (
    <g>
      <CeuAlto a={a} sol={false} />
      <rect x={-400} y={900} width={1880} height={1500} fill="#d7cf9c" />
      <Jerusalem x={540} y={1190} s={0.8} marca={ir(a, M.ponto - 0.1, M.ponto + 0.2, 0, 1)} a={a} />
      {/* nuvens passando na frente (altura) */}
      <Nuvem2 x={1400 - nv * 1300} y={640} s={2.4} op={0.92} />
      <Nuvem2 x={-500 + nv * 1500} y={1640} s={2.8} op={0.9} espelha />
      <Rajada a={a} k={kR} dir={-1} />
    </g>
  );
};
const PINJ: Pt = [540 + JER.pin[0] * 0.8, 1190 + JER.pin[1] * 0.8];

// ---- subida pela parede do templo até o pináculo
const TOPO = -2520;
const MuroSobe: React.FC<{ a: number }> = ({ a }) => {
  const yb = 2000, yt = TOPO;
  const xl = (y: number) => -700 + ((y - yb) / (yt - yb)) * (700 + 250);
  const xr = (y: number) => 1800 - ((y - yb) / (yt - yb)) * (1800 - 850);
  const xc = 548;
  const fiadas: number[] = [];
  for (let y = yb - 40; y > yt + 30; y -= 92 - ((yb - y) / (yb - yt)) * 50) fiadas.push(y);
  return (
    <g strokeLinejoin="round">
      <path d={`M${xl(yb)} ${yb} L${xc} ${yb + 40} L${xc} ${yt} L${xl(yt)} ${yt + 30} Z`} fill="#efdfb6" stroke={L} strokeWidth={5} />
      <path d={`M${xc} ${yb + 40} L${xr(yb)} ${yb} L${xr(yt)} ${yt + 30} L${xc} ${yt} Z`} fill="#d2b884" stroke={L} strokeWidth={5} />
      <g stroke="#b99a68" strokeWidth={3.4} fill="none" strokeLinecap="round">
        {fiadas.map((y, i) => <path key={i} d={`M${f1(xl(y))} ${f1(y)} L${xc} ${f1(y + 40 * ((y - yt) / (yb - yt)) + 4)} L${f1(xr(y))} ${f1(y)}`} />)}
        {fiadas.map((y, i) => Array.from({ length: 6 }, (_, k) => {
          const u = (k + 0.5 + (i % 2) * 0.5) / 6.5, x = xc + (xl(y) - xc) * u;
          return <path key={`${i}-${k}`} d={`M${f1(x)} ${f1(y)} l0 ${f1(-60 + ((yb - y) / (yb - yt)) * 30)}`} />;
        }))}
      </g>
      {/* friso dourado + ameias no alto */}
      <path d={`M${xl(yt) - 10} ${yt + 30} L${xc} ${yt} L${xr(yt) + 10} ${yt + 30} L${xr(yt) + 10} ${yt + 6} L${xc} ${yt - 26} L${xl(yt) - 10} ${yt + 6} Z`} fill="#e3b150" stroke={L} strokeWidth={5} />
      {/* pé do muro: telhados lá embaixo */}
      {Array.from({ length: 9 }, (_, i) => (
        <g key={i} transform={`translate(${-60 + i * 150} ${1900 + (i % 2) * 30})`}>
          <rect x={-60} y={-70} width={120} height={90} fill={["#f1e0b8", "#e8cfa0", "#f4e6c6"][i % 3]} stroke={L} strokeWidth={4} />
          <rect x={-12} y={-34} width={22} height={34} fill="#7a5238" />
        </g>
      ))}
      {void a}
    </g>
  );
};
const subidaY = (a: number) => ir(a, 10.95, 11.5, 0, 3520, io);
const cenaSubida = (a: number) => {
  const ty = subidaY(a), v = Math.abs(ir(a + 0.02, 10.95, 11.5, 0, 3520, io) - ty);
  return (
    <g>
      <CeuAlto a={a} sol={false} />
      <g transform={`translate(0 ${f1(ty)})`}>
        <Nuvem2 x={900 - a * 40} y={TOPO - 300} s={1.4} />
        <Nuvem2 x={200 + a * 30} y={TOPO + 400} s={1.1} op={0.9} />
        {/* os dois lá no alto, pequenos contra o céu */}
        <Ps a={a} k={2} x={430} y={TOPO + 4} s={0.78} id="js" {...JESUS2} expr="calmo" />
        <Tt x={650} y={TOPO + 6} s={0.78} id="ts" expr="sorri" maoD={[110, -170]} dedoD />
        <MuroSobe a={a} />
      </g>
      {/* riscos de velocidade durante a subida */}
      {v > 4 && Array.from({ length: 10 }, (_, i) => <path key={i} d={`M${80 + i * 100} ${hs(i, 3) * 1600} l0 ${Math.min(600, v * 6)}`} stroke="#fffaf0" strokeWidth={6} strokeLinecap="round" opacity={0.6} />)}
      {a > M.templo && <Brilhos a={a} pts={[[548, TOPO + ty - 10, 34 * pk(a, M.templo, 0.3)], [330, TOPO + ty + 36, 18], [760, TOPO + ty + 36, 18]]} />}
    </g>
  );
};

// ================================================================== N2 — na borda do pináculo
const cenaBorda = (a: number) => {
  const deb = acao(a, M.seVoce, 0, 1, { prep: 0.15, dur: 0.18 }); // reverência debochada
  const aponta = acao(a, M.filho + 0.3, 0, 1, { prep: 0.2, dur: 0.16 }); // vai pra borda e aponta o abismo
  const x = 650 + 55 * aponta;
  const expr: ExprT = a > M.filho + 0.2 ? "sorri" : "fala";
  return (
    <CenaPinaculo a={a}>
      <Ps a={a} k={3} x={PIN.jesus[0]} y={PIN.chao} s={PIN.escala} id="jb" {...JESUS2} expr={a > M.filho ? "firme" : "calmo"} olho={[24, 0]} />
      <Tt x={x} y={PIN.chao} s={PIN.escala} id="tb" expr={expr} boca={fala(a, M.diz - 0.1, M.pula)} vira={-0.7 + 1.3 * aponta} olhar={-0.8 + 1.5 * aponta} piscar={piscaT(a, 5)}
        rot={-6 * deb * (1 - aponta) + 4 * aponta}
        maoE={[-58 - 40 * deb * (1 - aponta), -132 - 150 * deb * (1 - aponta) + 30 * aponta]}
        maoD={[58 + 70 * aponta + 30 * deb * (1 - aponta), -132 - 30 * aponta + 40 * deb * (1 - aponta)]} dedoD={aponta > 0.5}
        dedoE={deb > 0.3 && aponta < 0.5} incl={-8 * deb * (1 - aponta) + 8 * aponta} rabo={Math.sin(a * 2.2) * 0.8} />
    </CenaPinaculo>
  );
};
const camBorda: Plano["cam"] = (a) => [ir(a, T.N2, M.pula, 1.12, 1.34, io), ir(a, M.filho, M.pula, 470, 690, io), ir(a, M.filho, M.pula, 1040, 1120, io)];

// ---- "PULA": vertigem olhando pra baixo pela quina da torre
const cenaPula = (a: number) => {
  const p = c01((a - M.pula) / 0.95);
  const g = 1 - 0.24 * out(p); // o chão "afunda" (dolly)
  const ang = 3 * Math.sin(a * 3.2);
  const N: Pt = [540, 1250];
  const B = (x: number, y: number): string => `${f1(N[0] + (x - N[0]) * g)} ${f1(N[1] + (y - N[1]) * g)}`;
  const V: Pt = [540, 470]; // ponta da quina (perto)
  const esq = `M-160 290 L${V[0]} ${V[1]} L${B(540, 1250)} L${B(480, 1225)} Z`;
  const dir = `M${V[0]} ${V[1]} L1240 290 L${B(600, 1225)} L${B(540, 1250)} Z`;
  const pedra = c01((a - M.pula - 0.12) / 0.75);
  const fi = (k: number) => Array.from({ length: 10 }, (_, i) => Math.pow((i + 1) / 11, 0.55));
  const lerp = (p0: Pt, p1: Pt, u: number): Pt => [p0[0] + (p1[0] - p0[0]) * u, p0[1] + (p1[1] - p0[1]) * u];
  const nb = (x: number, y: number): Pt => [N[0] + (x - N[0]) * g, N[1] + (y - N[1]) * g];
  return (
    <g transform={`rotate(${f1(ang)} 540 960)`}>
      {/* lá embaixo: a cidade pequenina */}
      <rect x={-400} y={-400} width={1880} height={2720} fill="#d8cf9e" />
      <g transform={`translate(${N[0]} ${N[1]}) scale(${f1(g)}) translate(${-N[0]} ${-N[1]})`}>
        <Jerusalem x={560} y={1310} s={0.5} longe />
        <rect x={-400} y={-400} width={1880} height={2720} fill="#eef3f2" opacity={0.32} />
      </g>
      {/* as duas faces da torre descendo até o chão */}
      <path d={esq} fill="#ecd9ae" stroke={L} strokeWidth={5} strokeLinejoin="round" />
      <path d={dir} fill="#d2b884" stroke={L} strokeWidth={5} strokeLinejoin="round" />
      <g stroke="#b99a68" strokeWidth={3} fill="none" strokeLinecap="round">
        {fi(0).map((u, i) => { const a0 = lerp([-160, 290], nb(480, 1225), u), a1 = lerp(V, nb(540, 1250), u), a2 = lerp([1240, 290], nb(600, 1225), u); return <path key={i} d={`M${f1(a0[0])} ${f1(a0[1])} L${f1(a1[0])} ${f1(a1[1])} L${f1(a2[0])} ${f1(a2[1])}`} />; })}
      </g>
      {/* piso perto + friso dourado na quina */}
      <path d={`M-400 -400 L1480 -400 L1480 250 L1240 290 L${V[0]} ${V[1]} L-160 290 L-400 250 Z`} fill="#f6ead0" stroke={L} strokeWidth={5} strokeLinejoin="round" />
      <path d={`M-160 290 L${V[0]} ${V[1]} L1240 290 L1240 262 L${V[0]} ${V[1] - 30} L-160 262 Z`} fill="#e3b150" stroke={L} strokeWidth={5} strokeLinejoin="round" />
      {/* pés de Jesus na borda */}
      {[[440, 330], [560, 342]].map(([x, y], i) => <ellipse key={i} cx={x} cy={y} rx={46} ry={28} fill="#ecbd96" stroke={L} strokeWidth={5} />)}
      <path d="M412 322 q20 18 54 4 M532 334 q20 18 54 4" stroke="#8a5631" strokeWidth={6} fill="none" strokeLinecap="round" />
      {/* dedo do Tentador apontando o abismo */}
      <g transform={`translate(${f1(930 - 30 * Math.sin(a * 6))} ${f1(330 + 20 * Math.sin(a * 6))}) rotate(118) scale(3.2)`} filter="url(#t2)">
        <path d="M-120 -16 L4 -13 L4 13 L-120 18 Z" fill={TT.roxo} stroke={L} strokeWidth={4} strokeLinejoin="round" />
        <MaoT l={1} dedo />
      </g>
      {/* pedrinha caindo pela quina */}
      {pedra > 0 && pedra < 1 && <g transform={`translate(${f1(600 - 50 * pedra)} ${f1(480 + (N[1] - 500) * Math.pow(pedra, 1.7))}) rotate(${f1(pedra * 500)}) scale(${f1(0.9 * (1 - 0.85 * pedra))})`}><Pedra2 x={0} y={14} s={0.9} cor="#d6c4a0" /></g>}
    </g>
  );
};
const camPula: Plano["cam"] = (a) => { const [x, y] = tremor(a, [M.pula], 22, 0.45); return [ir(a, M.pula, M.pula + 0.9, 1.04, 1.16, out), 540 + x, 900 + y]; };
const hudPula = (a: number) => {
  const k = pk(a, M.pula - 0.04, 0.3);
  const flash = a >= M.pula && a < M.pula + 0.1 ? 0.5 * (1 - (a - M.pula) / 0.1) : 0;
  return (
    <g>
      <Grita x={540} y={780} txt="PULA!" tam={290} k={k * (1 + 0.04 * Math.sin(a * 22) * Math.exp(-3 * (a - M.pula)))} />
      {flash > 0 && <rect width={1080} height={1920} fill="#fffaf0" opacity={flash} />}
    </g>
  );
};

// ---- "Porque está escrito:": abre a página com o buraco
const cenaEscrito = (a: number) => {
  const abre = ir(a, T.N2 + 3.82, M.escrito, 0.05, 1, out);
  const kp = pk(a, T.N2 + 3.8, 0.25);
  const sobe = acao(a, M.escrito + 0.45, 0, 1, { prep: 0.15, dur: 0.14 });
  const pag = kp > 0.01 ? (
    <g transform={`translate(62 0) scale(${f1(0.16 * kp * abre)} ${f1(0.16 * kp)}) rotate(${f1(-3 + 2 * Math.sin(a * 3))})`}><PaginaSalmo corte={1} semTira /></g>
  ) : undefined;
  return (
    <CenaPinaculo a={a}>
      <Ps a={a} k={3} x={PIN.jesus[0]} y={PIN.chao} s={PIN.escala} id="je" {...JESUS2} expr="calmo" olho={[24, 0]} />
      <Tt x={640} y={PIN.chao} s={PIN.escala} id="te" expr="fala" boca={fala(a, T.N2 + 3.7, DEUS2)} vira={-0.55} olhar={-0.4} incl={-4 + 3 * sobe} piscar={piscaT(a, 6)}
        maoE={[-112, -175]} objE={pag} maoD={sobe > 0.05 ? [40 + 30 * sobe, -175 - 150 * sobe] : [12, -175]} dedoD={sobe > 0.4} fechaD={sobe > 0.05 ? 0 : 0.3} rabo={Math.sin(a * 2.6)} />
    </CenaPinaculo>
  );
};
const camEscrito: Plano["cam"] = (a) => [ir(a, T.N2 + 3.78, DEUS2, 1.5, 1.6, io), 590, 1010];

// ---- o sonho: anjos segurando, pé perto da pedra
const BOLHA = { x: 600, y: 720, rx: 400, ry: 390 };
const SONHO_CHAO = 1010;
const bolhaPath = (() => {
  const n = 13, pts: string[] = [];
  for (let i = 0; i <= n; i++) {
    const g = (i / n) * Math.PI * 2, rx = BOLHA.rx, ry = BOLHA.ry;
    const x = BOLHA.x + rx * Math.cos(g), y = BOLHA.y + ry * Math.sin(g);
    if (i === 0) pts.push(`M${f1(x)} ${f1(y)}`);
    else { const r = (2 * Math.PI * Math.sqrt((rx * rx + ry * ry) / 2)) / n * 0.62; pts.push(`A${f1(r)} ${f1(r)} 0 0 1 ${f1(x)} ${f1(y)}`); }
  }
  return pts.join(" ") + " Z";
})();
const jesusSonho = (a: number): Pt => {
  // cai devagar do alto da bolha; os anjos seguram e param o pé a um palmo da pedra
  const y = a < M.segurarem ? ir(a, T.N2 + 5.2, M.segurarem, 620, 820, Easing.in(Easing.quad)) : ir(a, M.segurarem, M.bater, 820, SONHO_CHAO - 62, out);
  return [640 + 6 * Math.sin(a * 1.7), y + 5 * Math.sin(a * 2.4)];
};
const cenaSonho = (a: number) => {
  const kb = pk(a, T.N2 + 5.22, 0.45);
  const [jx, jy] = jesusSonho(a);
  const sJ = 1, sA = 0.86;
  const mE: Pt = [jx - 104 * sJ, jy - 196 * sJ], mD: Pt = [jx + 104 * sJ, jy - 196 * sJ];
  const ent = (l: number) => ir(a, M.anjosN2 - 0.1, M.segurarem, l * 520, 0, out);
  const anjo = (l: number) => {
    const ax = jx + l * 212 + ent(l), ay = jy - 30 + 10 * Math.sin(a * 5 + l) - Math.abs(ent(l)) * 0.4;
    const alvo = l < 0 ? mE : mD;
    const m: Pt = [(alvo[0] - ax) / sA, (alvo[1] - ay) / sA];
    const segura = a > M.segurarem - 0.1;
    return (
      <g key={l} transform={`translate(0 ${f1(-6 * Math.abs(Math.sin(a * 9)))})`}>
        <Ps a={a} k={l + 4} x={ax} y={ay} s={sA} id={`an${l}`} {...ANJO2} expr="sorri" esp={l > 0} maoE={l < 0 ? [-66, -150] : (segura ? [-m[0], m[1]] : [-90, -230])} maoD={l < 0 ? (segura ? m : [90, -230]) : [66, -150]} />
      </g>
    );
  };
  return (
    <CenaPinaculo a={a} sol={false}>
      {/* Tentador em primeiro plano, sonhando acordado */}
      <Tt x={175} y={2060} s={2.6} id="tz" expr="fala" boca={fala(a, DEUS2 - 0.1, 22.6)} vira={0.55} olhar={0.7} incl={8} piscar={piscaT(a, 7)} maoD={[96, -300]} dedoD rabo={0} />
      {/* bolinhas do pensamento */}
      {[[292, 1000, 22], [342, 936, 32], [400, 1110 - 230, 0]].map(([x, y, r], i) => r > 0 && <circle key={i} cx={x} cy={y} r={r * pk(a, T.N2 + 5.1 + i * 0.06, 0.3)} fill="#fffaf0" stroke={L} strokeWidth={5} />)}
      {kb > 0.01 && (
        <g transform={`translate(${BOLHA.x} ${BOLHA.y}) scale(${f1(kb)}) translate(${-BOLHA.x} ${-BOLHA.y})`}>
          <defs>
            <clipPath id="tpBolha"><path d={bolhaPath} /></clipPath>
            <linearGradient id="tpSonho" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f6d27a" /><stop offset="0.6" stopColor="#fbe7ae" /><stop offset="1" stopColor="#fff6dc" /></linearGradient>
          </defs>
          <path d={bolhaPath} fill="#fffaf0" stroke={L} strokeWidth={16} transform="translate(8 10)" opacity={0.25} />
          <g clipPath="url(#tpBolha)">
            <rect x={100} y={250} width={1000} height={1000} fill="url(#tpSonho)" />
            <g transform={`translate(640 420) rotate(${a * 8})`} opacity={0.45}>{Array.from({ length: 12 }, (_, i) => <path key={i} d="M0 0 L-60 -700 L60 -700 Z" fill="#fffaf0" transform={`rotate(${i * 30})`} />)}</g>
            <Nuvem2 x={360} y={460} s={0.7} op={0.9} />
            <Nuvem2 x={860} y={560} s={0.55} op={0.85} espelha />
            {/* chão do sonho com a pedra */}
            <path d={`M100 ${SONHO_CHAO} C300 ${SONHO_CHAO - 30} 700 ${SONHO_CHAO - 20} 1100 ${SONHO_CHAO + 10} L1100 1300 L100 1300 Z`} fill="#d8c08c" stroke={L} strokeWidth={5} />
            <Tufos pts={[[300, SONHO_CHAO - 6, 1.2], [880, SONHO_CHAO + 4, 1]]} />
            <g transform={`translate(${672} ${SONHO_CHAO + 8})`}><g transform={`rotate(${a > M.pedra ? 4 * Math.sin((a - M.pedra) * 30) * Math.exp(-4 * (a - M.pedra)) : 0})`}><Pedra2 x={0} y={0} s={1.25} cor="#bfb2a0" /></g></g>
            {anjo(-1)}
            <Ps a={a} k={2} x={jx} y={jy} s={sJ} id="jz" {...JESUS2} expr="olhos-fechados" maoE={[-104, -196]} maoD={[104, -196]} />
            {anjo(1)}
            {/* "um palmo": marquinha entre o pé e a pedra */}
            {a > M.pe - 0.1 && (
              <g opacity={pk(a, M.pe - 0.1, 0.25)} stroke={VERM} strokeWidth={6} strokeLinecap="round" fill="none">
                <path d={`M${jx + 23 + 30} ${jy + 4} L${jx + 23 + 30} ${SONHO_CHAO - 26}`} strokeDasharray="6 7" />
                <path d={`M${jx + 45} ${jy + 4} l16 0 M${jx + 45} ${SONHO_CHAO - 26} l16 0`} />
              </g>
            )}
            <Impacto a={a} de={M.pedra} x={672} y={SONHO_CHAO - 20} r={50} n={8} />
          </g>
          <path d={bolhaPath} fill="none" stroke={L} strokeWidth={6} strokeLinejoin="round" />
        </g>
      )}
    </CenaPinaculo>
  );
};
const camSonho: Plano["cam"] = (a) => {
  const k = ir(a, M.bater - 0.25, M.pe, 0, 1, io);
  return [1 + 1.2 * k, 540 + (660 - 540) * k, 960 + (880 - 960) * k];
};
const hudSonho = (a: number) => (
  <g>
    <Etiqueta texto="MATEUS 4:6" de={q(T.N2 + 5.5)} x={790} y={1390} tam={46} rot={-3} />
    {a > 22.42 && <rect width={1080} height={1920} fill="#141a33" opacity={ir(a, 22.42, T.N2b - 0.02, 0, 0.88, lin)} />}
  </g>
);

// ================================================================== planos
export const PLANOS_TEMPLO: Plano[] = [
  // H1 — gancho: a garra corta a linha; o Tentador espia; "pulou" = snip
  { de: 0, fundo: "nenhum", cam: camGancho, cena: cenaGancho, hud: hudGancho },
  // "quando citou pra Jesus": no alto do templo
  { de: M.pulouH + 0.38, fundo: "nenhum", cam: (a, de, ate) => [ir(a, de, ate, 1.2, 1.3), 470, 1060], cena: cenaCitou },
  // "E é exatamente o pedaço que fala de você": a tira de costas vem pra câmera
  { de: T3, fundo: "nenhum", cena: cenaFalaVoce, hud: hudFalaVoce },
  // N1 — deserto → rajada
  { de: T.N1, fundo: "ep15/deserto", cx: 1300, cam: (a, de, ate) => [ir(a, de, ate, 1, 1.06), 540, 1160], cena: cenaDeserto },
  // Jerusalém vista do alto
  { de: T.N1 + 2.26, flash: false, fundo: "nenhum", cam: (a, de, ate) => [ir(a, de, ate, 1, 1.45, io), ir(a, de, ate, 540, PINJ[0], io), ir(a, de, ate, 960, PINJ[1], io)], cena: cenaJerusalem,
    hud: (a) => <Etiqueta texto="JERUSALÉM" de={q(M.jerusalem)} x={540} y={400} tam={64} rot={-3} /> },
  // subida pela parede até o pináculo ("mais alto")
  { de: 10.95, fundo: "nenhum", cam: (a, de, ate) => [ir(a, de, ate, 1, 1.08), 540, 960], cena: cenaSubida,
    hud: (a) => <Etiqueta texto="MATEUS 4:5" de={q(M.alto + 0.1)} x={540} y={1380} tam={50} rot={-3} /> },
  // N2 — na borda: "se você é o Filho de Deus"
  { de: T.N2, fundo: "nenhum", cam: camBorda, cena: cenaBorda },
  // "PULA!" — vertigem
  { de: M.pula - 0.04, fundo: "nenhum", cam: camPula, cena: cenaPula, hud: hudPula },
  // "Porque está escrito:" — a página com o buraco
  { de: T.N2 + 3.78, fundo: "nenhum", cam: camEscrito, cena: cenaEscrito },
  // o sonho dos anjos; termina escurecendo pra noite (corte limpo pro quarto da ovelha)
  { de: T.N2 + 5.2, fundo: "nenhum", cam: camSonho, cena: cenaSonho, hud: hudSonho },
];
void COR;
