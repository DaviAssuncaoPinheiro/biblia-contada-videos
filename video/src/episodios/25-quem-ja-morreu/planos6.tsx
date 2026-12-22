// Ep. 25 — PARTE 6: item 4 "QUEM TÁ TE VENDO" (I4–I4c). Cartão nº 4 → Agar no deserto (de dia) → "o Deus que me vê" → a ovelha na cozinha.
import React from "react";
import { Easing } from "remotion";
import type { Ap } from "../../estilo/apoio";
import { balanco } from "../../estilo/dinamica";
import { FONTE } from "../../estilo/tintaPapel";
import { M as MASC } from "../../estilo/v2/ovelha2";
import { Nuvem2, Pedra2, Tufos } from "../../estilo/v2/cenario2";
import { ANJO2 } from "../../estilo/v2/pessoa2";
import { Brilhos } from "../04-como-vai-ser-o-ceu/kit";
import { CartaoNum } from "../23-e-pecado-ou-nao/elenco1";
import { D, ET, INI, k01, lerp, Ov, Plano, Ps, pulso, push, salta, Sfx, suave, V, w } from "./comum";
import { Agar, AgarSentada, Deserto6, Fonte6, Frente6, Gota, Lagarto, LuzCeu, Pegadas } from "./elenco6";
import { CadeiraVazia, Cozinha, Placa, Xicara } from "./kit25";

const L = MASC.linha;
const s_ = Math.sin;
const M = {
  quem: w("I4", "quem"), vendo: w("I4", "vendo"), agora: w("I4", "agora"), agar: w("I4b", "Agar"), gravida: w("I4b", "grávida"), sozinha: w("I4b", "sozinha"), fugindo: w("I4b", "fugindo"),
  ninguem: w("I4b", "Ninguém"), dela: w("I4b", "dela"), deus: w("I4b", "Deus"), foi: w("I4b", "foi", 2), e: w("I4c", "E"), nome: w("I4c", "nome"), oDeus: w("I4c", "Deus"), ve: w("I4c", "vê"),
  gen: w("I4c", "Gênesis"), ele: w("I4c", "Ele", 2), viu: w("I4c", "viu"), e2: w("I4c", "E", 2), voce: w("I4c", "você"),
};
const C = { p1: INI.i4, p2: D(M.quem - 0.08), p3: D(M.agar - 0.06), p4: D(M.sozinha - 0.06), p5: D(M.ninguem - 0.06), p6: D(M.dela - 0.06), p7: D(M.deus - 0.06), p8: D(M.e - 0.06), p9: D(M.oDeus - 0.2), p10: D(M.ele - 0.06), p11: D(M.e2 - 0.06) };

const Raios: React.FC<{ a: number; x: number; y: number; op: number; cor?: string }> = ({ a, x, y, op, cor = "#ffe08a" }) => (
  <g>{Array.from({ length: 18 }, (_, i) => { const g = (i / 18) * Math.PI * 2 + a * 0.16; return <path key={i} d={`M${x} ${y} L${x + Math.cos(g - 0.07) * 1900} ${y + s_(g - 0.07) * 1900} L${x + Math.cos(g + 0.07) * 1900} ${y + s_(g + 0.07) * 1900} Z`} fill={cor} opacity={op} />; })}</g>
);
const Casco: React.FC<{ x: number; y: number; s?: number; rot?: number }> = ({ x, y, s = 1, rot = 0 }) => <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}><path d="M-34 -18 Q-34 -40 0 -40 Q34 -40 34 -18 L30 22 Q0 34 -30 22 Z" fill={MASC.casco} stroke={L} strokeWidth={5} /><path d="M0 -8 L0 26" stroke={L} strokeWidth={4.5} strokeLinecap="round" /></g>;

