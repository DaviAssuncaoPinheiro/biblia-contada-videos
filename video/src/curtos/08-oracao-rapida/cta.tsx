// Curto 08 — MÓDULO CTA (prefixo de ids "c6"), agora DEPOIS DO ITEM 1 (~36% do vídeo). Vai de T.C1 − 0,17 até T.D1 − 0,17.
// Fala (C1): "Antes do dois: a Bíblia inteira explicada tá no meu site. Comenta eu quero, que eu te mando."
// Um plano só, rápido mas sem tremor (RITMO da decupagem): o SITE é o protagonista.
//   C0          corte (flash normal) do item 1 pro céu da noite; a ovelha entra pela esquerda com o celularzinho na mão.
//   "dois"      a plaquinha "2" (o próximo item) entra pela direita e a ovelha põe o casco: "espera!" → a plaquinha volta.
//   "a Bíblia"  o celular cresce da mão dela e vira o CELULAR GRANDE no centro (≈ 77% da altura útil) com a gravação real:
//               K1 home rolando até "Escolha uma história"; letreiro pequeno "A BÍBLIA INTEIRA / EXPLICADA" no topo.
//   "tá"        dedo desliza → K2 (A criação, página 1 → 2 → 3).   "Comenta" dedo desliza → K3 (busca "anjo" rolando até
//               "O anjo… Toca nele, dá pão e água"). A ovelha fica no pé, à esquerda, apontando o celular.
//   "quero"     balão "EU QUERO" sobe do pé com pop; a ovelha ri. "te mando": ela acena.
//   fim − 0,22  saída rápida (tudo desliza pra esquerda) pronta pro corte do item 2. Sem preço, sem oferta.
import { React, Easing, FONTE, Celular, Quadro, Ov, ir, pk, w, T, W, PASTA, VERM, TINTA, L } from "./comum";
import type { Plano, Pt } from "./comum";
import { Coracao, Cintila } from "../05-celular-na-cama/elenco";
import { Nuvem2 } from "../../estilo/v2/cenario2";

// ------------------------------------------------------------------ utilidades
const c01 = (v: number) => Math.min(1, Math.max(0, v));
const mix = (x: number, y: number, t: number) => x + (y - x) * t;
const mixP = (p: Pt, r: Pt, k: number): Pt => [mix(p[0], r[0], k), mix(p[1], r[1], k)];
const suave = Easing.inOut(Easing.cubic);
const hs = (i: number, k = 0) => { const v = Math.sin(i * 127.1 + k * 311.7 + 0.5) * 43758.5453; return v - Math.floor(v); };
/** gesto 0→1 com pouca sobra que começa em t */
const gesto = (a: number, t: number, d = 0.3) => Easing.bezier(0.34, 1.3, 0.64, 1)(c01((a - t) / d));
/** pulinho 0→1→0 que começa em t */
const pulinho = (a: number, t: number, d = 0.4) => Math.max(0, Math.sin(c01((a - t) / d) * Math.PI));
/** boca da narradora: abre e fecha durante cada palavra do C1 */
const fala = (a: number) => {
  const p = W.words.find((x) => x.block === "C1" && a >= x.start - 0.02 && a <= x.end);
  return p ? 0.3 + 0.6 * Math.abs(Math.sin((a - p.start) * 14)) : 0;
};

// ================================================================== TEMPOS (todos da fala)
const C0 = T.C1 - 0.17; // começa o módulo (corte do item 1)
const FIM = T.D1 - 0.17; // o item 2 começa aqui
const SAI = FIM - 0.22; // saída rápida
const tDois = w("C1", "dois"), tA = w("C1", "a"), tTa = w("C1", "tá"), tCom = w("C1", "Comenta");
const tQuero = w("C1", "quero"), tTe = w("C1", "te"), tMando = w("C1", "mando");
const CRESCE = tA - 0.16; // o celularzinho vira o celular grande
const K1_DE = tA - 0.05, K2_DE = tTa - 0.1, K3_DE = tCom - 0.12;
const BALAO = tQuero - 0.08;

