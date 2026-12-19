// Ep. 18 — peças da PARTE 1 (gancho H1–H4), Estilo Mascote v2.
// OT (Ovelha de terno posicionada, pisca sozinha), CeuPorta18 (céu claro + morros do quadro 0), TituloGancho ("IGREJA TE SALVA?"),
// CarimboBate (carimbo que cai e PARA no impacto: serve ao hit-stop), PoeiraCai, Curriculo18 (ficha com 3 vistos; a parte 5 reaproveita no I4d),
// Cartao18 (cartão virado com "?" que vira e mostra o que tiver na frente), MesaFundo18, IgrejaFundo18, BancoIgreja18, CalendarioDom18.
import React from "react";
import { Easing } from "remotion";
import { COR, FONTE } from "../../estilo/tintaPapel";
import { SS } from "../../estilo/dinamica";
import { Ceu2, Morro2, Nuvem2, Sol2, Tufos, Flores2 } from "../../estilo/v2/cenario2";
import { Fio } from "../../estilo/v2/base";
import { Ovelha2 } from "../../estilo/v2/ovelha2";
import { Em, ir, pisca } from "../04-como-vai-ser-o-ceu/kit";
import { pk } from "../07-juizo-final/fx";
import { OvelhaTerno, OvelhaTernoProps } from "./terno";

const L = "#3b2416";
const T_ = COR.tinta;
type Pt = [number, number];
const lim = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));
const c01 = (x: number) => lim(x, 0, 1);

// ------------------------------------------------------------------ personagem
/** Ovelha de terno posicionada (pés em x,y). `olho` em px como no Ov do ep. 14 (vira o rosto junto); `fecha` força a piscada. */
export const OT: React.FC<Omit<OvelhaTernoProps, "olhar" | "piscar"> & { x: number; y: number; s?: number; ss?: Pt; rot?: number; a: number; k?: number; olho?: Pt; fecha?: boolean }> = ({
  x, y, s = 1, ss = [1, 1], rot = 0, a, k = 3, olho = [0, 0], vira, fecha, ...p
}) => (
  <Em x={x} y={y} s={s} rot={rot}>
    <SS s={ss}>
      <OvelhaTerno piscar={fecha ?? pisca(a, k)} olhar={[lim(olho[0] * 0.16, -3.5, 3.5), lim(olho[1] * 0.16, -3.5, 3.5)]} vira={vira ?? lim(olho[0] / 26, -1, 1) * 0.7} {...p} />
    </SS>
  </Em>
);

// ------------------------------------------------------------------ cenário
/** céu claro do gancho (mesmo da capa): degradê de dia, sol, nuvens, dois morros. `frio` 0..1 esfria/escurece (depois da porta fechar). */
export const CeuPorta18: React.FC<{ id: string; a: number; frio?: number }> = ({ id, a, frio = 0 }) => (
  <g>
    <Ceu2 tipo="dia" id={`${id}c`} />
    <Sol2 x={1640} y={170} r={62} halo={1 - 0.6 * frio} />
    <Nuvem2 x={300 + a * 6} y={250} s={1.25} />
    <Nuvem2 x={880 + a * 4} y={120} s={0.85} espelha />
    <Nuvem2 x={1880 - a * 3} y={380} s={0.7} op={0.85} />
    <Morro2 id={`${id}m1`} longe d="M-200 800 C300 700 760 760 1180 720 C1500 690 1800 730 2120 700 L2120 1300 L-200 1300 Z" cor="#cfe0b8" />
    <Morro2 id={`${id}m2`} d="M-200 935 C400 905 900 925 1400 905 C1700 895 1900 910 2120 900 L2120 1300 L-200 1300 Z" cor="#b9d08f">
      <path d="M-200 1000 C400 980 1000 995 2120 975" stroke="#9fbb76" strokeWidth={26} fill="none" opacity={0.6} />
    </Morro2>
    <Tufos pts={[[120, 960, 1.4], [420, 990, 1.2], [1720, 965, 1.3], [1860, 1000, 1.1]]} />
    <Flores2 pts={[[220, 990, 1.1], [1640, 1000, 1]]} />
    {frio > 0 && <rect x={-200} y={-200} width={2320} height={1480} fill="#6c7896" opacity={0.32 * frio} style={{ mixBlendMode: "multiply" }} />}
  </g>
);

