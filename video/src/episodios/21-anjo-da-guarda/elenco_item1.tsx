// Ep. 21 — ELENCO do ITEM 1 (Jacó). Estilo Mascote v2 (Pessoa2), tudo DE DIA.
//   Jaco          o MESMO Jacó em 3 idades (0 jovem · 1 meia-idade · 2 velho: barba/cabelo brancos, rugas, costas curvas). Mesma túnica azul + capa + cajado.
//                 extras: `queixo` 0..1 (gag do queixo caído), `arregala` 0..1 (olhos esbugalhados), `curva` (velho: ombros curvos)
//   ESAU, LABAO, LIA, MANASSES, EFRAIM  presets Pessoa2
//   AnjoVida      o anjo adulto (Pessoa2 + ANJO2): `ouro` 0 = CONTORNO TRACEJADO dourado (ninguém vê) → 1 = dourado e nítido
//   RaivaEsau     rosto bravo (dentes, sobrancelha grossa, rubor, veia) por cima do Pessoa2 · Vapor (fumacinha das orelhas)
//   VeuNoiva      véu de noiva (levanta com `k`) · TunicaJose (listrada, rasgada e suja, sem sangue) · Trouxa
//   CamaJaco      cama baixa com cobertor (frente) · TendaDentro21 (interior claro, manhã/tarde) · Deserto21 (dunas que rolam)
//   PegadasCaminho  caminho no deserto em perspectiva com DOIS pares de pegadas (as de Jacó e as douradas do anjo)
//   Moldura       lembrança em papel com fita (a rua e o carrinho do último plano vêm do gancho: elenco_gancho.tsx)
import React from "react";
import { Pessoa2, PELE, ANJO2, CRIANCA2 } from "../../estilo/v2/pessoa2";
import type { Pessoa2Props } from "../../estilo/v2/pessoa2";
import { Fio } from "../../estilo/v2/base";
import { Ceu2, Sol2, Nuvem2, Morro2, Palmeira2, Pedra2, Tufos, Tenda2 } from "../../estilo/v2/cenario2";
import { L, DESERTO, DESERTO_S, OURO_ANJO, LUZ_ANJO } from "./comum";

type Pt = [number, number];
type Pre = Omit<Pessoa2Props, "id">;
const f1 = (n: number) => n.toFixed(1);
const c01 = (x: number) => Math.min(1, Math.max(0, x));
const hs = (i: number, s: number) => { const x = Math.sin(i * 127.1 + s * 311.7) * 43758.5453; return x - Math.floor(x); };
const lerp = (x: number, y: number, k: number) => x + (y - x) * k;
export const mixC = (c1: string, c2: string, k: number) => {
  const p = (c: string) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
  const x = p(c1), y = p(c2), kk = c01(k);
  return "#" + x.map((v, i) => Math.round(v + (y[i] - v) * kk).toString(16).padStart(2, "0")).join("");
};

// ================================================================== ELENCO
const JACO_BASE: Pre = { tunica: "#6f97b5", faixa: "#8a5631", manto: { tipo: "capa", cor: "#a7794f", cor2: "#8d6340" }, cabeloTipo: "curto", pele: PELE.media, larg: 1.02 };
export const JACO_IDADE: Pre[] = [
  { ...JACO_BASE, cabelo: "#4a2f1e", barba: "curta", barbaCor: "#4a2f1e" },
  { ...JACO_BASE, cabelo: "#75604f", barba: "cheia", barbaCor: "#8f7d6c" },
  { ...JACO_BASE, cabelo: "#ece6da", barba: "cheia", barbaCor: "#f4efe6", pele: "#e8b993" },
];
export const ESAU: Pre = { tunica: "#a0703f", faixa: "#6b4329", manto: { tipo: "capa", cor: "#c2884c", cor2: "#9c6a38" }, cabeloTipo: "cacheado", cabelo: "#c9532b", barba: "cheia", barbaCor: "#c9532b", pele: PELE.morena, larg: 1.16 };
export const LABAO: Pre = { tunica: "#c0653f", faixa: "#edbd4f", manto: { tipo: "capa", cor: "#4f8088", cor2: "#3f6a70" }, cabeca: "turbante", cabecaCor: "#efe0b8", barba: "longa", barbaCor: "#6e5c50", pele: PELE.morena, larg: 1.08 };
export const LIA: Pre = { mulher: true, tunica: "#e7a3a0", faixa: "#edbd4f", cabeca: "veu", cabecaCor: "#fbf2de", cabecaCor2: "#d8735f", cabelo: "#3f2718", pele: PELE.media };
export const MANASSES: Pre = { ...CRIANCA2, tunica: "#f0a868", cabelo: "#3f2718" };
export const EFRAIM: Pre = { ...CRIANCA2, tunica: "#8fbf9a", faixa: "#6b4329", cabelo: "#5a3923", cabeloTipo: "cacheado" };

