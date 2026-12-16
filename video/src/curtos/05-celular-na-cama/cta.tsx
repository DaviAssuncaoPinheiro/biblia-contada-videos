// Curto 05 — MÓDULO CTA + FINAL (prefixo de ids "ct").
//   V1  (62,3 → 67,4)  fundo claro com raios; o celular sobe com a GRAVAÇÃO REAL do site (K1 home → K2 Gênesis → K3 "Como você está se sentindo?");
//                      letreiro "A BÍBLIA INTEIRA EXPLICADA" → "COMENTA"; no "eu quero" o balão "EU QUERO" estoura (hit-stop + impacto),
//                      a ovelha mascote pula; no "te mando" sai um aviãozinho de papel. Legenda corrida desligada (a Montagem faz isso).
//   F1  (78,1 → 83,2)  Sala escura: o Terceiro dorme na caminha carregando (touca, tela apagada, zzz, bolha de ronco) →
//                      QuartoFrente luar: casal de costas se vira um pro outro no "Vira" → close: os cascos se seguram no "segura", coração + luz dourada.
//   F2  (83,2 → fim)   QuartoDeCima dourado, um cobertor só, travesseiros esq/dir (sem o do meio): o casal dorme junto de mãos dadas.
//                      Espelho do quadro 0 (mesma vista de cima, câmera volta a z 1) → emenda o loop. "MANDA PRA QUEM DORME DO TEU LADO".
import { React, Easing, COR, FONTE, Celular, Quadro, Brilhos, Ov, ir, pk, w, T, W, DURACAO, PASTA, VERM, TINTA, L, OURO, quica } from "./comum";
import type { Plano, Pt } from "./comum";
import { congela, tremor, amassa, QuadroImpacto } from "../../estilo/dinamica";
import { Sala, SALA, QuartoFrente, QF, QuartoDeCima, CabecaDeitada, MaosDadas, MaoCasco, Terceiro, Coracao, Cintila, LuzDeus, AviaoPapel, NaLuz } from "./elenco";

// ------------------------------------------------------------------ utilidades
const c01 = (v: number) => Math.min(1, Math.max(0, v));
const mix = (x: number, y: number, t: number) => x + (y - x) * t;
const mixP = (p: Pt, r: Pt, k: number): Pt => [mix(p[0], r[0], k), mix(p[1], r[1], k)];
const suave = Easing.inOut(Easing.cubic);
const sai = Easing.out(Easing.cubic);
const volta = Easing.out(Easing.back(1.4));
const hs = (i: number, k = 0) => { const v = Math.sin(i * 127.1 + k * 311.7 + 0.5) * 43758.5453; return v - Math.floor(v); };
const cor = (c1: string, c2: string, t: number) => {
  const h = (c: string, i: number) => parseInt(c.slice(1 + i * 2, 3 + i * 2), 16);
  return "#" + [0, 1, 2].map((i) => Math.round(mix(h(c1, i), h(c2, i), c01(t))).toString(16).padStart(2, "0")).join("");
};
/** gesto com sobra (0→1 com overshoot) que começa em t */
const gesto = (a: number, t: number, d = 0.32) => Easing.bezier(0.34, 1.56, 0.64, 1)(c01((a - t) / d));
/** pulinho 0→1→0 que começa em t */
const pulinho = (a: number, t: number, d = 0.4) => Math.max(0, Math.sin(c01((a - t) / d) * Math.PI));
/** pulso 0→1→0 em volta de t (sobe em `up`, desce em `dn`) */
const bump = (a: number, t: number, up = 0.1, dn = 0.25) => (a < t - up || a > t + dn ? 0 : a < t ? sai((a - (t - up)) / up) : 1 - suave((a - t) / dn));
/** boca do narrador (blocos dados): abre e fecha durante cada palavra */
const fala = (a: number, ...bs: string[]) => {
  const p = W.words.find((x) => bs.includes(x.block) && a >= x.start - 0.02 && a <= x.end);
  return p ? 0.3 + 0.65 * Math.abs(Math.sin((a - p.start) * 15)) : 0;
};
/** piscada de ~4 quadros a cada ~3,6 s (defasada por `sem`) */
const piscaEm = (a: number, sem: number) => ((a + sem * 1.37) % 3.6) < 0.13;
const T2: React.FC<{ children: React.ReactNode }> = ({ children }) => <g filter="url(#t2)">{children}</g>;
type LinhaT = { t: string; tam: number; cor?: string; de: number };
/** letreiro (Quadro) que ganha uma linha a cada palavra: topo fixo em `topo`, cada linha pipoca no seu `de` */
const Letreiro: React.FC<{ a: number; topo: number; linhas: LinhaT[]; larg: number; k: number; rot?: number; fundo?: string; pad?: number }> = ({ a, topo, linhas, larg, k, rot = -2, fundo, pad = 34 }) => {
  const vis = linhas.filter((l) => a >= l.de);
  if (!vis.length || k <= 0.001) return null;
  const h = vis.reduce((sm, l) => sm + l.tam * 1.06, 0) + pad * 1.5;
  return <Quadro x={540} y={topo + h / 2} rot={rot} k={k} larg={larg} fundo={fundo} pad={pad} linhas={vis.map((l) => ({ t: l.t, tam: l.tam, cor: l.cor, k: pk(a, l.de, 0.3) }))} />;
};