/** parede + mesa de madeira (H3/H4: os 4 cartões). Topo do tampo em y = 790. */
export const MesaFundo18: React.FC = () => (
  <g>
    <rect x={-200} y={-200} width={2320} height={1100} fill="#c9d8cf" />
    {Array.from({ length: 16 }, (_, i) => <path key={i} d={`M${-100 + i * 140} -100 L${-100 + i * 140} 790`} stroke="#b7c9be" strokeWidth={12} opacity={0.7} />)}
    <ellipse cx={960} cy={420} rx={760} ry={330} fill="#eef3e8" opacity={0.55} filter="url(#nev2)" />
    <path d="M-200 770 L2120 770 L2120 812 L-200 812 Z" fill="#d6a46c" stroke={L} strokeWidth={4} />
    <path d="M-200 812 L2120 812 L2120 1300 L-200 1300 Z" fill="#b27a49" stroke={L} strokeWidth={4} />
    {[300, 760, 1240, 1700].map((x) => <path key={x} d={`M${x} 816 L${x - 30} 1300`} stroke={L} strokeWidth={3} opacity={0.35} />)}
    <Fio d="M-100 790 L2020 788" sw={4} op={0.35} cor="#fff3d0" />
    <path d="M-200 870 C400 880 1200 860 2120 872" stroke="#9c6a3e" strokeWidth={8} fill="none" opacity={0.5} />
  </g>
);

/** interior de igreja (parede quente, 2 vitrais em arco, lambri de madeira, piso). `luz` = fachos dos vitrais. */
export const IgrejaFundo18: React.FC<{ luz?: number }> = ({ luz = 1 }) => {
  const vitral = (x: number) => {
    const w = 230, h = 430, top = 120, r = w / 2;
    const d = `M${x - r} ${top + h} L${x - r} ${top + r} A${r} ${r} 0 0 1 ${x + r} ${top + r} L${x + r} ${top + h} Z`;
    const cores = ["#a9c6df", "#e9c46a", "#dc8f72", "#b3cb94", "#c7b4dc"];
    return (
      <g key={x}>
        <path d={`M${x - r - 26} ${top + h + 20} L${x - r - 26} ${top + r} A${r + 26} ${r + 26} 0 0 1 ${x + r + 26} ${top + r} L${x + r + 26} ${top + h + 20} Z`} fill="#e2cda4" stroke={L} strokeWidth={4} />
        <path d={d} fill="#a9c6df" stroke={L} strokeWidth={4} />
        {Array.from({ length: 4 }, (_, i) => Array.from({ length: 3 }, (_, j) => (
          <rect key={`${i}${j}`} x={x - r + j * (w / 3)} y={top + r - 30 + i * ((h - r + 30) / 4)} width={w / 3} height={(h - r + 30) / 4} fill={cores[(i * 2 + j) % 5]} stroke={L} strokeWidth={3} opacity={0.9} />
        )))}
        <path d={`M${x - r} ${top + r} A${r} ${r} 0 0 1 ${x + r} ${top + r} Z`} fill="#e9c46a" stroke={L} strokeWidth={3} />
        <path d={`M${x} ${top + 18} L${x} ${top + r} M${x - r * 0.7} ${top + r * 0.4} L${x} ${top + r} L${x + r * 0.7} ${top + r * 0.4}`} stroke={L} strokeWidth={3} />
        <circle cx={x} cy={top + r * 0.62} r={22} fill="#dc8f72" stroke={L} strokeWidth={3} />
        <path d={`M${x - 36} ${top + h + 30} L${x - 330} 1100 L${x + 330} 1100 L${x + 36} ${top + h + 30} Z`} fill="#fff6d6" opacity={0.22 * luz} filter="url(#bri2)" />
      </g>
    );
  };
  return (
    <g>
      <rect x={-200} y={-200} width={2320} height={1100} fill="#f1dfbd" />
      <path d="M-200 60 L2120 60" stroke="#d7bf93" strokeWidth={18} />
      {vitral(480)}
      {vitral(1440)}
      {/* cruz de madeira no meio */}
      <g transform="translate(960 150)">
        <path d="M-16 0 L16 0 L16 70 L64 70 L64 100 L16 100 L16 250 L-16 250 L-16 100 L-64 100 L-64 70 L-16 70 Z" fill="#a8703f" stroke={L} strokeWidth={5} strokeLinejoin="round" />
        <Fio d="M-6 10 L-6 240" sw={3} op={0.4} cor="#f0c897" />
      </g>
      {/* lambri */}
      <path d="M-200 640 L2120 640 L2120 830 L-200 830 Z" fill="#b98a5c" stroke={L} strokeWidth={4} />
      {Array.from({ length: 14 }, (_, i) => <rect key={i} x={-150 + i * 160} y={664} width={130} height={142} rx={8} fill="none" stroke={L} strokeWidth={3} opacity={0.4} />)}
      <path d="M-200 830 L2120 830 L2120 1300 L-200 1300 Z" fill="#d9b98c" stroke={L} strokeWidth={4} />
      <path d="M-200 900 C500 910 1300 890 2120 905" stroke="#c49d6d" strokeWidth={10} fill="none" opacity={0.6} />
    </g>
  );
};