// ------------------------------------------------------------------ Jacó (o mesmo nas 3 idades)
export type JacoProps = Omit<Pessoa2Props, "id"> & { id: string; idade: 0 | 1 | 2; queixo?: number; arregala?: number; curva?: number; rubor?: number };
export const Jaco: React.FC<JacoProps> = ({ id, idade, queixo = 0, arregala = 0, curva = 0, rubor = 0, ...p }) => {
  const pre = JACO_IDADE[idade];
  const vira = p.vira ?? 0, incl = p.incl ?? 0;
  const dx = vira * 10;
  return (
    <g>
      {/* costas curvas (velho): a capa sobe atrás dos ombros */}
      {curva > 0 && (
        <path d={`M-62 -226 C-58 ${f1(-252 - 22 * curva)} 58 ${f1(-252 - 22 * curva)} 62 -226 Z`} fill={JACO_BASE.manto!.cor} stroke={L} strokeWidth={4} strokeLinejoin="round" />
      )}
      <Pessoa2 id={id} {...pre} {...p} />
      <g transform={`rotate(${f1(incl)} 0 -246)`}>
        {/* rugas e sobrancelhas brancas do velho */}
        {idade === 2 && (
          <g transform={`translate(${f1(vira * 3)} 0)`}>
            <Fio d="M-20 -330 q20 -6 40 0 M-14 -320 q14 -4 28 0" sw={2.6} op={0.45} cor={L} />
            {[-1, 1].map((l) => <path key={l} d={`M${f1(l * 30 + dx)} -318 q${-l * 10} -6 ${-l * 20} -1 q${l * 10} 3 ${l * 20} 1 z`} fill="#f4efe6" stroke={L} strokeWidth={2.4} strokeLinejoin="round" />)}
          </g>
        )}
        {rubor > 0 && <g opacity={0.5 * rubor}>{[-1, 1].map((l) => <ellipse key={l} cx={l * 34 + dx} cy={-282} rx={12} ry={7} fill="#e4705a" />)}</g>}
        {/* olhos esbugalhados (gag) */}
        {arregala > 0.01 && (
          <g transform={`translate(${f1(dx)} 0)`}>
            {[-20, 20].map((x) => (
              <g key={x} transform={`translate(${x} -299) scale(${f1(0.6 + 0.4 * arregala)})`}>
                <circle r={15} fill="#fffaf0" stroke={L} strokeWidth={3.4} />
                <circle cx={x > 0 ? -2 : 2} cy={1} r={6.4} fill={L} />
                <circle cx={x > 0 ? -4 : 0} cy={-2} r={2} fill="#fff" />
              </g>
            ))}
          </g>
        )}
        {/* queixo caído (gag): boca escancarada que desce além da barba */}
        {queixo > 0.01 && (
          <g transform={`translate(${f1(dx * 1.4)} 0)`}>
            <path d={`M-16 -272 C-18 ${f1(-262 + 34 * queixo)} -12 ${f1(-256 + 62 * queixo)} 0 ${f1(-254 + 64 * queixo)} C12 ${f1(-256 + 62 * queixo)} 18 ${f1(-262 + 34 * queixo)} 16 -272 C10 -280 -10 -280 -16 -272 Z`}
              fill="#4a1a16" stroke={L} strokeWidth={3.6} strokeLinejoin="round" />
            <path d={`M-9 ${f1(-258 + 58 * queixo)} Q0 ${f1(-268 + 52 * queixo)} 9 ${f1(-258 + 58 * queixo)} Q0 ${f1(-252 + 60 * queixo)} -9 ${f1(-258 + 58 * queixo)} Z`} fill="#e07a6e" />
            <path d="M-12 -271 L12 -271" stroke="#fffaf0" strokeWidth={5} strokeLinecap="round" />
          </g>
        )}
      </g>
    </g>
  );
};