// ================================================================== TEMPOS (todos da fala)
// --- CTA (V1)
const C0 = T.V1 - 0.15; // começa o módulo
const C1 = T.P3 - 0.15; // o PASSOS volta aqui
const C_SAI = C1 - 0.4; // tudo começa a sair (já saiu em C1 − 0,1)
const tBib = w("V1", "Bíblia"), tInt = w("V1", "inteira"), tExp = w("V1", "explicada"), tCom = w("V1", "Comenta");
const tEu = w("V1", "eu", 2), tQuero = w("V1", "quero"), tTe = w("V1", "te"), tMando = w("V1", "mando");
const HIT = tEu - 0.05; // "EU QUERO" estoura
const HS = 4; // quadros de hit-stop
// --- FINAL (F1, F2)
const F0 = T.F1 - 0.2;
const tHoje = w("F1", "Hoje"), tNoite = w("F1", "noite"), tDeixa = w("F1", "deixa"), tCel = w("F1", "celular"), tSala = w("F1", "sala");
const tVira = w("F1", "Vira"), tLado = w("F1", "lado"), tE = w("F1", "e"), tSeg = w("F1", "segura"), tMao = w("F1", "mão");
const tManda = w("F2", "manda"), tVideo = w("F2", "vídeo"), tDorme = w("F2", "dorme"), tTeu = w("F2", "teu"), tLadoF = w("F2", "lado");
const P_QUARTO = tVira - 0.12; // corta pro quarto (de frente)
const P_MAOS = tE - 0.08; // close das mãos
const P_CIMA = T.F2 - 0.15; // vista de cima (espelho do quadro 0)

// ================================================================== CTA
// gravações do site (780×1688, 30 fps). Obs.: a Sequence do Celular começa em q(de) quadros, ou seja 0,4 s antes de a = de;
// então o clipe mostra o segundo ini + (a − de + 0,4)·vel. ini/vel escolhidos pra cada um andar o trecho todo sem chegar no fim:
//   K1 0,34 → 1,60 s (a home rolando até "A Bíblia inteira, uma leitura de cada vez")   [2,3 s]
//   K2 0,70 → 2,71 s (Gênesis: ilustração 1 → 2 → 3 com "Próximo")                      [2,9 s]
//   K3 0,22 → 1,68 s ("Como você está se sentindo?" rolando os sentimentos)             [2,3 s]
const CLIPES = [
  { arq: "K1", de: tBib - 0.4, ini: 0, vel: 0.85 },
  { arq: "K2", de: tExp - 0.1, ini: 0, vel: 1.75 },
  { arq: "K3", de: tCom - 0.1, ini: 0, vel: 0.55 },
].map((c) => ({ ...c, pasta: PASTA }));
const CEL = { larg: 496, x: 540 - 248, y: 500 }; // tela: 496 × 1073 (+ barra 42) → aparelho de y 482 a ≈ 1633
const FUNDO_CTA = "#f8ebcd";
/** 1 → 0 na saída */
const fora = (a: number) => 1 - Easing.in(Easing.cubic)(c01((a - C_SAI) / 0.32));
/** tempo com hit-stop (tudo que se mexe "congela" HS quadros no estouro) */
const aH = (a: number) => congela(a, [HIT], HS);
/** tremida depois do estouro */
const treme = (a: number): Pt => tremor(a, [HIT + HS / 30], 18, 0.45);

/** fundo claro, raios girando devagar, brilhinhos subindo */
const FundoCTA: React.FC<{ a: number }> = ({ a }) => {
  const k = ir(a, C0, C0 + 0.3, 0, 1);
  const est = bump(a, HIT + HS / 30, 0.02, 0.6);
  return (
    <g>
      <defs>
        <radialGradient id="ctfR">
          <stop offset={0} stopColor="#fffaf0" stopOpacity={1} />
          <stop offset={0.55} stopColor="#fff3d8" stopOpacity={0.6} />
          <stop offset={1} stopColor="#fff3d8" stopOpacity={0} />
        </radialGradient>
      </defs>
      <rect x={-400} y={-400} width={1880} height={2720} fill={FUNDO_CTA} />
      <g transform={`translate(540 1080) rotate(${a * 7 + 30 * est})`} opacity={0.3 * k + 0.2 * est}>
        {Array.from({ length: 16 }).map((_, i) => (
          <path key={i} d="M0 0 L-95 -1500 L95 -1500 Z" fill={i % 2 ? OURO : "#f4d58c"} transform={`rotate(${(i * 360) / 16})`} />
        ))}
      </g>
      <ellipse cx={540} cy={1080} rx={760} ry={900} fill="url(#ctfR)" opacity={0.85} />
      {/* brilhinhos e coraçõezinhos subindo */}
      {Array.from({ length: 16 }, (_, i) => {
        const per = 3.2 + hs(i, 3) * 2, u = ((a - C0) / per + hs(i, 1)) % 1;
        const x = 60 + hs(i, 2) * 960 + Math.sin(a * 1.5 + i) * 18, y = 1700 - u * 1500;
        const op = Math.sin(u * Math.PI) * 0.8 * k;
        return i % 3 === 0
          ? <g key={i} transform={`translate(${x} ${y}) rotate(${Math.sin(a * 2 + i) * 14}) scale(${0.22 + 0.12 * hs(i, 4)})`} opacity={op * 0.8}><Coracao cor="#f0a08a" /></g>
          : <g key={i} transform={`translate(${x} ${y}) rotate(${a * 40 + i * 20})`} opacity={op}><Cintila r={10 + 10 * hs(i, 5)} cor="#fff6d8" /></g>;
      })}
    </g>
  );
};

/** balãozinho de "digitando…" (sai do canto do celular no "Comenta") */
const Digitando: React.FC<{ a: number }> = ({ a }) => {
  const k = pk(a, tCom - 0.06, 0.3) * (a < HIT ? 1 : 0);
  if (k <= 0.001) return null;
  return (
    <g transform={`translate(880 1270) rotate(-6) scale(${k * (1 + 0.04 * Math.sin(a * 9))})`} filter="url(#t2)">
      <path d="M-104 -54 Q-104 -78 -80 -78 L80 -78 Q104 -78 104 -54 L104 30 Q104 54 80 54 L-30 54 L-70 92 L-62 54 L-80 54 Q-104 54 -104 30 Z" fill="#fffdf6" stroke={L} strokeWidth={6} strokeLinejoin="round" />
      {[-46, 0, 46].map((x, i) => (
        <circle key={i} cx={x} cy={-12 - 14 * pulinho(((a - tCom) * 2.4 + i * 0.22) % 1, 0, 0.5)} r={14} fill={TINTA} />
      ))}
    </g>
  );
};