/** banco de igreja visto de frente: encosto (atrás) e assento. Origem = topo do assento, no meio. w = largura. */
export const BancoEncosto18: React.FC<{ w?: number }> = ({ w = 1500 }) => (
  <g strokeLinejoin="round">
    <path d={`M${-w / 2} -300 L${w / 2} -300 L${w / 2} -10 L${-w / 2} -10 Z`} fill="#9b6537" stroke={L} strokeWidth={5} />
    <path d={`M${-w / 2 - 14} -318 L${w / 2 + 14} -318 L${w / 2 + 14} -294 L${-w / 2 - 14} -294 Z`} fill="#b47a45" stroke={L} strokeWidth={5} />
    {[-0.3, 0, 0.3].map((f) => <Fio key={f} d={`M${-w / 2 + 20} ${-220 + f * 200} L${w / 2 - 20} ${-222 + f * 200}`} sw={3} op={0.3} cor={L} />)}
  </g>
);
export const BancoAssento18: React.FC<{ w?: number }> = ({ w = 1500 }) => (
  <g strokeLinejoin="round">
    <path d={`M${-w / 2 - 20} -6 L${w / 2 + 20} -6 L${w / 2 + 20} 40 L${-w / 2 - 20} 40 Z`} fill="#b47a45" stroke={L} strokeWidth={5} />
    {[-w / 2 + 40, w / 2 - 70].map((x) => <path key={x} d={`M${x} 40 L${x + 30} 40 L${x + 30} 160 L${x} 160 Z`} fill="#8a5630" stroke={L} strokeWidth={4} />)}
    <Fio d={`M${-w / 2} 8 L${w / 2} 6`} sw={4} op={0.35} cor="#f3c792" />
  </g>
);