// ------------------------------------------------------------------ o anjo da vida inteira (tracejado → dourado)
/** CSS que transforma qualquer desenho em contorno tracejado (o anjo que ninguém vê). */
export const EstiloFantasma: React.FC = () => (
  <style>{`
    .i1fa * { fill: none !important; stroke: #fff7d8 !important; stroke-width: 5.5px !important; stroke-dasharray: 13 10 !important; stroke-linecap: round !important; filter: none !important; mix-blend-mode: normal !important; }
    .i1fb * { fill: none !important; stroke: #e9a92a !important; stroke-width: 13px !important; stroke-dasharray: none !important; filter: none !important; mix-blend-mode: normal !important; }
  `}</style>
);
export type AnjoVidaProps = { id: string; a: number; ouro?: number; vis?: number; expr?: Pessoa2Props["expr"]; maoE?: Pt; maoD?: Pt; vira?: number; incl?: number; brilho?: number };
export const AnjoVida: React.FC<AnjoVidaProps> = ({ id, a, ouro = 0, vis = 1, expr = "calmo", maoE, maoD, vira = 0, incl = 0, brilho = 1 }) => {
  const fant = (1 - ouro) * vis;
  const piscar = (a * 0.37 + id.length * 0.13) % 1 < 0.04;
  const fig = (suf: string) => <Pessoa2 id={id + suf} {...ANJO2} expr={expr} maoE={maoE} maoD={maoD} vira={vira} incl={incl} piscar={piscar} />;
  const pulso = 0.85 + 0.15 * Math.sin(a * 3.1 + id.length);
  return (
    <g>
      <EstiloFantasma />
      {ouro > 0.01 && (
        <g opacity={ouro * vis}>
          <ellipse cx={0} cy={-230} rx={210} ry={250} fill={LUZ_ANJO} opacity={0.85 * brilho * pulso} filter="url(#bri2)" />
          <ellipse cx={0} cy={-300} rx={110} ry={110} fill="#fff6d6" opacity={0.7 * brilho} filter="url(#bri2)" />
        </g>
      )}
      {fant > 0.01 && (
        <g opacity={fant}>
          <g className="i1fb" opacity={0.55 * pulso} filter="url(#bri2)">{fig("b")}</g>
          <g className="i1fa">{fig("a")}</g>
        </g>
      )}
      {ouro > 0.01 && <g opacity={ouro * vis} filter="url(#t2)">{fig("s")}</g>}
      {ouro > 0.01 && ouro < 0.999 && (
        <circle cx={0} cy={-230} r={f1(120 + 260 * ouro)} fill="none" stroke="#fff3c4" strokeWidth={f1(18 * (1 - ouro))} opacity={0.9 * (1 - ouro) * vis} />
      )}
      {ouro > 0.5 && <Brilhinhos a={a} n={6} r={230} cy={-240} op={(ouro - 0.5) * 2 * vis} seed={id.length} />}
    </g>
  );
};
/** estrelinhas de 4 pontas piscando em volta de (0, cy) */
export const Brilhinhos: React.FC<{ a: number; n?: number; r?: number; cy?: number; op?: number; seed?: number; cor?: string }> = ({ a, n = 6, r = 200, cy = 0, op = 1, seed = 1, cor = "#fff3c4" }) => (
  <g opacity={op}>
    {Array.from({ length: n }, (_, i) => {
      const g = hs(i, seed) * Math.PI * 2, d = r * (0.6 + 0.4 * hs(i, seed + 3));
      const k = 0.5 + 0.5 * Math.sin(a * 5 + i * 1.7);
      const s = 10 + 12 * k;
      return (
        <path key={i} transform={`translate(${f1(Math.cos(g) * d)} ${f1(cy + Math.sin(g) * d * 1.2)}) scale(${f1(s / 10)})`}
          d="M0 -10 Q1.5 -1.5 10 0 Q1.5 1.5 0 10 Q-1.5 1.5 -10 0 Q-1.5 -1.5 0 -10 Z" fill={cor} stroke="#d99a2b" strokeWidth={1.4} opacity={0.4 + 0.6 * k} />
      );
    })}
  </g>
);