/** cabecinha da ovelha (avatar do comentário) */
const AvatarOv: React.FC = () => (
  <g>
    <circle r={68} fill="#f7c9b8" stroke={L} strokeWidth={6} />
    <g transform="translate(0 6)">
      <ellipse cx={-48} cy={-2} rx={16} ry={26} fill="#f2b7a6" stroke={L} strokeWidth={4} transform="rotate(30 -48 -2)" />
      <ellipse cx={48} cy={-2} rx={16} ry={26} fill="#f2b7a6" stroke={L} strokeWidth={4} transform="rotate(-30 48 -2)" />
      <path d="M-40 -16 C-48 -44 -22 -58 0 -52 C22 -58 48 -44 40 -16 C46 10 34 36 0 38 C-34 36 -46 10 -40 -16 Z" fill="#fff7ea" stroke={L} strokeWidth={4.4} strokeLinejoin="round" />
      <path d="M-34 -26 Q-24 -46 -6 -38 Q4 -52 22 -40 Q38 -40 36 -24" fill="#fffdf6" stroke={L} strokeWidth={4} strokeLinejoin="round" />
      <circle cx={-14} cy={-6} r={5} fill={L} /><circle cx={14} cy={-6} r={5} fill={L} />
      <ellipse cx={-26} cy={8} rx={8} ry={5} fill="#f2a18f" opacity={0.8} /><ellipse cx={26} cy={8} rx={8} ry={5} fill="#f2a18f" opacity={0.8} />
      <path d="M-8 8 Q0 18 8 8" stroke={L} strokeWidth={4} fill="#c85a4a" strokeLinejoin="round" />
    </g>
  </g>
);

/** o balão "EU QUERO" que estoura no "eu quero" (centro do balão na origem) */
const BalaoEuQuero: React.FC<{ a: number }> = ({ a }) => {
  if (a < HIT) return null;
  const u = aH(a) - HIT; // tempo depois do estouro (parado no hit-stop)
  const s = 0.9 * (u <= 0 ? 1.16 : 1 + 0.16 * Math.exp(-6 * u) * Math.cos(u * 15)) * fora(a);
  if (s <= 0.01) return null;
  const pul = 1 + 0.025 * Math.sin(Math.max(0, a - HIT - 0.6) * 7) * (a > HIT + 0.6 ? 1 : 0);
  const kLike = pk(a, tQuero + 0.12, 0.3);
  const kCheck = pk(a, tMando - 0.05, 0.3);
  return (
    <g transform={`rotate(${-4 + 2 * Math.sin(a * 2)}) scale(${s * pul})`}>
      <g filter="url(#t2)">
        <path d="M-410 -120 Q-410 -150 -380 -150 L380 -150 Q410 -150 410 -120 L410 100 Q410 130 380 130 L-200 130 L-300 220 L-280 130 L-380 130 Q-410 130 -410 100 Z" fill={TINTA} opacity={0.25} transform="translate(12 16)" />
        <path d="M-410 -120 Q-410 -150 -380 -150 L380 -150 Q410 -150 410 -120 L410 100 Q410 130 380 130 L-200 130 L-300 220 L-280 130 L-380 130 Q-410 130 -410 100 Z" fill="#ffffff" stroke={L} strokeWidth={8} strokeLinejoin="round" />
        <g transform="translate(-300 -10)"><AvatarOv /></g>
        <text x={74} y={38} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={124} fill={VERM} letterSpacing={2}>EU QUERO</text>
        <path d="M-180 66 Q74 84 330 62" stroke={VERM} strokeWidth={8} fill="none" strokeLinecap="round" strokeDasharray={600} strokeDashoffset={600 * (1 - c01((u - 0.15) / 0.3))} />
        {/* coraçãozinho de curtida no canto */}
        {kLike > 0.001 && (
          <g transform={`translate(372 120) scale(${kLike * 0.62})`}>
            <circle r={58} fill="#ffffff" stroke={L} strokeWidth={6} />
            <g transform="translate(0 4) scale(0.7)"><Coracao /></g>
          </g>
        )}
        {kCheck > 0.001 && (
          <g transform={`translate(272 132) scale(${kCheck * 0.9})`}>
            <circle r={38} fill="#d6ecd0" stroke={L} strokeWidth={5} />
            <path d="M-17 1 L-5 14 L19 -13" stroke="#3f7a52" strokeWidth={9} fill="none" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        )}
      </g>
    </g>
  );
};

/** coraçõezinhos que espirram do balão logo depois do hit-stop */
const Espirro: React.FC<{ a: number; x: number; y: number }> = ({ a, x, y }) => {
  const t = HIT + HS / 30;
  const u = (a - t) / 0.8;
  if (u < 0 || u > 1) return null;
  return (
    <g>
      {Array.from({ length: 9 }, (_, i) => {
        const ang = (i / 9) * Math.PI * 2 + 0.4, r = 300 + 260 * sai(u) * (0.8 + 0.4 * hs(i, 7));
        const px = x + Math.cos(ang) * r * 1.25, py = y + Math.sin(ang) * r * 0.85 - 60 * u;
        return i % 2 === 0
          ? <g key={i} transform={`translate(${px} ${py}) rotate(${ang * 30}) scale(${0.5 * (1 - u * 0.5)})`} opacity={1 - u * u}><Coracao /></g>
          : <g key={i} transform={`translate(${px} ${py}) rotate(${a * 90})`} opacity={1 - u * u}><Cintila r={26} cor="#ffe9a8" /></g>;
      })}
    </g>
  );
};

/** aviãozinho de papel no "te mando": sai do balão e voa pro canto de cima */
const AviaoCTA: React.FC<{ a: number }> = ({ a }) => {
  const t0 = tTe - 0.08, t1 = tMando + 0.45;
  if (a < t0 || a > t1) return null;
  const u = c01((a - t0) / (t1 - t0));
  const pos = (v: number): Pt => {
    const e = Easing.in(Easing.quad)(v);
    return [mix(930, 1260, e) - 60 * Math.sin(v * Math.PI), mix(1010, 160, e) - 120 * Math.sin(v * Math.PI)];
  };
  const [x, y] = pos(u), [x2, y2] = pos(c01(u + 0.02));
  const ang = (Math.atan2(y2 - y, x2 - x) * 180) / Math.PI + 18;
  return <g transform={`translate(${x} ${y}) rotate(${ang}) scale(${0.95 * pk(a, t0, 0.25)})`} filter="url(#t2)"><AviaoPapel rastro a={a} /></g>;
};