/** calendário pequeno "DOMINGO" (centro na origem, 220 × 250) */
export const CalendarioDom18: React.FC<{ dia?: string }> = ({ dia = "13" }) => (
  <g strokeLinejoin="round">
    <path d="M-104 -110 L108 -114 L112 130 L-108 134 Z" fill={T_} opacity={0.22} transform="translate(10 12)" />
    <path d="M-104 -110 L108 -114 L112 130 L-108 134 Z" fill="#fbf5e6" stroke={L} strokeWidth={5} />
    <path d="M-104 -110 L108 -114 L109 -46 L-106 -42 Z" fill="#c8392b" stroke={L} strokeWidth={5} />
    {[-60, 60].map((x) => <rect key={x} x={x - 7} y={-132} width={14} height={40} rx={7} fill="#8a8a8a" stroke={L} strokeWidth={3.5} />)}
    <text x={2} y={-62} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={44} fill="#fffaf0" letterSpacing={2}>DOMINGO</text>
    <text x={2} y={88} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={130} fill={L}>{dia}</text>
  </g>
);

// ------------------------------------------------------------------ texto / golpes
/** título do quadro 0 (= capa = 1ª fala), caixa de papel; centro na origem. `p` = pulso (batida na porta) */
export const TituloGancho: React.FC<{ fs?: number; p?: number }> = ({ fs = 118, p = 0 }) => {
  const w = 16 * fs * 0.5 + 90, h = fs * 1.38;
  const caixa = `M${-w / 2} ${-h / 2} L${w / 2} ${-h / 2 - 10} L${w / 2 + 12} ${h / 2} L${-w / 2 - 8} ${h / 2 + 8} Z`;
  return (
    <g filter="url(#tinta)" transform={`rotate(-2) scale(${1 + 0.03 * p})`}>
      <path d={caixa} transform="translate(14 16)" fill={T_} opacity={0.3} />
      <path d={caixa} fill={COR.papelClaro} stroke={T_} strokeWidth={8} strokeLinejoin="round" />
      <text x={0} y={fs * 0.36} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={fs} letterSpacing={2}>
        <tspan fill={T_}>IGREJA TE </tspan><tspan fill={COR.verm}>SALVA?</tspan>
      </text>
    </g>
  );
};

/** Carimbo grande que CAI (3–4 quadros de queda) e para exatamente em `t` (o golpe): no hit-stop ele fica cravado.
 *  Depois do golpe, um quique curto e respingos de tinta. Centro em (x,y). */
export const CarimboBate: React.FC<{ texto: string; a: number; t: number; x: number; y: number; rot?: number; s?: number; cor?: string; queda?: number }> = ({
  texto, a, t, x, y, rot = -8, s = 1, cor = COR.verm, queda = 0.12,
}) => {
  if (a < t - queda) return null;
  const k = a < t ? Easing.in(Easing.quad)(c01((a - (t - queda)) / queda)) : 1;
  const d = a - t - 5 / 30;
  const quique = d > 0 ? 0.05 * Math.exp(-6 * d) * Math.sin(d * 26) : 0;
  const sc = s * (a < t ? 2.4 - 1.4 * k : 1 + quique);
  const w = 140 + texto.length * 110;
  return (
    <g filter="url(#tinta)" transform={`translate(${x} ${y}) rotate(${rot}) scale(${sc})`} opacity={a < t ? 0.35 + 0.65 * k : 1}>
      <path d={`M${-w / 2} -110 L${w / 2} -118 L${w / 2 + 8} 110 L${-w / 2 - 8} 118 Z`} fill="none" stroke={cor} strokeWidth={14} />
      <path d={`M${-w / 2 + 24} -88 L${w / 2 - 24} -94 L${w / 2 - 16} 88 L${-w / 2 + 16} 94 Z`} fill="none" stroke={cor} strokeWidth={5} />
      <text x={0} y={62} fontFamily={FONTE.titulo} fontSize={180} fill={cor} textAnchor="middle" letterSpacing={8}>{texto}</text>
      {a >= t && [[-w / 2 - 40, -90, 12], [w / 2 + 34, -60, 9], [w / 2 + 50, 70, 14], [-w / 2 - 30, 96, 8], [-w / 4, 150, 7], [w / 3, -150, 10]].map(([px, py, r], i) => (
        <circle key={i} cx={px} cy={py} r={r} fill={cor} opacity={0.85} />
      ))}
    </g>
  );
};