// ------------------------------------------------------------------ Esaú bravo
/** rosto bravo por cima do Pessoa2 (mesmas coordenadas locais; passe vira/incl iguais) */
export const RaivaEsau: React.FC<{ vira?: number; incl?: number; k?: number; grita?: number }> = ({ vira = 0, incl = 0, k = 1, grita = 0 }) => {
  const dx = vira * 10;
  return (
    <g transform={`rotate(${f1(incl)} 0 -246)`} opacity={k}>
      <g opacity={0.35}>{[-1, 1].map((l) => <ellipse key={l} cx={l * 33 + dx} cy={-282} rx={15} ry={9} fill="#e0503a" />)}</g>
      {/* sobrancelhas grossas em V */}
      {[-1, 1].map((l) => <path key={l} d={`M${f1(l * 38 + dx)} -322 L${f1(l * 8 + dx)} -308`} stroke={L} strokeWidth={8} strokeLinecap="round" />)}
      {/* dentes trincados / grito */}
      <g transform={`translate(${f1(dx * 1.4)} -262)`}>
        <rect x={-15} y={f1(-7 - 4 * grita)} width={30} height={f1(14 + 10 * grita)} rx={5} fill="#fffaf0" stroke={L} strokeWidth={3} />
        <path d={`M-15 0 L15 0 M-5 ${f1(-7 - 4 * grita)} L-5 ${f1(7 + 6 * grita)} M5 ${f1(-7 - 4 * grita)} L5 ${f1(7 + 6 * grita)}`} stroke={L} strokeWidth={2} />
      </g>
      {/* veia de raiva */}
      <g transform={`translate(${f1(44 + dx)} -344) scale(1.1)`} stroke="#d23c2c" strokeWidth={5} strokeLinecap="round" fill="none">
        <path d="M-12 -4 q6 0 6 -8 M4 -12 q0 6 8 6 M12 4 q-6 0 -6 8 M-4 12 q0 -6 -8 -6" />
      </g>
    </g>
  );
};
/** fumacinha saindo (sobe e some); origem no ponto de saída */
export const Vapor: React.FC<{ a: number; k?: number; lado?: number; seed?: number }> = ({ a, k = 1, lado = 1, seed = 1 }) => (
  <g opacity={k}>
    {[0, 1, 2].map((j) => {
      const t = (a * 1.6 + j / 3 + seed * 0.21) % 1;
      const r = 9 + 22 * t;
      return <circle key={j} cx={f1(lado * (10 + 46 * t) + 8 * Math.sin(t * 8 + j))} cy={f1(-70 * t)} r={f1(r)} fill="#fffaf0" stroke={L} strokeWidth={3} opacity={f1(Math.sin(Math.PI * t))} />;
    })}
  </g>
);
/** trouxa de pano (presa nas costas) */
export const Trouxa: React.FC = () => (
  <g>
    <path d="M-38 -10 C-52 -60 -20 -92 8 -88 C40 -86 56 -52 44 -14 C30 4 -24 6 -38 -10 Z" fill="#d8b98a" stroke={L} strokeWidth={4} strokeLinejoin="round" />
    <path d="M-6 -88 C-2 -98 10 -100 16 -92 L10 -84 Z" fill="#c9a26f" stroke={L} strokeWidth={3.4} strokeLinejoin="round" />
    <Fio d="M-20 -60 q14 8 30 -2 M-24 -34 q18 8 40 -2" sw={2.6} op={0.45} cor={L} />
    {[[-14, -50], [18, -40], [4, -22]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={4} fill="#b8734a" opacity={0.7} />)}
  </g>
);

// ------------------------------------------------------------------ casamento: véu da noiva
/** Véu de noiva no rosto (coordenadas locais da Pessoa2). k 0 = cobrindo o rosto; 1 = levantado (dobrado por cima da cabeça). */
export const VeuNoiva: React.FC<{ k: number; solto?: boolean }> = ({ k, solto }) => {
  const sy = 1 - 1.55 * k;
  return (
    <g transform={solto ? "translate(0 292)" : `translate(0 -372) scale(1 ${f1(sy)}) translate(0 372)`}>
      <path d="M-62 -372 C-80 -330 -84 -268 -80 -214 C-40 -200 40 -200 80 -214 C84 -268 80 -330 62 -372 C30 -390 -30 -390 -62 -372 Z"
        fill="#fffdf6" opacity={0.93} stroke={L} strokeWidth={3.4} strokeLinejoin="round" />
      <path d="M-80 -214 C-40 -200 40 -200 80 -214" fill="none" stroke="#e8c26a" strokeWidth={5} strokeDasharray="2 9" strokeLinecap="round" />
      <Fio d="M-40 -360 C-48 -310 -50 -260 -48 -222 M40 -360 C48 -310 50 -260 48 -222 M0 -380 L0 -206" sw={2.2} op={0.25} cor={L} />
      {[-30, 0, 30].map((x) => <circle key={x} cx={x} cy={-372} r={6} fill="#f6d06a" stroke={L} strokeWidth={2} />)}
    </g>
  );
};