// ---------------------------------------------------------------- P1 — o cartão nº 4 volta; a ovelha olha pros lados e pra você
const cena1 = (a: number) => {
  const t0 = C.p1, ent = Easing.out(Easing.back(1.4))(k01(a, t0, t0 + 0.4));
  const olhoX = lerp(lerp(lerp(14, -24, suave(a, t0 + 0.35, t0 + 0.55)), 24, suave(a, t0 + 0.78, t0 + 0.98)), 0, suave(a, t0 + 1.22, t0 + 1.4));
  const pra = suave(a, t0 + 1.22, t0 + 1.4), bal = balanco(a, [t0 + 0.4], 4, 2.2, 3);
  const cx = lerp(2300, 1270, ent), cy = 560 + 6 * s_(a * 2.4);
  return (
    <V>
      <g transform="translate(-200 -110) scale(1.2)"><Cozinha a={a} retrato={false} gel={false} luz={0.15} /></g>
      <ellipse cx={1270} cy={560} rx={560} ry={480} fill="#fff1b8" opacity={0.7} filter="url(#bri2)" />
      <g filter="url(#t2)">
        <Ov id="p6a" a={a} k={2} x={640} y={1280} s={3.3} expr={pra > 0.5 ? "doce" : "surpresa"} vira={olhoX / 34} olho={[olhoX, pra > 0.5 ? 2 : -4]} incl={olhoX / 6} orelha={0.1} maoE={[-60, -76]} maoD={[126, -116]} boca={0} />
      </g>
      <g transform={`translate(${cx} ${cy}) rotate(${lerp(30, 4, ent) + bal}) scale(2.15)`}><CartaoNum n={4} brilho={pulso(a, [t0 + 0.45], 4) * 0.8} /></g>
      <g filter="url(#t2)"><Casco x={cx - 222} y={812 + bal * 3} s={1.7} rot={62} /></g>
      <Brilhos a={a} pts={[[1640, 200, 40], [1700, 800, 30], [980, 180, 26]]} />
    </V>
  );
};

// ---------------------------------------------------------------- P2 — o cartão vira: QUEM?
const cena2 = (a: number) => {
  const vira = suave(a, M.quem - 0.06, M.quem + 0.3), c = Math.cos(Math.PI * vira), verso = c < 0, br = pulso(a, [M.vendo, M.agora], 5);
  const esc = 1 + 0.05 * br + 0.05 * k01(a, C.p2, C.p3);
  return (
    <V>
      <Cozinha a={a} retrato={false} gel={false} cadeira={false} luz={0.3} />
      <Raios a={a} x={1220} y={520} op={0.4 * vira} />
      <ellipse cx={1220} cy={520} rx={700} ry={540} fill="#fff1b8" opacity={0.55 + 0.35 * vira} filter="url(#bri2)" />
      <g transform={`translate(1240 ${510 - 40 * s_(Math.PI * vira)}) rotate(${lerp(4, -3, vira) + 1.2 * s_(a * 3)}) scale(${(Math.abs(c) + 0.03) * esc} ${esc})`}>
        {verso ? <Placa x={0} y={0} w={760} rot={0} linhas={[["*QUEM?*", 250]]} /> : <g transform="scale(2.3)"><CartaoNum n={4} /></g>}
      </g>
      {verso && [[800, 300, 120, 0], [1700, 280, 150, 1], [1660, 800, 100, 2]].map(([x, y, t, i]) => <g key={i} transform={`translate(${x} ${y + 14 * s_(a * 3 + i)}) rotate(${-14 + i * 14}) scale(${salta(a, M.quem + 0.2 + i * 0.22, 0.25)})`}><text fontFamily={FONTE.titulo} fontSize={t} textAnchor="middle" fill="#d8604a" stroke={L} strokeWidth={10} paintOrder="stroke">?</text></g>)}
      <g filter="url(#t2)"><Ov id="p6b" a={a} k={2} x={390} y={1330} s={3.55} expr={a > M.vendo ? "doce" : verso ? "surpresa" : "doce"} vira={a > M.vendo ? 0 : 0.6} olho={a > M.vendo ? [0, 0] : [20, -10]} incl={a > M.vendo ? -6 + 2 * s_(a * 4) : 2} maoE={[-58, -74]} maoD={[lerp(60, 44, k01(a, M.vendo, M.vendo + 0.2)), lerp(-70, -118, suave(a, M.vendo, M.vendo + 0.2))]} boca={0} /></g>
    </V>
  );
};

