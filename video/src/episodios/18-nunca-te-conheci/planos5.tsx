// Planos do ep. 18 — PARTE 5 (T.I4a → fim): item 4 "CONHECER" (I4a–I4e, J2), objeção (O1, O2) e final na porta (F1–F3).
// Arco de cor: noite azul (chave, papel) → DOURADO VIVO pela 1ª vez em "conhecer." → pasto ao amanhecer (Jo 10) → quarto à noite
// com o fio de luz (Mt 6:6) → campo de dia (Hb 10:25) → porta no fim de tarde que ABRE com luz → enquadramento do quadro 0 (loop).
// Todos os instantes vêm das palavras da narração (w/wf); nada de segundo solto.
import React from "react";
import { Easing } from "remotion";
import type { Ap } from "../../estilo/apoio";
import { Carimbo, COR } from "../../estilo/tintaPapel";
import { acao, amassa, arco, balanco, congela, tremor } from "../../estilo/dinamica";
import { Ceu2, Estrelas2, Lua2, Morro2, Nuvem2, Sol2, Tufos, Flores2, Arvore2, Caminho2 } from "../../estilo/v2/cenario2";
import { JESUS2 } from "../../estilo/v2/pessoa2";
import { Brilhos, Cam3, camEntre, mola, Poeira, q } from "../04-como-vai-ser-o-ceu/kit";
import { Interroga, k01, PopIn } from "../07-juizo-final/fx";
import { Balao } from "../05-o-que-o-diabo-nao-pode/comum";
import { DURACAO, ET, Escuro, fala, H, Plano, Ps, push, pulso, S_, T, w, wf } from "./comum";
import { Chave, OURO, PortaDourada } from "./porta";
import { KEY_HUD, KEY_HUD_T } from "./hud";
import { CeuPorta18, Curriculo18 } from "./elenco1";
import { Buraco5, Casinha5, FioLuz, FolhaFrase, Lupa, Pasto5, Quarto5, Raios5, Voce } from "./elenco5";

type Pt = [number, number];
const L = "#3b2416";
const lerp = (x: number, y: number, k: number) => x + (y - x) * k;
const ir = (a: number, t0: number, t1: number, v0: number, v1: number, e: (x: number) => number = Easing.bezier(0.45, 0, 0.55, 1)) =>
  v0 + (v1 - v0) * e(Math.max(0, Math.min(1, (a - t0) / (t1 - t0))));
const lp = (a: number, t0: number, t1: number, p0: Pt, p1: Pt, e?: (x: number) => number): Pt => [ir(a, t0, t1, p0[0], p1[0], e), ir(a, t0, t1, p0[1], p1[1], e)];

const M = {
  // I4a "E a quarta. A palavra da chave."
  quarta: w("I4a", "quarta."), palavraA: w("I4a", "palavra"), chave: w("I4a", "chave."),
  // I4b "Repara: Jesus não falou: vocês não me conheceram. Falou: eu nunca conheci vocês."
  repara: w("I4b", "Repara:"), jesusB: w("I4b", "Jesus"), voces1: w("I4b", "vocês"), nao2: w("I4b", "não", 2), me: w("I4b", "me"), conheceram: w("I4b", "conheceram."),
  fimConheceram: wf("I4b", "conheceram."), falou2: w("I4b", "falou:", 2), eu: w("I4b", "eu"), nunca: w("I4b", "nunca"), conheci: w("I4b", "conheci"), voces2: w("I4b", "vocês", 2),
  // I4c "A palavra é essa: conhecer."
  palavraC: w("I4c", "palavra"), essa: w("I4c", "essa:"), conhecer: w("I4c", "conhecer."),
  // J2 (Jesus) "Eu sou o bom pastor. Conheço as minhas ovelhas."
  euJ: w("J2", "Eu"), pastorJ: w("J2", "pastor."), conheco: w("J2", "Conheço"), minhas: w("J2", "minhas"), ovelhas: w("J2", "ovelhas."),
  // I4d "Ele não vai olhar o teu currículo. Vai ver se reconhece a tua voz."
  olhar: w("I4d", "olhar"), curriculo: w("I4d", "currículo."), vai: w("I4d", "Vai", 2), ver: w("I4d", "ver"), reconhece: w("I4d", "reconhece"), voz: w("I4d", "voz."),
  // I4e "E a voz que ele reconhece é a de quem fala com ele quando ninguém tá vendo."
  vozE: w("I4e", "voz"), quem: w("I4e", "quem"), falaE: w("I4e", "fala"), quando: w("I4e", "quando"), ninguem: w("I4e", "ninguém"), vendo: w("I4e", "vendo."),
  // O1 "Então não precisa ir na igreja?"
  entao: w("O1", "Então"), precisaO: w("O1", "precisa"), igreja: w("O1", "igreja?"),
  // O2 "Precisa. A ovelha anda com o rebanho. Mas o rebanho não te salva. O pastor salva."
  precisa: w("O2", "Precisa."), ovelha: w("O2", "ovelha"), anda: w("O2", "anda"), rebanho: w("O2", "rebanho."), mas: w("O2", "Mas"), naoO: w("O2", "não"),
  salva: w("O2", "salva."), oO: w("O2", "O", 3), pastor: w("O2", "pastor"), salva2: w("O2", "salva.", 2),
  // F1 "Naquele dia, Jesus não vai perguntar o quanto você fez. Vai ver se ele te conhece."
  naquele: w("F1", "Naquele"), jesusF: w("F1", "Jesus"), perguntar: w("F1", "perguntar"), quanto: w("F1", "quanto"), fez: w("F1", "fez."), vaiF: w("F1", "Vai", 2), conhece: w("F1", "conhece."),
  // F2 "E essa porta ainda tá aberta. Hoje."
  eF2: w("F2", "E"), porta: w("F2", "porta"), aberta: w("F2", "aberta."), hoje: w("F2", "Hoje."),
  // F3 "Manda esse vídeo pra alguém que você quer ver do lado de dentro dela. Você sabe quem é."
  manda: w("F3", "Manda"), alguem: w("F3", "alguém"), quer: w("F3", "quer"), dentro: w("F3", "dentro"), dela: w("F3", "dela."), voceF: w("F3", "Você", 2), e: w("F3", "é."),
};
const FIM = T.F3 + 6.4; // passa do fim (o último plano vai até a duração)