// ------------------------------------------------------------------ a túnica de José (rasgada e suja, SEM sangue)
export const TunicaJose: React.FC<{ larg?: number; amassa?: number }> = ({ larg = 1, amassa = 0 }) => {
  const sx = larg * (1 - 0.45 * amassa);
  const listras = ["#d8564a", "#f0c040", "#5f8fc0", "#6fae5a", "#e88a3a", "#9a6ab0", "#d8564a"];
  const corpo = "M-80 -120 L-36 -132 C-20 -120 20 -120 36 -132 L80 -120 L104 -70 L74 -58 L70 100 L54 112 L40 98 L28 116 L12 100 L-4 118 L-18 98 L-32 114 L-46 98 L-60 110 L-70 96 L-74 -58 L-104 -70 Z";
  return (
    <g transform={`scale(${f1(sx)} 1)`}>
      <clipPath id="i1tjcl"><path d={corpo} /></clipPath>
      <path d={corpo} fill="#f3e2bf" stroke={L} strokeWidth={4} strokeLinejoin="round" />
      <g clipPath="url(#i1tjcl)">
        {listras.map((c, i) => <rect key={i} x={-110} y={-140 + i * 38} width={220} height={20} fill={c} opacity={0.92} />)}
        {/* sujeira (terra), sem vermelho */}
        {[[-40, 40, 26], [30, 70, 20], [50, -40, 16], [-60, -20, 14], [10, 10, 12]].map(([x, y, r], i) => (
          <path key={i} d={`M${x - r} ${y} q${r * 0.4} ${-r} ${r} ${-r * 0.8} q${r * 0.9} ${r * 0.1} ${r} ${r * 0.9} q${-r * 0.3} ${r} ${-r} ${r * 0.8} q${-r} 0 ${-r} ${-r * 0.9} z`} fill="#8a6a48" opacity={0.42} />
        ))}
      </g>
      {/* rasgo */}
      <path d="M18 -118 L6 -70 L22 -40 L4 0 L16 30" fill="none" stroke={L} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" />
      <path d="M18 -118 L6 -70 L22 -40 L4 0 L16 30 L26 30 L14 0 L32 -40 L16 -70 L26 -118 Z" fill="#f6ead2" opacity={0.85} />
      <Fio d="M-60 -50 q10 30 4 70 M52 -50 q-8 30 -2 70" sw={2.4} op={0.35} cor={L} />
    </g>
  );
};

// ------------------------------------------------------------------ cama de Jacó (frente: cobertor + pé de madeira)
export const CamaJaco: React.FC<{ w?: number; parte: "fundo" | "frente" }> = ({ w = 520, parte }) => {
  const h = w / 2;
  if (parte === "fundo") return (
    <g>
      <rect x={-h - 10} y={-250} width={w + 20} height={160} rx={30} fill="#b07a4a" stroke={L} strokeWidth={4} />
      <rect x={-h + 20} y={-232} width={w - 40} height={110} rx={22} fill="#f3e6c8" stroke={L} strokeWidth={3.4} />
      <ellipse cx={-h + 120} cy={-150} rx={90} ry={40} fill="#fffaf0" stroke={L} strokeWidth={3.4} />
    </g>
  );
  return (
    <g>
      {/* cobertor listrado caindo do colo até o chão */}
      <path d={`M${-h} -150 C${-h + 40} -176 ${h - 40} -176 ${h} -150 L${h + 14} -30 C${h * 0.4} -16 ${-h * 0.4} -16 ${-h - 14} -30 Z`} fill="#c8553f" stroke={L} strokeWidth={4} strokeLinejoin="round" />
      <clipPath id="i1camacl"><path d={`M${-h} -150 C${-h + 40} -176 ${h - 40} -176 ${h} -150 L${h + 14} -30 C${h * 0.4} -16 ${-h * 0.4} -16 ${-h - 14} -30 Z`} /></clipPath>
      <g clipPath="url(#i1camacl)">
        {[-120, -86, -52].map((y, i) => <rect key={i} x={-h - 20} y={y} width={w + 40} height={i === 1 ? 8 : 14} fill={i === 1 ? "#f3d27a" : "#e9a54a"} opacity={0.9} />)}
        <path d={`M${-h} -150 C${-h + 40} -176 ${h - 40} -176 ${h} -150 L${h} -132 C${h - 40} -150 ${-h + 40} -150 ${-h} -132 Z`} fill="#fffaf0" opacity={0.16} />
      </g>
      <Fio d={`M${-h * 0.5} -150 C${-h * 0.52} -100 ${-h * 0.56} -60 ${-h * 0.58} -26 M${h * 0.3} -152 C${h * 0.32} -110 ${h * 0.36} -60 ${h * 0.38} -24`} sw={2.6} op={0.4} cor={L} />
      {/* pés da cama */}
      {[-1, 1].map((l) => <rect key={l} x={l * (h - 6) - 16} y={-32} width={32} height={34} rx={6} fill="#8a5631" stroke={L} strokeWidth={3.4} />)}
      {/* franja */}
      <path d={`M${-h - 10} -30 C${-h * 0.4} -16 ${h * 0.4} -16 ${h + 10} -30`} fill="none" stroke="#f3d27a" strokeWidth={6} strokeDasharray="2 12" strokeLinecap="round" />
    </g>
  );
};