/** letreiro do topo: "A BÍBLIA INTEIRA EXPLICADA" → "COMENTA" */
const LetreiroCTA: React.FC<{ a: number }> = ({ a }) => {
  const [tx, ty] = treme(a);
  const troca = tCom - 0.08;
  const kA = pk(a, tBib - 0.1, 0.32) * (1 - c01((a - troca) / 0.1));
  const kB = pk(a, troca + 0.06, 0.32) * fora(a);
  const bateExp = 1 + 0.06 * pulinho(a, tExp - 0.08, 0.3);
  return (
    <g transform={`translate(${tx * 0.6} ${ty * 0.6})`}>
      {kA > 0.001 && (
        <g transform={`translate(540 380) scale(${bateExp}) translate(-540 -380)`}>
          <Letreiro a={a} topo={276} rot={-2 + Math.sin(a * 1.6) * 0.5} k={kA} larg={600} linhas={[
            { t: "A BÍBLIA INTEIRA", tam: 70, de: tBib - 0.1 },
            { t: "EXPLICADA", tam: 104, cor: VERM, de: tExp - 0.08 },
          ]} />
        </g>
      )}
      {kB > 0.001 && (
        <g transform={`translate(540 360) scale(${1 + 0.05 * pulinho(a, HIT + HS / 30, 0.3)}) translate(-540 -360)`}>
          <Quadro x={540} y={360} rot={2 + Math.sin(a * 1.6) * 0.5} k={kB} fundo={VERM} pad={30} linhas={[{ t: "COMENTA:", tam: 118, cor: COR.papelClaro }]} />
        </g>
      )}
    </g>
  );
};

/** a ovelha mascote apresenta: entra pela esquerda falando, aponta o celular, abre os braços no "explicada", pula no "eu quero" */
const OvCTA: React.FC<{ a: number }> = ({ a }) => {
  const b = aH(a);
  const ent = gesto(b, C0 + 0.02, 0.5);
  const saiK = 1 - fora(a);
  const x = -220 + 395 * ent - 480 * saiK, y = 1654;
  const resp = Math.sin(b * 3.1) * 0.015;
  const kBib = gesto(b, tBib - 0.12);
  const kExp = gesto(b, tExp - 0.1);
  const kCom = gesto(b, tCom - 0.1);
  const kEu = gesto(b, HIT, 0.16);
  const kTe = gesto(b, tTe - 0.1);
  let mE: Pt = [-70, -62], mD: Pt = [70, -62];
  mD = mixP(mD, [150, -214], kBib); // aponta o celular
  mE = mixP(mE, [-150, -170], kExp); mD = mixP(mD, [158, -190], kExp); // apresenta (braços abertos)
  mE = mixP(mE, [-74, -70], kCom); mD = mixP(mD, [140, -120], kCom); // "comenta": aponta pro balãozinho
  mE = mixP(mE, [-124, -256], kEu); mD = mixP(mD, [124, -256], kEu); // braços pro alto
  mE = mixP(mE, [-80, -70], kTe); mD = mixP(mD, [150, -150], kTe); // "que eu te mando" — aponta pra você
  const pulo = 120 * pulinho(b, HIT + HS / 30 - 0.02, 0.46) + 46 * pulinho(b, HIT + HS / 30 + 0.46, 0.36)
    + 20 * pulinho(b, tBib - 0.06, 0.3) + 14 * pulinho(b, tInt - 0.05, 0.26) + 24 * pulinho(b, tExp - 0.06, 0.32) + 18 * pulinho(b, tMando - 0.05, 0.3);
  const am = amassa(b, [HIT + HS / 30 + 0.44, HIT + HS / 30 + 0.82], 0.16, 0.3);
  const ss: Pt = pulo > 2 ? [0.95, 1.06] : [am[0] * (1 + resp), am[1] * (1 - resp)];
  const bo = fala(a, "V1");
  const riso = a > HIT && a < tTe - 0.1;
  const expr = riso ? "ri" : a < HIT && kExp > 0.5 && bo < 0.35 ? "feliz" : "fala";
  const olho: Pt = riso ? [10, -16] : a > tTe - 0.1 ? [14, 0] : kBib > 0.5 ? [30, -26] : [24, -8];
  const passo = (ent > 0.03 && ent < 0.97) || (saiK > 0.03 && saiK < 0.97) ? Math.sin(b * 22) : 0;
  return (
    <g>
      <Ov a={b} x={x} y={y} s={1.24} ss={ss} id="ctov" expr={expr as never} olho={olho} maoE={mE} maoD={mD} pulo={pulo} passo={passo}
        incl={kBib * (1 - kEu) * -5} boca={riso ? undefined : bo > 0 ? bo : undefined} />
      {a > HIT && a < C_SAI && <Brilhos a={a} pts={[[x - 150, y - 420 - pulo, 18], [x + 140, y - 450 - pulo, 20], [x - 10, y - 500 - pulo, 14]]} />}
    </g>
  );
};

