// Ep. 21 — ELENCO DA PARTE FINAL (estilo Mascote v2: linha #3b2416, cor chapada, TUDO DE DIA).
//   DefsLegiao / FilaAnjos   anjos adultos em formação (<g id> + <use>, leve): "E" espada erguida · "P" parado (espada de ponta no chão) ·
//                            "J" ajoelhado (olhos fechados, cabeça baixa) · versões "m" (mini, traço grosso) para multidões.
//   BancoNuvem               faixa de nuvem que cobre os pés das filas (ajoelhar = afundar atrás dela).
//   Bloco legião             12 blocos com estandarte (I..XII) · Contador (72.000, odômetro).
//   EspadaComandante         espada com bainha (o comandante com a mão no punho).
//   Corda / Lanca21          corda nos pulsos de Jesus, lanças.
//   LuzPai                   luz enorme (o rosto do Pai NÃO aparece).
//   CartaQuatro              a cartinha 4 do rastreador em tamanho grande ("?" → "VOCÊ").
//   RuaDia21 / Carro21       rua de dia (faixa de pedestre) e o carrinho mostarda.
//   Scooter21, Capacete21, BandAid21, Jaqueta21   o amigo que "escapou por um triz".
import React from "react";
import { FONTE, L, CEU_DIA, CEU_DIA2, ASFALTO, ASFALTO_S, FAIXA, CALCADA, CALCADA_S, NUVEM } from "./comum";
import { Massa } from "../../estilo/v2/cenario2";

const f1 = (n: number) => n.toFixed(1);
const c01 = (x: number) => Math.min(1, Math.max(0, x));
export type P2 = [number, number];
export const VERM21 = "#c8392b";
export const OURO21 = { cor: "#edbd4f", corS: "#c99538", luz: "#fff3c4" } as const;

// ================================================================== ANJOS EM FORMAÇÃO (símbolos)
const PELE_A = "#f8d3b4", CABELO_A = "#f0c768", TUN_A = "#fffaf0";
const ASA = "M-30 -232 C-80 -306 -172 -324 -204 -274 C-210 -254 -200 -244 -188 -240 C-202 -226 -194 -206 -178 -204 C-186 -188 -170 -174 -152 -178 C-142 -160 -118 -158 -100 -170 C-70 -182 -46 -200 -30 -212 Z";
const TUNICA = "M-40 -238 C-58 -232 -62 -202 -60 -172 C-66 -112 -78 -52 -84 -10 C-40 2 40 2 84 -10 C78 -52 66 -112 60 -172 C62 -202 58 -232 40 -238 C20 -230 -20 -230 -40 -238 Z";
const CACHOS: [number, number, number][] = [[-42, -312, 18], [-30, -334, 19], [-8, -344, 20], [16, -342, 20], [36, -328, 18], [46, -306, 14], [-48, -290, 12], [50, -286, 11]];
/** braço de manga (traço + preenchimento) do ombro até a mão */
const Braco: React.FC<{ de: P2; ate: P2; sw: number }> = ({ de, ate, sw }) => {
  const d = `M${de[0]} ${de[1]} Q${f1((de[0] + ate[0]) / 2 + (de[0] < 0 ? -10 : 10))} ${f1((de[1] + ate[1]) / 2)} ${ate[0]} ${ate[1]}`;
  return (
    <g>
      <path d={d} stroke={L} strokeWidth={26 + sw * 2} fill="none" strokeLinecap="round" />
      <path d={d} stroke={TUN_A} strokeWidth={26} fill="none" strokeLinecap="round" />
      <circle cx={ate[0]} cy={ate[1]} r={13} fill={PELE_A} stroke={L} strokeWidth={sw} />
    </g>
  );
};
/** espada simples (cabo na origem, lâmina pra cima em −y); comp = comprimento da lâmina */
export const Espada21: React.FC<{ comp?: number; sw?: number; brilho?: number }> = ({ comp = 220, sw = 4, brilho = 0 }) => (
  <g strokeLinejoin="round">
    {brilho > 0.01 && <path d={`M0 -20 L0 ${-comp - 10}`} stroke={OURO21.luz} strokeWidth={34} opacity={0.55 * brilho} strokeLinecap="round" filter="url(#bri2)" />}
    <path d={`M-8 -16 L-8 ${-comp + 10} L0 ${-comp - 12} L8 ${-comp + 10} L8 -16 Z`} fill="#eef3f6" stroke={L} strokeWidth={sw} />
    <path d={`M0 -22 L0 ${-comp + 6}`} stroke="#b9c6cf" strokeWidth={2.4} />
    <rect x={-26} y={-22} width={52} height={11} rx={5} fill={OURO21.cor} stroke={L} strokeWidth={sw * 0.9} />
    <rect x={-6} y={-12} width={12} height={34} rx={4} fill="#8a5631" stroke={L} strokeWidth={sw * 0.9} />
    <circle cx={0} cy={26} r={8} fill={OURO21.cor} stroke={L} strokeWidth={sw * 0.9} />
  </g>
);
/** espada de ponta pra baixo (as duas mãos no punho em (0, y0)) */
const EspadaBaixo: React.FC<{ y0: number; sw: number }> = ({ y0, sw }) => (
  <g transform={`translate(0 ${y0}) rotate(180)`}><Espada21 comp={y0 < -120 ? -y0 - 30 : 110} sw={sw} /></g>
);