// ================================================================== GRAVAÇÕES DO SITE (780×1688, 30 fps; preço fora do quadro)
// A Sequence do Celular começa 0,4 s antes de a = de: o clipe mostra o segundo ini + (a − de + 0,4)·vel.
// Pontos medidos (diferença de quadros):
//   K1: herói parado até 1,0 s · rola 1,0 → 2,2 · lista "Escolha uma história" até o corte pra "A criação" em 3,17
//   K2: página 1 → 2 em 1,2 s · 2 → 3 em 2,4 · 3 → 4 em 3,6
//   K3: busca "anjo" parada até 1,23 · rola 1,23 → 2,55 · "O anjo… Toca nele, dá pão e água" até 3,4 (fim)
// K1 0,8 → ≈3,1 (rola no "inteira explicada", sem chegar no corte) · K2 0,7 → ≈3,0 (página 1 → 2 → 3)
// K3 0,85 → ≈3,2 (rola no "comenta eu quero"; "Toca nele" no "te mando"; nunca chega no fim)
const CLIPES = [
  { arq: "K1", de: K1_DE, ini: 0.21, vel: 1.46 },
  { arq: "K2", de: K2_DE, ini: 0, vel: 1.7 },
  { arq: "K3", de: K3_DE, ini: 0.45, vel: 0.98 },
].map((c) => ({ ...c, pasta: PASTA }));
/** tela 480 × 1039 (+ barra 42) → aparelho de x 282 a 798, y 412 a ≈ 1529 */
const CEL = { larg: 480, x: 300, y: 430 };
const MAO_INI: Pt = [330, 1440]; // onde está o celularzinho (na mão da ovelha) quando começa a crescer

// ================================================================== cenário: céu da noite (mesma paleta do episódio)
const Ceu: React.FC<{ a: number }> = ({ a }) => (
  <g>
    <defs>
      <linearGradient id="c6ceu" x1={0} y1={0} x2={0} y2={1}>
        <stop offset={0} stopColor="#141b3c" />
        <stop offset={0.55} stopColor="#232e5c" />
        <stop offset={1} stopColor="#3b4a7e" />
      </linearGradient>
      <radialGradient id="c6halo">
        <stop offset={0} stopColor="#fff3c4" stopOpacity={0.5} />
        <stop offset={0.5} stopColor="#f6d27a" stopOpacity={0.16} />
        <stop offset={1} stopColor="#f2c14e" stopOpacity={0} />
      </radialGradient>
    </defs>
    <rect x={-300} y={-300} width={1680} height={2520} fill="url(#c6ceu)" />
    {/* brilho quente atrás do celular */}
    <ellipse cx={540} cy={980} rx={620} ry={760} fill="url(#c6halo)" opacity={c01((a - CRESCE) / 0.4)} />
    {Array.from({ length: 70 }, (_, i) => {
      const x = hs(i, 1) * 1080, y = 60 + hs(i, 2) * 1800, s = 2 + hs(i, 3) * 8;
      const tw = 0.7 + 0.25 * Math.sin(a * (0.8 + hs(i, 4) * 1.4) + i);
      return s > 7.6
        ? <g key={i} transform={`translate(${x} ${y})`} opacity={0.6 + 0.4 * tw}><Cintila r={s * 1.4} cor="#fdf3cf" /></g>
        : <circle key={i} cx={x} cy={y} r={s * 0.42} fill="#fdf3cf" opacity={0.35 + 0.5 * tw} />;
    })}
    <Nuvem2 x={120 + (a - C0) * 14} y={1750} s={1.8} cor="#3a4778" linha="#2a3460" sw={3} op={0.8} />
    <Nuvem2 x={980 - (a - C0) * 10} y={1640} s={1.4} cor="#3a4778" linha="#2a3460" sw={3} op={0.7} espelha />
    {/* lua no canto */}
    <g filter="url(#t2)">
      <path d="M915.6 162 A78 78 0 1 0 970.2 291.1 A60.8 60.8 0 1 1 915.6 162 Z" fill="#fdf3cf" stroke={L} strokeWidth={4} strokeLinejoin="round" />
    </g>
  </g>
);

/** celularzinho desenhado (na mão da ovelha antes de crescer). Centro na origem. */
const CelularMini: React.FC = () => (
  <g transform="rotate(-8)">
    <rect x={-26} y={-48} width={52} height={96} rx={10} fill={TINTA} stroke={L} strokeWidth={4} />
    <rect x={-20} y={-40} width={40} height={78} rx={6} fill="#fbf6ea" />
    <rect x={-14} y={-30} width={28} height={16} rx={3} fill="#7d6fd0" />
    <path d="M-14 -6 L14 -6 M-14 2 L10 2 M-14 10 L12 10" stroke="#b9b2a2" strokeWidth={3} strokeLinecap="round" />
  </g>
);

/** plaquinha "2" (o próximo item) que a ovelha segura com o casco: entra no "dois" e volta antes do celular crescer */
const Placa2: React.FC<{ a: number }> = ({ a }) => {
  const ent = Easing.out(Easing.back(1.3))(c01((a - (tDois - 0.08)) / 0.32));
  const sai = Easing.in(Easing.cubic)(c01((a - (CRESCE - 0.3)) / 0.25));
  if (ent <= 0.001 || sai >= 1) return null;
  const x = mix(1320, 790, ent) + 600 * sai;
  const tremido = 6 * Math.sin((a - tDois) * 30) * pulinho(a, tDois + 0.22, 0.25); // bate no casco e para
  return (
    <g transform={`translate(${x + tremido} 1060) rotate(${6 - 4 * ent})`} filter="url(#t2)">
      <circle r={128} fill={TINTA} opacity={0.22} transform="translate(10 14)" />
      <circle r={128} fill="#fbf0d8" stroke={L} strokeWidth={8} />
      <text x={0} y={70} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={210} fill={VERM}>2</text>
    </g>
  );
};

