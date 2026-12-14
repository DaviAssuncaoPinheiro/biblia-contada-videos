// Curto 03 — cenas da mãe e do filho (gancho, item 1, final).
/* eslint-disable @typescript-eslint/no-unused-vars */
import { React, Easing, COR, Etiqueta, amassa, Ps, Halo, Zzz, Brilhos, Em, ir, q, PopIn, pk, Coracao, Quadro, M, T, VERM, VERDE, st, quica, MAE, FILHO, REZA, Comodo, Veu, Cabec, leve } from "./comum";
import type { Plano,  } from "./comum";

/** cama de solteiro de frente: cabeceira + travesseiro (atrás) e coberta (na frente) */
const CamaFundo: React.FC = () => (
  <g {...st}>
    <rect x={-300} y={-520} width={600} height={400} rx={46} fill="#a37450" />
    <rect x={-200} y={-400} width={400} height={140} rx={50} fill="#fffaf0" />
  </g>
);
const CamaFrente: React.FC<{ a: number }> = ({ a }) => (
  <g {...st}>
    <path d={`M-320 -210 C-200 ${-250 - 6 * Math.sin(a * 1.6)} -80 -244 0 -226 C80 ${-244 - 6 * Math.sin(a * 1.6 + 1)} 200 -250 320 -210 L336 160 L-336 160 Z`} fill="#f0c768" />
    <path d="M-320 -210 C-200 -250 -80 -244 0 -226 C80 -244 200 -250 320 -210 L322 -162 C200 -200 80 -192 0 -172 C-80 -192 -200 -200 -322 -162 Z" fill="#fffaf0" />
    {[-180, 0, 180].map((x) => <circle key={x} cx={x} cy={-40} r={16} fill="#e3a54a" strokeWidth={3} />)}
    {[-90, 90].map((x) => <circle key={x} cx={x} cy={60} r={16} fill="#e3a54a" strokeWidth={3} />)}
  </g>
);
/** ônibus por dentro, à noite: janela comprida com luzes passando (atrás) */
const OnibusFundo: React.FC<{ a: number }> = ({ a }) => (
  <g {...st}>
    <rect x={-400} y={-400} width={1880} height={2720} fill="#5a6f86" />
    <rect x={-60} y={640} width={1200} height={420} rx={30} fill="#26243a" />
    <g opacity={0.9}>
      {Array.from({ length: 14 }, (_, i) => {
        const x = ((i * 170 - a * 420) % 1400 + 1400) % 1400 - 100;
        return <circle key={i} cx={x} cy={760 + (i % 3) * 90} r={10 + (i % 4) * 4} fill={i % 2 ? "#f6d98a" : "#cfe6ff"} stroke="none" opacity={0.8} />;
      })}
    </g>
    <path d="M500 640 L500 1060" strokeWidth={14} stroke="#3b4a5a" />
    <rect x={-400} y={1060} width={1880} height={40} fill="#3b4a5a" />
    <path d="M90 300 L90 640 M990 300 L990 640" stroke="#c9ced3" strokeWidth={16} />
    <rect x={-400} y={290} width={1880} height={22} fill="#c9ced3" />
  </g>
);
/** encosto de banco do ônibus (na frente da pessoa) */
const BancoOnibus: React.FC = () => (
  <g {...st}>
    <rect x={-250} y={-360} width={500} height={420} rx={40} fill="#b5654f" />
    <rect x={-210} y={-320} width={420} height={60} rx={20} fill="#c97a62" strokeWidth={3} />
    <rect x={-270} y={-380} width={540} height={46} rx={20} fill="#8a5631" />
  </g>
);
// ------------------------------------------------------------------ cenas reaproveitadas
/** quarto do filho à noite: mãe ajoelhada atrás da cama, mão sobre ele. `zoom` só muda a câmera do plano */
export const CenaMaeCama: React.FC<{ a: number; lagrima?: number; luz?: number; acorda?: number }> = ({ a, lagrima = 0, luz = 0, acorda = 0 }) => {
  const mao = ir(a, 0, 0.6, 0, 1, Easing.out(Easing.cubic));
  return (
    <>
      <Comodo parede="#cdbfd6" piso="#8a6a58" janela={{ x: 830, y: 700, ceu: "#26243a", lua: true }} />
      <Em x={440} y={1520} s={1}><CamaFundo /></Em>
      <Ps id="fi" a={a + 1} x={400} y={1440} s={0.95} {...FILHO} expr={acorda > 0.5 ? "sorri" : "olhos-fechados"} vira={0.1} incl={-0.12 * (1 - acorda)} maoE={[-40, -150]} maoD={[40, -150]} />
      <Ps id="ma" a={a} x={660} y={1640} s={1.3} {...MAE} expr="olhos-fechados" vira={-0.5} incl={-0.1} lagrima={lagrima}
        maoE={[-60 - 110 * mao, -230 - 50 * mao]} maoD={[0, -250]} />
      <Em x={440} y={1520} s={1}><CamaFrente a={a} /></Em>
      <Veu k={0.42 * (1 - luz)} cor="#3d3d78" />
      {luz > 0 && <Halo x={600} y={1050} r={300 + 260 * luz} op={0.55 * luz} />}
      <PopIn a={a} t={0.4} x={330} y={980} s={1.1}><Zzz a={a} cor="#cfe6ff" /></PopIn>
    </>
  );
};