type TipoSimb = "E" | "P" | "J";
/** um anjo adulto (pés na origem, altura ≈ 380 + auréola). mini = traço grosso e sem detalhe (multidão bem pequena) */
const SimbAnjo: React.FC<{ tipo: TipoSimb; mini?: boolean }> = ({ tipo, mini }) => {
  const sw = mini ? 12 : 5;
  const baixa = tipo === "J" ? 14 : 0;
  const maos: [P2, P2] = tipo === "E" ? [[-62, -128], [64, -150]] : [[-12, -158 + baixa], [12, -158 + baixa]];
  return (
    <g strokeLinejoin="round">
      {[-1, 1].map((l) => (
        <g key={l} transform={`scale(${l} 1)`}>
          <path d={ASA} fill="#ffffff" stroke={L} strokeWidth={sw} />
          {!mini && <path d="M-80 -270 C-110 -286 -150 -284 -176 -264 M-74 -240 C-104 -250 -140 -246 -162 -230 M-70 -212 C-94 -218 -118 -212 -136 -200" stroke={L} strokeWidth={2.6} fill="none" opacity={0.45} strokeLinecap="round" />}
        </g>
      ))}
      <path d={TUNICA} fill={TUN_A} stroke={L} strokeWidth={sw} />
      {!mini && <path d="M-22 -140 C-26 -100 -32 -64 -38 -34 M20 -140 C24 -100 30 -66 36 -32" stroke={L} strokeWidth={2.6} fill="none" opacity={0.4} />}
      <path d="M-60 -170 C-20 -158 20 -158 60 -170 L58 -150 C20 -140 -20 -140 -58 -150 Z" fill={OURO21.cor} stroke={L} strokeWidth={sw * 0.9} />
      {tipo !== "E" && <EspadaBaixo y0={-150 + baixa} sw={mini ? 8 : 4} />}
      <Braco de={[-42, -226]} ate={maos[0]} sw={sw * 0.9} />
      <Braco de={[42, -226]} ate={maos[1]} sw={sw * 0.9} />
      {tipo === "E" && <g transform={`translate(${maos[1][0]} ${maos[1][1]}) rotate(8)`}><Espada21 comp={210} sw={mini ? 8 : 4} /></g>}
      <g transform={`translate(0 ${baixa}) rotate(${tipo === "J" ? 6 : 0} 0 -250)`}>
        <rect x={-14} y={-262} width={28} height={30} fill={PELE_A} stroke={L} strokeWidth={sw} />
        <circle cx={0} cy={-292} r={50} fill={PELE_A} stroke={L} strokeWidth={sw} />
        <g fill={L} stroke={L} strokeWidth={sw * 2}>{CACHOS.map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} />)}</g>
        <g fill={CABELO_A}>{CACHOS.map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} />)}</g>
        {tipo === "J"
          ? <path d="M-26 -288 q8 7 16 0 M10 -288 q8 7 16 0" stroke={L} strokeWidth={mini ? 7 : 4} fill="none" strokeLinecap="round" />
          : <g fill={L}><ellipse cx={-18} cy={-288} rx={mini ? 8 : 6} ry={mini ? 10 : 8} /><ellipse cx={18} cy={-288} rx={mini ? 8 : 6} ry={mini ? 10 : 8} /></g>}
        {!mini && <g><circle cx={-20} cy={-291} r={2.2} fill="#fff" /><circle cx={16} cy={-291} r={2.2} fill="#fff" />
          <ellipse cx={-32} cy={-272} rx={9} ry={5} fill="#f2a99a" opacity={0.7} /><ellipse cx={32} cy={-272} rx={9} ry={5} fill="#f2a99a" opacity={0.7} />
          <path d={tipo === "J" ? "M-6 -264 q6 3 12 0" : "M-7 -266 L7 -266"} stroke={L} strokeWidth={3} strokeLinecap="round" fill="none" /></g>}
        <ellipse cx={0} cy={-366} rx={44} ry={12} fill="none" stroke={L} strokeWidth={sw + 7} />
        <ellipse cx={0} cy={-366} rx={44} ry={12} fill="none" stroke="#f6d36b" strokeWidth={7} />
      </g>
    </g>
  );
};
/** coloca uma vez por <svg> (antes dos <use>) */
export const DefsLegiao: React.FC = () => (
  <defs>
    <g id="lg21E"><SimbAnjo tipo="E" /></g>
    <g id="lg21P"><SimbAnjo tipo="P" /></g>
    <g id="lg21J"><SimbAnjo tipo="J" /></g>
    <g id="lg21Em"><SimbAnjo tipo="E" mini /></g>
    <g id="lg21Pm"><SimbAnjo tipo="P" mini /></g>
    <g id="lg21Jm"><SimbAnjo tipo="J" mini /></g>
  </defs>
);
/** um anjo da formação: tipo + escala; ajoelha (0..1) afunda 120 e troca pra "J" no meio do caminho */
export const UsoAnjo: React.FC<{ x: number; y: number; s: number; tipo: "E" | "P"; ajoelha?: number; mini?: boolean; dy?: number }> = ({ x, y, s, tipo, ajoelha = 0, mini, dy = 0 }) => {
  const k = c01(ajoelha);
  const sim = k > 0.45 ? "J" : tipo;
  return <use href={`#lg21${sim}${mini ? "m" : ""}`} transform={`translate(${f1(x)} ${f1(y + dy + 120 * s * k)}) scale(${f1(s)})`} />;
};
/** faixa de nuvem (cobre o que estiver atrás de y − r·0,6 até y + fundo); contorno todo arredondado (pontas e base em círculos) */
export const BancoNuvem: React.FC<{ x0: number; x1: number; y: number; r?: number; cor?: string; seed?: number; sw?: number; fundo?: number }> = ({ x0, x1, y, r = 60, cor = NUVEM, seed = 1, sw = 4, fundo }) => {
  const fd = Math.max(r * 0.6, fundo ?? r * 1.1);
  const hs = (i: number) => { const h = Math.sin(i * 12.9898 + seed * 78.233) * 43758.5453; return h - Math.floor(h); };
  const cs: [number, number, number][] = [];
  const n = Math.max(2, Math.round((x1 - x0) / (r * 1.15)));
  for (let i = 0; i <= n; i++) cs.push([x0 + ((x1 - x0) * i) / n, y - r * 0.15 * hs(i), r * (0.8 + 0.4 * hs(i + 50))]);
  const nb = Math.max(2, Math.round((x1 - x0) / (r * 1.6)));
  for (let i = 0; i <= nb; i++) cs.push([x0 + ((x1 - x0) * i) / nb, y + fd, r * 1.05]);
  const nv = Math.max(1, Math.round(fd / r));
  for (let j = 1; j < nv; j++) { cs.push([x0, y + (fd * j) / nv, r * 1.05]); cs.push([x1, y + (fd * j) / nv, r * 1.05]); }
  const circ = (c: [number, number, number], i: number) => <circle key={i} cx={f1(c[0])} cy={f1(c[1])} r={f1(c[2])} />;
  return (
    <g>
      <g fill={L} stroke={L} strokeWidth={sw * 2}>{cs.map(circ)}</g>
      <g fill={cor}>{cs.map(circ)}<rect x={x0} y={y} width={x1 - x0} height={fd} /></g>
      <path d={`M${x0} ${f1(y + r * 0.45)} ${cs.slice(0, n + 1).map((c) => `Q${f1(c[0] + r * 0.3)} ${f1(c[1] + r * 0.65)} ${f1(c[0] + r * 0.6)} ${f1(c[1] + r * 0.45)}`).join(" ")}`} stroke="#e6dcc8" strokeWidth={6} fill="none" opacity={0.6} strokeLinecap="round" />
    </g>
  );
};