/** a ovelha: entra pela esquerda com o celularzinho → "espera!" pra plaquinha → vai pro pé esquerdo e apresenta o celular grande */
const OvCTA: React.FC<{ a: number; saida: number }> = ({ a, saida }) => {
  const ent = Easing.out(Easing.cubic)(c01((a - C0 + 0.14) / 0.5)); // quadro 0 já com ela entrando
  const vai = suave(c01((a - CRESCE) / 0.42)); // de "segurando o celular" pro canto
  const x = mix(mix(-260, 400, ent), 150, vai) - 1200 * saida;
  const y = 1640;
  const s = mix(1.75, 1.12, vai);
  const kEsp = gesto(a, tDois - 0.05, 0.25) * (1 - gesto(a, CRESCE - 0.3, 0.3)); // casco pra frente: "espera!"
  const kAp = gesto(a, CRESCE + 0.35, 0.35); // aponta o celular grande
  const kQ = gesto(a, tQuero - 0.08, 0.25);
  const kTe = gesto(a, tTe - 0.1, 0.25);
  // antes de crescer: celularzinho na mão esquerda (perto do peito)
  let mE: Pt = [-40, -112], mD: Pt = [70, -62];
  mD = mixP(mD, [128, -150], kEsp);
  mE = mixP(mE, [-70, -62], vai);
  mD = mixP(mD, [122, -176], kAp);
  mE = mixP(mE, [-92, -170], kQ * (1 - kTe)); mD = mixP(mD, [92, -170], kQ * (1 - kTe));
  const aceno = Math.sin((a - tTe) * 13) * c01((a - tTe) / 0.15);
  mD = mixP(mD, [100 + 18 * aceno, -176 - 10 * aceno], kTe);
  const bo = fala(a);
  const riso = a > tQuero - 0.05 && a < tTe - 0.05;
  const expr = riso ? "ri" : bo > 0 ? "fala" : "feliz";
  let olho: Pt = [0, -6];
  olho = mixP(olho, [30, -4], kEsp);
  olho = mixP(olho, [34, -30], kAp);
  olho = mixP(olho, [6, -6], gesto(a, tCom - 0.1, 0.3));
  const passo = ent > 0.02 && ent < 0.96 ? Math.sin((a - C0) * 24) : 0;
  const pulo = 22 * pulinho(a, tQuero - 0.05, 0.34) + 10 * pulinho(a, CRESCE + 0.3, 0.3) + 8 * pulinho(a, tMando - 0.05, 0.3);
  const resp = Math.sin(a * 2.8) * 0.012;
  const temMini = a < CRESCE + 0.02;
  return (
    <Ov a={a} x={x} y={y} s={s} ss={[1 + resp, 1 - resp]} id="c6ov" expr={expr as never} olho={olho} maoE={mE} maoD={mD} pulo={pulo} passo={passo}
      incl={-5 * kEsp + 4 * kAp * (1 - kQ)} boca={riso ? undefined : bo > 0 ? bo : undefined}
      objE={temMini ? <CelularMini /> : undefined} />
  );
};

/** "dedo" (bolinha de toque) que desliza da direita pra esquerda na tela antes de cada troca de clipe */
const Dedo: React.FC<{ a: number; saida: number }> = ({ a, saida }) => (
  <g>
    {[K2_DE, K3_DE].map((t, i) => {
      const u = (a - (t - 0.2)) / 0.42;
      if (u < 0 || u > 1) return null;
      const x = mix(740, 360, Easing.inOut(Easing.quad)(u)) - 1200 * saida, y = 980 + 20 * Math.sin(u * Math.PI);
      const op = Math.sin(u * Math.PI);
      return (
        <g key={i} opacity={op}>
          <path d={`M${x} ${y} L${x + 150 * u} ${y + 4}`} stroke="#ffffff" strokeWidth={26} strokeLinecap="round" opacity={0.35} />
          <circle cx={x} cy={y} r={34} fill="#ffffff" opacity={0.55} stroke={L} strokeWidth={4} />
        </g>
      );
    })}
  </g>
);