/** poeira caindo de cima (batente) a cada batida */
export const PoeiraCai: React.FC<{ a: number; ts: number[]; x0: number; x1: number; y: number; n?: number; dur?: number }> = ({ a, ts, x0, x1, y, n = 8, dur = 0.9 }) => (
  <g fill="#e6dcc4" stroke={T_} strokeWidth={2}>
    {ts.filter((b) => a >= b && a < b + dur).map((b) => Array.from({ length: n }, (_, i) => {
      const t = a - b, x = x0 + ((i * 97 + Math.round(b * 300)) % Math.max(1, x1 - x0)), yy = y + 30 * t + 900 * t * t * (0.6 + (i % 3) * 0.2);
      return <circle key={`${b}${i}`} cx={x + Math.sin(t * 9 + i) * 6} cy={yy} r={4 + (i % 3) * 2.5} opacity={1 - t / dur} />;
    }))}
  </g>
);

// ------------------------------------------------------------------ objetos
const ITENS_CV = ["CULTO TODO DOMINGO", "DÍZIMO", "LOUVOR"];
/** visto verde (no traço v2) */
const Visto2: React.FC = () => (
  <g fill="none" strokeLinecap="round" strokeLinejoin="round">
    <path d="M-30 0 L-8 24 L36 -30" stroke={L} strokeWidth={22} />
    <path d="M-30 0 L-8 24 L36 -30" stroke="#6f9a52" strokeWidth={13} />
  </g>
);

/**
 * Ficha/currículo de papel gigante "MEU CURRÍCULO" com 3 linhas (CULTO TODO DOMINGO, DÍZIMO, LOUVOR) — centro na origem, 640 × 780.
 * `vistos[i]` 0..1 = progresso do visto de cada linha (pipoca) · `amassa` 0..1 amassa a folha até virar uma bola de papel
 * · `carimbo` = o que for desenhado por cima da folha (ex.: carimbo ESQUECE), amassa junto. Reaproveitado na parte 5 (I4d).
 */