// ================================================================== LEGIÕES (12 blocos com estandarte) e CONTADOR
const ROMANO = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI", "XII"];
/** um bloco de anjos em formação (4×3 mini) com estandarte; centro em (0,0); k 0..1 = aparece */
export const BlocoLegiao: React.FC<{ i: number; k: number; a: number }> = ({ i, k, a }) => {
  if (k <= 0.001) return null;
  const s = 0.2 + 0.8 * k;
  return (
    <g transform={`scale(${f1(s)})`} opacity={c01(k * 2)}>
      <ellipse cx={0} cy={6} rx={96} ry={62} fill={OURO21.luz} opacity={0.55} filter="url(#nev2)" />
      {[0, 1, 2].map((r) => [0, 1, 2, 3].map((c) => (
        <use key={`${r}${c}`} href="#lg21Em" transform={`translate(${-54 + c * 36 + (r % 2) * 6} ${-6 + r * 30 + 2 * Math.sin(a * 2 + r + c)}) scale(0.105)`} />
      )))}
      {/* estandarte */}
      <path d="M-86 54 L-86 -62" stroke={L} strokeWidth={6} strokeLinecap="round" />
      <path d="M-86 54 L-86 -62" stroke={OURO21.corS} strokeWidth={2.6} strokeLinecap="round" />
      <path d={`M-84 -60 L-38 -56 L-44 -40 L-38 -24 L-84 -28 Z`} fill={VERM21} stroke={L} strokeWidth={3.4} strokeLinejoin="round" transform={`rotate(${f1(3 * Math.sin(a * 3 + i))} -84 -60)`} />
      <text x={-62} y={-34} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={19} fill="#fffaf0">{ROMANO[i]}</text>
      <circle cx={-86} cy={-66} r={6} fill={OURO21.cor} stroke={L} strokeWidth={2.6} />
    </g>
  );
};
/** contador odômetro: v (0..) exibido com ponto de milhar; tam = altura do dígito. As casas altas rolam; as baixas giram (trocam a cada quadro). */
export const Contador: React.FC<{ v: number; tam?: number; cor?: string; digitos?: number }> = ({ v, tam = 170, cor = VERM21, digitos = 5 }) => {
  const dw = tam * 0.62, pw = tam * 0.3;
  const larg = digitos * dw + pw;
  let x = -larg / 2;
  const cols: React.ReactNode[] = [];
  for (let i = digitos - 1; i >= 0; i--) {
    const p = Math.pow(10, i);
    const base = Math.floor(v / p) % 10;
    const baixo = (v % p) / p;
    const roda = i >= 3 ? c01((baixo - 0.8) / 0.2) : 0;
    const off = roda * tam * 1.05;
    const cx = x + dw / 2;
    cols.push(
      <g key={i}>
        <clipPath id={`ct21${i}`}><rect x={cx - dw / 2} y={-tam * 0.92} width={dw} height={tam * 1.12} /></clipPath>
        <g clipPath={`url(#ct21${i})`}>
          {(roda > 0 ? [0, 1] : [0]).map((j) => (
            <text key={j} x={cx} y={f1(tam * 0.06 - off + j * tam * 1.05)} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={tam} fill={cor} stroke="#fffaf0" strokeWidth={8} paintOrder="stroke">
              {(base + j) % 10}
            </text>
          ))}
        </g>
      </g>,
    );
    x += dw;
    if (i === 3) { cols.push(<text key="pt" x={x + pw / 2} y={tam * 0.06} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={tam} fill={cor} stroke="#fffaf0" strokeWidth={8} paintOrder="stroke">.</text>); x += pw; }
  }
  return <g>{cols}</g>;
};