// ---------------------------------------------------------------- P3 — Agar, grávida, andando no deserto (plano médio)
const passada = (a: number) => Math.abs(s_(a * 7.6));
const Poeira: React.FC<{ a: number; x: number; y: number; s?: number }> = ({ a, x, y, s = 1 }) => (
  <g>{[0, 1, 2, 3].map((i) => { const p = (a * 1.5 + i / 4) % 1; return <circle key={i} cx={x - p * 190 * s - i * 8} cy={y - p * 46 * s - (i % 2) * 10} r={(10 + p * 30) * s} fill="#fbe7bd" stroke="#b9854f" strokeWidth={3} opacity={(1 - p) * 0.85} />; })}</g>
);
const cena3 = (a: number) => {
  const rola = (a - C.p3) * 300 + 200, p = passada(a), suor = (a * 1.1) % 1;
  return (
    <V>
      <Deserto6 a={a} rola={rola} horiz={560} tendas={190} palma={1900} />
      <g filter="url(#t2)">
        <Pegadas p0={[780, 1012]} p1={[-260, 930]} n={11} s0={1.8} s1={1.1} />
        <Lagarto x={1560 - (a - C.p3) * 300} y={930} s={1.15} a={a} />
        <Poeira a={a} x={820} y={1010} s={1.2} />
        <Agar id="p6c" a={a} x={960} y={1050 - p * 22} s={2.35} rot={2.5 + 1.8 * s_(a * 7.6)} expr="triste" vira={0.75} maoE={[-30, -206]} incl={5} />
      </g>
      {a >= M.gravida && [[1150, 700, 1.9, 0], [1215, 610, 1.3, 0.18]].map(([x, y, e, d], i) => { const k = k01(a, M.gravida + d, M.gravida + d + 0.9); return k > 0 && k < 1 ? <path key={i} transform={`translate(${x + 14 * s_(k * 9)} ${y - 110 * k}) scale(${e * salta(a, M.gravida + d, 0.22)})`} d="M0 -8 C-14 -28 -40 -8 -24 12 L0 34 L24 12 C40 -8 14 -28 0 -8 Z" fill="#e2705a" stroke={L} strokeWidth={4} strokeLinejoin="round" opacity={1 - k01(k, 0.7, 1)} /> : null; })}
      <Gota x={1100 + suor * 10} y={300 + suor * 90 - p * 20} s={1.5} op={1 - suor * suor} />
      <Gota x={832 - suor * 30} y={360 + ((suor + 0.5) % 1) * 90 - p * 20} s={1.1} op={1 - ((suor + 0.5) % 1) ** 2} />
      <Frente6 a={a} rola={rola} y={1060} />
    </V>
  );
};

// ---------------------------------------------------------------- P4 — sozinha: pequena no mar de dunas, as tendas lá longe
const cena4 = (a: number) => {
  const k = k01(a, C.p4, C.p5), x = lerp(850, 1130, k), y = 816 + 18 * k - passada(a * 0.9) * 8;
  return (
    <V>
      <Deserto6 a={a} rola={60 + k * 40} horiz={500} tendas={300} palma={null} sol={[960, 170]} />
      <g filter="url(#t2)">
        <path d="M-320 790 C200 690 700 760 1100 840 C1500 915 1900 830 2240 760 L2240 1400 L-320 1400 Z" fill="#f0cd92" stroke={L} strokeWidth={4.5} strokeLinejoin="round" />
        <path d="M-320 790 C200 690 700 760 1100 840 C1350 888 1560 888 1760 858 C1500 960 800 900 -320 900 Z" fill="#e3b674" opacity={0.6} />
        <Pegadas p0={[x - 40, y + 2]} p1={[330, 590]} n={30} s0={0.85} s1={0.14} curva={-150} />
        <ellipse cx={x + 60} cy={y + 6} rx={120} ry={12} fill={L} opacity={0.12} />
        <Agar id="p6d" a={a} x={x} y={y} s={0.82} rot={2 + 2 * s_(a * 6.8)} expr="triste" vira={0.8} maoE={[-30, -206]} />
        <path d="M-320 1000 C300 920 900 1100 1500 990 C1800 935 2050 940 2240 970 L2240 1400 L-320 1400 Z" fill="#f6dba6" stroke={L} strokeWidth={4.5} />
        <path d="M80 1020 q90 -22 190 4 M620 1060 q100 -20 200 8 M1320 1040 q90 -24 190 2" fill="none" stroke="#b9854f" strokeWidth={5} strokeLinecap="round" opacity={0.4} />
      </g>
      <Frente6 a={a} rola={0} y={1050} />
      <Placa x={1400} y={330} w={620} rot={-2 + 0.6 * s_(a * 2)} linhas={[["*SOZINHA*", 130]]} s={salta(a, M.sozinha, 0.26)} />
    </V>
  );
};

