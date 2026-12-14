// Curto 03 — cenas da ovelha ("você"): o loop da última oração e o item 3.
/* eslint-disable @typescript-eslint/no-unused-vars */
import { React, Easing, COR, FONTE, Etiqueta, Ov, Brilhos, ir, q, PopIn, pk, Lagrima, Quadro, M, T, VERM, VERDE, quica, Veu, Feixe, Cabec, leve } from "./comum";
import type { Plano,  } from "./comum";

/** ondas de "gemido" subindo (linhas onduladas) */
const Gemido: React.FC<{ a: number; t: number; x: number; y: number }> = ({ a, t, x, y }) => {
  if (a < t) return null;
  return (
    <g fill="none" stroke="#fff6d0" strokeWidth={8} strokeLinecap="round">
      {[0, 1, 2].map((i) => {
        const p = ((a - t) * 0.6 + i / 3) % 1;
        return <path key={i} d={`M${x - 70} ${y - p * 520} q35 -26 70 0 t70 0`} opacity={Math.sin(p * Math.PI) * 0.9} />;
      })}
    </g>
  );
};
/** ovelha ("você") sozinha no chão do quarto, chorando; `luz` 0→1 abre a luz de cima */
export const CenaOvelhaChao: React.FC<{ a: number; luz: number; maos?: number; expr?: "chora" | "triste" | "reza" | "doce" }> = ({ a, luz, maos = 0, expr = "chora" }) => (
  <>
    <Veu k={0.55 - 0.4 * luz} cor="#2e2e5a" />
    <Feixe x={540} k={luz} larg={260 + 120 * luz} />
    <Ov a={a} x={540} y={1430} s={2.1} sentada expr={expr} lagrima={expr === "chora" ? 1 : expr === "doce" ? 0.6 : 0} olho={[0, maos > 0.5 ? -20 : 14]} incl={0.05 * (1 - maos)}
      maoE={[-60 - 60 * maos, -110 - 120 * maos]} maoD={[60 + 60 * maos, -110 - 120 * maos]} ss={[1 + 0.02 * Math.sin(a * 5), 1 - 0.02 * Math.sin(a * 5)]} />
  </>
);