// ================================================================== CORDA, LANÇA, ESPADA COM BAINHA
/** corda amarrando os pulsos (centro na origem): faixa trançada + nó */
export const Corda: React.FC<{ k?: number }> = ({ k = 1 }) => {
  const h = 16 + 8 * c01(k);
  return (
    <g opacity={c01(k * 3)} strokeLinejoin="round">
      <rect x={-34} y={-h / 2} width={68} height={h} rx={h / 2} fill="#c9995a" stroke={L} strokeWidth={4} />
      {[-22, -10, 2, 14, 26].map((x) => <path key={x} d={`M${x - 5} ${-h / 2 + 2} L${x + 5} ${h / 2 - 2}`} stroke="#8f6437" strokeWidth={3} strokeLinecap="round" />)}
      <circle cx={0} cy={h / 2 + 4} r={8} fill="#c9995a" stroke={L} strokeWidth={3.4} />
    </g>
  );
};
/** corda solta entre dois pontos (com barriga) */
export const CordaLinha: React.FC<{ de: P2; ate: P2; barriga?: number }> = ({ de, ate, barriga = 60 }) => {
  const d = `M${f1(de[0])} ${f1(de[1])} Q${f1((de[0] + ate[0]) / 2)} ${f1((de[1] + ate[1]) / 2 + barriga)} ${f1(ate[0])} ${f1(ate[1])}`;
  return (
    <g fill="none" strokeLinecap="round">
      <path d={d} stroke={L} strokeWidth={11} />
      <path d={d} stroke="#c9995a" strokeWidth={5.5} />
      <path d={d} stroke="#a87a42" strokeWidth={2} strokeDasharray="4 7" />
    </g>
  );
};
/** lança (ponta na origem, haste pra trás em +x) */
export const Lanca21: React.FC<{ comp?: number }> = ({ comp = 520 }) => (
  <g strokeLinecap="round" strokeLinejoin="round">
    <path d={`M30 0 L${comp} 0`} stroke={L} strokeWidth={15} />
    <path d={`M30 0 L${comp} 0`} stroke="#a37450" strokeWidth={8} />
    <path d="M0 0 L36 -13 L46 0 L36 13 Z" fill="#d6dde4" stroke={L} strokeWidth={4} />
    <path d="M44 -9 L44 9" stroke={L} strokeWidth={7} />
  </g>
);
/** bainha presa no quadril: boca na origem, desce em +y (girada `rot`) */
export const Bainha21: React.FC<{ comp?: number }> = ({ comp = 200 }) => (
  <g strokeLinejoin="round">
    <path d={`M-11 0 L-9 ${comp} Q0 ${comp + 16} 9 ${comp} L11 0 Z`} fill="#8a5631" stroke={L} strokeWidth={4} />
    <rect x={-14} y={-4} width={28} height={14} rx={4} fill={OURO21.cor} stroke={L} strokeWidth={3.4} />
    <rect x={-12} y={comp - 26} width={24} height={14} rx={4} fill={OURO21.cor} stroke={L} strokeWidth={3} />
  </g>
);