export const Curriculo18: React.FC<{ vistos?: number[]; amassa?: number; carimbo?: React.ReactNode; itens?: string[] }> = ({ vistos = [1, 1, 1], amassa = 0, carimbo, itens = ITENS_CV }) => {
  const k = c01(amassa);
  const folha = k < 0.7;
  const bola = k > 0.45;
  const kf = c01(k / 0.7);
  const W = 640, Hh = 780;
  const ruga = (i: number) => Math.sin(i * 12.9898) * 43758.5453 % 1;
  const pts = Array.from({ length: 16 }, (_, i) => {
    const g = (i / 16) * Math.PI * 2, rr = 150 * (0.82 + 0.3 * Math.abs(ruga(i + 3)));
    return `${(Math.cos(g) * rr).toFixed(1)},${(Math.sin(g) * rr).toFixed(1)}`;
  }).join(" ");
  return (
    <g strokeLinejoin="round">
      {folha && (
        <g transform={`scale(${1 - 0.72 * kf} ${1 - 0.66 * kf}) rotate(${kf * 24}) skewX(${kf * 14})`} opacity={k > 0.55 ? 1 - (k - 0.55) / 0.15 : 1}>
          <path d={`M${-W / 2} ${-Hh / 2} L${W / 2} ${-Hh / 2 - 8} L${W / 2 + 8} ${Hh / 2} L${-W / 2 - 6} ${Hh / 2 + 6} Z`} fill={T_} opacity={0.22} transform="translate(16 18)" />
          <path d={`M${-W / 2} ${-Hh / 2} L${W / 2} ${-Hh / 2 - 8} L${W / 2 + 8} ${Hh / 2} L${-W / 2 - 6} ${Hh / 2 + 6} Z`} fill="#fbf6e8" stroke={L} strokeWidth={6} />
          {/* dobra no canto */}
          <path d={`M${W / 2 - 70} ${-Hh / 2 - 7} L${W / 2} ${-Hh / 2 - 8} L${W / 2 + 1} ${-Hh / 2 + 62} Z`} fill="#e9dcbf" stroke={L} strokeWidth={4} />
          <text x={0} y={-Hh / 2 + 100} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={70} fill={L} letterSpacing={2}>MEU CURRÍCULO</text>
          <path d={`M${-W / 2 + 60} ${-Hh / 2 + 128} L${W / 2 - 60} ${-Hh / 2 + 124}`} stroke="#c8392b" strokeWidth={6} strokeLinecap="round" />
          {/* foto 3x4 + nome */}
          <g transform={`translate(${-W / 2 + 120} ${-Hh / 2 + 230})`}>
            <rect x={-62} y={-72} width={124} height={144} rx={6} fill="#dfe9f0" stroke={L} strokeWidth={4} />
            <g transform="translate(0 92) scale(0.42)"><Ovelha2 id="cvft" expr="feliz" /></g>
            <rect x={-62} y={-72} width={124} height={144} rx={6} fill="none" stroke={L} strokeWidth={4} />
          </g>
          <text x={-W / 2 + 214} y={-Hh / 2 + 210} fontFamily={FONTE.titulo} fontSize={46} fill={L}>NOME: <tspan fill="#c8392b">VOCÊ</tspan></text>
          <path d={`M${-W / 2 + 214} ${-Hh / 2 + 246} L${W / 2 - 50} ${-Hh / 2 + 244} M${-W / 2 + 214} ${-Hh / 2 + 282} L${W / 2 - 110} ${-Hh / 2 + 280}`} stroke={L} strokeWidth={3} opacity={0.35} />
          {itens.map((t, i) => {
            const y = -40 + i * 122, v = vistos[i] ?? 0;
            const kv = v <= 0 ? 0 : pk(v * 0.35, 0, 0.35);
            return (
              <g key={i}>
                <rect x={-W / 2 + 46} y={y - 34} width={64} height={64} rx={8} fill="#fffdf6" stroke={L} strokeWidth={5} />
                <text x={-W / 2 + 132} y={y + 16} fontFamily={FONTE.titulo} fontSize={t.length > 12 ? 44 : 52} fill={L} opacity={0.35 + 0.65 * c01(v * 3)}>{t}</text>
                {kv > 0.01 && <g transform={`translate(${-W / 2 + 84} ${y - 6}) scale(${kv * 1.25})`}><Visto2 /></g>}
              </g>
            );
          })}
          <path d={`M${W / 2 - 250} ${Hh / 2 - 70} L${W / 2 - 50} ${Hh / 2 - 74}`} stroke={L} strokeWidth={3} opacity={0.5} />
          <path d={`M${W / 2 - 236} ${Hh / 2 - 82} q30 -40 50 -6 q18 26 40 -10 q20 -26 40 6`} stroke="#2f3f63" strokeWidth={4} fill="none" strokeLinecap="round" />
          {carimbo}
          {/* rugas aparecendo enquanto amassa */}
          {k > 0.05 && (
            <g stroke={L} strokeWidth={4} opacity={c01(k * 3)} fill="none" strokeLinecap="round">
              <path d="M-280 -300 L-60 -120 L-200 80 L40 260 L-120 360" />
              <path d="M300 -320 L120 -60 L280 140 L60 340" />
              <path d="M-300 120 L-40 40 L260 -120" />
            </g>
          )}
        </g>
      )}
      {bola && (
        <g transform={`scale(${0.5 + 0.5 * c01((k - 0.45) / 0.3)})`} opacity={c01((k - 0.45) / 0.15)}>
          <polygon points={pts} fill={T_} opacity={0.2} transform="translate(10 12)" />
          <polygon points={pts} fill="#f6efdc" stroke={L} strokeWidth={6} />
          <g stroke={L} strokeWidth={4} fill="none" strokeLinecap="round" opacity={0.6}>
            <path d="M-100 -60 L-20 -10 L-70 70 M20 -110 L40 0 L110 40 M-30 30 L60 90" />
          </g>
          <path d="M-60 -30 L-20 -40" stroke="#c8392b" strokeWidth={7} strokeLinecap="round" opacity={0.8} />
          <path d="M30 40 l20 18 l34 -40" stroke="#6f9a52" strokeWidth={8} fill="none" strokeLinecap="round" opacity={0.8} />
        </g>
      )}
    </g>
  );
};