export const PLANOS_OVELHA: Plano[] = [
  // 2 · "E a última é a que você fez hoje, sem perceber." — a ovelha (você), uma lágrima
  {
    de: M.eH - 0.1, fundo: "quarto", cx: 700, cam: (a, de, ate) => [ir(a, de, ate, 1.0, 1.14), 540, 1200],
    hud: (a) => (
      <Quadro x={540} y={460} rot={1.5} k={pk(a, M.eH - 0.05, 0.3)} larg={800} linhas={[
        { t: "A ÚLTIMA", tam: 120, cor: VERM },
        { t: "VOCÊ FEZ HOJE", tam: 92, k: pk(a, M.voceH - 0.1, 0.3) },
        { t: "SEM PERCEBER", tam: 92, k: pk(a, M.perceber - 0.1, 0.3) },
      ]} />
    ),
    cena: (a) => (
      <>
        <CenaOvelhaChao a={a} luz={0.15} expr="triste" />
        <PopIn a={a} t={M.hoje} x={680} y={1020} s={1.6}><Lagrima s={1} /></PopIn>
        <PopIn a={a} t={M.perceber} x={420} y={930 + quica(a, 6)} s={1}><text textAnchor="middle" fontFamily={FONTE.titulo} fontSize={170} fill={VERM} stroke={COR.papelClaro} strokeWidth={10} paintOrder="stroke">?</text></PopIn>
      </>
    ),
  },
  // 8 · "Mas a última é diferente de todas." — a ovelha no escuro
  {
    de: M.mas1d - 0.1, fundo: "quarto", cx: 700, cam: (a, de, ate) => [ir(a, de, ate, 1.15, 1.3), 540, 1250],
    hud: (a) => (
      <Quadro x={540} y={470} rot={2} k={pk(a, M.mas1d, 0.3)} linhas={[
        { t: "A ÚLTIMA É", tam: 92 },
        { t: "DIFERENTE", tam: 140, cor: VERM, k: pk(a, M.diferente - 0.1, 0.3) },
      ]} />
    ),
    cena: (a) => <CenaOvelhaChao a={a} luz={0.05} expr="triste" />,
  },
  // 13 · "E agora a última, a que você fez hoje sem perceber."
  {
    de: T.P2d - 0.12, fundo: "quarto", cx: 700, cam: (a, de, ate) => [ir(a, de, ate, 1.0, 1.2), 540, 1220],
    hud: (a) => (
      <Quadro x={540} y={460} rot={1.5} k={pk(a, M.ultima2 - 0.1, 0.3)} linhas={[
        { t: "A ÚLTIMA", tam: 120, cor: VERM },
        { t: "VOCÊ FEZ HOJE", tam: 92, k: pk(a, M.fez2 - 0.1, 0.3) },
      ]} />
    ),
    cena: (a) => (
      <>
        <CenaOvelhaChao a={a} luz={0.1} expr="triste" />
        <PopIn a={a} t={M.perceber2} x={680} y={1020} s={1.6}><Lagrima s={1} /></PopIn>
      </>
    ),
  },
  // 15 · item 3: "Terceira: a oração de quem não tem mais palavras. Só chora." — ovelha no chão do quarto
  {
    de: T.P3a - 0.2, fundo: "quarto", cx: 700, cam: leve(1.12, 1.22, 540, 1260),
    hud: (a) => <Cabec a={a} t={T.P3a - 0.15} n="3" l1="QUEM NÃO TEM PALAVRAS" l2="SÓ CHORA" t2={M.soP - 0.1} tam2={140} />,
    cena: (a) => <CenaOvelhaChao a={a} luz={0} expr={a > M.palavras ? "chora" : "triste"} />,
  },
  // 16 · "Romanos oito diz que quando você não sabe orar, o próprio Espírito intercede com gemidos"
  {
    de: T.P3b - 0.12, fundo: "quarto", cx: 700, cam: leve(1.0, 1.08, 540, 1200),
    hud: (a) => (
      <>
        <Quadro x={540} y={470} rot={-1.5} k={pk(a, M.espirito - 0.2, 0.3)} larg={820} linhas={[
          { t: "O PRÓPRIO ESPÍRITO", tam: 84 },
          { t: "INTERCEDE", tam: 136, cor: VERDE, k: pk(a, M.intercede - 0.1, 0.3) },
        ]} />
        {a > M.oito && <Etiqueta texto="ROMANOS 8:26" de={q(M.oito)} x={560} y={780} tam={66} rot={3} cor={COR.papelClaro} fundo={VERM} />}
      </>
    ),
    cena: (a) => (
      <>
        <CenaOvelhaChao a={a} luz={ir(a, M.espirito - 0.2, M.explicar, 0.1, 0.8)} expr="chora" />
        <Gemido a={a} t={M.gemidos - 0.1} x={540} y={980} />
      </>
    ),
  },
  // 17 · "Seu choro já é oração. E Deus ouve choro." — mãos levantadas, luz aumentando, lágrimas sobem
  {
    de: T.P3c - 0.12, fundo: "quarto", cx: 700, cam: (a, de, ate) => [ir(a, de, ate, 1.05, 1.0), 540, 1150],
    hud: (a) => (
      <Quadro x={540} y={460} rot={1.5} k={pk(a, T.P3c - 0.05, 0.3)} linhas={[
        { t: "SEU CHORO", tam: 104 },
        { t: "JÁ É ORAÇÃO", tam: 132, cor: VERDE, k: pk(a, M.oracao3 - 0.1, 0.3) },
      ]} />
    ),
    cena: (a) => {
      const maos = ir(a, T.P3c, M.oracao3 + 0.4, 0, 1, Easing.out(Easing.cubic));
      return (
        <>
          <CenaOvelhaChao a={a} luz={ir(a, T.P3c, M.choro2, 0.8, 1.2)} maos={maos} expr={a > M.deus3 ? "doce" : "chora"} />
          {[0, 1, 2, 3].map((i) => {
            const t0 = M.choro + i * 0.35;
            if (a < t0) return null;
            const p = Math.min(1, (a - t0) / 1.8);
            return <g key={i} opacity={1 - p} transform={`translate(${470 + i * 45} ${1000 - 600 * p})`}><Lagrima s={0.9} luz={1} /></g>;
          })}
          <Brilhos a={a} pts={a > M.choro2 ? [[380, 820, 18], [700, 760, 20], [540, 640, 16]] : []} />
        </>
      );
    },
  },
];