// ================================================================== I4a · a chave desce do HUD
/** a mesma conta do index.tsx para a chave pendurada (continuidade exata até ela sair) */
const angHud = (a: number) => balanco(a, [KEY_HUD_T, T.I1a, T.I2a, T.I3a], 9) + 3 * Math.sin(a * 1.6);
const T_SAI = T.I4a + 0.4; // sai depois que a página terminou de virar
const KC_A = { x: 1060, y: 300, s: 1.25 };
const ChaveDesce: React.FC<{ a: number }> = ({ a }) => {
  const p = ir(a, T_SAI, M.chave, 0, 1, Easing.inOut(Easing.cubic));
  const x = lerp(KEY_HUD.x, KC_A.x, p) + 170 * Math.sin(Math.PI * p);
  const y = lerp(KEY_HUD.y, KC_A.y, p);
  const d = a - M.chave;
  const s = lerp(KEY_HUD.s, KC_A.s, p) * (d > 0 ? 1 + 0.07 * Math.exp(-5 * d) * Math.sin(d * 16) : 1);
  const ang = a < T_SAI ? angHud(a) : a < M.chave ? angHud(T_SAI) * (1 - p) - 30 * Math.sin(Math.PI * p) : balanco(a, [M.chave], 12, 1.1, 1.5) + 5 * Math.sin(d * 1.3);
  const gira = a < T_SAI ? 1 : 1 - 0.17 * (1 - Math.cos((a - T_SAI) * 1.7)) / 2; // vai girando devagar (meia-volta que não chega a espelhar)
  const brilho = a < T_SAI ? 0.25 + 0.15 * Math.sin(a * 3) : lerp(0.25 + 0.15 * Math.sin(a * 3), 0.1 + 0.04 * Math.sin(a * 3), p);
  return (
    <g transform={`translate(${x} ${y}) scale(${s * gira} ${s})`} filter="url(#t2)">
      <Chave ang={ang} brilho={brilho} />
    </g>
  );
};
const cenaChaveNoite = (a: number) => (
  <S_ tinta={false}>
    <Ceu2 tipo="noite" id="p5a" />
    <Estrelas2 n={60} seed={5} y1={720} />
    <Morro2 longe d="M-100 790 C300 730 700 750 1000 770 C1300 740 1600 720 2020 760 L2020 1200 L-100 1200 Z" cor="#3c4874" />
    {/* a porta lá longe: a fechadura pisca em "chave" */}
    <g transform="translate(1560 742) scale(0.2)" filter="url(#t2)"><PortaDourada id="p5ap" luz={0.3 + 0.5 * pulso(a, [M.chave], 2.2)} fechadura={0.2 + pulso(a, [M.chave], 1.8)} /></g>
    <Morro2 d="M-100 900 C400 860 900 880 1300 890 C1600 880 1800 870 2020 880 L2020 1200 L-100 1200 Z" cor="#2e3960">
      <Tufos pts={[[200, 960], [620, 1000, 1.2], [1100, 950], [1500, 990, 1.1]]} cor="#1d2540" />
    </Morro2>
  </S_>
);

// ================================================================== I4b · as duas frases no papel
const cenaFolha = (a: number) => {
  const ve = a > M.eu - 0.1, caiu = a > M.voces2 + 0.2;
  const mao: Pt = [acao(a, M.repara, 70, 30, { prep: 0.18 }), acao(a, M.repara, -62, -105, { prep: 0.18 })];
  return (
    <S_ tinta={false}>
      <Ceu2 tipo="noite" id="p5b" />
      <Estrelas2 n={40} seed={9} y1={560} />
      <ellipse cx={1170} cy={600} rx={900} ry={520} fill="#fff3d0" opacity={0.16} filter="url(#nev2)" />
      <g transform="translate(1170 600) rotate(-1.5)" filter="url(#t2)">
        <FolhaFrase a={a} w1={[M.voces1, M.nao2, M.me, M.conheceram]} w2={[M.eu, M.nunca, M.conheci, M.voces2]} risca={M.fimConheceram - 0.05} />
      </g>
      <g filter="url(#t2)">
        <Voce id="v5b" a={a} x={250} y={1090} s={2.0} expr={caiu ? "triste" : ve ? "surpresa" : "feliz"}
          olho={caiu ? [8, 10] : a > M.repara - 0.1 ? [22, -8] : [6, 0]} incl={caiu ? 5 : a > M.repara ? -4 : 0} orelha={caiu ? ir(a, M.voces2 + 0.2, M.voces2 + 0.55, 0, 0.75) : 0}
          reacao={ve && !caiu} maoE={[-72, -66]} maoD={mao} objD={<Lupa r={50} />} />
      </g>
    </S_>
  );
};

// ================================================================== I4c · "conhecer." — o maior golpe (dourado vivo pela 1ª vez)
const KC = { x: 1090, y: 240, s: 1.6 };
const cenaConhecer = (a: number) => {
  const c = M.conhecer;
  const al = congela(a, [c], 5);
  const g = ir(a, c - 0.02, c + 0.16, 0, 1, Easing.out(Easing.quad));
  const esc = ir(a, M.essa, c - 0.04, 0, 0.42) * (1 - g);
  const vira = a < M.essa + 0.08 ? 0 : a < c - 0.02 ? ir(a, M.essa + 0.08, c - 0.02, 0, 0.4, Easing.in(Easing.quad)) : ir(a, c - 0.02, c + 0.05, 0.4, 1);
  const tensao = ir(a, M.essa, c, 1, 0.2);
  const ang = a < c ? (5 * Math.sin(a * 1.2) + balanco(a, [T.I4c], 6)) * tensao : balanco(al, [c], 13, 1.3, 1.6) + 3 * Math.sin(al * 1.2);
  const s = KC.s * (a >= c ? 1 + 0.09 * Math.exp(-5 * (al - c)) : 1);
  const flash = a >= c && a < c + 2 / 30;
  return (
    <S_ tinta={false}>
      <Ceu2 tipo="noite" id="p5c" />
      <Estrelas2 n={50} seed={12} y1={800} />
      <Escuro k={esc} cor="#0b0f22" />
      {g > 0 && (
        <g opacity={g}>
          <Ceu2 tipo="gloria" id="p5cg" />
          <g transform="translate(980 430)"><Raios5 ang={al * 7} r={1700} n={20} op={0.62} /></g>
          <circle cx={960} cy={430} r={430} fill="#fffdf2" opacity={0.85} filter="url(#nev2)" />
        </g>
      )}
      <g transform={`translate(${KC.x} ${KC.y}) scale(${s})`} filter="url(#t2)"><Chave vira={vira} brilho={0.1 + 0.9 * g + 0.25 * pulso(a, [c], 3)} ang={ang} /></g>
      {a >= c + 0.1 && <Brilhos a={a} pts={[[560, 330, 24], [1500, 250, 20], [1420, 700, 22], [470, 690, 16], [1300, 150, 14], [1680, 520, 16]]} />}
      {flash && <rect x={-100} y={-100} width={2120} height={1280} fill="#fff8dc" opacity={a < c + 1 / 30 ? 0.9 : 0.45} />}
    </S_>
  );
};

// ================================================================== J2 / I4d · pasto ao amanhecer, o bom pastor
const REB: [number, number, number][] = [[190, 978, 1.0], [400, 922, 0.8], [820, 982, 1.05], [1030, 926, 0.82]];
const LAMB: [number, number, number] = [610, 958, 0.62];
/** rebanho pastando; `sobe(i)` = instante em que a ovelha i levanta a cabeça (o último índice é a ovelhinha) */
const Rebanho: React.FC<{ a: number; sobe: (i: number) => number; fala?: (a: number) => number }> = ({ a, sobe, fala: falaL }) => (
  <g filter="url(#t2)">
    {[...REB, LAMB].map(([x, y, s], i) => {
      const tl = sobe(i);
      const kk = Math.max(0, Math.min(1.15, acao(a, tl, 0, 1, { prep: 0.12, recuo: 0.25, dur: 0.14, sobra: 0.15, assenta: 0.4 })));
      const resp = 1 + 0.012 * Math.sin(a * 2.4 + i * 1.3);
      const pulo = 16 * Math.sin(Math.PI * Math.max(0, Math.min(1, (a - tl) / 0.32)));
      const bl = i === REB.length && falaL ? falaL(a) : 0;
      return (
        <Voce key={i} id={`r5${i}`} a={a} k={i * 2 + 1} x={x} y={y} s={s} ss={[lerp(1.05, 1, kk), lerp(0.9, 1, kk) * (resp + (kk < 0.4 ? 0.012 * Math.sin(a * 9 + i) : 0))]} pulo={pulo}
          expr={bl > 0 ? "fala" : kk > 0.5 ? "feliz" : "doce"} boca={bl > 0 ? bl : undefined} olho={[lerp(0, 24, kk), lerp(18, -4, kk)]} incl={(1 - kk) * (i % 2 ? 5 : -5)} orelha={0.15 * (1 - kk)}
          reacao={a > tl && a < tl + 0.7} objFrente={kk < 0.4 && bl === 0 ? (
            <g transform={`translate(5 -158) rotate(${8 * Math.sin(a * 9 + i)})`}>
              <path d="M0 0 q-8 -2 -18 4 M0 0 q-2 -12 -10 -20 M0 0 q6 -8 18 -10" stroke={L} strokeWidth={8} fill="none" strokeLinecap="round" />
              <path d="M0 0 q-8 -2 -18 4 M0 0 q-2 -12 -10 -20 M0 0 q6 -8 18 -10" stroke="#7fa35a" strokeWidth={4} fill="none" strokeLinecap="round" />
            </g>
          ) : undefined} />
      );
    })}
  </g>
);
const JX = 1460, JY = 960, JS = 1.5;
const cenaPasto = (a: number, j: React.ReactNode, extra?: React.ReactNode, sobe: (i: number) => number = () => Infinity, falaL?: (a: number) => number) => (
  <S_ tinta={false}>
    <Pasto5 id="p5d" tipo="aurora" sol={ir(a, T.J2, T.I4e, 700, 600)} />
    <g filter="url(#t2)">{j}</g>
    <Rebanho a={a} sobe={sobe} fala={falaL} />
    {extra}
  </S_>
);
const jesusPastor = (a: number, o: { expr?: "fala" | "sorri" | "calmo" | "olhos-fechados"; vira?: number; incl?: number; maoE?: Pt; x?: number; rot?: number; boca?: number }) => (
  <Ps id="j5p" {...JESUS2} cajado a={a} x={o.x ?? JX} y={JY} s={JS} rot={o.rot ?? 0} expr={o.expr ?? "calmo"} boca={o.boca} vira={o.vira ?? -0.35} incl={o.incl ?? 0}
    maoE={o.maoE ?? [-66, -128]} maoD={[74, -150]} />
);
/** currículo voando: passa na frente do rosto de Jesus em "currículo" */
const C_T0 = M.olhar - 0.25, C_T1 = C_T0 + (M.curriculo - C_T0) / 0.585;
const voaCurriculo = (a: number) => arco(a, C_T0, C_T1, [700, 780], [2000, 420], 80);