// ================================================================== LUZ DO PAI (sem rosto)
export const LuzPai: React.FC<{ a: number; r?: number; k?: number }> = ({ a, r = 360, k = 1 }) => (
  <g opacity={k}>
    <g transform={`rotate(${f1(a * 4)})`}>
      {Array.from({ length: 20 }, (_, i) => <path key={i} transform={`rotate(${i * 18})`} d={`M0 -14 L${r * 3.4} -${f1(r * (i % 2 ? 0.18 : 0.3))} L${r * 3.4} ${f1(r * (i % 2 ? 0.18 : 0.3))} L0 14 Z`} fill={i % 2 ? "#fff6d6" : "#ffe59a"} opacity={i % 2 ? 0.45 : 0.5} />)}
    </g>
    <circle r={r * 1.5} fill="#ffe08a" opacity={0.45} filter="url(#nev2)" />
    <circle r={r} fill="#fff0b8" opacity={0.9} filter="url(#nev2)" />
    <circle r={r * 0.62 * (1 + 0.03 * Math.sin(a * 3))} fill="#fffbea" filter="url(#nev2)" />
    <circle r={r * 0.4} fill="#ffffff" opacity={0.9} filter="url(#nev2)" />
  </g>
);

// ================================================================== CARTA 4 (rastreador em tamanho grande)
/** carta 4: frente "4 / ?" → vira (flip 0..1) → verso com a ovelha (você) e "VOCÊ". Centro na origem, ≈ 300×380. `retrato` = a ovelha. */
export const CartaQuatro: React.FC<{ flip: number; a: number; retrato: React.ReactNode; brilho?: number }> = ({ flip, a, retrato, brilho = 0 }) => {
  const sx = Math.abs(Math.cos(Math.PI * c01(flip)));
  const verso = flip >= 0.5;
  const W = 300, H = 380;
  return (
    <g>
      {brilho > 0.01 && <rect x={-W / 2 - 40} y={-H / 2 - 40} width={W + 80} height={H + 80} rx={60} fill="#f2c14e" opacity={0.45 * brilho * (0.9 + 0.1 * Math.sin(a * 4))} filter="url(#bri2)" />}
      <g transform={`scale(${f1(Math.max(0.02, sx))} 1)`}>
        <rect x={-W / 2 + 12} y={-H / 2 + 16} width={W} height={H} rx={34} fill={L} opacity={0.2} />
        <rect x={-W / 2} y={-H / 2} width={W} height={H} rx={34} fill={verso ? "#fff4d6" : "#fbf6ea"} stroke={L} strokeWidth={9} />
        <rect x={-W / 2 + 16} y={-H / 2 + 16} width={W - 32} height={H - 32} rx={22} fill="none" stroke={verso ? "#f2c14e" : "#d8c7a4"} strokeWidth={6} />
        {!verso && (
          <g>
            <text x={0} y={40} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={230} fill={L} stroke="#fffaf0" strokeWidth={8} paintOrder="stroke">4</text>
            <text x={0} y={150} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={76} fill="#ffffff" stroke={L} strokeWidth={14} paintOrder="stroke">?</text>
          </g>
        )}
        {verso && (
          <g>
            <clipPath id="ct21carta"><rect x={-W / 2 + 22} y={-H / 2 + 22} width={W - 44} height={H - 120} rx={18} /></clipPath>
            <g clipPath="url(#ct21carta)">
              <rect x={-W / 2} y={-H / 2} width={W} height={H} fill="#cfe7f0" />
              <circle cx={0} cy={-40} r={150} fill="#fff3c4" opacity={0.8} filter="url(#nev2)" />
              {retrato}
            </g>
            <g transform="translate(0 132) rotate(-3)">
              <path d="M-128 -38 L128 -44 L134 36 L-132 42 Z" fill={VERM21} stroke={L} strokeWidth={7} strokeLinejoin="round" />
              <text x={0} y={22} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={70} fill="#fffaf0" letterSpacing={3}>VOCÊ</text>
            </g>
            <g transform={`translate(${-W / 2 + 46} ${-H / 2 + 46})`}>
              <circle r={34} fill="#fffaf0" stroke={L} strokeWidth={6} />
              <text x={0} y={19} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={54} fill={VERM21}>4</text>
            </g>
          </g>
        )}
      </g>
    </g>
  );
};