// ------------------------------------------------------------------ interior da tenda (claro, de dia)
/** tarde 0 = manhã clara (casamento) · 1 = tarde dourada (bênção). Porta aberta à ESQUERDA (x 40–300) com o deserto lá fora. chao = y do piso. */
export const TendaDentro21: React.FC<{ tarde?: number; chao?: number; festa?: number; id: string }> = ({ tarde = 0, chao = 1300, festa = 0, id }) => {
  const parede = mixC("#f4e6c6", "#f6dcb2", tarde), faixaP = mixC("#e8cf9f", "#ecc08a", tarde);
  const ceuF = mixC("#bfe3f2", "#f6d6a6", tarde);
  return (
    <g>
      <rect x={-300} y={-300} width={1680} height={2520} fill={parede} />
      {/* listras do pano */}
      {Array.from({ length: 12 }, (_, i) => <rect key={i} x={-100 + i * 110} y={-300} width={44} height={chao + 300} fill={faixaP} opacity={0.75} />)}
      {/* teto da tenda: lona em gomos */}
      <path d={`M-300 -300 L1380 -300 L1380 330 C1100 380 820 300 540 360 C260 300 -20 380 -300 330 Z`} fill={mixC("#e2c08a", "#e3b27a", tarde)} stroke={L} strokeWidth={4} />
      <Fio d="M540 360 L540 -300 M240 330 L160 -300 M840 330 L920 -300" sw={3} op={0.35} cor={L} />
      {/* porta aberta (lá fora = deserto de dia) */}
      <clipPath id={`${id}pt`}><path d={`M60 ${chao} L60 640 C80 500 280 500 300 640 L300 ${chao} Z`} /></clipPath>
      <g clipPath={`url(#${id}pt)`}>
        <rect x={0} y={400} width={400} height={chao} fill={ceuF} />
        <path d={`M0 ${chao - 330} C120 ${chao - 360} 220 ${chao - 340} 400 ${chao - 370} L400 ${chao} L0 ${chao} Z`} fill={mixC(DESERTO, "#eab27a", tarde)} />
        <Palmeira2 x={230} y={chao - 300} s={0.6} />
      </g>
      <path d={`M60 ${chao} L60 640 C80 500 280 500 300 640 L300 ${chao}`} fill="none" stroke={L} strokeWidth={5} />
      {/* aba da porta amarrada */}
      <path d={`M300 640 C330 760 370 820 420 840 C380 900 330 1000 310 ${chao}`} fill={faixaP} stroke={L} strokeWidth={4} strokeLinejoin="round" />
      <path d="M392 830 l26 10" stroke="#8a5631" strokeWidth={8} strokeLinecap="round" />
      {/* luz entrando pela porta (raios suaves) */}
      <path d={`M60 640 L300 640 L760 ${chao} L180 ${chao} Z`} fill={mixC("#fff6d6", "#ffd99a", tarde)} opacity={0.35} />
      {/* enfeites de festa (casamento) */}
      {festa > 0 && (
        <g opacity={festa}>
          <path d="M380 470 C520 540 700 540 1000 470" fill="none" stroke={L} strokeWidth={3} />
          {Array.from({ length: 9 }, (_, i) => {
            const t = i / 8, x = lerp(400, 980, t), y = 478 + 62 * Math.sin(Math.PI * t);
            return <path key={i} d={`M${f1(x - 16)} ${f1(y)} L${f1(x + 16)} ${f1(y)} L${f1(x)} ${f1(y + 34)} Z`} fill={["#d8564a", "#f0c040", "#5f8fc0"][i % 3]} stroke={L} strokeWidth={2.6} strokeLinejoin="round" />;
          })}
        </g>
      )}
      {/* chão + tapete */}
      <rect x={-300} y={chao} width={1680} height={900} fill={mixC("#e6c896", "#e7bf8a", tarde)} />
      <path d={`M-300 ${chao} L1380 ${chao}`} stroke={L} strokeWidth={4} />
      <path d={`M160 ${chao + 40} L940 ${chao + 40} L1000 ${chao + 260} L100 ${chao + 260} Z`} fill="#b8503a" stroke={L} strokeWidth={4} strokeLinejoin="round" />
      <path d={`M200 ${chao + 80} L900 ${chao + 80} L940 ${chao + 220} L160 ${chao + 220} Z`} fill="none" stroke="#f0c040" strokeWidth={5} strokeDasharray="14 10" />
      {/* jarros */}
      {[[900, 0.9], [990, 0.7]].map(([x, s], i) => (
        <g key={i} transform={`translate(${x} ${chao}) scale(${s})`}>
          <path d="M-34 0 C-60 -40 -56 -110 -26 -130 L-22 -156 L22 -156 L26 -130 C56 -110 60 -40 34 0 Z" fill={i ? "#c9824e" : "#b8734a"} stroke={L} strokeWidth={4} strokeLinejoin="round" />
          <path d="M-40 -80 C-10 -70 10 -70 40 -80" stroke="#f3d27a" strokeWidth={5} fill="none" opacity={0.8} />
        </g>
      ))}
    </g>
  );
};