/** cartão de papel atrás do carimbo em fundo escuro (o carimbo é só traço vermelho) */
const FundoCarimbo: React.FC<{ texto: string; de: number; a: number }> = ({ texto, de, a }) => {
  const wd = 60 + texto.length * 26 + 40;
  if (a < de) return null;
  return <path d={`M${1742 - wd / 2} 942 L${1742 + wd / 2} 936 L${1742 + wd / 2 + 6} 1040 L${1742 - wd / 2 - 4} 1044 Z`} fill={COR.papelClaro} stroke={L} strokeWidth={4} transform="rotate(-4 1742 990)" opacity={0.95 * k01(a, de, de + 0.12)} filter="url(#tinta)" />;
};

// ================================================================== I4e / O1 · o quarto
const MAOS_Q: Pt = [820, 852];
const cenaQuarto = (a: number, dia: number, ov: React.ReactNode, fio?: React.ReactNode) => (
  <S_ tinta={false}>
    <g filter="url(#t2)"><Quarto5 id="p5q" dia={dia} /></g>
    <g filter="url(#t2)">{ov}</g>
    <defs>
      <radialGradient id="p5qv" gradientUnits="userSpaceOnUse" cx={900} cy={700} r={1150}>
        <stop offset="0" stopColor="#c9d0ee" /><stop offset="0.5" stopColor="#8592c8" /><stop offset="1" stopColor="#47538c" />
      </radialGradient>
    </defs>
    {dia < 1 && <rect x={-200} y={-200} width={2320} height={1480} fill="url(#p5qv)" opacity={1 - dia} style={{ mixBlendMode: "multiply" }} />}
    {dia > 0 && <rect x={-200} y={-200} width={2320} height={1480} fill="#e9d6c6" opacity={0.35 * dia} style={{ mixBlendMode: "multiply" }} />}
    {/* luz da janela no chão: lua (fria) → amanhecer (quente) */}
    <path d="M1330 630 L1700 630 L1560 1180 L880 1180 Z" fill={dia > 0.5 ? "#ffe2a0" : "#dfe6ff"} opacity={dia > 0.5 ? 0.26 : 0.13} filter="url(#bri2)" />
    {dia > 0.5 && <ellipse cx={1515} cy={415} rx={260} ry={300} fill="#fff1c4" opacity={0.35} filter="url(#nev2)" />}
    {fio}
  </S_>
);
const ovelhaReza = (a: number, o: { olhos?: boolean; expr?: "fala" | "surpresa" | "feliz" | "firme"; olho?: Pt; incl?: number; boca?: number; reza?: boolean }) => (
  <Voce id="v5q" a={a} x={820} y={1040} s={1.9} sentada expr={o.expr ?? "fala"} boca={o.boca} piscar={o.olhos ? undefined : true} olho={o.olho ?? [0, 4]} incl={o.incl ?? 4}
    maoE={o.reza === false ? [-64, -70] : [-10, -100]} maoD={o.reza === false ? [64, -70] : [10, -100]} />
);
/** sussurro: boca pequena mexendo */
const sussurra = (a: number, t0: number, t1: number) => (a > t0 && a < t1 ? 0.3 + 0.3 * Math.abs(Math.sin((a - t0) * 11)) : 0);

// ================================================================== O2 · campo de dia, rebanho, buraco
const CHAO = "#c8dc9a";
const cenaCampo = (a: number, filhos: React.ReactNode, caminho = true) => (
  <S_ tinta={false}>
    <Ceu2 tipo="dia" id="p5o" />
    <Sol2 x={1640} y={170} r={70} />
    <Nuvem2 x={420} y={200} s={1.15} />
    <Nuvem2 x={1180} y={130} s={0.85} espelha />
    <Morro2 longe d="M-100 660 C300 590 700 620 1000 640 C1300 600 1600 590 2020 630 L2020 1200 L-100 1200 Z" cor="#cfe0b8" />
    <Morro2 d="M-100 740 C300 700 700 720 1000 735 C1300 715 1600 700 2020 725 L2020 1200 L-100 1200 Z" cor="#b9d08f" />
    <Arvore2 x={1760} y={735} s={1.0} seed={7} />
    <Arvore2 x={160} y={742} s={0.8} seed={2} />
    <Morro2 d="M-100 800 C400 785 900 790 1300 800 C1600 795 1800 788 2020 792 L2020 1200 L-100 1200 Z" cor={CHAO}>
      {caminho && <Caminho2 d="M-100 862 C400 852 900 858 1300 864 C1600 860 1800 856 2020 858 L2020 902 C1600 900 1000 896 -100 906 Z" />}
      <Tufos pts={[[120, 960], [480, 1010, 1.2], [1180, 980], [1640, 1000, 1.1], [1860, 950]]} />
      <Flores2 pts={[[90, 1020, 0.9], [1260, 1040, 0.8], [1790, 990, 0.9]]} />
    </Morro2>
    {filhos}
  </S_>
);
/** ovelha andando para a direita (passo + balanço) */
const anda = (a: number, i: number, rit = 8) => ({ passo: Math.sin(a * rit + i * 1.3), pulo: 6 * Math.abs(Math.sin(a * rit + i * 1.3)) });
const BX = 800, BY = 880; // boca do buraco
const xCai = (a: number) => (a < M.naoO + 0.1 ? BX - (M.naoO + 0.1 - a) * 150 : BX);
const fundoCai = (a: number) => 215 * ir(a, M.naoO + 0.1, M.salva + 0.02, 0, 1, Easing.in(Easing.quad));