const PLANO_CTA: Plano = {
  de: C0, fundo: "nenhum",
  cam: (a) => {
    const [tx, ty] = treme(a);
    return [ir(a, C0, C1, 1.0, 1.05) + 0.06 * bump(a, HIT, 0.02, 0.5), 540 + tx * 0.5, 1000 + ty * 0.5];
  },
  cena: (a) => <FundoCTA a={a} />,
  html: (a) => {
    const kc = ir(a, C0, C0 + 0.5, 0, 1, volta) * fora(a);
    if (kc <= 0.001) return null;
    const b = aH(a);
    const [tx, ty] = treme(a);
    const punch = 1 + 0.045 * bump(a, HIT, 0.02, 0.55);
    const sq = amassa(a, [HIT + HS / 30], 0.07, 0.4);
    const rot = -1.5 + 1.1 * Math.sin(b * 1.1) + 2.6 * pulinho(b, CLIPES[1].de - 0.05, 0.3) - 2.6 * pulinho(b, CLIPES[2].de - 0.05, 0.3);
    return (
      <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920, transform: `translate(${tx}px, ${ty}px) scale(${punch * sq[0]}, ${punch * sq[1]})`, transformOrigin: "540px 1120px" }}>
        <Celular a={a} x={CEL.x} y={CEL.y + quica(b, 6, 0.6)} larg={CEL.larg} k={kc} rot={rot} clipes={CLIPES} />
      </div>
    );
  },
  hud: (a) => {
    const [tx, ty] = treme(a);
    return (
      <>
        <LetreiroCTA a={a} />
        <Digitando a={a} />
        <QuadroImpacto a={a} t={HIT} x={540} y={1060} r={560} />
        <g transform={`translate(${540 + tx} ${1060 + ty})`}><BalaoEuQuero a={a} /></g>
        <Espirro a={a} x={540} y={1060} />
        <AviaoCTA a={a} />
        <OvCTA a={a} />
      </>
    );
  },
};

// ================================================================== FINAL — F1a: a Sala, o Terceiro dormindo carregando
/** o Terceiro dormindo na caminha (coordenadas de tela, centro da almofada em SALA.caminhaDentro) */
const TerceiroDorme: React.FC<{ a: number }> = ({ a }) => {
  const [cx, cy] = SALA.caminhaDentro;
  const vira = 7 * gesto(a, tDeixa - 0.05, 0.4) - 3 * Math.sin(Math.max(0, a - tDeixa) * 1.2) * (a > tDeixa + 0.4 ? 1 : 0);
  const resp = 1 + 0.025 * Math.sin(a * 2.6);
  const kAjeita = pulinho(a, tDeixa - 0.05, 0.55); // se ajeita (puxa o cobertorzinho)
  return (
    <g transform={`translate(${cx - 4} ${cy - 52}) rotate(${-20 + vira}) scale(${0.8 * resp} ${0.8 / resp})`}>
      <NaLuz id="ctTd" luz="escuro" forca={0.45}>
        <T2>
          <Terceiro id="ctter" expr="dormindo" pernas="deitado" touca a={a} carrega fio={false} sombra={false}
            maoE={[-92 - 10 * kAjeita, 40 - 30 * kAjeita]} maoD={[92, 50 - 20 * kAjeita]} />
        </T2>
      </NaLuz>
    </g>
  );
};
/** bolha de ronco: cresce e murcha com a respiração; estoura no "sala" e volta */
const BolhaRonco: React.FC<{ a: number; x: number; y: number }> = ({ a, x, y }) => {
  const estoura = tSala + 0.05;
  const per = 1.15;
  const fase = a < estoura ? ((a - F0) % per) / per : ((a - estoura - 0.5) % per) / per;
  if (a >= estoura && a < estoura + 0.5) {
    const u = (a - estoura) / 0.25;
    if (u > 1) return null;
    return (
      <g stroke="#cfe6ff" strokeWidth={5} strokeLinecap="round" opacity={1 - u}>
        {Array.from({ length: 7 }, (_, i) => { const g = (i / 7) * Math.PI * 2; return <line key={i} x1={x + Math.cos(g) * (30 + 30 * u)} y1={y + Math.sin(g) * (30 + 30 * u)} x2={x + Math.cos(g) * (46 + 46 * u)} y2={y + Math.sin(g) * (46 + 46 * u)} />; })}
      </g>
    );
  }
  const r = 8 + 34 * Math.sin(fase * Math.PI) ** 1.4 * (a < estoura ? mix(1, 1.4, c01((a - tCel) / 0.5)) : 1);
  return (
    <g>
      <circle cx={x + r * 0.7} cy={y - r * 0.4} r={r} fill="#dff1ff" opacity={0.5} stroke="#9fc6e6" strokeWidth={3} />
      <path d={`M${x + r * 0.35} ${y - r * 0.9} q${r * 0.3} -${r * 0.25} ${r * 0.6} -${r * 0.05}`} stroke="#ffffff" strokeWidth={4} fill="none" strokeLinecap="round" opacity={0.8} />
    </g>
  );
};
/** "Z" grandões subindo (fora do aparelho, sempre de pé) */
const ZzzSala: React.FC<{ a: number; x: number; y: number }> = ({ a, x, y }) => (
  <g fontFamily={FONTE.titulo} fill="#cfe6ff" stroke={L} strokeWidth={7} paintOrder="stroke" strokeLinejoin="round">
    {[0, 1, 2].map((i) => {
      const ph = ((a - F0) * 0.5 + i / 3) % 1;
      const px = x - ph * 140 + Math.sin(ph * 6) * 10, py = y - ph * 230;
      return <text key={i} x={px} y={py} fontSize={44 + ph * 56} opacity={Math.min(1, ph * 5) * (1 - ph * ph)} transform={`rotate(${-14 + ph * 20} ${px} ${py})`}>Z</text>;
    })}
  </g>
);