// ================================================================== RUA DE DIA
/** casinha pastel (base em (0,0), largura w) */
const Casinha: React.FC<{ w: number; h: number; cor: string; telhado: string; janelas?: number }> = ({ w, h, cor, telhado, janelas = 2 }) => (
  <g strokeLinejoin="round">
    <rect x={0} y={-h} width={w} height={h} fill={cor} stroke={L} strokeWidth={4} />
    <path d={`M-14 ${-h + 4} L${w / 2} ${-h - w * 0.32} L${w + 14} ${-h + 4} Z`} fill={telhado} stroke={L} strokeWidth={4} />
    {Array.from({ length: janelas }, (_, i) => {
      const x = (w / (janelas + 1)) * (i + 1) - 22;
      return (
        <g key={i}>
          <rect x={x} y={-h + 34} width={44} height={50} rx={6} fill="#cfe9f7" stroke={L} strokeWidth={3.4} />
          <path d={`M${x + 22} ${-h + 34} L${x + 22} ${-h + 84} M${x} ${-h + 58} L${x + 44} ${-h + 58}`} stroke={L} strokeWidth={2.6} />
        </g>
      );
    })}
  </g>
);
/** fundo da rua de dia: céu, sol, casinhas, calçada do fundo, asfalto, faixa de pedestre (barras em profundidade) e calçada da frente.
 *  `horizonte` = onde a calçada do fundo encosta nas casas; o asfalto vai de yA0 a yA1. */