/** Jesus com a ovelha no colo (pés na origem; escala da Pessoa2) */
const JesusColo: React.FC<{ a: number; s: number; x: number; y: number }> = ({ a, s, x, y }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} filter="url(#t2)">
    <Ps id="j5c" {...JESUS2} a={a} x={0} y={0} s={1} expr="sorri" incl={-5} maoE={[-46, -150]} maoD={[46, -150]} />
    <Voce id="v5c" a={a} x={-4} y={-62} s={0.56} expr="doce" olho={[0, 0]} incl={-8} maoE={[-60, -120]} maoD={[60, -120]} />
    {[-1, 1].map((l) => (
      <g key={l} transform={`translate(${l * 44} -118)`}>
        <circle r={13} fill="#ecbd96" stroke={L} strokeWidth={4} />
        <path d={`M${-l * 6} -10 q${l * 4} -6 ${l * 12} -2`} stroke={L} strokeWidth={3} fill="none" strokeLinecap="round" />
      </g>
    ))}
  </g>
);

// ================================================================== F1–F3 · a porta (callback do quadro 0)
const PX = 1240, PY = 1010, PS = 1.05, OVY = 1002;
/** fundo da porta (mesma composição da capa e do quadro 0); `tipo` do céu e um segundo céu por cima com opacidade `dia` */
const FundoPorta: React.FC<{ dia: number; a: number }> = ({ dia, a }) => {
  const ac = a - DURACAO; // nuvens na mesma posição do quadro 0 quando o vídeo termina (loop)
  return (
    <g>
      {dia < 1 && (
        <g>
          <Ceu2 tipo="tarde" id="p5ft" />
          <Sol2 x={1640} y={600} r={62} cor="#f6c27a" />
          <Nuvem2 x={300 + ac * 6} y={250} s={1.25} cor="#fde3cf" />
          <Nuvem2 x={880 + ac * 4} y={120} s={0.85} espelha cor="#fde3cf" />
          <Nuvem2 x={1880 - ac * 3} y={380} s={0.7} op={0.85} cor="#fde3cf" />
          <Morro2 id="p5fm1" longe d="M-200 800 C300 700 760 760 1180 720 C1500 690 1800 730 2120 700 L2120 1300 L-200 1300 Z" cor="#d9cfae" />
          <Morro2 id="p5fm2" d="M-200 935 C400 905 900 925 1400 905 C1700 895 1900 910 2120 900 L2120 1300 L-200 1300 Z" cor="#c3c08a">
            <path d="M-200 1000 C400 980 1000 995 2120 975" stroke="#a9a36e" strokeWidth={26} fill="none" opacity={0.6} />
          </Morro2>
          <Tufos pts={[[120, 960, 1.4], [420, 990, 1.2], [1720, 965, 1.3], [1860, 1000, 1.1]]} />
        </g>
      )}
      {dia > 0 && <g opacity={dia}><CeuPorta18 id="p5cp" a={ac} /></g>}
    </g>
  );
};
/** tom de fim de tarde por cima de tudo (some quando a porta abre) */
const Tarde: React.FC<{ k: number }> = ({ k }) => (k > 0 ? <rect x={-200} y={-200} width={2320} height={1480} fill="#f3b27e" opacity={0.2 * k} style={{ mixBlendMode: "multiply" }} /> : null);
const abreP = (a: number) => Math.max(0, Math.min(1, acao(a, M.aberta, 0, 1, { prep: 0.22, recuo: 0.04, dur: 0.28, sobra: 0.02, assenta: 0.5 })));
const luzP = (a: number) => ir(a, M.aberta - 0.08, M.aberta + 0.45, 0.12, 1);
const diaP = (a: number) => ir(a, M.aberta + 0.05, M.aberta + 0.9, 0, 1);
/** onde ela fica dentro do vão (tela) e o tamanho */
const DX = 1196, DS = 1.3;
const entraP = (a: number) => arco(a, M.manda + 0.05, M.manda + 0.62, [700, OVY], [DX, 1004], 130, Easing.inOut(Easing.quad));
/** Jesus no vão (coordenadas da porta) */
const jesusPorta = (a: number, o: { braco?: number; abraca?: number; chama?: number; expr?: "sorri" | "calmo"; incl?: number }) => {
  const br = o.braco ?? 0, ab = o.abraca ?? 0, ch = o.chama ?? 0;
  const mE: Pt = [lerp(lerp(-66, -104, br), -66, ab), lerp(lerp(-128, -196, br), -112, ab)];
  const acena = Math.sin(a * 8.5);
  const mD: Pt = ch > 0 ? [lerp(104, 88 + 14 * acena, ch), lerp(-196, -214 - 12 * Math.abs(acena), ch)] : [lerp(lerp(66, 104, br), 30, ab), lerp(lerp(-128, -196, br), -112, ab)];
  return <Ps id="j5f" {...JESUS2} a={a} x={38} y={0} s={1.5} expr={o.expr ?? "sorri"} incl={o.incl ?? 0} vira={0} maoE={mE} maoD={mD} />;
};
const cenaPorta = (a: number, o: { dia: number; tarde: number; abre: number; luz: number; fechadura?: number; jesus?: React.ReactNode; ov?: React.ReactNode; frente?: React.ReactNode; raios?: number }) => (
  <S_ tinta={false}>
    <FundoPorta dia={o.dia} a={a} />
    {(o.raios ?? 0) > 0 && <g transform={`translate(${PX} ${PY - 420})`} opacity={o.raios}><Raios5 ang={a * 5} r={1500} n={22} op={0.5} cor="#fff4c8" /></g>}
    <g transform={`translate(${PX} ${PY}) scale(${-PS} ${PS})`} filter="url(#t2)">
      <PortaDourada id="p5pd" abre={o.abre} luz={o.luz} fechadura={o.fechadura ?? 0} dentro={o.jesus ? <g transform="scale(-1 1)">{o.jesus}</g> : undefined} />
    </g>
    {o.ov && <g filter="url(#t2)">{o.ov}</g>}
    {o.frente}
    <Tarde k={o.tarde} />
  </S_>
);
/** a ovelha dentro do vão com as mãos de Jesus nos ombros */
const ovelhaDentro = (a: number, maosJesus = true) => (
  <g>
    <Voce id="v5f" a={a} x={DX} y={1004} s={DS} expr="ri" olho={[0, 0]} incl={-6} maoE={[-30, -118]} maoD={[30, -118]} />
    {maosJesus && [-1, 1].map((l) => (
      <g key={l} transform={`translate(${DX + l * 62} ${1004 - 150})`}>
        <circle r={20} fill="#ecbd96" stroke={L} strokeWidth={4.5} />
        <path d={`M${l * 4} -16 q${-l * 8} -8 ${-l * 18} 0`} stroke={L} strokeWidth={3.4} fill="none" strokeLinecap="round" />
      </g>
    ))}
  </g>
);