const PLANO_SALA: Plano = {
  de: F0,
  // abre na sala toda (relógio 23:47) e entra na caminha no "celular"
  cam: (a) => {
    const k = ir(a, tCel - 0.25, tSala + 0.1, 0, 1, suave);
    return [mix(ir(a, tNoite - 0.3, tCel, 1.03, 1.1), ir(a, tSala, P_QUARTO, 1.85, 1.95), k), mix(560, 790, k), mix(900, 860, k)];
  },
  cena: (a) => {
    const cob = 0.12 + 0.3 * sai(c01((a - tDeixa) / 0.45));
    const [cx, cy] = SALA.caminhaDentro;
    return (
      <g>
        <Sala a={a} luz="escuro" porta={0} cobertorCaminha={cob} led={0.55 + 0.45 * Math.sin(a * 4)} id="ctsa" naCaminha={<TerceiroDorme a={a} />} />
        {/* raio de luar caindo na caminha */}
        <path d={`M${cx - 300} 300 L${cx - 60} 300 L${cx + 170} 1080 L${cx - 200} 1080 Z`} fill="#bcd0ff" opacity={0.12} style={{ mixBlendMode: "screen" }} />
        <BolhaRonco a={a} x={cx + 30} y={cy - 60} />
        <ZzzSala a={a} x={cx - 50} y={cy - 170} />
      </g>
    );
  },
  hud: (a) => {
    const k = pk(a, tHoje - 0.08, 0.32);
    return (
      <Letreiro a={a} topo={290} rot={-2 + Math.sin(a * 1.4) * 0.4} k={k} larg={600} linhas={[
        { t: "HOJE À NOITE:", tam: 68, de: tHoje - 0.08 },
        { t: "CELULAR NA SALA", tam: 84, cor: VERM, de: tCel - 0.08 },
      ]} />
    );
  },
};

// ================================================================== FINAL — F1b: quarto de frente, luar; de costas → se viram um pro outro
/** estado da virada (0..1) → [virado, lado] */
const viradaDe = (u: number, ladoIni: number): { virado: "frente" | "cima"; lado: number; sq: number } => {
  const sq = 1 - 0.12 * Math.sin(c01(u) * Math.PI * 3) ** 2; // amassa ao passar por cada pose
  if (u < 0.34) return { virado: "frente", lado: ladoIni, sq };
  if (u < 0.67) return { virado: "cima", lado: ladoIni, sq };
  return { virado: "frente", lado: -ladoIni, sq };
};
const CABECAS_F = { ele: [372, QF.linhaCobertor] as Pt, ela: [708, QF.linhaCobertor] as Pt };
const PLANO_QUARTO: Plano = {
  de: P_QUARTO,
  cam: (a) => [ir(a, P_QUARTO, P_MAOS, 1.62, 1.76, suave) + 0.04 * bump(a, tVira + 0.1, 0.1, 0.5), 540, ir(a, P_QUARTO, P_MAOS, 1040, 1060)],
  cena: (a) => {
    const uEle = c01((a - tVira - 0.02) / 0.55), uEla = c01((a - tVira - 0.16) / 0.55);
    const vEle = viradaDe(uEle, -1), vEla = viradaDe(uEla, 1);
    const virou = a > tLado - 0.05;
    const kCor = pk(a, tLado + 0.25, 0.4);
    const cabeca = (quem: "ele" | "ela", p: Pt, v: ReturnType<typeof viradaDe>, u: number, sem: number) => {
      const hop = 10 * Math.sin(c01(u) * Math.PI);
      const expr = u < 0.05 ? "sono" : u < 1 ? "surpresa" : virou ? "feliz" : "doce";
      return (
        <g transform={`translate(${p[0]} ${p[1] - hop}) scale(${v.sq} ${2 - v.sq}) rotate(${Math.sin(a * 2.2 + sem) * 1.2})`}>
          <CabecaDeitada quem={quem} id={`ctqf${quem}`} vista="lado" virado={v.virado} lado={v.lado} expr={expr} piscar={u >= 1 && piscaEm(a, sem)}
            olhar={u >= 1 ? [v.lado * 3, 0] : undefined} />
        </g>
      );
    };
    return (
      <QuartoFrente a={a} luz="escuro" cobertor="dois" travesseiros={["esq", "dir"]} id="ctqf"
        naCama={
          <NaLuz id="ctqfL" luz="escuro" forca={0.55}>
            <T2>
              {cabeca("ele", CABECAS_F.ele, vEle, uEle, 0)}
              {cabeca("ela", CABECAS_F.ela, vEla, uEla, 1.3)}
            </T2>
          </NaLuz>
        }
        naFrente={kCor > 0.001 ? (
          <g transform={`translate(540 ${930 - 14 * Math.sin(Math.max(0, a - tLado) * 4)}) scale(${0.62 * kCor})`}>
            <defs><radialGradient id="ctqfG"><stop offset={0} stopColor="#ffe3a0" stopOpacity={0.9} /><stop offset={1} stopColor="#ffe3a0" stopOpacity={0} /></radialGradient></defs>
            <circle r={130} fill="url(#ctqfG)" />
            <Coracao />
          </g>
        ) : null}
      />
    );
  },
};