/** cartão de papel em pé (centro na origem, 280 × 390). Costas: papel pardo com "?" vermelho e o número no canto.
 *  `vira` 0..1 gira (escala x) e mostra a `frente` depois do meio. `apaga` 0..1 lava o cartão (foco em outro). */
export const Cartao18: React.FC<{ n: number; vira?: number; frente?: React.ReactNode; apaga?: number; pulso?: number; aro?: number }> = ({ n, vira = 0, frente, apaga = 0, pulso = 0, aro = 0 }) => {
  const w = 280, h = 390;
  const ex = Math.cos(Math.PI * c01(vira));
  const costas = vira < 0.5;
  const borda = `M${-w / 2} ${-h / 2 + 4} L${w / 2 - 2} ${-h / 2} L${w / 2 + 3} ${h / 2 - 2} L${-w / 2 + 2} ${h / 2 + 3} Z`;
  return (
    <g strokeLinejoin="round">
      <ellipse cx={8} cy={h / 2 + 8} rx={w * 0.55} ry={14} fill={L} opacity={0.16} />
      {aro > 0 && <path d={borda} transform="scale(1.12)" fill="none" stroke={COR.verm} strokeWidth={10} opacity={aro} />}
      <g transform={`scale(${Math.max(0.03, Math.abs(ex))} 1)`}>
        <path d={borda} fill={costas ? "#dcc196" : "#fbf6e8"} stroke={L} strokeWidth={6} />
        {costas ? (
          <g>
            <path d={`M${-w / 2 + 20} ${-h / 2 + 22} L${w / 2 - 20} ${-h / 2 + 20} L${w / 2 - 18} ${h / 2 - 20} L${-w / 2 + 20} ${h / 2 - 18} Z`} fill="none" stroke={L} strokeWidth={3} strokeDasharray="12 10" opacity={0.45} />
            <g transform={`translate(0 6) scale(${1.5 * (1 + 0.14 * pulso)})`}>
              <text x={0} y={40} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={140} fill={COR.verm} stroke={L} strokeWidth={4} paintOrder="stroke">?</text>
            </g>
            <circle cx={-w / 2 + 44} cy={-h / 2 + 44} r={26} fill="#fbf6e8" stroke={L} strokeWidth={4} />
            <text x={-w / 2 + 44} y={-h / 2 + 60} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={44} fill={L}>{n}</text>
          </g>
        ) : (
          <g>{frente}</g>
        )}
        {apaga > 0 && <path d={borda} fill="#efe1c3" opacity={0.6 * apaga} />}
      </g>
    </g>
  );
};

/** "pulo" curto de um objeto (0 → altura → 0) começando em t */
export const pula = (a: number, t: number, h = 40, dur = 0.32) => (a < t || a > t + dur ? 0 : h * Math.sin((Math.PI * (a - t)) / dur));
/** queda de cima com aceleração até pousar em t1 (y0 → y1) */
export const cai = (a: number, t0: number, t1: number, y0: number, y1: number) => ir(a, t0, t1, y0, y1, Easing.in(Easing.quad));