// ------------------------------------------------------------------ deserto de dia (dunas que rolam com `rola` px)
const duna = (base: number, amp: number, per: number, off: number, x0 = -300, x1 = 1400, fundo = 2400) => {
  let d = "";
  for (let x = x0; x <= x1; x += 40) {
    const y = base + amp * Math.sin(((x + off) / per) * Math.PI * 2) + amp * 0.45 * Math.sin(((x + off) / (per * 0.43)) * Math.PI * 2 + 1.3);
    d += `${d ? "L" : "M"}${x} ${f1(y)} `;
  }
  return `${d}L${x1} ${fundo} L${x0} ${fundo} Z`;
};
export const Deserto21: React.FC<{ rola?: number; horiz?: number; chao?: number; id: string; sol?: boolean; palmeiras?: boolean; tenda?: number; nuvens?: boolean }> = ({ rola = 0, horiz = 900, chao = 1180, id, sol = true, palmeiras = true, tenda, nuvens = true }) => {
  const wrap = (x: number, per = 1500) => ((((x % per) + per) % per) - 300);
  return (
    <g>
      <Ceu2 tipo="dia" id={`${id}c`} />
      <rect x={-300} y={horiz - 300} width={1680} height={300} fill="#f8eed2" opacity={0.35} />
      {sol && <Sol2 x={830} y={560} r={62} halo={0.9} />}
      {nuvens && <Nuvem2 x={wrap(260 - rola * 0.05)} y={640} s={0.9} />}
      {nuvens && <Nuvem2 x={wrap(900 - rola * 0.05)} y={720} s={0.7} espelha />}
      <Morro2 d={duna(horiz - 40, 22, 900, rola * 0.15)} cor="#f2dcb4" longe />
      {palmeiras && [180, 760, 1260].map((x, i) => <g key={i} opacity={0.8}><Palmeira2 x={wrap(x - rola * 0.3)} y={horiz - 6} s={0.45 + 0.08 * (i % 2)} espelha={i % 2 === 1} /></g>)}
      {tenda !== undefined && <Tenda2 x={wrap(tenda - rola * 0.3)} y={horiz} s={0.75} cor="#ead2a2" cor2="#b8734a" />}
      <Morro2 d={duna(horiz + 40, 30, 1100, rola * 0.4 + 300)} cor={mixC(DESERTO, "#f2d7a4", 0.4)} />
      <Morro2 d={duna(chao - 120, 16, 1500, rola + 700)} cor="#efd3a0" />
      <Tufos pts={[0, 1, 2, 3].map((i) => [wrap(140 + i * 380 - rola), chao - 100 + (i % 2) * 70, 1.2] as [number, number, number])} cor={L} op={0.6} />
      {[0, 1, 2].map((i) => <Pedra2 key={i} x={wrap(400 + i * 520 - rola)} y={chao + 60 + (i % 2) * 120} s={0.9 + 0.3 * (i % 2)} cor="#d9bf92" />)}
    </g>
  );
};
export { DESERTO_S };