// ================================================================== FINAL — F1c: close, os cascos se encontram no lençol
const CORES_ESQ = ["#8fa3c0", "#7b92b2", "#a9bad1"], CORES_DIR = ["#e2a48c", "#d48f78", "#efbfa8"];
/** cobertor em retalhos (close), de x0 a x1, borda de cima em y0 */
const CobertorClose: React.FC<{ x0: number; x1: number; y0: number; cores: string[]; id: string; tinta: number }> = ({ x0, x1, y0, cores, id, tinta }) => {
  const Q = 170;
  const d = `M${x0} ${y0 + 10} Q${(x0 + x1) / 2} ${y0 - 14} ${x1} ${y0 + 6} L${x1} 2300 L${x0} 2300 Z`;
  const tiles: React.ReactNode[] = [];
  for (let i = -1; i * Q < x1 - x0 + Q; i++) for (let r = 0; r < 8; r++) {
    const idx = ((i + r) % 2 + 2) % 2 === 0 ? 0 : 1 + ((((i - r) % 4) + 4) % 4 === 1 ? 1 : 0);
    tiles.push(<rect key={`${i}-${r}`} x={x0 + i * Q} y={y0 + 40 + r * Q} width={Q} height={Q} fill={cor(cores[idx], "#3a4470", tinta)} />);
  }
  return (
    <g>
      <path d={d} fill="#2a1d30" opacity={0.18} transform="translate(0 16)" />
      <clipPath id={id}><path d={d} /></clipPath>
      <g clipPath={`url(#${id})`}>
        {tiles}
        <rect x={x0 - 20} y={y0 - 20} width={x1 - x0 + 40} height={62} fill={cor("#f8f0e0", "#7d86ad", tinta)} />
        <path d={`M${x0} ${y0 + 42} L${x1} ${y0 + 42}`} stroke={L} strokeWidth={4} />
        <path d={`M${x0 + 16} ${y0 + 22} L${x1 - 16} ${y0 + 22}`} stroke="#c9b8a0" strokeWidth={3.4} strokeDasharray="10 9" />
      </g>
      <path d={d} fill="none" stroke={L} strokeWidth={6} strokeLinejoin="round" />
    </g>
  );
};
const PLANO_MAOS: Plano = {
  de: P_MAOS,
  // começa mostrando os dois rostos e a câmera desce devagar até as mãos
  cam: (a) => [ir(a, P_MAOS, P_CIMA, 1.08, 1.16) + 0.03 * bump(a, tSeg + 0.12, 0.05, 0.4), 540, ir(a, P_MAOS, P_CIMA, 860, 1010, suave)],
  cena: (a) => {
    const kOuro = ir(a, tSeg, tMao + 0.4, 0, 1, suave); // a luz esquenta quando seguram
    const tinta = 0.55 * (1 - kOuro);
    const junta = ir(a, tSeg - 0.1, tSeg + 0.22, 0, 1, volta);
    const kCor = pk(a, tSeg + 0.22, 0.4);
    const ox = 540, oy = 1080, Y_COB = 640;
    const olham = a > tSeg + 0.1; // se olham e sorriem quando as mãos se encontram
    const cab = (quem: "ele" | "ela", x: number, lado: number, sem: number) => (
      <g transform={`translate(${x} ${Y_COB}) scale(1.5) rotate(${Math.sin(a * 2 + sem) * 1.2})`}>
        <CabecaDeitada quem={quem} id={`ctmc${quem}`} vista="cima" virado="frente" lado={lado} expr={olham ? "doce" : "feliz"} luzTela={0}
          piscar={!olham && piscaEm(a, sem)} olhar={[lado * 3, 1]} />
      </g>
    );
    return (
      <g>
        {/* lençol */}
        <rect x={-400} y={-400} width={1880} height={2720} fill={cor("#f8f0e0", "#8e98c4", tinta)} />
        <g stroke={L} strokeWidth={3} opacity={0.22} fill="none" strokeLinecap="round">
          <path d="M520 180 q30 120 -10 260 M560 300 q-20 90 10 190" />
        </g>
        {/* travesseiros (um pra cada) */}
        {[[262, 470], [818, 470]].map(([x, y], i) => (
          <g key={i} transform={`translate(${x} ${y}) rotate(${i ? 3 : -3})`} filter="url(#t2)">
            <path d="M-220 -110 Q0 -132 220 -110 Q242 0 220 110 Q0 132 -220 110 Q-242 0 -220 -110 Z" fill={cor("#fffaf0", "#9aa4cf", tinta)} stroke={L} strokeWidth={6} />
            <rect x={-190} y={-84} width={380} height={168} rx={20} fill="none" stroke="#c9b8a0" strokeWidth={3.4} strokeDasharray="10 9" />
          </g>
        ))}
        {/* luar (some quando esquenta) */}
        <ellipse cx={240} cy={520} rx={560} ry={460} fill="#c9d6ff" opacity={0.16 * (1 - kOuro)} style={{ mixBlendMode: "screen" }} />
        {/* os dois rostos, virados um pro outro */}
        <NaLuz id="ctmcL" luz="escuro" forca={0.5 * (1 - kOuro)}><T2>{cab("ele", 300, 1, 0)}{cab("ela", 780, -1, 1.2)}</T2></NaLuz>
        {/* os dois cobertores (dele e dela) */}
        <g filter="url(#t2)">
          <CobertorClose x0={-300} x1={526} y0={Y_COB} cores={CORES_ESQ} id="ctcbE" tinta={tinta} />
          <CobertorClose x0={554} x1={1380} y0={Y_COB - 4} cores={CORES_DIR} id="ctcbD" tinta={tinta} />
        </g>
        {/* brilho dourado suave acima das mãos (a presença de Deus, sem figura) */}
        <g transform={`translate(${ox} ${oy - 150})`}><LuzDeus a={a} k={0.7 * kOuro} r={150} /></g>
        {/* as mãos, por cima do vão entre os cobertores */}
        <g transform={`translate(${ox} ${oy}) scale(1.32)`} filter="url(#t2)">
          <MaosDadas junta={junta} braco={360} />
        </g>
        {/* aperto: linhas de "tchan" */}
        {junta > 0.98 && a < tSeg + 0.7 && (
          <g stroke={L} strokeWidth={6} strokeLinecap="round" opacity={1 - c01((a - tSeg - 0.3) / 0.4)}>
            {[-60, -30, 0, 30, 60].map((g, i) => {
              const r = (g - 90) * (Math.PI / 180), d0 = 120 + 20 * c01((a - tSeg - 0.2) / 0.3);
              return <line key={i} x1={ox + Math.cos(r) * d0} y1={oy - 20 + Math.sin(r) * d0} x2={ox + Math.cos(r) * (d0 + 50)} y2={oy - 20 + Math.sin(r) * (d0 + 50)} />;
            })}
          </g>
        )}
        {/* coraçãozinho + brilhos */}
        {kCor > 0.001 && (
          <g transform={`translate(${ox} ${oy - 200 - 20 * Math.sin(Math.max(0, a - tSeg) * 3)}) scale(${0.95 * kCor * (1 + 0.05 * Math.sin(a * 8))})`}>
            <Coracao />
          </g>
        )}
        {kOuro > 0.05 && [[-170, -230, 0], [180, -260, 1], [-60, -340, 2], [150, -110, 3], [-230, -90, 4]].map(([dx, dy, i]) => {
          const tw = Math.abs(Math.sin(a * 2.4 + i * 1.3));
          return <g key={i} transform={`translate(${ox + dx} ${oy + dy - 10 * Math.sin(a + i)}) rotate(${a * 30 + i * 20})`} opacity={kOuro * (0.35 + 0.65 * tw)}><Cintila r={14 + 12 * tw} cor="#ffe9a8" /></g>;
        })}
      </g>
    );
  },
};