export const PLANOS_MAE: Plano[] = [
  // 1 · "Tem oração que Deus não ouve." — mãe ajoelhada na cama do filho; título gigante
  {
    de: 0, fundo: "nenhum", cam: leve(1.0, 1.08, 540, 1150),
    hud: (a) => {
      const b = 1 + 0.16 * ir(a, M.sempre - 0.05, M.sempre + 0.12, 0, 1) * ir(a, M.sempre + 0.12, M.sempre + 0.5, 1, 0);
      return (
        <Quadro x={540} y={470} rot={-2} k={1} larg={860} linhas={[
          { t: "3 ORAÇÕES", tam: 150 },
          { t: "QUE DEUS", tam: 96 },
          { t: "SEMPRE OUVE", tam: 132, cor: VERDE, k: b },
        ]} />
      );
    },
    cena: (a) => <CenaMaeCama a={a} luz={ir(a, M.sempre, M.ouveH2 + 0.4, 0, 0.6)} />,
  },
  // 3 · item 1: "Primeira: a oração de mãe pelo filho."
  {
    de: T.P1a - 0.2, fundo: "nenhum", cam: leve(1.1, 1.2, 600, 1200),
    hud: (a) => <Cabec a={a} t={T.P1a - 0.15} n="1" l1="ORAÇÃO DE MÃE" l2="PELO FILHO" t2={M.filho - 0.1} tam2={120} />,
    cena: (a) => <CenaMaeCama a={a + 3} lagrima={ir(a, M.mae, M.filho + 0.5, 0, 1)} />,
  },
  // 5 · "Tem mãe que ora pelo filho há anos, no banho," — rosto da mãe, lágrima
  {
    de: T.P1c - 0.12, fundo: "nenhum", cam: (a, de, ate) => [ir(a, de, ate, 1.5, 1.75, Easing.inOut(Easing.cubic)), 760, 1180],
    hud: (a) => (a > M.anos - 0.1 ? <Etiqueta texto="HÁ ANOS" de={q(M.anos - 0.1)} x={540} y={520} tam={110} rot={-3} cor={COR.papelClaro} fundo={VERM} /> : null),
    cena: (a) => <CenaMaeCama a={a + 6} lagrima={1} />,
  },
  // 6 · "no ônibus, de madrugada." — mãe no ônibus, olhos fechados, mão no peito
  {
    de: M.onibus - 0.25, fundo: "nenhum", cam: leve(1.0, 1.08, 540, 1150),
    hud: (a) => (a > M.madrugada - 0.1 ? <Etiqueta texto="5:12 DA MANHÃ" de={q(M.madrugada - 0.1)} x={560} y={470} tam={84} rot={2} cor={COR.papelClaro} fundo="#2b1d17" /> : null),
    cena: (a) => (
      <>
        <OnibusFundo a={a} />
        <Ps id="mo" a={a} x={540} y={1640 + Math.sin(a * 9) * 3} s={1.7} {...MAE} expr="olhos-fechados" vira={0.1} incl={0.06} maoD={[-6, -210]} maoE={[-60, -150]} />
        <Em x={540} y={1840} s={1.1}><BancoOnibus /></Em>
        <Veu k={0.3} cor="#3d3d78" />
      </>
    ),
  },
  // 7 · "Deus não tá surdo. Ele tá preparando."
  {
    de: T.P1d - 0.12, fundo: "gloria", cx: 960, cam: leve(1.0, 1.06, 540, 1150),
    hud: (a) => (
      <Quadro x={540} y={470} rot={-1.5} k={pk(a, T.P1d - 0.05, 0.3)} larg={820} linhas={[
        { t: "DEUS NÃO TÁ SURDO", tam: 96 },
        { t: "ELE TÁ", tam: 80, k: pk(a, M.ele - 0.1, 0.3) },
        { t: "PREPARANDO", tam: 140, cor: VERDE, k: pk(a, M.preparando - 0.1, 0.3) },
      ]} />
    ),
    cena: (a) => (
      <>
        <Halo x={540} y={1150} r={360 + 20 * Math.sin(a * 2)} op={0.7} />
        <Ps id="m7" a={a} x={360} y={1580} s={1.45} {...MAE} expr="olhos-fechados" {...REZA} vira={0.25} />
        <Ps id="f7" a={a + 1} x={760} y={1580} s={1.05} {...FILHO} expr={a > M.preparando ? "sorri" : "calmo"} vira={-0.3} ss={amassa(a, [M.preparando + 0.1], 0.08)} />
        <Brilhos a={a} pts={a > M.preparando ? [[640, 1040, 18], [880, 1080, 16], [760, 980, 14]] : []} />
      </>
    ),
  },
  // 18 · "Deus não ouve oração bonita. Ouve coração sincero." — mãe e filho abraçados, luz da manhã
  {
    de: T.F1 - 0.15, fundo: "nenhum", cam: leve(1.0, 1.07, 540, 1150),
    hud: (a) => (
      <Quadro x={540} y={460} rot={-2} k={pk(a, T.F1 - 0.05, 0.3)} larg={820} linhas={[
        { t: "DEUS OUVE", tam: 104 },
        { t: "CORAÇÃO", tam: 140, cor: VERM, k: pk(a, M.coracao - 0.1, 0.3) },
        { t: "SINCERO", tam: 120, k: pk(a, M.sincero - 0.1, 0.3) },
      ]} />
    ),
    cena: (a) => (
      <>
        <Comodo parede="#f3e4c4" piso="#c29a72" janela={{ x: 540, y: 820, ceu: "#fbe6a8" }} />
        <Halo x={540} y={820} r={440} op={0.5} />
        <Ps id="m18" a={a} x={460} y={1600} s={1.5} {...MAE} expr="sorri" vira={0.45} maoD={[150, -190]} maoE={[-40, -150]} />
        <Ps id="f18" a={a + 1} x={620} y={1600} s={1.05} {...FILHO} expr="sorri" vira={-0.5} maoE={[-110, -170]} maoD={[30, -150]} ss={amassa(a, [T.F1 + 0.2], 0.06)} />
        <PopIn a={a} t={M.coracao} x={560} y={1000 + quica(a, 8)} s={1}><Coracao s={2.4} /></PopIn>
        <Brilhos a={a} pts={a > M.sincero ? [[340, 1020, 16], [780, 1000, 18], [560, 880, 14]] : []} />
      </>
    ),
  },
];