// ================================================================== planos
export const PLANOS_5: Plano[] = [
  // 1 · I4a "E a quarta. A palavra da chave." — virada; a chave sai do HUD e desce grande para o centro, girando devagar
  {
    de: T.I4a - 0.12, virada: true, cam: push(1.0, 1.05, 960, 540, 1010, 520),
    cena: cenaChaveNoite,
    hud: (a) => <H><ChaveDesce a={a} /></H>,
  },
  // 2 · I4b "Repara: Jesus não falou:" — a ovelha (sem terno) levanta a lupa sobre o papel
  { de: T.I4b - 0.1, cam: push(1.0, 1.06, 960, 540, 990, 560), cena: cenaFolha },
  // 3 · "vocês não me conheceram." — close na linha 1, que é riscada no fim
  { de: M.voces1 - 0.15, cam: push(1.3, 1.38, 1170, 500, 1190, 500), cena: cenaFolha },
  // 4 · "Falou: EU nunca conheci vocês." — linha 2; "EU" entra vermelho (golpe)
  //     "…vocês." — a câmera recua para a reação dela (orelhas caem, segura)
  {
    de: M.falou2 - 0.08,
    cam: (a) => (a < M.voces2 - 0.1 ? camEntre(a, M.falou2 - 0.08, M.eu, [1.3, 1160, 640], [1.36, 1110, 650], Easing.out(Easing.cubic))
      : camEntre(a, M.voces2 - 0.1, M.voces2 + 0.45, [1.36, 1110, 650], [1.1, 820, 610], Easing.inOut(Easing.cubic))),
    tremor: (a) => tremor(a, [M.eu], 12, 0.3), cena: cenaFolha,
  },
  // 6 · I4c "A palavra é essa: CONHECER." — a etiqueta vira; dourado vivo, raios, hit-stop, coral
  {
    de: T.I4c - 0.1,
    cam: (a) => {
      const z = 1 + 0.07 * k01(a, T.I4c, M.conhecer) + (a >= M.conhecer ? 0.05 + 0.06 * Math.exp(-6 * (a - M.conhecer)) : 0);
      return [z, 950, 470] as Cam3;
    },
    tremor: (a) => tremor(a, [M.conhecer], 24, 0.5), cena: cenaConhecer,
  },
  // 7 · J2 (Jesus) "Eu sou o bom pastor." — pasto ao amanhecer, Jesus pastor fala; rebanho pastando
  {
    de: T.J2 - 0.12, cam: push(1.0, 1.06, 960, 540, 1060, 520),
    cena: (a) => cenaPasto(a, jesusPastor(a, { expr: "fala", boca: fala("J2", a) })),
    hud: () => <H><Carimbo texto="JO 10:14" de={q(M.pastorJ)} /></H>,
  },
  // 8 · "Conheço as minhas ovelhas." — ele estende a mão; as ovelhas levantam a cabeça em cascata
  {
    de: M.conheco - 0.12, cam: push(1.3, 1.36, 1000, 660, 1020, 660),
    cena: (a) => cenaPasto(a, jesusPastor(a, { expr: "fala", boca: fala("J2", a), maoE: lp(a, M.conheco - 0.05, M.conheco + 0.3, [-66, -128], [-108, -196], Easing.out(Easing.back(1.6))) }),
      undefined, (i) => M.minhas + [0.0, 0.16, 0.06, 0.24, 0.12][i]),
  },
  // 9 · I4d "Ele não vai olhar o teu currículo." — o currículo passa voando na frente do rosto; Jesus nem abre os olhos
  {
    de: T.I4d - 0.1, cam: push(1.55, 1.6, 1300, 560, 1300, 560),
    cena: (a) => {
      const [cx, cy, cg] = voaCurriculo(a);
      return cenaPasto(a, jesusPastor(a, { expr: "olhos-fechados", vira: 0.3, incl: balanco(a, [M.curriculo], 3) }), (
        a > C_T0 && a < C_T1 + 0.1 ? (
          <g filter="url(#t2)">
            <g stroke={L} strokeWidth={5} strokeLinecap="round" opacity={0.5}>
              {[-50, 0, 50].map((o) => <path key={o} d={`M${cx - 260} ${cy + o + 40} L${cx - 170} ${cy + o + 22}`} />)}
            </g>
            <g transform={`translate(${cx} ${cy}) rotate(${cg * 0.3 - 12 + (a - C_T0) * 220}) scale(0.36)`}><Curriculo18 /></g>
          </g>
        ) : null
      ), () => Infinity);
    },
  },
  // 10 · "Vai ver se reconhece a tua voz." — a ovelhinha fala baixinho; Jesus vira na hora (olhos → cabeça → corpo) e sorri
  {
    de: M.vai - 0.1, cam: push(1.18, 1.24, 1020, 623, 1040, 623),
    cena: (a) => {
      const r = M.reconhece;
      const olhos = a > r - 0.12, cab = a > r, corpo = ir(a, r + 0.1, r + 0.4, 0, 1, Easing.out(Easing.back(1.4)));
      const vira = !olhos ? 0.55 : !cab ? 0.25 : ir(a, r, r + 0.12, 0.25, -0.7);
      const falaL = (t: number) => sussurra(t, M.ver - 0.05, M.ver + 0.5);
      return cenaPasto(a, jesusPastor(a, {
        expr: a > r + 0.28 ? "sorri" : olhos ? "calmo" : "olhos-fechados", vira, incl: cab ? ir(a, r, r + 0.2, 0, -7) : 2,
        x: JX - 26 * corpo, rot: -4 * corpo, maoE: lp(a, r + 0.35, r + 0.7, [-66, -128], [-100, -170], Easing.out(Easing.quad)),
      }), (
        <g>
          <ellipse cx={LAMB[0]} cy={LAMB[1] - 90} rx={120} ry={130} fill="#fff6d6" opacity={0.3 * k01(a, M.ver - 0.3, M.ver)} filter="url(#bri2)" />
          {a > M.ver - 0.05 && a < M.ver + 0.9 && (
            <g stroke={L} strokeWidth={3.4} fill="none" strokeLinecap="round" opacity={1 - k01(a, M.ver + 0.6, M.ver + 0.9)}>
              {[0, 1, 2].map((i) => { const rr = 26 + i * 16 + ((a - M.ver) * 40) % 16; return <path key={i} d={`M${LAMB[0] + 40 + rr * 0.4} ${LAMB[1] - 112 - rr * 0.7} a${rr} ${rr} 0 0 1 0 ${rr * 1.4}`} opacity={0.7 - i * 0.18} />; })}
            </g>
          )}
          <Balao x={LAMB[0] + 120} y={LAMB[1] - 250} texto="Jesus…" tam={44} k={mola(a, M.ver - 0.05) * (1 - k01(a, r + 0.5, r + 0.8))} cauda={[-90, 90]} />
        </g>
      ), (i) => (i === REB.length ? M.ver - 0.25 : Infinity), falaL);
    },
    hud: () => <H><Carimbo texto="JO 10:27" de={q(M.voz)} /></H>,
  },
  // 11 · I4e "E a voz que ele reconhece é a de quem fala com ele…" — quarto à noite, ela de joelhos (sem terno) falando baixinho; o fio de luz sai
  {
    de: T.I4e - 0.1, cam: push(1.0, 1.14, 960, 560, 900, 620),
    cena: (a) => {
      const k = ir(a, M.falaE, M.falaE + 0.62, 0, 1, Easing.inOut(Easing.quad));
      return cenaQuarto(a, 0, ovelhaReza(a, { boca: sussurra(a, T.I4e, T.O1) }), (
        <g>
          {a > M.falaE - 0.1 && <ellipse cx={MAOS_Q[0]} cy={MAOS_Q[1]} rx={70} ry={60} fill={OURO.luz} opacity={0.6 * k01(a, M.falaE - 0.1, M.falaE + 0.2)} filter="url(#bri2)" />}
          <FioLuz a={a} k={k} p0={MAOS_Q} c1={[880, 560]} c2={[1250, 300]} p1={[1515, 410]} />
        </g>
      ));
    },
    hud: (a) => <H><FundoCarimbo texto="MT 6:6" de={M.quem} a={a} /><Carimbo texto="MT 6:6" de={q(M.quem)} /></H>,
  },
  // 12 · "…quando ninguém tá vendo." — lá fora, à noite: o fio sai da janela, atravessa o céu e chega em Jesus, que sorri
  {
    de: M.falaE + 0.6, cam: push(1.0, 1.06, 960, 540, 1040, 520),
    cena: (a) => {
      const t0 = M.falaE + 0.6, chega = M.ninguem + 0.25;
      const k = ir(a, t0, chega, 0, 1, Easing.inOut(Easing.quad));
      const rec = ir(a, chega - 0.1, chega + 0.25, 0, 1, Easing.out(Easing.quad));
      return (
        <S_ tinta={false}>
          <Ceu2 tipo="noite" id="p5e" />
          <Estrelas2 n={70} seed={21} y1={700} />
          <Lua2 x={1720} y={160} r={56} />
          <Morro2 longe d="M-100 760 C300 690 700 720 1000 740 C1300 700 1600 690 2020 730 L2020 1200 L-100 1200 Z" cor="#4a5784" />
          <g filter="url(#t2)">
            <Morro2 d="M-100 880 C300 860 700 870 1000 880 C1300 850 1550 830 2020 860 L2020 1200 L-100 1200 Z" cor="#3d4a75" />
            <Arvore2 x={560} y={872} s={0.9} seed={6} cor="#4f6a52" />
            <g transform="translate(320 884)"><Casinha5 /></g>
            <Ps id="j5e" {...JESUS2} cajado a={a} x={1500} y={850} s={1.35} expr={rec > 0.6 ? "sorri" : "calmo"} vira={lerp(0.2, -0.55, rec)} incl={lerp(5, -6, rec)}
              maoE={lp(a, chega, chega + 0.4, [-66, -128], [-24, -200], Easing.out(Easing.quad))} maoD={[74, -150]} />
          </g>
          <rect x={-200} y={-200} width={2320} height={1480} fill="#7f8cc4" opacity={0.5} style={{ mixBlendMode: "multiply" }} />
          <g transform="translate(320 884)"><rect x={-72} y={-150} width={64} height={64} fill="#ffd77a" stroke={L} strokeWidth={4} /><circle cx={-40} cy={-118} r={70} fill={OURO.luz} opacity={0.5} filter="url(#bri2)" /></g>
          {rec > 0 && <ellipse cx={1490} cy={620} rx={230 * rec} ry={300 * rec} fill={OURO.luz} opacity={0.4 * rec} filter="url(#nev2)" />}
          <FioLuz a={a} k={k} p0={[280, 768]} c1={[600, 260]} c2={[1150, 240]} p1={[1468, 590]} />
        </S_>
      );
    },
  },
  // 13 · O1 "Então não precisa ir na igreja?" — o quarto amanhece; ela levanta a cabeça; "?" grande; etiqueta "E A IGREJA?"
  {
    de: T.O1 - 0.1, cam: push(1.42, 1.48, 960, 610, 980, 600),
    cena: (a) => cenaQuarto(a, 1, (
      <g>
        {ovelhaReza(a, { olhos: a > M.entao, expr: a > M.entao ? "surpresa" : "fala", olho: a > M.entao ? [10, -8] : [0, 4], incl: a > M.precisaO ? 10 : 4, reza: a < M.entao + 0.2 })}
        <PopIn a={a} t={M.precisaO} x={1090} y={470} s={1.5} rot={10}><g transform={`rotate(${balanco(a, [M.precisaO + 0.2], 8)})`}><Interroga /></g></PopIn>
      </g>
    )),
    hud: () => <H>{ET("E A IGREJA?", M.igreja - 0.05, 1350, 175, 84, -3, COR.verm)}</H>,
  },
  // 14 · O2 "Precisa. A ovelha anda com o rebanho." — campo de dia, rebanho andando junto; ela olha pra câmera e sorri
  {
    de: T.O2 - 0.1, cam: push(1.3, 1.34, 760, 665, 880, 665),
    cena: (a) => cenaCampo(a, (
      <g filter="url(#t2)">
        {[[240, 884, 0.78], [400, 862, 0.68], [560, 892, 0.92], [730, 866, 0.7], [890, 888, 0.84], [1050, 864, 0.68], [1210, 886, 0.8]].map(([x0, y, s], i) => {
          const eu = i === 2, ol = eu && a > M.ovelha - 0.1;
          return (
            <g key={i}>
              {eu && <ellipse cx={x0 + (a - T.O2) * 55} cy={y - 140} rx={150} ry={170} fill="#fff7d6" opacity={0.4 * k01(a, M.ovelha - 0.2, M.ovelha + 0.2)} filter="url(#bri2)" />}
              <Voce id={`o5${i}`} a={a} k={i * 3} x={x0 + (a - T.O2) * 55} y={y} s={s} {...anda(a, i)} expr={ol ? "ri" : "feliz"} olho={ol ? [0, 0] : [18, 0]} />
            </g>
          );
        })}
      </g>
    )),
    hud: () => <H><Carimbo texto="HB 10:25" de={q(M.anda)} /></H>,
  },
  // 15 · "Mas o rebanho não te salva." — ela cai num buraco; o rebanho segue sem olhar pra trás
  {
    de: M.rebanho + 0.95, cam: push(1.42, 1.46, 940, 700, 960, 700),
    cena: (a) => {
      const t0 = M.rebanho + 0.95, f = fundoCai(a), tropeca = a > M.naoO - 0.1;
      return cenaCampo(a, (
        <g filter="url(#t2)">
          <g transform={`translate(${BX} ${BY})`}><Buraco5 parte="fundo" chao={CHAO} /></g>
          <Voce id="v5o" a={a} x={xCai(a)} y={BY + f} s={0.95} {...(tropeca ? { passo: 0, pulo: 0 } : anda(a, 2))} expr={tropeca ? "medo" : "feliz"} reacao={tropeca && a < M.salva + 0.6}
            orelha={tropeca ? 0.2 : 0} olho={tropeca ? [0, -6] : [18, 0]} maoE={tropeca ? [-96, -176] : undefined} maoD={tropeca ? [96, -176] : undefined} />
          <g transform={`translate(${BX} ${BY})`}><Buraco5 parte="frente" chao={CHAO} /></g>
          <Poeira a={a} de={M.salva} x={BX} y={BY + 10} s={1.2} />
          {[0, 1, 2, 3].map((i) => (
            <Voce key={i} id={`o5b${i}`} a={a} k={i * 4} x={1090 + i * 175 + (a - t0) * 150} y={BY + (i % 2) * 14} s={0.86 - (i % 2) * 0.08} {...anda(a, i, 9)} expr="feliz" olho={[22, -2]} />
          ))}
        </g>
      ), false);
    },
  },
  // 16 · "O pastor salva." — Jesus desce até o buraco e pega a ovelha no colo
  {
    de: M.oO - 0.12, cam: (a) => camEntre(a, M.oO - 0.12, M.salva2 + 0.5, [1.42, 960, 700], [1.6, 1010, 640]),
    cena: (a) => {
      const chega = M.pastor + 0.2, pega = M.salva2;
      const jx = ir(a, M.oO - 0.12, chega, 1800, 1040, Easing.out(Easing.quad)), jy = ir(a, M.oO - 0.12, chega, 830, BY, Easing.out(Easing.quad));
      const abaixa = ir(a, chega - 0.1, pega, 0, 1, Easing.inOut(Easing.quad));
      const k = ir(a, pega, pega + 0.32, 0, 1, Easing.out(Easing.back(1.3)));
      const [ox, oy] = [lerp(BX, jx - 4 * 1.3, Math.min(1, k)), lerp(BY + 215, jy - 62 * 1.3, Math.min(1, k))];
      const passoJ = a < chega ? Math.sin(a * 9) * 6 : 0;
      return cenaCampo(a, (
        <g>
          {k > 0 && <ellipse cx={jx} cy={jy - 260} rx={330} ry={380} fill="#fff3d0" opacity={0.5 * k} filter="url(#nev2)" />}
          <g filter="url(#t2)">
            <g transform={`translate(${BX} ${BY})`}><Buraco5 parte="fundo" chao={CHAO} /></g>
            {k < 0.5 && <Voce id="v5o" a={a} x={ox} y={oy} s={0.95} expr={a > chega ? "surpresa" : "medo"} olho={a > chega - 0.2 ? [24, -10] : [0, -6]} maoE={[-96, -176]} maoD={[96, -176]} orelha={0.2} />}
            <g transform={`translate(${BX} ${BY})`}><Buraco5 parte="frente" chao={CHAO} /></g>
            {k < 0.5 ? (
              <Ps id="j5o" {...JESUS2} a={a} x={jx} y={jy - Math.abs(passoJ)} s={1.3} rot={-14 * abaixa} expr={a > chega ? "sorri" : "calmo"} vira={-0.5} incl={-8 * abaixa}
                maoE={[lerp(-66, -120, abaixa), lerp(-128, -40, abaixa)]} maoD={[lerp(66, -40, abaixa), lerp(-128, -30, abaixa)]} />
            ) : (
              <JesusColo a={a} s={1.3} x={jx} y={jy} />
            )}
            {k >= 0.5 && k < 1 && <Voce id="v5o2" a={a} x={ox} y={oy} s={0.95 * lerp(1, 0.56, k)} expr="doce" />}
          </g>
          {k > 0.6 && <Brilhos a={a} pts={[[jx - 220, jy - 420, 16], [jx + 200, jy - 360, 14], [jx - 160, jy - 160, 12]]} />}
        </g>
      ), false);
    },
  },
  // 17 · F1 "Naquele dia, Jesus não vai perguntar…" — a porta dourada do começo, fim de tarde; ela chega sem terno, sem Bíblia, sem crachá
  {
    de: T.F1 - 0.12, cam: push(1.0, 1.04, 960, 540, 980, 560),
    cena: (a) => {
      const x = ir(a, T.F1 - 0.1, M.perguntar, -230, 700, Easing.out(Easing.quad));
      const andando = a < M.perguntar - 0.1;
      return cenaPorta(a, {
        dia: 0, tarde: 1, abre: 0, luz: 0.18, fechadura: 0.15 + pulso(a, [M.jesusF], 2),
        ov: <Voce id="v5f1" a={a} x={x} y={OVY} s={2.3} {...(andando ? anda(a, 0, 9) : { passo: 0, pulo: 0 })} ss={amassa(a, [M.perguntar], 0.08)} expr="feliz"
          olho={a > M.perguntar ? [16, -12] : [14, 0]} incl={a > M.perguntar ? -4 : 0} />,
      });
    },
  },
  // 18 · "…o quanto você fez." — close: ela olha as mãos vazias
  {
    de: M.quanto - 0.1, cam: push(1.65, 1.72, 700, 600, 700, 610),
    cena: (a) => {
      const sobe = a > M.fez + 0.15;
      return cenaPorta(a, {
        dia: 0, tarde: 1, abre: 0, luz: 0.18, fechadura: 0.15,
        ov: <Voce id="v5f1" a={a} x={700} y={OVY} s={2.3} expr={sobe ? "doce" : "triste"} orelha={sobe ? 0.15 : 0.35}
          olho={sobe ? [18, -10] : [0, 16]} incl={sobe ? -4 : 6} pulo={8 * Math.sin(Math.PI * k01(a, M.quanto, M.quanto + 0.35))}
          maoE={lp(a, M.quanto - 0.05, M.quanto + 0.3, [-70, -62], [-116, -126], Easing.out(Easing.back(1.5)))} maoD={lp(a, M.quanto - 0.05, M.quanto + 0.3, [70, -62], [116, -126], Easing.out(Easing.back(1.5)))} />,
      });
    },
  },
  // 19 · "Vai ver se ele te conhece." — ela levanta o punho pra bater (como no começo)… para; abaixa; chama baixinho "…Jesus?"
  {
    de: M.vaiF - 0.1, cam: push(1.28, 1.32, 900, 560, 940, 560),
    cena: (a) => {
      const sobe = acao(a, M.vaiF, 0, 1, { prep: 0.18, recuo: 0.2, dur: 0.16, sobra: 0.1, assenta: 0.35 });
      const baixa = ir(a, M.conhece + 0.4, M.conhece + 0.85, 0, 1);
      const chama = M.eF2 + 0.1;
      const mD: Pt = [lerp(lerp(70, 118, sobe), 22, baixa), lerp(lerp(-62, -176, sobe), -112, baixa)];
      return cenaPorta(a, {
        dia: 0, tarde: 1, abre: 0, luz: 0.18, fechadura: 0.15,
        ov: <Voce id="v5f1" a={a} x={700} y={OVY} s={2.3} expr={a > chama ? "fala" : a > M.conhece ? "surpresa" : "doce"} boca={a > chama ? sussurra(a, chama, chama + 0.7) : undefined}
          olho={[18, -8]} incl={a > M.conhece + 0.4 ? -3 : 0} orelha={a > M.conhece + 0.4 ? 0.25 : 0} maoE={baixa > 0 ? [-22, lerp(-62, -112, baixa)] : [-70, -62]} maoD={mD} />,
        frente: <Balao x={960} y={330} texto="…Jesus?" tam={50} k={mola(a, chama)} cauda={[-150, 120]} />,
      });
    },
  },
  // 20 · F2 "…ainda tá aberta. Hoje." — a porta ABRE com luz (dourado vivo); Jesus sorri e abre os braços
  {
    de: M.porta - 0.12,
    cam: (a) => (a < M.hoje ? camEntre(a, M.porta - 0.12, M.aberta, [1.06, 980, 560], [1.0, 960, 540]) : camEntre(a, M.hoje, M.hoje + 1.0, [1.0, 960, 540], [1.08, 1080, 540])) as Cam3,
    cena: (a) => {
      const ab = abreP(a), lz = luzP(a), dia = diaP(a);
      const br = ir(a, M.aberta + 0.35, M.aberta + 0.75, 0, 1, Easing.out(Easing.back(1.5)));
      const susto = a > M.aberta && a < M.aberta + 0.55;
      const alegria = a >= M.aberta + 0.55;
      const flash = a >= M.aberta + 0.06 && a < M.aberta + 0.06 + 2 / 30;
      return cenaPorta(a, {
        dia, tarde: 1 - dia, abre: ab, luz: lz, fechadura: 0.15 + pulso(a, [M.porta], 2.5), raios: ir(a, M.aberta, M.aberta + 0.5, 0, 1),
        jesus: jesusPorta(a, { braco: br }),
        ov: <Voce id="v5f1" a={a} x={700 - (susto ? 10 : 0)} y={OVY} s={2.3} ss={amassa(a, [M.aberta + 0.05], 0.12)} expr={susto ? "surpresa" : alegria ? "ri" : "fala"} reacao={susto}
          boca={a < M.aberta ? sussurra(a, M.eF2 + 0.1, M.eF2 + 0.8) : undefined} olho={[18, -10]}
          maoE={alegria && a < M.hoje ? [-44, -150] : [-22, -112]} maoD={alegria && a < M.hoje ? [44, -150] : [22, -112]} />,
        frente: (
          <g>
            {a > M.aberta && <ellipse cx={PX} cy={PY - 380} rx={520} ry={560} fill="#fffbe6" opacity={0.5 * lz} filter="url(#nev2)" />}
            {a > M.aberta + 0.3 && <Brilhos a={a} pts={[[960, 380, 20], [1560, 300, 22], [1620, 720, 16], [900, 640, 14], [1240, 150, 16]]} />}
            {a < M.aberta && <Balao x={960} y={330} texto="…Jesus?" tam={50} k={mola(a, M.eF2 + 0.1) * (1 - k01(a, M.aberta - 0.15, M.aberta))} cauda={[-150, 120]} />}
            {flash && <rect x={-100} y={-100} width={2120} height={1280} fill="#fff8dc" opacity={0.55} />}
          </g>
        ),
      });
    },
  },
  // 21 · F3 "Manda esse vídeo pra alguém…" — ela entra (atravessa a porta) e Jesus a recebe
  {
    de: M.manda - 0.1, cam: push(1.0, 1.1, 960, 540, 1150, 560),
    cena: (a) => {
      const [x, y] = entraP(a);
      const p = k01(a, M.manda + 0.05, M.manda + 0.62);
      const dentro = a > M.manda + 0.62;
      return cenaPorta(a, {
        dia: 1, tarde: 0, abre: 1, luz: 1, raios: 1,
        jesus: jesusPorta(a, { braco: 1 - k01(a, M.manda + 0.5, M.manda + 0.8), abraca: k01(a, M.manda + 0.5, M.manda + 0.8) }),
        ov: dentro ? ovelhaDentro(a, a > M.manda + 0.75) : <Voce id="v5f1" a={a} x={x} y={y} s={lerp(2.3, DS, p)} expr="ri" olho={[10, -6]} maoE={[-96, -160]} maoD={[96, -160]} />,
        frente: <g>{dentro && <Poeira a={a} de={M.manda + 0.62} x={DX} y={1006} s={0.8} />}<ellipse cx={PX} cy={PY - 380} rx={520} ry={560} fill="#fffbe6" opacity={0.35} filter="url(#nev2)" /></g>,
      });
    },
  },
  // 22 · "…do lado de dentro dela." — close: Jesus olha pra câmera e faz sinal pra mais alguém vir
  {
    de: M.quer - 0.1, cam: push(1.5, 1.56, 1230, 580, 1230, 570),
    cena: (a) => cenaPorta(a, {
      dia: 1, tarde: 0, abre: 1, luz: 1, raios: 1,
      jesus: jesusPorta(a, { abraca: 1 - k01(a, M.dentro - 0.2, M.dentro + 0.1), chama: k01(a, M.dentro - 0.2, M.dentro + 0.15), incl: ir(a, M.dentro, M.dentro + 0.4, 0, 6) }),
      ov: ovelhaDentro(a, a < M.dentro - 0.1),
      frente: <ellipse cx={PX} cy={PY - 380} rx={520} ry={560} fill="#fffbe6" opacity={0.3} filter="url(#nev2)" />,
    }),
  },
  // 23 · "Você sabe quem é." — a câmera volta EXATAMENTE ao enquadramento do quadro 0 (loop): porta aberta, luz, Jesus chamando; o lugar dela vazio
  {
    de: M.voceF - 0.1,
    cam: (a) => camEntre(a, M.voceF - 0.1, M.voceF + 1.75, [1.3, 1230, 570], [1.0, 960, 540], Easing.inOut(Easing.cubic)),
    cena: (a) => cenaPorta(a, {
      dia: 1, tarde: 0, abre: 1, luz: ir(a, M.voceF, M.voceF + 1.8, 1, 0.8), raios: ir(a, M.voceF, M.voceF + 1.8, 1, 0.35),
      jesus: jesusPorta(a, { chama: 1, incl: 6 }),
      ov: ovelhaDentro(a, false),
      frente: (
        <g>
          <ellipse cx={PX} cy={PY - 380} rx={520} ry={560} fill="#fffbe6" opacity={0.3} filter="url(#nev2)" />
          {/* a luz da porta deita no chão até o lugar onde ela estava (x ≈ 700): o lugar de quem vem agora */}
          <ellipse cx={760} cy={1022} rx={260} ry={34} fill="#fff6d2" opacity={0.55 * k01(a, M.voceF, M.voceF + 1.2)} filter="url(#bri2)" />
        </g>
      ),
    }),
  },
];
void FIM;

