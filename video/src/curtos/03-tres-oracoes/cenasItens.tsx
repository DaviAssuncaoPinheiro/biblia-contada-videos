// Curto 03 — cenas de Ana, Jó e da corrente.
/* eslint-disable @typescript-eslint/no-unused-vars */
import { React, Easing, COR, Etiqueta, amassa, Ps, Brilhos, Em, Impacto, ir, q, PopIn, pk, Coracao, Quadro, M, T, VERM, TINTA, VERDE, L, st, quica, HOMEM, JO, AMIGO, REZA, ALTO, ANA2, Comodo, Veu, Feixe, Cabec, leve } from "./comum";
import type { Plano, Pt } from "./comum";

/** genuflexório / banco baixo de madeira (na frente da pessoa) */
const Banco: React.FC = () => (
  <g {...st}>
    <rect x={-300} y={-250} width={600} height={70} rx={14} fill="#a37450" />
    <rect x={-270} y={-180} width={540} height={250} fill="#8a5631" />
    <path d="M-270 -60 L270 -60" strokeWidth={3} opacity={0.4} />
  </g>
);
/** argola presa ao chão */
const Argola: React.FC = () => (
  <g {...st}>
    <rect x={-46} y={-20} width={92} height={30} rx={8} fill="#6f6a7a" />
    <ellipse cx={0} cy={-34} rx={28} ry={22} fill="none" stroke="#6f6a7a" strokeWidth={12} />
    <ellipse cx={0} cy={-34} rx={28} ry={22} fill="none" />
  </g>
);
/** corrente entre dois pontos (elos alternados); `quebra` 0→1 espalha os elos */
const Corrente: React.FC<{ p0: Pt; p1: Pt; quebra?: number; elos?: number; ceda?: number }> = ({ p0, p1, quebra = 0, elos = 11, ceda = 70 }) => {
  const out: React.ReactNode[] = [];
  for (let i = 0; i < elos; i++) {
    const t = (i + 0.5) / elos;
    let x = p0[0] + (p1[0] - p0[0]) * t, y = p0[1] + (p1[1] - p0[1]) * t + Math.sin(t * Math.PI) * ceda;
    const ang = (Math.atan2(p1[1] - p0[1], p1[0] - p0[0]) * 180) / Math.PI;
    let r = ang + (i % 2 ? 90 : 0);
    if (quebra > 0) {
      const dir = (i - elos / 2) / elos;
      x += dir * 700 * quebra; y += -260 * Math.sin(quebra * Math.PI) + 500 * quebra * quebra; r += 400 * quebra * (i % 2 ? 1 : -1);
    }
    out.push(
      <g key={i} transform={`translate(${x} ${y}) rotate(${r})`} opacity={1 - Math.max(0, quebra - 0.7) / 0.3}>
        <rect x={-26} y={-15} width={52} height={30} rx={15} fill="none" stroke={L} strokeWidth={20} />
        <rect x={-26} y={-15} width={52} height={30} rx={15} fill="none" stroke={i % 2 ? "#8d8896" : "#a7a2b0"} strokeWidth={11} />
      </g>,
    );
  }
  return <g>{out}</g>;
};
/** algema no pulso */
const Pulseira: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse rx={34} ry={20} fill="none" stroke={L} strokeWidth={22} />
    <ellipse rx={34} ry={20} fill="none" stroke="#8d8896" strokeWidth={12} />
  </g>
);