export const RuaDia21: React.FC<{ a: number; id: string; yA0?: number; yA1?: number; faixaX?: [number, number]; semFaixa?: boolean }> = ({ a, id, yA0 = 1090, yA1 = 1470, faixaX = [380, 780], semFaixa }) => {
  const casas: [number, number, number, string, string][] = [
    [-160, 230, 250, "#f4d9b0", "#d9634e"], [90, 200, 300, "#cfe3d2", "#8a6a50"], [310, 240, 230, "#f6e7c4", "#c97f4e"],
    [570, 210, 290, "#f3c9c0", "#7a8fb0"], [800, 250, 240, "#e3e0f0", "#d9634e"],
  ];
  const nb = 8;
  return (
    <g>
      <defs><linearGradient id={`${id}ce`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#9fd0e8" /><stop offset="0.6" stopColor={CEU_DIA} /><stop offset="1" stopColor={CEU_DIA2} /></linearGradient></defs>
      <rect x={-300} y={-300} width={1680} height={yA0 + 300} fill={`url(#${id}ce)`} />
      <circle cx={830} cy={330} r={190} fill="#fff3c8" opacity={0.55} filter="url(#nev2)" />
      <circle cx={830} cy={330} r={74} fill="#ffe08a" stroke={L} strokeWidth={5} />
      {[[180, 430, 1], [620, 560, 0.8]].map(([x, y, s], i) => (
        <g key={i} transform={`translate(${f1(x + 8 * Math.sin(a * 0.3 + i))} ${y}) scale(${s})`}>
          <Massa cs={[[-60, 0, 40], [-10, -24, 52], [48, -6, 42], [90, 8, 30], [0, 14, 44]]} fill="#fffdf6" />
        </g>
      ))}
      {casas.map(([x, w, h, c, t], i) => <g key={i} transform={`translate(${x} ${yA0 - 70})`}><Casinha w={w} h={h} cor={c} telhado={t} janelas={w > 220 ? 3 : 2} /></g>)}
      {/* árvore de calçada */}
      <g transform={`translate(540 ${yA0 - 66})`}>
        <path d="M-12 0 L-8 -150 L8 -150 L12 0 Z" fill="#a37450" stroke={L} strokeWidth={4} />
        <Massa cs={[[0, -200, 70], [-60, -170, 48], [60, -172, 50], [-30, -250, 44], [34, -246, 46]]} fill="#8fbf6a" />
      </g>
      {/* calçada do fundo + meio-fio */}
      <rect x={-300} y={yA0 - 74} width={1680} height={60} fill={CALCADA} stroke={L} strokeWidth={4} />
      <rect x={-300} y={yA0 - 16} width={1680} height={18} fill={CALCADA_S} stroke={L} strokeWidth={4} />
      {/* asfalto */}
      <rect x={-300} y={yA0} width={1680} height={yA1 - yA0} fill={ASFALTO} />
      <path d={`M-300 ${(yA0 + yA1) / 2} L1380 ${(yA0 + yA1) / 2}`} stroke="#f3d36b" strokeWidth={10} strokeDasharray="70 50" opacity={semFaixa ? 0.9 : 0} />
      {!semFaixa && Array.from({ length: nb }, (_, i) => {
        const y0 = yA0 + 14 + i * ((yA1 - yA0 - 20) / nb), hh = ((yA1 - yA0 - 20) / nb) * 0.58;
        const ab = 0.06 * (i / nb);
        const x0 = faixaX[0] - (faixaX[1] - faixaX[0]) * ab, x1 = faixaX[1] + (faixaX[1] - faixaX[0]) * ab;
        return <rect key={i} x={x0} y={y0} width={x1 - x0} height={hh} rx={4} fill={FAIXA} opacity={0.95} />;
      })}
      <rect x={-300} y={yA0} width={1680} height={14} fill={ASFALTO_S} opacity={0.5} />
      {/* calçada da frente */}
      <rect x={-300} y={yA1} width={1680} height={22} fill={CALCADA_S} stroke={L} strokeWidth={4} />
      <rect x={-300} y={yA1 + 22} width={1680} height={600} fill={CALCADA} stroke={L} strokeWidth={4} />
      {Array.from({ length: 9 }, (_, i) => <path key={i} d={`M${-120 + i * 170} ${yA1 + 22} L${-160 + i * 170} ${yA1 + 600}`} stroke={CALCADA_S} strokeWidth={4} opacity={0.6} />)}
    </g>
  );
};
/** carrinho mostarda de lado (virado pra direita); origem = chão no meio */
export const Carro21: React.FC<{ a?: number; aceno?: number }> = ({ a = 0, aceno = 0 }) => (
  <g strokeLinejoin="round">
    <ellipse cx={0} cy={2} rx={220} ry={14} fill={L} opacity={0.16} />
    <path d="M-206 -40 C-210 -92 -184 -112 -142 -114 L-92 -114 C-72 -172 -40 -192 10 -192 L72 -192 C112 -192 134 -162 152 -114 L188 -110 C208 -106 216 -82 214 -40 C214 -22 204 -14 190 -14 L-190 -14 C-202 -14 -206 -26 -206 -40 Z" fill="#e2b33c" stroke={L} strokeWidth={5} />
    <path d="M-72 -116 C-58 -160 -32 -178 0 -178 L20 -178 L20 -116 Z" fill="#cfe9f7" stroke={L} strokeWidth={4} />
    <path d="M34 -116 L34 -178 L70 -178 C98 -178 116 -152 130 -116 Z" fill="#cfe9f7" stroke={L} strokeWidth={4} />
    {/* motorista acenando (carneiro) */}
    <g transform="translate(78 -118)">
      <circle cx={0} cy={-26} r={26} fill="#fff7ea" stroke={L} strokeWidth={3.4} />
      <circle cx={8} cy={-28} r={3.4} fill={L} /><path d="M2 -16 q6 4 12 0" stroke={L} strokeWidth={2.6} fill="none" strokeLinecap="round" />
      <g transform={`rotate(${f1(-20 + 25 * Math.sin(a * 9) * aceno)} 22 -10)`}><ellipse cx={30} cy={-44} rx={10} ry={13} fill="#fff7ea" stroke={L} strokeWidth={3} /></g>
    </g>
    <path d="M20 -110 L20 -20" stroke={L} strokeWidth={3} opacity={0.5} />
    <rect x={-6} y={-92} width={20} height={6} rx={3} fill={L} opacity={0.6} />
    <ellipse cx={204} cy={-78} rx={10} ry={14} fill="#fff3b0" stroke={L} strokeWidth={3.4} />
    <rect x={180} y={-40} width={40} height={16} rx={6} fill="#cfc6b8" stroke={L} strokeWidth={3.4} />
    {[-122, 122].map((x) => (
      <g key={x} transform={`translate(${x} -22)`}>
        <circle r={40} fill="#3a3236" stroke={L} strokeWidth={5} />
        <circle r={17} fill="#d8d0c4" stroke={L} strokeWidth={3.4} />
      </g>
    ))}
    <path d="M-170 -96 q30 -10 60 -8" stroke="#fff3c8" strokeWidth={5} fill="none" opacity={0.6} strokeLinecap="round" />
  </g>
);

// ================================================================== O AMIGO DO "POR UM TRIZ"
export const BandAid21: React.FC<{ rot?: number; s?: number }> = ({ rot = -20, s = 1 }) => (
  <g transform={`rotate(${rot}) scale(${s})`}>
    <rect x={-26} y={-9} width={52} height={18} rx={9} fill="#f6caa0" stroke={L} strokeWidth={3} />
    <rect x={-9} y={-9} width={18} height={18} fill="#efb488" stroke={L} strokeWidth={2} />
    {[-19, -14, 14, 19].map((x) => <circle key={x} cx={x} cy={0} r={1.6} fill={L} opacity={0.5} />)}
  </g>
);
/** capacete aberto de moto (vermelho com faixa), para objFrente da Ovelha2 (coords do corpo, cabeça ≈ (0,−192)) */
export const Capacete21: React.FC = () => (
  <g strokeLinejoin="round">
    <path d="M-76 -196 C-82 -272 -40 -300 2 -300 C44 -300 84 -272 78 -196 C70 -206 60 -212 52 -214 C40 -246 -40 -246 -52 -214 C-60 -212 -70 -206 -76 -196 Z" fill="#d9503a" stroke={L} strokeWidth={4} />
    <path d="M-10 -299 C-14 -270 -14 -246 -12 -236 L12 -236 C14 -246 14 -270 10 -299 Z" fill="#fffaf0" stroke={L} strokeWidth={3} />
    <path d="M-56 -232 C-40 -260 40 -260 56 -232 L50 -222 C30 -242 -30 -242 -50 -222 Z" fill="#6f8fa8" stroke={L} strokeWidth={3.4} opacity={0.95} />
    <path d="M-40 -248 q10 -6 20 -6" stroke="#fff" strokeWidth={3} fill="none" opacity={0.7} strokeLinecap="round" />
    <path d="M-70 -200 C-68 -170 -56 -150 -40 -138 M70 -200 C68 -170 56 -150 40 -138" stroke={L} strokeWidth={3} fill="none" />
    <path d="M-60 -276 q20 -16 46 -18" stroke="#ffb3a0" strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.7} />
  </g>
);
/** jaqueta (objPeito da Ovelha2 em pé) */
export const Jaqueta21: React.FC<{ id: string; sentada?: boolean }> = ({ id, sentada }) => {
  const d = sentada
    ? "M-92 -96 C-70 -124 -40 -132 0 -132 C40 -132 70 -124 92 -96 C100 -70 98 -46 92 -30 C40 -18 -40 -18 -92 -30 C-98 -46 -100 -70 -92 -96 Z"
    : "M-74 -104 C-56 -128 -30 -136 0 -136 C30 -136 56 -128 74 -104 C82 -82 82 -58 76 -40 C30 -30 -30 -30 -76 -40 C-82 -58 -82 -82 -74 -104 Z";
  return (
    <g>
      <clipPath id={`${id}jq`}><path d={d} /></clipPath>
      <path d={d} fill="#4f6d8f" stroke={L} strokeWidth={4} strokeLinejoin="round" />
      <g clipPath={`url(#${id}jq)`}>
        <path d="M0 -140 L0 0" stroke={L} strokeWidth={3} />
        <path d="M0 -140 L0 0" stroke="#d8d0c4" strokeWidth={1.6} strokeDasharray="3 4" />
        <path d="M-100 -50 C-40 -36 40 -36 100 -50 L100 -10 L-100 -10 Z" fill="#2b2030" opacity={0.16} />
        <path d="M-30 -136 L0 -110 L30 -136" stroke={L} strokeWidth={3} fill="#5f7fa2" />
      </g>
      <g transform="translate(46 -66)"><BandAid21 rot={30} s={0.8} /></g>
    </g>
  );
};
/** lambreta de lado (frente pra esquerda); origem = chão no meio. Assento em y ≈ −150. */
export const Scooter21: React.FC<{ vib?: number }> = ({ vib = 0 }) => (
  <g strokeLinejoin="round" transform={`translate(0 ${f1(vib)})`}>
    <ellipse cx={0} cy={2} rx={200} ry={12} fill={L} opacity={0.15} />
    {[-140, 130].map((x) => (
      <g key={x} transform={`translate(${x} -36)`}>
        <circle r={36} fill="#3a3236" stroke={L} strokeWidth={5} />
        <circle r={14} fill="#d8d0c4" stroke={L} strokeWidth={3} />
      </g>
    ))}
    {/* para-lama da frente amassado (com band-aid) */}
    <path d="M-186 -40 C-186 -80 -100 -84 -96 -46 Z" fill="#5bb3a2" stroke={L} strokeWidth={4.4} />
    <g transform="translate(-150 -62)"><BandAid21 rot={-12} s={0.9} /></g>
    {/* escudo da frente + guidão */}
    <path d="M-122 -60 C-156 -120 -150 -210 -118 -262 L-96 -262 C-110 -196 -100 -126 -64 -66 Z" fill="#5bb3a2" stroke={L} strokeWidth={4.4} />
    <path d="M-108 -262 L-124 -318" stroke={L} strokeWidth={10} strokeLinecap="round" />
    <path d="M-150 -320 L-96 -322" stroke={L} strokeWidth={14} strokeLinecap="round" />
    <path d="M-150 -320 L-96 -322" stroke="#3a3236" strokeWidth={7} strokeLinecap="round" />
    <ellipse cx={-130} cy={-304} rx={16} ry={12} fill="#fff3b0" stroke={L} strokeWidth={3.4} />
    <path d="M-98 -322 L-84 -352" stroke={L} strokeWidth={3.4} />
    <circle cx={-82} cy={-358} r={10} fill="#cfe9f7" stroke={L} strokeWidth={3} />
    {/* assoalho + traseira */}
    <path d="M-80 -70 L60 -70 L60 -50 L-80 -50 Z" fill="#d8d0c4" stroke={L} strokeWidth={4} />
    <path d="M40 -56 C34 -128 80 -152 160 -142 C194 -134 204 -96 186 -56 Z" fill="#5bb3a2" stroke={L} strokeWidth={4.4} />
    <path d="M60 -96 C90 -118 140 -122 170 -104" stroke="#fffaf0" strokeWidth={6} fill="none" opacity={0.6} strokeLinecap="round" />
    <path d="M22 -146 C30 -170 170 -172 186 -146 C176 -134 34 -134 22 -146 Z" fill="#6b4a36" stroke={L} strokeWidth={4} />
    <ellipse cx={196} cy={-96} rx={9} ry={12} fill="#e0573f" stroke={L} strokeWidth={3} />
  </g>
);