// ---------------------------------------------------------------- P5 — ninguém atrás: ela olha pra trás, só as pegadas
const cena5 = (a: number) => {
  const olha = suave(a, C.p5 + 0.05, C.p5 + 0.4);
  return (
    <V>
      <Deserto6 a={a} rola={520} horiz={520} palma={null} />
      <g filter="url(#t2)">
        <Pegadas p0={[1180, 1050]} p1={[360, 618]} n={20} s0={2.3} s1={0.28} curva={-170} />
        <Agar id="p6e" a={a} x={1460} y={1060} s={2.25} expr="triste" vira={lerp(0.8, -1, olha)} incl={lerp(3, -9, olha)} maoE={[-30, -206]} />
      </g>
      {[0, 1, 2, 3].map((i) => { const p = (a * 0.8 + i / 4) % 1; return <path key={i} d={`M${200 + i * 190 + p * 240} ${690 + (i % 2) * 110} q40 -16 80 0 q30 12 56 -4`} fill="none" stroke="#fffaf0" strokeWidth={7} strokeLinecap="round" opacity={s_(p * Math.PI) * 0.9} />; })}
      <Frente6 a={a} rola={900} y={1064} />
    </V>
  );
};

// ---------------------------------------------------------------- P6 / P7 — a fonte: cabeça baixa; "Deus foi": a luz desce
const Oasis: React.FC<{ a: number; luz: number; flor: number; children?: React.ReactNode }> = ({ a, luz, flor, children }) => (
  <>
    <Deserto6 a={a} rola={300} horiz={520} palma={1960} sol={[1640, 170]} />
    <g filter="url(#t2)"><g transform="translate(720 930)"><Fonte6 a={a} luz={luz} flor={flor} /></g></g>
    {children}
  </>
);
const cena6 = (a: number) => {
  const cai = suave(a, C.p6, C.p6 + 0.45), suspiro = k01(a, C.p6 + 0.25, C.p7);
  return (
    <V>
      <Oasis a={a} luz={0} flor={0}>
        <g filter="url(#t2)">
          <Pedra2 x={1130} y={1000} s={3.4} cor="#cbb493" />
          <AgarSentada id="p6f" x={1120} y={1010 + 6 * cai} s={2.1} expr={cai > 0.5 ? "olhos-fechados" : "triste"} incl={16 * cai} vira={-0.3} />
          <Lagarto x={1640} y={1000} s={1.2} a={a} esp />
        </g>
        {suspiro > 0 && <Gota x={1096} y={430 + suspiro * suspiro * 200} s={1.2} op={1 - k01(suspiro, 0.8, 1)} />}
      </Oasis>
    </V>
  );
};
const cena7 = (a: number) => {
  const luz = suave(a, C.p7, M.foi + 0.1), flor = k01(a, M.deus + 0.15, M.foi + 0.6), sobe = suave(a, M.foi - 0.08, M.foi + 0.25), anjo = suave(a, M.deus + 0.12, M.foi + 0.15);
  return (
    <V>
      <Oasis a={a} luz={luz} flor={flor}>
        <LuzCeu a={a} x={1120} y={1010} k={luz} w={470} />
        {anjo > 0 && <g opacity={anjo} filter="url(#t2)"><ellipse cx={1610} cy={560} rx={260} ry={420} fill="#fff6c4" opacity={0.85} filter="url(#bri2)" /><Ps id="p6anjo" a={a} k={3} x={1630} y={lerp(900, 960, anjo) + 8 * s_(a * 2.4)} s={1.85} {...ANJO2} expr="sorri" vira={-0.6} incl={-6} maoE={[-122, -186]} maoD={[50, -150]} /></g>}
        <g filter="url(#t2)">
          <Pedra2 x={1130} y={1000} s={3.4} cor="#cbb493" />
          <AgarSentada id="p6g" x={1120} y={1016} s={2.1} expr={sobe > 0.75 ? "sorri" : sobe > 0.2 ? "espanto" : "olhos-fechados"} incl={lerp(16, -11, sobe)} vira={lerp(-0.3, 0.7, sobe)} />
          <Lagarto x={1640} y={1010} s={1.2} a={a} esp />
        </g>
        {a >= M.foi && <Brilhos a={a} pts={[[880, 300, 44], [1360, 250, 34], [1300, 700, 28], [860, 640, 30], [1780, 260, 30]]} />}
      </Oasis>
    </V>
  );
};