export const APOIO_5: Ap[] = [
  { t: M.quarta - 0.1, txt: "A *QUARTA*: UMA PALAVRA SÓ" },
  { t: M.repara - 0.1, txt: "*REPARA* NO QUE JESUS DISSE" },
  { t: M.voces1 - 0.1, txt: "NÃO FOI: *VOCÊS* NÃO ME CONHECERAM" },
  { t: M.eu - 0.1, txt: "FOI: *EU* NUNCA CONHECI VOCÊS" },
  { t: M.palavraC - 0.1, txt: "A PALAVRA DA CHAVE É…" },
  { t: M.conhecer - 0.05, txt: "*CONHECER.*" },
  { t: M.euJ - 0.1, txt: "“EU SOU O *BOM PASTOR*”" },
  { t: M.conheco - 0.1, txt: "“*CONHEÇO* AS MINHAS OVELHAS”" },
  { t: M.olhar - 0.1, txt: "NÃO É O TEU *CURRÍCULO*" },
  { t: M.reconhece - 0.1, txt: "É A *TUA VOZ*" },
  { t: M.vozE - 0.1, txt: "A VOZ QUE ELE *RECONHECE*" },
  { t: M.ninguem - 0.1, txt: "QUANDO *NINGUÉM* TÁ VENDO" },
  { t: M.entao - 0.1, txt: "ENTÃO NÃO PRECISA *IR*?" },
  { t: M.precisa - 0.1, txt: "*PRECISA.*" },
  { t: M.ovelha - 0.1, txt: "A OVELHA ANDA COM O *REBANHO*" },
  { t: M.mas - 0.1, txt: "MAS O REBANHO *NÃO TE SALVA*" },
  { t: M.oO - 0.1, txt: "O *PASTOR* SALVA" },
  { t: M.naquele - 0.1, txt: "NAQUELE *DIA*…" },
  { t: M.perguntar - 0.1, txt: "NÃO É O QUANTO VOCÊ *FEZ*" },
  { t: M.vaiF - 0.1, txt: "É SE ELE *TE CONHECE*" },
  { t: M.eF2 - 0.1, txt: "A PORTA AINDA TÁ *ABERTA*" },
  { t: M.hoje - 0.1, txt: "*HOJE.*" },
  { t: M.manda - 0.1, txt: "*MANDA* PRA ALGUÉM" },
  { t: M.quer - 0.1, txt: "QUE VOCÊ QUER VER LÁ *DENTRO*" },
  { t: M.voceF - 0.1, txt: "VOCÊ SABE *QUEM É*." },
];