// ================================================================== FINAL — F2: vista de cima (espelho do quadro 0), juntos de mãos dadas
// Mesma montagem do quadro 0 (cenasGancho): cama larg 820, quarto descido 120, cabeças em escala 1,5, câmera final z 1,04 em (540, 960).
// travesseiros esq/dir em x ±266, y −355; borda do cobertor y −235. Cabeças puxadas pro meio (±205): dormem juntinhos.
const LARG_F = 820, DY_F = 120, SCAB_F = 1.5, Z_FIM = 1.04;
const CAB_E: Pt = [-205, -235], CAB_D: Pt = [205, -235];
const ENCONTRO: Pt = [0, -150]; // onde os cascos se seguram (em cima do cobertor)
const PLANO_CIMA: Plano = {
  de: P_CIMA,
  // a câmera sai do close e volta exatamente pro enquadramento do quadro 0 (z 1)
  cam: (a) => [ir(a, P_CIMA, DURACAO - 0.15, 1.16, Z_FIM, Easing.out(Easing.cubic)), 540, ir(a, P_CIMA, DURACAO - 0.15, 900, 960, Easing.out(Easing.cubic))],
  cena: (a) => {
    const resp = (sem: number) => Math.sin(a * 2.1 + sem) * 1.4;
    const cab = (quem: "ele" | "ela", p: Pt, lado: number, sem: number) => (
      <g transform={`translate(${p[0]} ${p[1]}) scale(${SCAB_F})`}>
        <CabecaDeitada quem={quem} id={`ctqc${quem}`} vista="cima" virado="frente" lado={lado} expr="dorme" incl={lado * 12 + resp(sem)} />
      </g>
    );
    // mãos dadas no meio, em cima do cobertor: os dois braços saem de baixo da borda do cobertor (recortados acima dela)
    const [mx, my] = ENCONTRO;
    const maos = (
      <g>
        <clipPath id="ctqcMc"><rect x={-400} y={-229} width={800} height={400} /></clipPath>
        <g clipPath="url(#ctqcMc)">
          <g transform={`translate(${mx + 21} ${my - 6}) scale(0.45)`}><MaoCasco quem="ela" rot={-122} aberta={0.35} braco={440} /></g>
          <g transform={`translate(${mx - 21} ${my - 11}) scale(0.45)`}><MaoCasco quem="ele" rot={122} aberta={0.15} braco={440} /></g>
        </g>
      </g>
    );
    const kCor = 0.85 + 0.15 * Math.sin(a * 3);
    return (
      <g transform={`translate(0 ${DY_F})`}><QuartoDeCima a={a} larg={LARG_F} luz="dourada" cobertor="um" travesseiros={["esq", "dir"]} hora={null} id="ctqc"
        naCama={<NaLuz id="ctqcL1" luz="dourada" forca={0.5}><T2>{cab("ele", CAB_E, 1, 0)}{cab("ela", CAB_D, -1, 1.1)}</T2></NaLuz>}
        naFrente={
          <g>
            <NaLuz id="ctqcL2" luz="dourada" forca={0.5}><T2>{maos}</T2></NaLuz>
            {/* luz dourada suave na cabeceira (no lugar do brilho azul das telas do quadro 0) */}
            <g transform="translate(0 -470)" opacity={0.55}><LuzDeus a={a} k={1} r={150} /></g>
            {/* coraçãozinho subindo das mãos dadas */}
            {[0, 1].map((i) => {
              const ph = ((a - P_CIMA) * 0.42 + i * 0.5) % 1;
              return <g key={i} transform={`translate(${ENCONTRO[0] + Math.sin(ph * 7 + i) * 18} ${ENCONTRO[1] - 70 - ph * 200}) scale(${0.36 * kCor})`} opacity={Math.sin(ph * Math.PI) * 0.9}><Coracao /></g>;
            })}
          </g>
        }
      /></g>
    );
  },
  hud: (a) => {
    const k = pk(a, tManda - 0.1, 0.32);
    // aviãozinho: entra por baixo à esquerda, dá uma volta e pousa ao lado do letreiro
    const t0 = tManda - 0.05, t1 = tVideo + 0.55;
    const u = c01((a - t0) / (t1 - t0));
    const pos = (v: number): Pt => {
      const e = suave(v);
      return [mix(-140, 952, e) + 120 * Math.sin(v * Math.PI * 1.4), mix(1250, 300, e) - 90 * Math.sin(v * Math.PI)];
    };
    const [x, y] = pos(u), [x2, y2] = pos(c01(u + 0.02));
    const ang = u >= 1 ? -8 + 4 * Math.sin(a * 2.4) : (Math.atan2(y2 - y, x2 - x) * 180) / Math.PI + 18;
    const flut = u >= 1 ? 10 * Math.sin((a - t1) * 3) : 0;
    return (
      <>
        <Letreiro a={a} topo={296} rot={-2 + Math.sin(a * 1.3) * 0.4} k={k} larg={560} linhas={[
          { t: "MANDA PRA QUEM", tam: 68, de: tManda - 0.1 },
          { t: "DORME DO", tam: 104, cor: VERM, de: tDorme - 0.08 },
          { t: "TEU LADO", tam: 104, cor: VERM, de: tTeu - 0.08 },
        ]} />
        {a >= t0 && <g transform={`translate(${x} ${y + flut}) rotate(${ang}) scale(${0.78 * pk(a, t0, 0.25) * (1 + 0.06 * pulinho(a, tLadoF - 0.05, 0.3))})`} filter="url(#t2)"><AviaoPapel rastro={u < 1} a={a} /></g>}
      </>
    );
  },
};

// ------------------------------------------------------------------ planos do módulo
export const PLANOS_CTA: Plano[] = [PLANO_CTA, PLANO_SALA, PLANO_QUARTO, PLANO_MAOS, PLANO_CIMA];