/** homem ajoelhado no banco, corrente do pulso até a argola no chão; `quebra` 0→1 parte a corrente */
function CenaCorrente({ a, quebra }: { a: number; quebra: number }) {
  const solto = quebra > 0.05;
  const x = 540, y = 1600, s = 1.45;
  const pulso: Pt = solto ? [x + 110 * s, y - 330 * s] : [x + 60 * s, y - 170 * s];
  return (
    <>
      <Comodo parede={solto ? "#f3e4c4" : "#bdb2a2"} piso="#8a6a58" />
      <Feixe x={540} k={ir(quebra, 0, 0.3, 0, 1)} larg={320} />
      <Ps id="ho" a={a} x={x} y={y} s={s} {...HOMEM} expr={solto ? "sorri" : "olhos-fechados"} vira={0} {...(solto ? ALTO : { maoE: [-14, -210] as Pt, maoD: [60, -170] as Pt })}
        ss={amassa(a, [M.solta + 0.05], 0.1)} />
      <Em x={540} y={1700} s={1.1}><Banco /></Em>
      <Em x={900} y={1560} s={1}><Argola /></Em>
      {quebra < 1 && <Corrente p0={pulso} p1={[900, 1520]} quebra={quebra} elos={10} ceda={solto ? 0 : 90} />}
      {!solto && <Pulseira x={pulso[0]} y={pulso[1]} s={1} />}
      <Veu k={0.25 * (1 - ir(quebra, 0, 0.3, 0, 1))} />
      <Impacto a={a} de={M.solta} x={pulso[0]} y={pulso[1]} r={150} n={12} />
      {solto && <Brilhos a={a} pts={[[300, 900, 18], [800, 880, 20], [540, 760, 16]]} />}
    </>
  );
}