/** o rastreador acende o item 4 em "conhecer." */
export const ACENDE_5: number[] = [M.conhecer];

export const SFX_5: { t: number; sfx: string; forca?: number }[] = [
  { t: T_SAI, sfx: "whoosh", forca: 0.4 },
  { t: M.chave, sfx: "sino", forca: 0.35 },
  { t: M.repara, sfx: "papel", forca: 0.45 },
  { t: M.fimConheceram - 0.05, sfx: "papel", forca: 0.6 },
  { t: M.eu, sfx: "tum", forca: 0.75 },
  { t: M.conhecer, sfx: "brilho", forca: 1 },
  { t: M.conhecer, sfx: "coral", forca: 1 },
  { t: T.J2 - 0.1, sfx: "vento", forca: 0.25 },
  { t: M.pastorJ, sfx: "carimbo", forca: 0.35 },
  { t: M.minhas, sfx: "pop", forca: 0.3 },
  { t: C_T0, sfx: "whoosh", forca: 0.55 },
  { t: M.curriculo, sfx: "papel", forca: 0.4 },
  { t: M.reconhece, sfx: "pop", forca: 0.35 },
  { t: M.voz, sfx: "carimbo", forca: 0.35 },
  { t: M.quem, sfx: "carimbo", forca: 0.3 },
  { t: M.falaE, sfx: "brilho", forca: 0.45 },
  { t: M.ninguem + 0.25, sfx: "sino", forca: 0.45 },
  { t: M.precisaO, sfx: "pop", forca: 0.5 },
  { t: M.anda, sfx: "carimbo", forca: 0.35 },
  { t: M.naoO - 0.1, sfx: "whoosh", forca: 0.35 },
  { t: M.salva, sfx: "baque", forca: 0.7 },
  { t: M.salva2, sfx: "brilho", forca: 0.6 },
  { t: M.jesusF, sfx: "brilho", forca: 0.25 },
  { t: M.aberta, sfx: "porta_abre", forca: 1 },
  { t: M.aberta + 0.06, sfx: "coral", forca: 0.7 },
  { t: M.manda + 0.05, sfx: "whoosh", forca: 0.35 },
  { t: M.manda + 0.62, sfx: "pop", forca: 0.4 },
  { t: M.dentro, sfx: "sino", forca: 0.3 },
];