/** letreiro pequeno no topo: "A BÍBLIA INTEIRA / EXPLICADA" */
const LetreiroCTA: React.FC<{ a: number; saida: number }> = ({ a, saida }) => {
  const k1 = pk(a, tA - 0.05, 0.32), k2 = pk(a, w("C1", "explicada") - 0.08, 0.32);
  if (k1 <= 0.001) return null;
  return (
    <g transform={`translate(${-1200 * saida} 0)`}>
      <Quadro x={540} y={324} rot={-1.5 + Math.sin(a * 1.3) * 0.4} k={k1} larg={440} pad={22} linhas={[
        { t: "A BÍBLIA INTEIRA", tam: 46 },
        { t: "EXPLICADA", tam: 62, cor: VERM, k: k2 },
      ]} />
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

/** balão de comentário "EU QUERO": sobe do pé com pop no "quero" (centro na origem, ~820 × 280 em escala 1) */
const BalaoEuQuero: React.FC<{ a: number; saida: number }> = ({ a, saida }) => {
  if (a < BALAO) return null;
  const u = a - BALAO;
  const e = Easing.out(Easing.back(1.6))(c01(u / 0.36));
  const x = 590 - 1200 * saida, y = mix(2100, 1530, e);
  const s = mix(0.45, 0.6, e);
  const kLike = pk(a, tQuero + 0.4, 0.3);
  const corpo = "M-410 -120 Q-410 -150 -380 -150 L380 -150 Q410 -150 410 -120 L410 100 Q410 130 380 130 L-200 130 L-300 220 L-280 130 L-380 130 Q-410 130 -410 100 Z";
  return (
    <g transform={`translate(${x} ${y}) rotate(${-3 + 0.8 * Math.sin(a * 1.4)}) scale(${s})`} filter="url(#t2)">
      <path d={corpo} fill={TINTA} opacity={0.25} transform="translate(12 16)" />
      <path d={corpo} fill="#ffffff" stroke={L} strokeWidth={8} strokeLinejoin="round" />
      <g transform="translate(-300 -10)"><AvatarOv /></g>
      <text x={74} y={38} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={124} fill={VERM} letterSpacing={2}>EU QUERO</text>
      <path d="M-180 66 Q74 84 330 62" stroke={VERM} strokeWidth={8} fill="none" strokeLinecap="round" strokeDasharray={600} strokeDashoffset={600 * (1 - c01((u - 0.2) / 0.3))} />
      {kLike > 0.001 && (
        <g transform={`translate(372 120) scale(${kLike * 0.62})`}>
          <circle r={58} fill="#ffffff" stroke={L} strokeWidth={6} />
          <g transform="translate(0 4) scale(0.7)"><Coracao /></g>
        </g>
      )}
    </g>
  );
};

/** 0 → 1 na saída rápida (tudo desliza pra esquerda) */
const saidaDe = (a: number) => Easing.in(Easing.cubic)(c01((a - SAI) / 0.2));

// ================================================================== PLANO
const PLANO_CTA: Plano = {
  de: C0,
  fundo: "nenhum",
  // push lento e contínuo (sem tremor)
  cam: (a) => [ir(a, C0, FIM, 1.0, 1.035, (x) => x), 540, 980],
  cena: (a) => <Ceu a={a} />,
  html: (a) => {
    const cresce = Easing.out(Easing.back(1.25))(c01((a - CRESCE) / 0.34));
    if (cresce <= 0.001) return null;
    const saida = saidaDe(a);
    if (saida >= 1) return null;
    // cresce da mão da ovelha até o centro (escala em torno do centro do aparelho)
    const cx = CEL.x + CEL.larg / 2, cy = CEL.y + (CEL.larg * 1688) / 780 / 2 + 21;
    const sc = mix(0.12, 1, cresce);
    const dx = (MAO_INI[0] - cx) * (1 - cresce) - 1200 * saida, dy = (MAO_INI[1] - cy) * (1 - c01(cresce));
    const rot = -1 + 0.6 * Math.sin(a * 1.1) - 1.2 * pulinho(a, K2_DE - 0.05, 0.35) - 1.2 * pulinho(a, K3_DE - 0.05, 0.35);
    return (
      <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920, transform: `translate(${dx}px, ${dy}px) scale(${sc})`, transformOrigin: `${cx}px ${cy}px` }}>
        <Celular a={a} x={CEL.x} y={CEL.y + 4 * Math.sin(a * 1.6)} larg={CEL.larg} rot={rot} clipes={CLIPES} />
      </div>
    );
  },
  hud: (a) => {
    const saida = saidaDe(a);
    return (
      <>
        <Placa2 a={a} />
        <LetreiroCTA a={a} saida={saida} />
        <Dedo a={a} saida={saida} />
        <OvCTA a={a} saida={saida} />
        <BalaoEuQuero a={a} saida={saida} />
      </>
    );
  },
};

export const PLANOS_CTA: Plano[] = [PLANO_CTA];