export const PLANOS_ITENS: Plano[] = [
  // 4 · "Ana orou chorando no templo, sem sair som da boca, e Deus ouviu."
  {
    de: T.P1b - 0.12, fundo: "patio", cx: 760, escuro: (a) => 0.25 * (1 - ir(a, M.deusP1 - 0.1, M.ouviu + 0.3, 0, 1)), cam: leve(1.0, 1.1, 540, 1150),
    hud: (a) => (
      <>
        {a > M.ana && <Etiqueta texto="ANA" de={q(M.ana)} x={300} y={620} tam={84} rot={-4} cor={COR.papelClaro} fundo={VERM} />}
        {a > M.sem - 0.1 && <Etiqueta texto="SEM SOM NENHUM" de={q(M.sem - 0.1)} x={560} y={460} tam={70} rot={2} cor={TINTA} fundo={COR.papelClaro} />}
        {a > M.ouviu - 0.1 && <Etiqueta texto="1 SAMUEL 1:13" de={q(M.ouviu - 0.1)} x={700} y={760} tam={60} rot={3} cor={COR.papelClaro} fundo={VERDE} />}
      </>
    ),
    cena: (a) => {
      const ouviu = ir(a, M.ouviu - 0.1, M.ouviu + 0.4, 0, 1);
      return (
        <>
          <Feixe x={560} k={ouviu} larg={280} />
          <Ps id="an" a={a} x={560} y={1560} s={1.55} {...ANA2} expr={ouviu > 0.5 ? "sorri" : "chora"} lagrima={1 - ouviu} {...REZA} vira={0.05} incl={0.04 * Math.sin(a * 2)}
            ss={amassa(a, [M.chorando], 0.05)} />
          <PopIn a={a} t={M.som - 0.1} x={820} y={900} s={1}><g>
            <circle r={70} fill={COR.papelClaro} stroke={TINTA} strokeWidth={6} />
            <path d="M-30 -10 L30 -10 M-30 14 L30 14" stroke={TINTA} strokeWidth={6} />
            <path d="M-50 50 L50 -50" stroke={VERM} strokeWidth={12} strokeLinecap="round" />
          </g></PopIn>
          <Brilhos a={a} pts={ouviu > 0.5 ? [[380, 1000, 18], [740, 980, 20], [700, 1300, 14]] : []} />
        </>
      );
    },
  },
  // 10 · item 2: "Segunda: a oração por quem te machucou." — homem ajoelhado, corrente no pulso
  {
    de: T.P2a - 0.2, fundo: "nenhum", cam: leve(1.08, 1.16, 540, 1250),
    hud: (a) => <Cabec a={a} t={T.P2a - 0.15} n="2" l1="ORAR POR QUEM" l2="TE MACHUCOU" t2={M.machucou - 0.1} tam2={120} />,
    cena: (a) => <CenaCorrente a={a} quebra={0} />,
  },
  // 11 · "Jó orou pelos amigos que acusaram ele, e foi depois dessa oração que Deus restaurou tudo"
  {
    de: T.P2b - 0.12, fundo: "acampamento", cx: 900, escuro: (a) => 0.3 * (1 - ir(a, M.restaurou - 0.2, M.restaurou + 0.4, 0, 1)), cam: leve(1.0, 1.08, 540, 1150),
    hud: (a) => (
      <>
        {a > M.jo && <Etiqueta texto="JÓ" de={q(M.jo)} x={540} y={560} tam={96} rot={-4} cor={COR.papelClaro} fundo={VERM} />}
        {a > M.restaurou - 0.1 && <Etiqueta texto="JÓ 42:10" de={q(M.restaurou - 0.1)} x={600} y={760} tam={64} rot={3} cor={COR.papelClaro} fundo={VERDE} />}
        {a > M.restaurou && <Quadro x={540} y={420} rot={-2} k={pk(a, M.restaurou, 0.3)} linhas={[{ t: "RESTAUROU TUDO", tam: 104, cor: VERDE }]} />}
      </>
    ),
    cena: (a) => {
      const ora = a > M.orouJ - 0.1;
      const rest = ir(a, M.restaurou - 0.1, M.restaurou + 0.5, 0, 1);
      return (
        <>
          <Feixe x={540} k={rest} larg={300} />
          <Ps id="am1" a={a} x={170} y={1560} s={1.2} {...AMIGO("#9fb681", "#f3e6c8")} expr={a > M.acusaram ? "clama" : "firme"} dedoD maoD={[128, -236]} maoE={[-70, -160]} vira={0.6} />
          <Ps id="am2" a={a + 0.4} x={910} y={1560} s={1.2} {...AMIGO("#7fa3c4", "#e6c06a")} expr={a > M.acusaram ? "clama" : "firme"} dedoD maoD={[128, -236]} maoE={[-70, -160]} vira={0.6} esp />
          <Ps id="jo" a={a} x={540} y={1600} s={1.5} {...JO} expr={rest > 0.5 ? "sorri" : ora ? "olhos-fechados" : "triste"} {...(rest > 0.5 ? ALTO : ora ? REZA : {})} vira={0}
            ss={amassa(a, [M.restaurou + 0.05], 0.1)} />
          {[[300, 1300], [790, 1290], [540, 1000], [410, 1150], [680, 1140]].map(([x, y], i) => (
            <PopIn key={i} a={a} t={M.tudo - 0.1 + i * 0.12} x={x} y={y + quica(a + i, 6)} s={0.9}><Coracao s={1.3} /></PopIn>
          ))}
          <Brilhos a={a} pts={rest > 0.5 ? [[260, 1000, 18], [820, 980, 20], [540, 860, 16]] : []} />
        </>
      );
    },
  },
  // 12 · "Quando você ora por quem te feriu, você solta a corrente que prendia você."
  {
    de: T.P2c - 0.12, fundo: "nenhum", cam: (a) => [ir(a, M.solta - 0.2, M.solta + 0.6, 1.16, 1.0, Easing.out(Easing.cubic)), 540, 1200],
    hud: (a) => (a > M.corrente - 0.1 ? <Quadro x={540} y={460} rot={-2} k={pk(a, M.corrente - 0.1, 0.3)} linhas={[{ t: "VOCÊ SOLTA", tam: 96 }, { t: "A CORRENTE", tam: 132, cor: VERM }]} /> : null),
    cena: (a) => <CenaCorrente a={a} quebra={ir(a, M.solta, M.solta + 1.1, 0, 1, (x) => x)} />,
  },
];