// ------------------------------------------------------------------ pegadas no caminho do deserto (perspectiva)
/** centro do caminho em t (0 = perto, embaixo; 1 = horizonte) */
export const caminhoPt = (t: number): Pt => {
  const y = lerp(1345, 722, Math.pow(t, 0.62));
  const x = lerp(610, 430, t) - 170 * Math.sin(t * Math.PI * 1.4) * (1 - 0.8 * t);
  return [x, y];
};
export const larguraCaminho = (t: number) => lerp(300, 22, Math.pow(t, 0.5));
/** Caminho de areia + 2 trilhas de pegadas. `ouro` 0..1 = até onde (de perto pra longe) as pegadas do anjo já acenderam. */
export const PegadasCaminho: React.FC<{ a: number; ouro: number; jaco?: number; n?: number }> = ({ a, ouro, jaco = 1, n = 22 }) => {
  const N = 40;
  const esq: string[] = [], dir: string[] = [];
  for (let i = 0; i <= N; i++) {
    const t = i / N, [x, y] = caminhoPt(t), w = larguraCaminho(t) / 2;
    esq.push(`${f1(x - w)} ${f1(y)}`); dir.push(`${f1(x + w)} ${f1(y)}`);
  }
  const d = `M${esq.join(" L")} L${dir.reverse().join(" L")} Z`;
  const passo = (t: number, lado: number, trilha: number, i: number) => {
    const [x, y] = caminhoPt(t), w = larguraCaminho(t);
    const [x2, y2] = caminhoPt(Math.min(1, t + 0.01));
    const ang = (Math.atan2(y2 - y, x2 - x) * 180) / Math.PI + 90;
    const s = lerp(2.1, 0.16, Math.pow(t, 0.5));
    return { x: x + trilha * w * 0.22 + lado * w * 0.06, y, s, ang, i };
  };
  const pes: { x: number; y: number; s: number; ang: number; i: number; t: number }[] = [];
  for (let i = 0; i < n; i++) { const t = 0.03 + (i / n) * 0.9; pes.push({ ...passo(t, i % 2 ? 1 : -1, -1, i), t }); }
  const pesA: typeof pes = [];
  for (let i = 0; i < n; i++) { const t = 0.045 + (i / n) * 0.9; pesA.push({ ...passo(t, i % 2 ? 1 : -1, 1, i), t }); }
  const sola = "M0 -16 C7 -16 9 -8 8 0 C7 8 5 15 0 16 C-5 15 -7 8 -8 0 C-9 -8 -7 -16 0 -16 Z";
  return (
    <g>
      <path d={d} fill="#f4dfb4" />
      <path d={d} fill="none" stroke={L} strokeWidth={3} opacity={0.35} />
      {/* pegadas de Jacó (sandália, marrom) */}
      <g opacity={jaco}>
        {pes.map((p) => (
          <path key={p.i} d={sola} transform={`translate(${f1(p.x)} ${f1(p.y)}) rotate(${f1(p.ang)}) scale(${f1(p.s * 1.3)} ${f1(p.s * 0.75)})`} fill="#94683e" opacity={0.8} />
        ))}
      </g>
      {/* pegadas do anjo: acendem em dourado de perto pra longe */}
      {pesA.map((p) => {
        const k = c01((ouro * 1.08 - p.t) / 0.08);
        if (k <= 0.001) return <path key={p.i} d={sola} transform={`translate(${f1(p.x)} ${f1(p.y)}) rotate(${f1(p.ang)}) scale(${f1(p.s * 1.3)} ${f1(p.s * 0.75)})`} fill="#d9bd88" opacity={0.5} />;
        const br = 0.85 + 0.15 * Math.sin(a * 6 + p.i);
        return (
          <g key={p.i} transform={`translate(${f1(p.x)} ${f1(p.y)}) rotate(${f1(p.ang)})`}>
            <ellipse rx={f1(30 * p.s * k)} ry={f1(34 * p.s * k)} fill={OURO_ANJO} opacity={0.75 * br} filter="url(#bri2)" />
            <path d={sola} transform={`scale(${f1(p.s * 1.3 * (0.7 + 0.3 * k))} ${f1(p.s * 0.75 * (0.7 + 0.3 * k))})`} fill="#ffd34d" stroke="#c98a1e" strokeWidth={f1(2.4 / Math.max(0.3, p.s))} />
          </g>
        );
      })}
    </g>
  );
};

// ------------------------------------------------------------------ moldura de papel (lembrança)
/** Foto/lembrança em papel com fita. Centro em (0,0), w×h da janela. `children` = conteúdo em coords da janela (0..w, 0..h). */
export const Moldura: React.FC<{ id: string; w: number; h: number; children: React.ReactNode; brilho?: number }> = ({ id, w, h, children, brilho = 0 }) => {
  const b = 18, bb = 40;
  return (
    <g>
      <rect x={-w / 2 - b + 12} y={-h / 2 - b + 16} width={w + 2 * b} height={h + b + bb} rx={6} fill={L} opacity={0.22} />
      {brilho > 0 && <rect x={-w / 2 - b - 20} y={-h / 2 - b - 20} width={w + 2 * b + 40} height={h + b + bb + 40} rx={30} fill={LUZ_ANJO} opacity={0.7 * brilho} filter="url(#bri2)" />}
      <rect x={-w / 2 - b} y={-h / 2 - b} width={w + 2 * b} height={h + b + bb} rx={6} fill="#fbf3e2" stroke={L} strokeWidth={4} />
      <clipPath id={`${id}cl`}><rect x={-w / 2} y={-h / 2} width={w} height={h} /></clipPath>
      <g clipPath={`url(#${id}cl)`}><g transform={`translate(${-w / 2} ${-h / 2})`}>{children}</g></g>
      <rect x={-w / 2} y={-h / 2} width={w} height={h} fill="none" stroke={L} strokeWidth={3} />
      {/* bordas amareladas (memória) */}
      <rect x={-w / 2} y={-h / 2} width={w} height={h} fill="none" stroke="#e9cf98" strokeWidth={22} opacity={0.5} filter="url(#bri2)" clipPath={`url(#${id}cl)`} />
      {/* fitas */}
      {[-1, 1].map((l) => <rect key={l} x={l * (w / 2 - 10) - 40} y={-h / 2 - b - 18} width={80} height={30} fill="#f3e3a8" opacity={0.85} stroke={L} strokeWidth={2} transform={`rotate(${l * 18} ${l * (w / 2 - 10)} ${-h / 2 - b - 3})`} />)}
    </g>
  );
};