// ---------------------------------------------------------------- P8 — "ela deu um nome pra ele": de pé, rosto no céu
const cena8 = (a: number) => {
  const up = Easing.out(Easing.back(1.3))(k01(a, C.p8, C.p8 + 0.45)), mao = suave(a, M.nome - 0.1, M.nome + 0.2);
  return (
    <V>
      <Oasis a={a} luz={0.9} flor={1}>
        <LuzCeu a={a} x={1150} y={1030} k={0.95} w={480} />
        <g filter="url(#t2)">
          <Agar id="p6h" a={a} trouxa={false} x={1150} y={lerp(1180, 1045, up)} s={2.15} expr={a > M.nome ? "fala" : "sorri"} vira={0.45} incl={-9 + 1.5 * s_(a * 3)} maoB maoE={[lerp(-66, -112, mao), lerp(-128, -268, mao)]} boca={0.3 + 0.5 * Math.abs(s_(a * 13))} />
        </g>
        <Brilhos a={a} pts={[[850, 250, 40], [1500, 300, 46], [1620, 700, 28], [800, 620, 26]]} />
      </Oasis>
    </V>
  );
};

// ---------------------------------------------------------------- P9 — close: lágrima e sorriso; "O DEUS QUE ME VÊ"
const cena9 = (a: number) => {
  const t = k01(a, C.p9, C.p10), lag = k01(a, M.ve, M.ve + 1.6), br = pulso(a, [M.ve, M.gen], 4);
  return (
    <V>
      <g transform="translate(-380 -300) scale(1.42)"><Deserto6 a={a} rola={300} horiz={600} palma={1700} sol={[1560, 290]} /></g>
      <rect x={-200} y={-200} width={2400} height={1500} fill="#fff4d0" opacity={0.3} />
      <Raios a={a} x={620} y={-120} op={0.2} cor="#fff3b4" />
      <ellipse cx={620} cy={520} rx={620} ry={560} fill="#fff1b8" opacity={0.8 + 0.15 * br} filter="url(#bri2)" />
      <g filter="url(#t2)">
        <Agar id="p6i" a={a} trouxa={false} x={620} y={1330 - 16 * t} s={2.85} expr={a > M.ve + 0.55 ? "sorri" : "calmo"} vira={0.35} incl={-10 + 1.6 * s_(a * 1.8)} maoE={[-30, -196]} boca={0} />
        {lag > 0 && lag < 1 && <Gota x={542 - 6 * lag} y={505 - 16 * t + lag * 120} s={1.5} op={1 - k01(lag, 0.75, 1)} />}
        <g transform="translate(70 1070) scale(2)"><Tufos pts={[[0, 0, 1.6], [60, 10, 1.2]]} cor="#5f7a45" sw={4} op={1} /></g>
        {[[120, 1050, "#e2705a"], [250, 1085, "#b98ac4"], [1090, 1070, "#fffaf0"], [1230, 1040, "#e2705a"], [1760, 1060, "#b98ac4"]].map(([x, y, c], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${5 * s_(a * 2 + i)}) scale(3.2)`}><path d="M0 0 q-2 -12 1 -22" stroke="#5f7a45" strokeWidth={3} fill="none" />{[0, 72, 144, 216, 288].map((g) => <ellipse key={g} cx={1} cy={-31} rx={4.6} ry={7} fill={c as string} stroke={L} strokeWidth={1.4} transform={`rotate(${g} 1 -24)`} />)}<circle cx={1} cy={-24} r={3.4} fill="#fbe2a0" stroke={L} strokeWidth={1.2} /></g>)}
      </g>
      <Placa x={1390} y={450} w={820} rot={-1.8 + 0.5 * s_(a * 1.6)} linhas={[["O DEUS", 150], ["*QUE ME VÊ*", 146]]} s={salta(a, M.oDeus - 0.05, 0.28) * (1 + 0.04 * br)} />
      {a >= M.gen - 0.05 && ET("GN 16:13", M.gen - 0.05, 1390, 730, 88, 2)}
      <Brilhos a={a} pts={[[230, 420, 40], [1040, 220, 34], [1800, 240, 40], [1810, 760, 28]]} />
    </V>
  );
};

// ---------------------------------------------------------------- vista do céu: o mesmo círculo de luz para Agar e para a ovelha
const CX = 760, CY = 640;
const Halo6: React.FC<{ a: number; r?: number }> = ({ a, r = 360 }) => (
  <g>
    <circle cx={CX} cy={CY} r={r * 1.25} fill="#fff6c4" opacity={0.55} filter="url(#bri2)" />
    <circle cx={CX} cy={CY} r={r} fill="#fffbe2" opacity={0.75} />
    <circle cx={CX} cy={CY} r={r} fill="none" stroke="#f0b93e" strokeWidth={10} />
    <circle cx={CX} cy={CY} r={r + 30 + 8 * s_(a * 3)} fill="none" stroke="#fffaf0" strokeWidth={8} strokeDasharray="4 40" strokeLinecap="round" transform={`rotate(${a * 14} ${CX} ${CY})`} />
  </g>
);
const NuvensCima: React.FC<{ a: number; abre: number }> = ({ a, abre }) => (
  <g opacity={0.97}>
    <Nuvem2 x={60 - abre * 320 + a % 1} y={1010 + abre * 90} s={2.4} />
    <Nuvem2 x={1850 + abre * 300} y={130 - abre * 90} s={2.6} espelha />
    <Nuvem2 x={1900 + abre * 300} y={980 + abre * 90} s={2} />
    <Nuvem2 x={520 - abre * 250} y={-10 - abre * 130} s={1.5} espelha />
  </g>
);
const cimaAgar = (a: number) => {
  const abre = Easing.out(Easing.cubic)(k01(a, C.p10, C.p11)), viu = pulso(a, [M.viu], 4);
  return (
    <V>
      <rect x={-300} y={-300} width={2520} height={1680} fill="#f0cd92" />
      {Array.from({ length: 46 }, (_, i) => { const x = ((i * 397) % 2200) - 140, y = ((i * 233) % 1200) - 60; return <path key={i} d={`M${x} ${y} q70 -34 150 0 q60 26 130 -6`} fill="none" stroke="#c4935a" strokeWidth={6} strokeLinecap="round" opacity={0.45} />; })}
      <Halo6 a={a} r={370 + 26 * viu} />
      <g filter="url(#t2)">
        <Pegadas p0={[CX - 110, CY + 180]} p1={[-240, 1090]} n={14} s0={1.5} s1={1.3} curva={60} />
        <g transform="translate(1520 640)">
          <ellipse rx={270} ry={190} fill="#c9a36c" stroke={L} strokeWidth={5} /><ellipse rx={232} ry={156} fill="#7fc0dc" stroke={L} strokeWidth={5} />
          {[0, 1, 2].map((i) => { const p = (a * 0.6 + i / 3) % 1; return <ellipse key={i} rx={30 + p * 190} ry={20 + p * 126} fill="none" stroke="#e8f7fc" strokeWidth={5} opacity={1 - p} />; })}
          {[[-250, -90], [-200, 140], [230, 110], [120, -170], [260, -60]].map(([x, y], i) => <Pedra2 key={i} x={x} y={y} s={1.5} cor="#cbb493" />)}
          {[[-280, 20], [200, -140], [60, 178]].map(([x, y], i) => <Tufos key={i} pts={[[x, y, 2]]} cor="#5f7a45" sw={5} op={1} />)}
        </g>
        {/* copa da palmeira vista de cima */}
        <g transform={`translate(1640 260) rotate(${3 * s_(a * 1.8)})`}>
          <ellipse cx={70} cy={70} rx={150} ry={130} fill={L} opacity={0.1} />
          {[0, 51, 103, 154, 206, 257, 309].map((g, i) => <path key={g} d="M0 0 C50 -54 150 -46 196 0 C150 -14 70 26 0 14 Z" fill={i % 2 ? "#8fb06c" : "#7da05c"} stroke={L} strokeWidth={4.5} strokeLinejoin="round" transform={`rotate(${g})`} />)}
          <circle r={24} fill="#8a5631" stroke={L} strokeWidth={4} />
        </g>
        <Pedra2 x={220} y={420} s={2.4} cor="#d9a86c" /><Pedra2 x={330} y={470} s={1.4} cor="#cbb493" /><Lagarto x={300} y={380} s={1.2} a={a} />
        {Array.from({ length: 12 }, (_, i) => { const g = (i / 12) * Math.PI * 2 + 0.3, r = 300 + (i % 3) * 20; return <g key={i} transform={`translate(${CX + Math.cos(g) * r} ${CY + s_(g) * r}) scale(${1.5 * salta(a, C.p10 + 0.1 + i * 0.03, 0.3)})`}>{[0, 72, 144, 216, 288].map((k) => <ellipse key={k} cx={0} cy={-9} rx={6} ry={9} fill={["#e2705a", "#b98ac4", "#fffaf0"][i % 3]} stroke={L} strokeWidth={2.4} transform={`rotate(${k})`} />)}<circle r={5} fill="#fbe2a0" stroke={L} strokeWidth={2} /></g>; })}
        <g transform={`translate(${CX} ${CY + 210}) scale(1 0.9)`}><Agar id="p6j" a={a} trouxa={false} x={0} y={0} s={1.6} expr="sorri" incl={-4 + 3 * s_(a * 2)} maoE={[-108, -232]} maoB /></g>
      </g>
      <NuvensCima a={a} abre={abre * 0.55} />
    </V>
  );
};
const cimaOvelha = (a: number) => {
  const sorri = a >= M.voce - 0.04, up = suave(a, M.voce - 0.04, M.voce + 0.25);
  return (
    <V>
      <rect x={-300} y={-300} width={2520} height={1680} fill="#e9c795" />
      {Array.from({ length: 8 }, (_, r) => Array.from({ length: 12 }, (_, i) => ((i + r) % 2 ? null : <rect key={`${r}-${i}`} x={-200 + i * 200} y={-160 + r * 200} width={200} height={200} fill="#d59d66" opacity={0.55} />)))}
      {/* luz da janela (mesmo círculo) */}
      <path d={`M2220 -200 L${CX + 200} ${CY - 300} L${CX + 320} ${CY + 170} L2220 320 Z`} fill="#fff3c0" opacity={0.4} />
      <Halo6 a={a} r={370} />
      <g filter="url(#t2)">
        {/* tapete redondo de crochê */}
        <circle cx={CX} cy={CY + 40} r={255} fill="#e8836a" stroke={L} strokeWidth={5} /><circle cx={CX} cy={CY + 40} r={200} fill="#fbeed4" stroke={L} strokeWidth={4} /><circle cx={CX} cy={CY + 40} r={150} fill="#8fbfc9" stroke={L} strokeWidth={4} />
        {Array.from({ length: 22 }, (_, i) => { const g = (i / 22) * Math.PI * 2; return <circle key={i} cx={CX + Math.cos(g) * 227} cy={CY + 40 + s_(g) * 227} r={12} fill="#fffaf0" stroke={L} strokeWidth={2.4} />; })}
        {/* mesa vista de cima */}
        <g transform="translate(1600 830) rotate(-6)">
          <rect x={-330} y={-200} width={660} height={480} rx={26} fill="#fffaf0" stroke={L} strokeWidth={6} />
          {[0, 1, 2, 3, 4].map((i) => <rect key={i} x={-330 + i * 150} y={-197} width={66} height={474} fill="#d8604a" opacity={0.35} />)}
          {[0, 1, 2].map((i) => <rect key={i} x={-327} y={-140 + i * 150} width={654} height={66} fill="#d8604a" opacity={0.35} />)}
          <circle cx={-150} cy={-60} r={104} fill="#fffaf0" stroke={L} strokeWidth={5} /><circle cx={-150} cy={-60} r={62} fill="#edb84c" stroke={L} strokeWidth={5} /><circle cx={-150} cy={-60} r={18} fill="#b9793f" stroke={L} strokeWidth={4} />
          <g transform="translate(90 10) scale(1.3)"><Xicara a={a} /></g>
        </g>
        <g transform="translate(150 960) rotate(-8)"><CadeiraVazia s={1.05} /></g>
        {/* vaso de flor */}
        <g transform="translate(1700 230)"><circle r={92} fill="#c46a3a" stroke={L} strokeWidth={5} />{[0, 60, 120, 180, 240, 300].map((g) => <ellipse key={g} cx={0} cy={-58} rx={28} ry={50} fill="#7da05c" stroke={L} strokeWidth={4} transform={`rotate(${g + 3 * s_(a * 2)})`} />)}<circle r={34} fill="#e2705a" stroke={L} strokeWidth={4} /><circle r={12} fill="#fbe2a0" stroke={L} strokeWidth={3} /></g>
        <Ov id="p6k" a={a} k={1} x={CX} y={CY + 265} s={2} expr={sorri ? "feliz" : "doce"} vira={lerp(0.55, 0, up)} olho={[lerp(16, 0, up), lerp(-20, 0, up)]} incl={lerp(9, -5, up) + s_(a * 3)} maoE={[lerp(-66, -20, up), lerp(-70, -106, up)]} maoD={[lerp(66, 20, up), lerp(-70, -106, up)]} />
      </g>
      <Placa x={1450} y={330} w={780} rot={-2 + 0.5 * s_(a * 1.8)} linhas={[["E TÁ VENDO", 118], ["*VOCÊ*", 210]]} s={salta(a, M.e2 + 0.14, 0.28) * (1 + 0.05 * pulso(a, [M.voce], 5))} />
      {a >= M.voce && <Brilhos a={a} pts={[[420, 300, 44], [1100, 330, 34], [380, 700, 28], [1120, 820, 30]]} />}
    </V>
  );
};
const cena11 = (a: number) => {
  const k = k01(a, C.p11, C.p11 + 0.32);
  return (<>{cimaOvelha(a)}{k < 1 && <div style={{ position: "absolute", left: 0, top: 0, width: 1920, height: 1080, opacity: 1 - k }}>{cimaAgar(a)}</div>}</>);
};

export const PLANOS_6: Plano[] = [
  { de: C.p1, virada: true, cam: push(1.0, 1.05, 960, 540, 940, 540), cena: cena1 },
  { de: C.p2, cam: push(1.0, 1.07, 960, 540, 1000, 530), cena: cena2 },
  { de: C.p3, cam: push(1.0, 1.05, 960, 560, 990, 560), cena: cena3 },
  { de: C.p4, cam: push(1.14, 1.0, 1000, 620, 960, 540), cena: cena4 },
  { de: C.p5, cam: push(1.07, 1.0, 1100, 580, 960, 540), cena: cena5 },
  { de: C.p6, cam: push(1.0, 1.06, 960, 540, 1020, 580), cena: cena6 },
  { de: C.p7, cam: push(1.06, 1.0, 1040, 560, 960, 540), cena: cena7 },
  { de: C.p8, cam: push(1.0, 1.07, 960, 540, 1080, 520), cena: cena8 },
  { de: C.p9, cam: push(1.0, 1.06, 960, 540, 900, 540), cena: cena9 },
  { de: C.p10, cam: push(1.12, 1.0, 800, 620, 960, 540), cena: cimaAgar },
  { de: C.p11, cam: push(1.0, 1.05, 960, 540, 900, 560), cena: cena11 },
];
export const APOIO_6: Ap[] = [
  { t: C.p1 + 0.15, txt: "A *ÚLTIMA* RESPOSTA" }, { t: M.agar - 0.05, txt: "AGAR: *GRÁVIDA* E FUGINDO" }, { t: M.ninguem - 0.05, txt: "NINGUÉM FOI *ATRÁS DELA*" },
  { t: M.deus - 0.05, txt: "MAS *DEUS* FOI" }, { t: M.e - 0.05, txt: "ELA DEU UM *NOME* PRA ELE" }, { t: M.ele - 0.05, txt: "ELE *VIU* AGAR" }, { t: M.e2 - 0.05, txt: "VOCÊ NÃO ESTÁ *SÓ*" },
];
export const SFX_6: Sfx[] = [
  { t: C.p1, sfx: "pagina", forca: 0.45 }, { t: C.p1 + 0.3, sfx: "pop", forca: 0.4 }, { t: M.quem - 0.05, sfx: "whoosh", forca: 0.4 }, { t: M.quem + 0.22, sfx: "tum", forca: 0.45 },
  { t: C.p3, sfx: "vento_seco", forca: 0.3 }, { t: M.gravida, sfx: "pop", forca: 0.3 }, { t: C.p4 + 0.1, sfx: "passaros", forca: 0.3 }, { t: C.p5, sfx: "vento_seco", forca: 0.3 }, { t: C.p6 + 0.1, sfx: "pano", forca: 0.35 }, { t: C.p6 + 0.5, sfx: "gota", forca: 0.4 },
  { t: M.deus, sfx: "luz", forca: 0.5 }, { t: M.foi, sfx: "coral_brilho", forca: 0.55 }, { t: M.oDeus - 0.05, sfx: "ding", forca: 0.45 }, { t: M.gen - 0.05, sfx: "pop", forca: 0.3 }, { t: C.p10, sfx: "whoosh", forca: 0.35 }, { t: M.viu, sfx: "luz_passa", forca: 0.4 }, { t: C.p11, sfx: "luz_passa", forca: 0.35 }, { t: M.voce, sfx: "tilintar", forca: 0.45 },
];
