// Curto 05 — elenco_terceiro: o TERCEIRO (celular-personagem), as RAPOSINHAS, JÓ e os objetos pequenos do vídeo.
// Traço do mascote v2: linha #3b2416 espessura 4 (3 no detalhe), cor chapada, cantos redondos, pouca sombra.
// Todo grupo vivo vai dentro de <g filter="url(#t2)"> (precisa de <TintaDefs/> + <Defs2/> no svg).
// Luz (LuzDeus, "?" dourado, brilho da tela) usa contorno dourado escuro em vez do marrom: é luz, não objeto.
// Folha de verificação: dev/folhaTerceiro.tsx.
import React from "react";
import { Fio, curvaMembro } from "../../estilo/v2/base";
import type { Pt } from "../../estilo/v2/base";
import { Pessoa2, PELE } from "../../estilo/v2/pessoa2";
import type { Pessoa2Props } from "../../estilo/v2/pessoa2";
import { FONTE } from "../../estilo/tintaPapel";
import { rng } from "../../estilo/pecas";

const L = "#3b2416";
const SW = 4;
const f1 = (n: number) => n.toFixed(1);
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const mix = (c1: string, c2: string, t: number) => {
  const p = (c: string) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
  const a = p(c1), b = p(c2);
  return "#" + a.map((v, i) => Math.round(lerp(v, b[i], cl(t))).toString(16).padStart(2, "0")).join("");
};

/** cores do Terceiro (celular) */
export const CEL = {
  corpo: "#2f3138", borda: "#1f2026", brilhoBorda: "#4d515d", tela1: "#7fd3ff", tela2: "#4aa8e8", apagada1: "#454a56", apagada2: "#2b2e36",
  membro: "#f4efe6", tenis: "#3a3d46", sola: "#f4efe6", boca: "#7a3327", lingua: "#ee8f9a", rosa: "#ff9fb5", lagrima: "#cdeeff", tracoApagado: "#9aa3b5",
} as const;
/** cores das raposinhas */
export const RAP = { laranja: "#ea8a3f", laranja2: "#cf6f2b", creme: "#fff1dc", meia: "#5e3826", interior: "#6a3d29", selo: "#e0453a", rosa: "#f2a18f" } as const;
/** dourado da presença de Deus / cordão */
export const DOUR = { c: "#f2c14e", claro: "#fbe3a0", luz: "#fff3c4", escuro: "#b9852a" } as const;
/** fios do cordão de três dobras */
export const FIOS = { ele: "#fff1dc", ela: "#f08a6b", deus: "#f2c14e" } as const;

// ------------------------------------------------------------------ pecinhas comuns
/** brilho de 4 pontas (centro na origem) */
export const Cintila: React.FC<{ r?: number; cor?: string; op?: number }> = ({ r = 14, cor = "#fffbe6", op = 1 }) => (
  <path d={`M0 ${-r} Q${r * 0.16} ${-r * 0.16} ${r} 0 Q${r * 0.16} ${r * 0.16} 0 ${r} Q${-r * 0.16} ${r * 0.16} ${-r} 0 Q${-r * 0.16} ${-r * 0.16} 0 ${-r} Z`} fill={cor} opacity={op} />
);

/** gradientes de luz (ids fixos: conteúdo constante, pode repetir) */
const GradLuz: React.FC = () => (
  <defs>
    <radialGradient id="t3ouro">
      <stop offset="0" stopColor="#fffbe8" stopOpacity={1} />
      <stop offset="0.35" stopColor="#fbe3a0" stopOpacity={0.75} />
      <stop offset="0.7" stopColor="#f2c14e" stopOpacity={0.25} />
      <stop offset="1" stopColor="#f2c14e" stopOpacity={0} />
    </radialGradient>
    <radialGradient id="t3azul">
      <stop offset="0" stopColor="#e6f7ff" stopOpacity={0.95} />
      <stop offset="0.3" stopColor="#9fe0ff" stopOpacity={0.6} />
      <stop offset="0.65" stopColor="#7fd3ff" stopOpacity={0.2} />
      <stop offset="1" stopColor="#7fd3ff" stopOpacity={0} />
    </radialGradient>
  </defs>
);

/** selo vermelho de notificação (centro na origem) */
export const SeloNotif: React.FC<{ txt?: string; r?: number }> = ({ txt = "1", r = 16 }) => (
  <g>
    <circle r={r} fill={RAP.selo} stroke={L} strokeWidth={3} />
    <path d={`M${-r * 0.55} ${-r * 0.35} q${r * 0.3} ${-r * 0.35} ${r * 0.7} ${-r * 0.3}`} stroke="#fff" strokeWidth={2.2} fill="none" opacity={0.5} strokeLinecap="round" />
    <text y={r * 0.36} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={txt.length > 1 ? r * 1.02 : r * 1.25} fill="#fff">{txt}</text>
  </g>
);

/** gota (suor/lágrima), ponta pra cima, centro do bojo na origem */
const Gota: React.FC<{ s?: number; cor?: string }> = ({ s = 1, cor = CEL.lagrima }) => (
  <path transform={`scale(${s})`} d="M0 -13 C5 -6 9 -1 9 4 C9 9 5 12 0 12 C-5 12 -9 9 -9 4 C-9 -1 -5 -6 0 -13 Z" fill={cor} stroke={L} strokeWidth={2.6} strokeLinejoin="round" />
);

/** Zzz subindo (origem = de onde sai). `a` = tempo (s). */
export const Zzz: React.FC<{ a: number; cor?: string; s?: number }> = ({ a, cor = "#cfe6ff", s = 1 }) => (
  <g fontFamily={FONTE.titulo} fill={cor} stroke={L} strokeWidth={5} paintOrder="stroke" strokeLinejoin="round" transform={`scale(${s})`}>
    {[0, 1, 2].map((i) => {
      const ph = (a * 0.45 + i / 3) % 1;
      const x = ph * 70 + Math.sin(ph * 6) * 6, y = -ph * 150;
      return <text key={i} x={x} y={y} fontSize={30 + ph * 40} opacity={Math.min(1, ph * 6) * (1 - ph * ph)} transform={`rotate(${-12 + ph * 18} ${x} ${y})`}>Z</text>;
    })}
  </g>
);

// ================================================================== O TERCEIRO
export type ExprTer = "maroto" | "sonso" | "bravo" | "abandonado" | "dormindo" | "susto" | "feliz" | "esforco";
export type TerceiroProps = {
  id: string; expr?: ExprTer; maoE?: Pt; maoD?: Pt; pernas?: "pe" | "sentado" | "deitado"; touca?: boolean; brilho?: number; estica?: number;
  pisca?: boolean | number; objD?: React.ReactNode; objE?: React.ReactNode; olhar?: Pt; a?: number; rabo?: number; fio?: boolean; fioAte?: Pt;
  carrega?: boolean; passo?: number; lagrima?: number; sombra?: boolean; boca?: number;
};

/** geometria do Terceiro (útil pra posicionar coisas no corpo dele): topo/base do aparelho, ombros, largura */
export const geoTerceiro = (pernas: TerceiroProps["pernas"] = "pe", estica = 1) => {
  const e = Math.max(0.55, estica);
  const W = 150 / Math.pow(e, 0.4), H = 250 * Math.pow(e, 0.85);
  const perna = 50 * Math.pow(e, 1.15);
  const yb = pernas === "deitado" ? H / 2 : pernas === "sentado" ? -4 : -perna;
  const yt = yb - H;
  const ombroY = yt + Math.min(H * 0.6, 150);
  const fy = yt + 10 + Math.min(H - 20, 232) * 0.42; // linha dos olhos
  return { W, H, yb, yt, ombroY, fy, perna };
};

/**
 * O TERCEIRO — o celular-personagem. Origem: pés no chão ("pe"), assento ("sentado": as pernas penduram até y≈+62)
 * ou centro do corpo ("deitado": de barriga pra cima, tela pra câmera; pra deitado de lado numa cama vista de frente, gire −90).
 * Tamanho em escala 1: aparelho 150×250, em pé ≈ 300 de altura (touca soma ≈ 90).
 * - expr: maroto · sonso · bravo · abandonado · dormindo (tela apagada + zzz) · susto · feliz · esforco.
 * - maoE/maoD: posição da mãozinha (padrão: braços caídos). Ombro em (±73, −160) em pé. Acenar ≈ [110, −260]; segurar travesseiro ≈ [±60, −320].
 * - estica: 1 normal; 2 = esticado como chiclete (puxado pela perna); 0.7 = amassado (pouso).
 * - brilho 0..1: halo azul da tela em volta. touca: touca de dormir listrada. pisca 0..1. olhar [dx,dy] desloca as pupilas.
 * - fio: rabinho (fio do carregador) com o plugue; fioAte=[x,y] liga o fio até esse ponto (tomada). carrega: ícone de bateria na tela.
 * - a: tempo (s) para zzz, rabo e brilho. rabo −1..1 balança o fio. lagrima 0..1 (padrão 0.6 no abandonado). boca 0..1 só no "feliz"/"maroto" (fala).
 */
export const Terceiro: React.FC<TerceiroProps> = ({
  id, expr = "maroto", maoE, maoD, pernas = "pe", touca, brilho = 0, estica = 1, pisca = 0, objD, objE, olhar, a = 0, rabo = 0, fio = true, fioAte,
  carrega, passo = 0, lagrima, sombra = true, boca,
}) => {
  const g = geoTerceiro(pernas, estica);
  const { W, H, yb, yt, ombroY, fy } = g;
  const deit = pernas === "deitado", sent = pernas === "sentado";
  const R = Math.min(40, W * 0.27);
  const sx = W / 150;
  const scr = { x: -W / 2 + 10, y: yt + 10, w: W - 20, h: H - 20, r: R - 9 };
  const apagada = expr === "dormindo";
  const p = typeof pisca === "number" ? cl(pisca) : pisca ? 1 : 0;
  const ol: Pt = olhar ?? (expr === "sonso" ? [2, -3] : [0, 0]);
  const ex = 31 * sx;
  const my = fy + 48;
  const tr = apagada ? CEL.tracoApagado : L;
  const lag = lagrima ?? (expr === "abandonado" ? 0.6 : 0);

  // ---------- olhos
  const conta = (k: string, x: number, y: number, rx0: number, ry0: number, brilhos = 1) => {
    const rx = rx0 * 1.1, ry = ry0 * 1.1;
    if (p > 0.7) return <path key={k} d={`M${f1(x - rx - 2)} ${f1(y)} Q${f1(x)} ${f1(y + 9)} ${f1(x + rx + 2)} ${f1(y)}`} stroke={tr} strokeWidth={4.6} fill="none" strokeLinecap="round" />;
    const ryp = ry * (1 - p * 0.9);
    const x2 = x + ol[0], y2 = y + ol[1];
    return (
      <g key={k}>
        <ellipse cx={x2} cy={y2} rx={rx} ry={ryp} fill={L} />
        <circle cx={x2 - rx * 0.3} cy={y2 - ryp * 0.36} r={Math.max(2.6, rx * 0.36)} fill="#fff" />
        {brilhos > 1 && <circle cx={x2 + rx * 0.34} cy={y2 + ryp * 0.38} r={Math.max(1.6, rx * 0.17)} fill="#fff" opacity={0.95} />}
      </g>
    );
  };
  /** olho com pálpebra: f = fração coberta de cima; incl > 0 abaixa o canto de dentro (bravo), < 0 o de fora (sonolento/maroto) */
  const palp = (k: string, x: number, y: number, rx0: number, ry0: number, f: number, incl: number) => {
    if (p > 0.7) return conta(k, x, y, rx0, ry0);
    const rx = rx0 * 1.1, ry = ry0 * 1.1;
    const ff = f + (1 - f) * p * 0.8;
    const l = x < 0 ? -1 : 1;
    const topo = y - ry, yl = topo + ff * 2 * ry;
    const xo = x + l * (rx + 4), xi = x - l * (rx + 4);
    const yo = yl - incl / 2, yi = yl + incl / 2;
    const cid = `${id}p${k}`;
    return (
      <g key={k}>
        <clipPath id={cid}><path d={`M${f1(xo)} ${f1(yo)} L${f1(xi)} ${f1(yi)} L${f1(xi)} ${f1(y + ry + 6)} L${f1(xo)} ${f1(y + ry + 6)} Z`} /></clipPath>
        <g clipPath={`url(#${cid})`}>
          <ellipse cx={x + ol[0] * 0.6} cy={y + ol[1] * 0.4} rx={rx} ry={ry} fill={L} />
          <circle cx={x + ol[0] * 0.6 - rx * 0.28} cy={yl + 5} r={Math.max(2.4, rx * 0.3)} fill="#fff" />
        </g>
        <path d={`M${f1(xo - l * 2)} ${f1(yo + l * 0)} L${f1(xi + l * 2)} ${f1(yi)}`} stroke={L} strokeWidth={4.4} strokeLinecap="round" />
      </g>
    );
  };
  const sob = (d: string, k: string) => <path key={k} d={d} stroke={tr} strokeWidth={4.4} fill="none" strokeLinecap="round" strokeLinejoin="round" />;
  const X = (v: number) => f1(v * sx);

  let olhos: React.ReactNode = null, bocaN: React.ReactNode = null, extra: React.ReactNode = null, extraFora: React.ReactNode = null;
  let bochecha = 0.45;
  const bA = boca === undefined ? 1 : cl(boca);
  switch (expr) {
    case "maroto": {
      olhos = <g>{palp("e", -ex, fy + 2, 10.5 * sx, 13, 0.44, -5)}{conta("d", ex, fy - 2, 13.5 * sx, 17.5, 2)}
        {sob(`M${f1(-ex - 13 * sx)} ${f1(fy - 20)} L${f1(-ex + 12 * sx)} ${f1(fy - 17)}`, "se")}
        {sob(`M${f1(ex - 13 * sx)} ${f1(fy - 30)} Q${f1(ex)} ${f1(fy - 42)} ${f1(ex + 14 * sx)} ${f1(fy - 33)}`, "sd")}</g>;
      const k = 0.35 + 0.65 * bA;
      bocaN = (
        <g strokeLinejoin="round" strokeLinecap="round">
          <path d={`M${X(-22)} ${f1(my - 2)} Q${X(0)} ${f1(my + 6)} ${X(22)} ${f1(my - 11)} Q${X(16)} ${f1(my + 6 + 12 * k)} ${X(-1)} ${f1(my + 4 + 10 * k)} Q${X(-15)} ${f1(my + 2 + 6 * k)} ${X(-22)} ${f1(my - 2)} Z`} fill={CEL.boca} stroke={L} strokeWidth={3.6} />
          <ellipse cx={4 * sx} cy={my + 3 + 8 * k} rx={8 * sx} ry={3 + 2 * k} fill={CEL.lingua} />
          <path d={`M${X(9)} ${f1(my + 0.5)} L${X(12.5)} ${f1(my + 6.5)} L${X(16)} ${f1(my - 3)}`} fill="#fff" stroke={L} strokeWidth={2.2} />
          <path d={`M${X(21)} ${f1(my - 11)} q${X(4)} -2 ${X(5)} -7`} stroke={L} strokeWidth={3.6} fill="none" />
        </g>
      );
      break;
    }
    case "sonso": {
      bochecha = 0.75;
      olhos = <g>{conta("e", -ex, fy, 14.5 * sx, 19, 2)}{conta("d", ex, fy, 14.5 * sx, 19, 2)}
        {sob(`M${f1(-ex - 14 * sx)} ${f1(fy - 26)} Q${f1(-ex)} ${f1(fy - 36)} ${f1(-ex + 12 * sx)} ${f1(fy - 35)}`, "se")}
        {sob(`M${f1(ex + 14 * sx)} ${f1(fy - 26)} Q${f1(ex)} ${f1(fy - 36)} ${f1(ex - 12 * sx)} ${f1(fy - 35)}`, "sd")}</g>;
      bocaN = <g><ellipse cx={5 * sx} cy={my + 2} rx={6 * sx} ry={7} fill={CEL.boca} stroke={L} strokeWidth={3.2} /></g>;
      break;
    }
    case "bravo": {
      olhos = <g>{palp("e", -ex, fy + 2, 12 * sx, 14, 0.36, 11)}{palp("d", ex, fy + 2, 12 * sx, 14, 0.36, 11)}
        {sob(`M${f1(-ex - 15 * sx)} ${f1(fy - 30)} L${f1(-ex + 13 * sx)} ${f1(fy - 17)}`, "se")}
        {sob(`M${f1(ex + 15 * sx)} ${f1(fy - 30)} L${f1(ex - 13 * sx)} ${f1(fy - 17)}`, "sd")}</g>;
      bocaN = (
        <g strokeLinejoin="round" strokeLinecap="round">
          <rect x={-20 * sx} y={my - 6} width={40 * sx} height={17} rx={7} fill="#fffaf0" stroke={L} strokeWidth={3.6} />
          <path d={`M${X(-19)} ${f1(my + 2.5)} L${X(19)} ${f1(my + 2.5)} M${X(-7)} ${f1(my - 5)} L${X(-7)} ${f1(my + 10)} M${X(7)} ${f1(my - 5)} L${X(7)} ${f1(my + 10)}`} stroke={L} strokeWidth={2.2} />
        </g>
      );
      extra = (
        <g transform={`translate(${f1(W / 2 - 34)} ${f1(yt + 40)})`} stroke="#a3231c" strokeWidth={5} strokeLinecap="round" fill="none">
          {[0, 90, 180, 270].map((r) => <path key={r} transform={`rotate(${r})`} d="M4 -12 Q4 -4 12 -4" />)}
        </g>
      );
      break;
    }
    case "abandonado": {
      olhos = (
        <g>
          {[-1, 1].map((l) => {
            const x = l * ex, cid = `${id}ag${l}`;
            if (p > 0.7) return conta(`a${l}`, x, fy, 14, 18);
            return (
              <g key={l}>
                <clipPath id={cid}><ellipse cx={x} cy={fy} rx={14.5 * sx} ry={18.5} /></clipPath>
                {conta(`c${l}`, x, fy, 14.5 * sx, 18.5, 2)}
                <g clipPath={`url(#${cid})`}><ellipse cx={x} cy={fy + 15} rx={18 * sx} ry={9} fill="#8fd2ff" opacity={0.55} /><path d={`M${f1(x - 16)} ${f1(fy + 8)} q4 -3 8 0 q4 3 8 0 q4 -3 8 0 q4 3 8 0`} stroke="#fff" strokeWidth={2} fill="none" opacity={0.8} /></g>
              </g>
            );
          })}
          {sob(`M${f1(-ex - 14 * sx)} ${f1(fy - 20)} Q${f1(-ex)} ${f1(fy - 24)} ${f1(-ex + 12 * sx)} ${f1(fy - 34)}`, "se")}
          {sob(`M${f1(ex + 14 * sx)} ${f1(fy - 20)} Q${f1(ex)} ${f1(fy - 24)} ${f1(ex - 12 * sx)} ${f1(fy - 34)}`, "sd")}
        </g>
      );
      bocaN = (
        <g strokeLinejoin="round" strokeLinecap="round">
          <path d={`M${X(-14)} ${f1(my + 7)} Q${X(0)} ${f1(my - 5)} ${X(14)} ${f1(my + 7)}`} stroke={L} strokeWidth={4} fill="none" />
          <path d={`M${X(-8)} ${f1(my + 4)} Q${X(0)} ${f1(my + 17)} ${X(8)} ${f1(my + 4)} Q${X(0)} ${f1(my + 1)} ${X(-8)} ${f1(my + 4)} Z`} fill="#f08aa0" stroke={L} strokeWidth={3} />
        </g>
      );
      break;
    }
    case "dormindo": {
      bochecha = 0.18;
      olhos = <g>{[-1, 1].map((l) => <path key={l} d={`M${f1(l * ex - 13 * sx)} ${f1(fy)} Q${f1(l * ex)} ${f1(fy + 10)} ${f1(l * ex + 13 * sx)} ${f1(fy)}`} stroke={tr} strokeWidth={4.4} fill="none" strokeLinecap="round" />)}</g>;
      const r = 5 + 2 * Math.sin(a * 2.4);
      bocaN = <ellipse cx={0} cy={my + 4} rx={r * sx} ry={r + 1} fill="#22252c" stroke={tr} strokeWidth={3} />;
      extraFora = <g transform={`translate(${f1(W / 2 + (touca ? 26 : -6))} ${f1(touca ? yt - 30 : yt - 4)})`}><Zzz a={a} /></g>;
      break;
    }
    case "susto": {
      olhos = (
        <g>
          {[-1, 1].map((l) => (
            <g key={l}>
              <ellipse cx={l * ex} cy={fy - 2} rx={16 * sx} ry={20 * (1 - p * 0.85)} fill="#fffaf0" stroke={L} strokeWidth={3.6} />
              {p < 0.7 && <circle cx={l * ex + ol[0]} cy={fy - 1 + ol[1]} r={5.5} fill={L} />}
            </g>
          ))}
          {sob(`M${f1(-ex - 14 * sx)} ${f1(fy - 34)} Q${f1(-ex)} ${f1(fy - 44)} ${f1(-ex + 13 * sx)} ${f1(fy - 36)}`, "se")}
          {sob(`M${f1(ex + 14 * sx)} ${f1(fy - 34)} Q${f1(ex)} ${f1(fy - 44)} ${f1(ex - 13 * sx)} ${f1(fy - 36)}`, "sd")}
        </g>
      );
      bocaN = (
        <g>
          <ellipse cx={0} cy={my + 6} rx={11 * sx} ry={15} fill={CEL.boca} stroke={L} strokeWidth={3.6} />
          <ellipse cx={0} cy={my + 15} rx={6 * sx} ry={4} fill={CEL.lingua} />
        </g>
      );
      extraFora = (
        <g>
          <g transform={`translate(${f1(W / 2 + 14)} ${f1(yt + 58)}) rotate(14)`}><Gota s={1.2} /></g>
          <g transform={`translate(${f1(-W / 2 - 12)} ${f1(yt + 84)}) rotate(-14)`}><Gota s={1} /></g>
          <Fio d={`M${f1(W / 2 + 4)} ${f1(yt - 6)} l16 -16 M${f1(W / 2 - 24)} ${f1(yt - 16)} l5 -22 M${f1(W / 2 + 16)} ${f1(yt + 20)} l22 -6`} sw={4} op={1} cor={L} />
          <Fio d={`M${f1(-W / 2 - 4)} ${f1(yt - 6)} l-16 -16 M${f1(-W / 2 + 24)} ${f1(yt - 16)} l-5 -22`} sw={4} op={1} cor={L} />
        </g>
      );
      break;
    }
    case "feliz": {
      bochecha = 0.75;
      olhos = <g>{[-1, 1].map((l) => <path key={l} d={`M${f1(l * ex - 13 * sx)} ${f1(fy + 5)} Q${f1(l * ex)} ${f1(fy - 14)} ${f1(l * ex + 13 * sx)} ${f1(fy + 5)}`} stroke={L} strokeWidth={5} fill="none" strokeLinecap="round" />)}</g>;
      const k = 0.3 + 0.7 * bA;
      bocaN = (
        <g strokeLinejoin="round">
          <path d={`M${X(-22)} ${f1(my - 4)} Q${X(0)} ${f1(my + 1)} ${X(22)} ${f1(my - 4)} Q${X(19)} ${f1(my + 22 * k)} ${X(0)} ${f1(my + 22 * k)} Q${X(-19)} ${f1(my + 22 * k)} ${X(-22)} ${f1(my - 4)} Z`} fill={CEL.boca} stroke={L} strokeWidth={3.6} />
          {k > 0.45 && <ellipse cx={0} cy={my + 22 * k - 6} rx={10 * sx} ry={4.5} fill={CEL.lingua} />}
        </g>
      );
      break;
    }
    case "esforco": {
      bochecha = 0.85;
      olhos = (
        <g fill="none" stroke={L} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round">
          <path d={`M${f1(-ex - 11 * sx)} ${f1(fy - 10)} L${f1(-ex + 9 * sx)} ${f1(fy)} L${f1(-ex - 11 * sx)} ${f1(fy + 10)}`} />
          <path d={`M${f1(ex + 11 * sx)} ${f1(fy - 10)} L${f1(ex - 9 * sx)} ${f1(fy)} L${f1(ex + 11 * sx)} ${f1(fy + 10)}`} />
          <path d={`M${f1(-ex - 14 * sx)} ${f1(fy - 26)} L${f1(-ex + 12 * sx)} ${f1(fy - 18)} M${f1(ex + 14 * sx)} ${f1(fy - 26)} L${f1(ex - 12 * sx)} ${f1(fy - 18)}`} strokeWidth={4.4} />
        </g>
      );
      bocaN = (
        <g strokeLinejoin="round" strokeLinecap="round">
          <rect x={-25 * sx} y={my - 7} width={50 * sx} height={20} rx={9} fill="#fffaf0" stroke={L} strokeWidth={3.6} />
          <path d={`M${X(-23)} ${f1(my + 3)} l${X(6.5)} -5 l${X(6.5)} 10 l${X(6.5)} -10 l${X(6.5)} 10 l${X(6.5)} -10 l${X(6.5)} 10 l${X(6.5)} -5`} stroke={L} strokeWidth={2.4} fill="none" />
        </g>
      );
      extraFora = (
        <g>
          <g transform={`translate(${f1(W / 2 + 14)} ${f1(yt + 40)}) rotate(20)`}><Gota s={1.1} /></g>
          <g transform={`translate(${f1(-W / 2 - 14)} ${f1(yt + 60)}) rotate(-20)`}><Gota s={1.1} /></g>
          <g transform={`translate(${f1(W / 2 + 30)} ${f1(yt + 90)}) rotate(30)`}><Gota s={0.8} /></g>
        </g>
      );
      break;
    }
  }

  // ---------- braços
  const omb = (l: number): Pt => [l * (W / 2 - 4), ombroY];
  const maoPad = (l: number): Pt => deit ? [l * (W / 2 + 52), ombroY - 14] : sent ? [l * (W / 2 + 30), ombroY + 52] : [l * (W / 2 + 34), ombroY + 50];
  const mE = maoE ?? maoPad(-1), mD = maoD ?? maoPad(1);
  const braco = (l: number, m: Pt, obj?: React.ReactNode) => {
    const { d, ang } = curvaMembro(omb(l), m, 0.2, l);
    return (
      <g key={l}>
        <g fill="none" strokeLinecap="round" strokeLinejoin="round">
          <path d={d} stroke={L} strokeWidth={13} />
          <path d={d} stroke={CEL.membro} strokeWidth={5.4} />
        </g>
        <g transform={`translate(${f1(m[0])} ${f1(m[1])}) rotate(${f1(ang)})`}>
          <ellipse cx={3} cy={l * -9} rx={6.5} ry={5} transform={`rotate(${l * -30} 3 ${l * -9})`} fill={CEL.membro} stroke={L} strokeWidth={3.2} />
          <circle cx={6} cy={0} r={12.5} fill={CEL.membro} stroke={L} strokeWidth={SW} />
          <path d="M0 -6 q5 -4 11 -2" stroke="#fff" strokeWidth={2.4} fill="none" strokeLinecap="round" />
        </g>
        {obj && <g transform={`translate(${f1(m[0])} ${f1(m[1])})`}>{obj}</g>}
      </g>
    );
  };

  // ---------- pernas
  const perna = (l: number) => {
    const qd: Pt = [l * W * 0.21, yb - 8];
    let pe: Pt;
    if (sent) pe = [l * (W * 0.26 + 6), 60];
    else if (deit) pe = [l * (W * 0.3 + 16), yb + 46];
    else {
      const comp = -10 - qd[1], ang = (l * passo * 16 * Math.PI) / 180;
      pe = [qd[0] + l * 6 * Math.cos(ang) + Math.sin(ang) * comp, qd[1] + Math.cos(ang) * comp];
    }
    const { d } = curvaMembro(qd, pe, sent ? 0.12 : 0.08, -l);
    return (
      <g key={l}>
        <g fill="none" strokeLinecap="round"><path d={d} stroke={L} strokeWidth={13} /><path d={d} stroke={CEL.membro} strokeWidth={5.4} /></g>
        <g transform={`translate(${f1(pe[0] + l * 6)} ${f1(pe[1] + 1)})`}>
          <path d="M-17 2 C-18 -10 -8 -14 2 -13 C14 -12 20 -6 19 3 C18 8 -16 8 -17 2 Z" transform={`scale(${l} 1)`} fill={CEL.tenis} stroke={L} strokeWidth={SW} strokeLinejoin="round" />
          <path d="M-14 3 L16 3" transform={`scale(${l} 1)`} stroke={CEL.sola} strokeWidth={3} strokeLinecap="round" />
          <path d="M-6 -9 q5 -3 10 -2" transform={`scale(${l} 1)`} stroke="#6b7080" strokeWidth={2.4} fill="none" strokeLinecap="round" />
        </g>
      </g>
    );
  };

  // ---------- fio do carregador (rabinho)
  const plugue = (x: number, y: number, ang: number) => (
    <g transform={`translate(${f1(x)} ${f1(y)}) rotate(${f1(ang + 90)}) translate(0 -36)`}>
      <rect x={-5.5} y={-11} width={11} height={13} rx={2.5} fill="#c3c8d2" stroke={L} strokeWidth={3} />
      <rect x={-10} y={0} width={20} height={28} rx={6} fill={CEL.membro} stroke={L} strokeWidth={3.4} />
      <path d="M-5 6 L-5 20" stroke="#fff" strokeWidth={2.4} strokeLinecap="round" />
      <rect x={-5.5} y={27} width={11} height={9} rx={3} fill={CEL.membro} stroke={L} strokeWidth={3} />
    </g>
  );
  let fioN: React.ReactNode = null;
  if (fio) {
    let d: string, fim: Pt, ang: number;
    if (fioAte) {
      const [fx, fyy] = fioAte;
      const c1: Pt = [0, yb + 70], c2: Pt = [fx, Math.max(yb, fyy) + 80];
      d = `M0 ${f1(yb)} C${f1(c1[0])} ${f1(c1[1])} ${f1(c2[0])} ${f1(c2[1])} ${f1(fx)} ${f1(fyy)}`;
      fim = [fx, fyy]; ang = (Math.atan2(fyy - c2[1], fx - c2[0]) * 180) / Math.PI;
    } else {
      const bal = Math.sin(a * 2.2) * 0.25 + rabo;
      const chao = sent ? 64 : deit ? yb + 60 : -4;
      const p1: Pt = [62, chao], c2: Pt = [104, chao + (sent ? 10 : -2)];
      const e: Pt = [122 + bal * 18, chao - 44 - bal * 8];
      d = `M0 ${f1(yb)} C0 ${f1(yb + (sent ? 40 : 30))} ${f1(26)} ${f1(chao)} ${f1(p1[0])} ${f1(p1[1])} S${f1(c2[0] + 22)} ${f1(chao - 4)} ${f1(e[0])} ${f1(e[1])}`;
      fim = e; ang = (Math.atan2(e[1] - (chao - 4), e[0] - (c2[0] + 22)) * 180) / Math.PI;
    }
    fioN = (
      <g>
        <g fill="none" strokeLinecap="round"><path d={d} stroke={L} strokeWidth={12} /><path d={d} stroke={CEL.membro} strokeWidth={5} /></g>
        {plugue(fim[0], fim[1], ang)}
      </g>
    );
  }

  const gid = `${id}tg`, cid = `${id}tc`;
  const telaCor1 = apagada ? CEL.apagada1 : expr === "bravo" ? "#ffad94" : CEL.tela1, telaCor2 = apagada ? CEL.apagada2 : expr === "bravo" ? "#e8605a" : CEL.tela2;
  const brilhoT = brilho * (0.92 + 0.08 * Math.sin(a * 5.3));
  const cy = (yt + yb) / 2;

  return (
    <g>
      <GradLuz />
      <defs>
        <linearGradient id={gid} x1="0" y1="0" x2="0.35" y2="1">
          <stop offset="0" stopColor={telaCor1} />
          <stop offset="1" stopColor={telaCor2} />
        </linearGradient>
        <clipPath id={cid}><rect x={scr.x} y={scr.y} width={scr.w} height={scr.h} rx={scr.r} /></clipPath>
      </defs>
      {brilhoT > 0 && <ellipse cx={0} cy={cy} rx={W * 1.9} ry={H * 1.25} fill="url(#t3azul)" opacity={brilhoT} />}
      {sombra && !sent && !deit && <ellipse cx={6} cy={3} rx={W * 0.55} ry={10} fill={L} opacity={0.14} />}
      {fioN}
      {[-1, 1].map(perna)}
      {/* botões laterais */}
      <rect x={-W / 2 - 6} y={yt + 58} width={10} height={24} rx={4} fill={CEL.corpo} stroke={L} strokeWidth={3} />
      <rect x={-W / 2 - 6} y={yt + 90} width={10} height={24} rx={4} fill={CEL.corpo} stroke={L} strokeWidth={3} />
      <rect x={W / 2 - 4} y={yt + 70} width={10} height={36} rx={4} fill={CEL.corpo} stroke={L} strokeWidth={3} />
      {/* aparelho */}
      <rect x={-W / 2} y={yt} width={W} height={H} rx={R} fill={CEL.corpo} stroke={L} strokeWidth={SW} />
      <rect x={-W / 2 + 4} y={yt + 4} width={W - 8} height={H - 8} rx={R - 3} fill="none" stroke={CEL.brilhoBorda} strokeWidth={2.4} />
      <rect x={scr.x} y={scr.y} width={scr.w} height={scr.h} rx={scr.r} fill={`url(#${gid})`} stroke={CEL.borda} strokeWidth={2.4} />
      <g clipPath={`url(#${cid})`}>
        {/* reflexo da tela */}
        <path d={`M${f1(scr.x)} ${f1(scr.y + scr.h * 0.62)} L${f1(scr.x + scr.w)} ${f1(scr.y + scr.h * 0.3)} L${f1(scr.x + scr.w)} ${f1(scr.y + scr.h * 0.44)} L${f1(scr.x)} ${f1(scr.y + scr.h * 0.76)} Z`} fill="#fff" opacity={apagada ? 0.07 : 0.13} />
        <g opacity={bochecha}>
          <ellipse cx={-ex - 8 * sx} cy={fy + 27} rx={12 * sx} ry={7} fill={CEL.rosa} />
          <ellipse cx={ex + 8 * sx} cy={fy + 27} rx={12 * sx} ry={7} fill={CEL.rosa} />
        </g>
        {olhos}
        {bocaN}
        {extra}
        {lag > 0 && !apagada && [-1, 1].map((l) => (
          <g key={l}>
            <path d={`M${f1(l * (ex + 6 * sx))} ${f1(fy + 14)} L${f1(l * (ex + 7 * sx))} ${f1(fy + 14 + lag * 46)}`} stroke="#d8f3ff" strokeWidth={5} strokeLinecap="round" opacity={0.8} />
            <g transform={`translate(${f1(l * (ex + 7 * sx))} ${f1(fy + 22 + lag * 46)})`}><Gota s={0.8} /></g>
          </g>
        ))}
        {carrega && (
          <g transform={`translate(${f1(scr.x + scr.w - 30)} ${f1(scr.y + 30)})`}>
            <rect x={-14} y={-8} width={26} height={16} rx={3} fill="none" stroke={apagada ? "#c6ffd4" : "#fff"} strokeWidth={2.6} />
            <rect x={12} y={-3.5} width={3.5} height={7} rx={1} fill={apagada ? "#c6ffd4" : "#fff"} />
            <rect x={-11} y={-5} width={14 + 6 * Math.sin(a * 2)} height={10} rx={1.5} fill="#5ee07f" />
            <path d="M0 -10 L-5 1 L0 1 L-2 10 L6 -2 L1 -2 Z" fill="#fff" stroke={L} strokeWidth={1.6} strokeLinejoin="round" />
          </g>
        )}
        {/* barrinha de baixo */}
        <rect x={-18 * sx} y={scr.y + scr.h - 14} width={36 * sx} height={5} rx={2.5} fill="#fff" opacity={apagada ? 0.2 : 0.6} />
        <path d={`M${f1(scr.x + 12)} ${f1(scr.y + 44)} Q${f1(scr.x + 12)} ${f1(scr.y + 14)} ${f1(scr.x + 40)} ${f1(scr.y + 12)}`} stroke="#fff" strokeWidth={4} fill="none" strokeLinecap="round" opacity={apagada ? 0.18 : 0.55} />
      </g>
      {/* ilha da câmera */}
      <rect x={-20 * sx} y={yt + 17} width={40 * sx} height={13} rx={6.5} fill={CEL.borda} />
      <circle cx={10 * sx} cy={yt + 23.5} r={3.4} fill="#2d4a73" stroke="#5f7fb0" strokeWidth={1.4} />
      {braco(-1, mE, objE)}
      {braco(1, mD, objD)}
      {touca && <Touca W={W} yt={yt} />}
      {extraFora}
    </g>
  );
};

/** touca de dormir listrada (azul/branco) com pompom, assentada no topo do aparelho (yt) */
const Touca: React.FC<{ W: number; yt: number }> = ({ W, yt }) => {
  const k = W / 150;
  const cone = "M-70 2 C-76 -52 -42 -92 6 -94 C50 -96 86 -76 106 -40 C116 -20 120 0 116 18 L100 16 C98 -4 90 -22 74 -34 C76 -18 74 -6 72 2 Z";
  return (
    <g transform={`translate(0 ${f1(yt + 6)}) scale(${f1(k)} 1)`}>
      <defs><clipPath id="t3touca"><path d={cone} /></clipPath></defs>
      <path d={cone} fill="#fbf7ee" stroke={L} strokeWidth={SW} strokeLinejoin="round" />
      <g clipPath="url(#t3touca)">
        {[-5, -3, -1, 1, 3, 5, 7].map((i) => <path key={i} d={`M${i * 22 - 40} 40 L${i * 22 + 30} -120`} stroke="#5b8fd6" strokeWidth={15} />)}
        <path d="M30 -96 C70 -90 100 -60 116 -10 L130 -10 L130 -110 Z" fill={L} opacity={0.1} />
      </g>
      <path d={cone} fill="none" stroke={L} strokeWidth={SW} strokeLinejoin="round" />
      {/* barra dobrada */}
      <rect x={-80} y={-10} width={160} height={26} rx={13} fill="#fbf7ee" stroke={L} strokeWidth={SW} />
      <path d="M-60 -4 L-60 10 M-36 -4 L-36 10 M-12 -4 L-12 10 M12 -4 L12 10 M36 -4 L36 10 M60 -4 L60 10" stroke="#b9c7dc" strokeWidth={3} strokeLinecap="round" />
      {/* pompom */}
      <g transform="translate(110 22)">
        <circle r={18} fill="#fbf7ee" stroke={L} strokeWidth={SW} />
        <path d="M-9 -6 q4 -6 11 -6 M-4 6 q5 2 9 -2" stroke="#b9c7dc" strokeWidth={2.6} fill="none" strokeLinecap="round" />
      </g>
    </g>
  );
};

/** Halo azul de tela, separado (para pôr fora do filtro ou atrás de outra peça). Centro na origem. */
export const BrilhoTela: React.FC<{ rx?: number; ry?: number; k?: number }> = ({ rx = 280, ry = 320, k = 1 }) => (
  <g><GradLuz /><ellipse rx={rx} ry={ry} fill="url(#t3azul)" opacity={k} /></g>
);

// ================================================================== RAPOSINHA
export type ExprRap = "travessa" | "feliz" | "susto" | "mastiga";
export type RaposinhaProps = {
  id: string; pose?: "corre" | "morde" | "foge" | "senta"; expr?: ExprRap; boca?: number; seed?: number; selo?: string; a?: number;
  objBoca?: React.ReactNode; pisca?: number; poeira?: boolean;
};

/**
 * RAPOSINHA — raposa pequena laranja (v2), fofa e travessa, com selo vermelho de notificação na orelha.
 * Pés na origem, altura ≈ 185 (até a ponta da orelha). De lado olha pra +x (direita); para ir pra esquerda use scale(-1 1).
 * - pose: corre (galope; anime com `a`) · morde (cabeça baixa, boca abre com `boca`) · foge (correndo e olhando pra trás, língua de fora) · senta (de frente).
 * - expr: travessa · feliz · susto · mastiga (olhos fechados, bochecha cheia; `boca` = mastigada).
 * - selo: "1" | "3" | "9+" (qualquer texto curto; vazio = sem selo). seed varia o tom e a orelha.
 * - objBoca: objeto preso na boca (uva, cacho) — origem na ponta do focinho (de lado) ou no queixo (sentada).
 * - a: tempo (s) para o galope, rabo e poeira.
 */
export const Raposinha: React.FC<RaposinhaProps> = ({ id, pose = "corre", expr = "travessa", boca = 0, seed = 1, selo = "1", a = 0, objBoca, pisca = 0, poeira }) => {
  const r = rng(seed * 7 + 3);
  const tom = r();
  const cor = mix(RAP.laranja, "#e57a34", tom), cor2 = mix(RAP.laranja2, "#b95e22", tom);
  const orelhaTilt = (r() - 0.5) * 10;
  if (pose === "senta") return <RapSenta id={id} expr={expr} boca={boca} selo={selo} a={a} cor={cor} cor2={cor2} tilt={orelhaTilt} objBoca={objBoca} pisca={pisca} />;

  const corre = pose === "corre" || pose === "foge";
  const ph = a * Math.PI * 2 * 2.6 + seed;
  const sw = corre ? Math.sin(ph) : 0;
  const bob = corre ? -Math.abs(Math.cos(ph)) * 9 : 0;
  const lean = pose === "foge" ? -6 : pose === "morde" ? 4 : 0;
  const cabRot = pose === "morde" ? 24 : corre ? -4 : 0;
  const orelhaRot = pose === "foge" || expr === "susto" ? -28 : corre ? -10 : 0;

  // pernas: [quadril x, ângulo]
  const pernas = (frente: boolean) => {
    const lista: [number, number, boolean][] = corre
      ? [[-38, -sw * 42, false], [-30, -Math.sin(ph + 0.7) * 42, true], [24, sw * 46, false], [32, Math.sin(ph + 0.7) * 46, true]]
      : [[-38, 6, false], [-28, -4, true], [24, -6, false], [34, 4, true]];
    return lista.filter(([, , perto]) => perto === frente).map(([x, ang], i) => {
      const rad = (ang * Math.PI) / 180, comp = 40;
      const de: Pt = [x, -36], ate: Pt = [x + Math.sin(rad) * comp, -36 + Math.cos(rad) * comp];
      return (
        <g key={`${frente}${i}`}>
          <path d={`M${f1(de[0])} ${f1(de[1])} L${f1(ate[0])} ${f1(ate[1])}`} stroke={L} strokeWidth={19} strokeLinecap="round" />
          <path d={`M${f1(de[0])} ${f1(de[1])} L${f1(ate[0])} ${f1(ate[1])}`} stroke={frente ? RAP.meia : "#4a2a1c"} strokeWidth={11} strokeLinecap="round" />
          <ellipse cx={ate[0] + 4} cy={ate[1] + 1} rx={11} ry={7} fill={frente ? RAP.meia : "#4a2a1c"} stroke={L} strokeWidth={3.4} />
        </g>
      );
    });
  };

  // olho de lado (em 66,-116 no espaço da cabeça)
  const ox = 66, oy = -116;
  const olho = (() => {
    const fecha = expr === "mastiga" || expr === "feliz" || pisca > 0.7;
    if (fecha) return <path d={`M${ox - 9} ${oy + 3} Q${ox} ${oy - 9} ${ox + 9} ${oy + 3}`} stroke={L} strokeWidth={4.4} fill="none" strokeLinecap="round" />;
    if (expr === "susto") return <g><ellipse cx={ox} cy={oy} rx={10} ry={13} fill="#fffaf0" stroke={L} strokeWidth={3.4} /><circle cx={ox + 2} cy={oy} r={4} fill={L} /></g>;
    // travessa: meia pálpebra
    const cid = `${id}ro`;
    return (
      <g>
        <clipPath id={cid}><path d={`M${ox - 14} ${oy - 4} L${ox + 14} ${oy - 1} L${ox + 14} ${oy + 16} L${ox - 14} ${oy + 16} Z`} /></clipPath>
        <g clipPath={`url(#${cid})`}><ellipse cx={ox} cy={oy} rx={8} ry={10.5} fill={L} /><circle cx={ox + 2} cy={oy + 2} r={2.6} fill="#fff" /></g>
        <path d={`M${ox - 11} ${oy - 4} L${ox + 11} ${oy - 1.5}`} stroke={L} strokeWidth={4} strokeLinecap="round" />
        <path d={`M${ox - 12} ${oy - 18} Q${ox} ${oy - 22} ${ox + 12} ${oy - 15}`} stroke={L} strokeWidth={3.4} fill="none" strokeLinecap="round" />
      </g>
    );
  })();

  const bA = cl(boca);
  const abreBoca = pose === "morde" ? 0.25 + 0.75 * bA : expr === "susto" ? 0.7 : expr === "feliz" ? 0.55 : 0;
  const CAB = "M2 -110 C2 -138 22 -150 44 -150 C68 -150 84 -137 89 -121 C99 -115 111 -107 115 -97 C117 -90 112 -86 105 -86 C95 -83 83 -78 71 -74 C51 -66 22 -67 10 -79 C4 -86 2 -98 2 -110 Z";
  const esp = pose === "foge";
  const cabeca = (
    <g>
      {/* orelha de trás */}
      <g transform={`rotate(${orelhaRot + orelhaTilt} 24 -140)`}>
        <path d="M8 -134 C9 -156 13 -173 20 -186 C30 -172 37 -158 39 -141 Z" fill={cor2} stroke={L} strokeWidth={SW} strokeLinejoin="round" />
      </g>
      <path d={CAB} fill={cor} stroke={L} strokeWidth={SW} strokeLinejoin="round" />
      <clipPath id={`${id}rc`}><path d={CAB} /></clipPath>
      <g clipPath={`url(#${id}rc)`}>
        <path d="M-4 -90 C22 -93 52 -97 80 -101 C98 -104 112 -103 124 -97 L124 -50 L-4 -50 Z" fill={RAP.creme} />
        <path d="M60 -150 C80 -146 92 -130 94 -118" stroke="#fff" strokeWidth={3} fill="none" opacity={0.4} strokeLinecap="round" />
      </g>
      <path d={CAB} fill="none" stroke={L} strokeWidth={SW} strokeLinejoin="round" />
      {/* tufinho da bochecha */}
      <path d="M8 -84 L-6 -82 L4 -74 L-4 -66 L14 -70" fill={RAP.creme} stroke={L} strokeWidth={3.4} strokeLinejoin="round" />
      {/* orelha da frente */}
      <g transform={`rotate(${orelhaRot - orelhaTilt * 0.5} 46 -144)`}>
        <path d="M28 -140 C30 -161 36 -178 44 -192 C55 -177 62 -161 64 -144 Z" fill={cor} stroke={L} strokeWidth={SW} strokeLinejoin="round" />
        <path d="M37 -146 C39 -160 42 -170 45 -178 C50 -168 54 -158 55 -148 Z" fill={RAP.interior} />
        {selo && <g transform={`translate(61 -171)${esp ? " scale(-1 1)" : ""}`}><SeloNotif txt={selo} r={15} /></g>}
      </g>
      <ellipse cx={78} cy={-96} rx={8} ry={5} fill={RAP.rosa} opacity={0.6} />
      {expr === "mastiga" && <path d="M64 -94 C66 -108 92 -108 94 -92 C92 -82 68 -80 64 -94 Z" fill={RAP.creme} stroke={L} strokeWidth={3} />}
      {olho}
      {/* boca */}
      {abreBoca > 0 ? (
        <g strokeLinejoin="round">
          <path d={`M74 -84 L110 -89 L${f1(104 - 6 * abreBoca)} ${f1(-87 + 26 * abreBoca)} Q86 ${f1(-80 + 22 * abreBoca)} 74 -84 Z`} fill={CEL.boca} stroke={L} strokeWidth={3.4} />
          <path d="M96 -88 l3 6 l3 -6.5" fill="#fff" stroke={L} strokeWidth={2} />
          {abreBoca > 0.4 && <ellipse cx={90} cy={-84 + 18 * abreBoca} rx={8} ry={3.4} fill={CEL.lingua} />}
        </g>
      ) : expr === "mastiga" ? (
        <path d={`M96 -84 q-6 ${f1(4 + 4 * bA)} -12 0`} stroke={L} strokeWidth={3.4} fill="none" strokeLinecap="round" />
      ) : (
        <g>
          <path d="M106 -86 Q96 -79 84 -82 Q80 -83 78 -88" stroke={L} strokeWidth={3.4} fill="none" strokeLinecap="round" />
          {pose === "foge" && <path d="M92 -82 C92 -72 100 -70 103 -76 C104 -80 101 -82 98 -83 Z" fill={CEL.lingua} stroke={L} strokeWidth={2.8} strokeLinejoin="round" />}
        </g>
      )}
      {/* nariz */}
      <ellipse cx={113} cy={-96} rx={7} ry={5.6} fill={L} />
      <circle cx={111} cy={-98} r={1.8} fill="#fff" opacity={0.8} />
      {objBoca && <g transform="translate(106 -80)">{objBoca}</g>}
    </g>
  );

  const rabo = corre ? 14 + Math.sin(ph * 0.5) * 6 : 34 + Math.sin(a * 3) * 6;
  const RABO = "M6 -8 C-30 -32 -70 -38 -104 -26 C-130 -16 -136 14 -112 20 C-80 28 -40 18 6 10 Z";
  return (
    <g>
      <ellipse cx={0} cy={3} rx={74} ry={9} fill={L} opacity={0.14} />
      {poeira !== false && corre && [0, 1, 2].map((i) => {
        const q = (a * 2.2 + i / 3) % 1;
        return <circle key={i} cx={-70 - q * 60} cy={-8 - q * 18} r={6 + q * 12} fill="#f6ead2" stroke={L} strokeWidth={2.6} opacity={(1 - q) * 0.9} />;
      })}
      {pose === "foge" && <Fio d="M-150 -70 l-40 0 M-140 -46 l-56 0 M-150 -22 l-36 0" sw={4} op={0.6} cor={L} />}
      <g transform={`translate(0 ${f1(bob)}) rotate(${lean} 0 -40)`}>
        {pernas(false)}
        {/* rabo */}
        <g transform={`translate(-46 -58) rotate(${f1(rabo)})`}>
          <path d={RABO} fill={cor} stroke={L} strokeWidth={SW} strokeLinejoin="round" />
          <clipPath id={`${id}rr`}><path d={RABO} /></clipPath>
          <g clipPath={`url(#${id}rr)`}>
            <path d="M-88 -40 C-96 -20 -92 6 -84 30 L-150 30 L-150 -40 Z" fill={RAP.creme} />
            <path d="M-20 -24 C-50 -30 -76 -28 -96 -20" stroke={L} strokeWidth={2.4} fill="none" opacity={0.3} />
          </g>
          <path d={RABO} fill="none" stroke={L} strokeWidth={SW} strokeLinejoin="round" />
        </g>
        {/* corpo */}
        <path d="M-58 -52 C-58 -76 -30 -84 0 -82 C30 -80 52 -72 54 -50 C56 -28 34 -20 0 -20 C-34 -20 -58 -30 -58 -52 Z" fill={cor} stroke={L} strokeWidth={SW} strokeLinejoin="round" />
        <path d="M-20 -24 C-10 -36 22 -38 44 -30 C36 -22 20 -20 0 -20 C-8 -20 -14 -21 -20 -24 Z" fill={RAP.creme} />
        <Fio d="M-36 -60 q8 -8 18 -4" sw={2.6} op={0.4} cor={L} />
        {pernas(true)}
        <g transform={`rotate(${cabRot} 30 -78)`}>
          {pose === "foge" ? <g transform="translate(70 4) scale(-1 1)">{cabeca}</g> : cabeca}
        </g>
      </g>
    </g>
  );
};

const RapSenta: React.FC<{ id: string; expr: ExprRap; boca: number; selo: string; a: number; cor: string; cor2: string; tilt: number; objBoca?: React.ReactNode; pisca: number }> = ({ id, expr, boca, selo, a, cor, cor2, tilt, objBoca, pisca }) => {
  const RABO = "M30 -30 C80 -50 110 -14 90 10 C76 26 20 24 -30 14 C-50 10 -52 -6 -36 -8 C-10 -4 30 -2 52 -8 C64 -12 58 -26 30 -30 Z";
  const CAB = "M-54 -116 C-54 -152 -28 -166 0 -166 C28 -166 54 -152 54 -116 C58 -108 64 -100 68 -94 C52 -80 28 -72 0 -72 C-28 -72 -52 -80 -68 -94 C-64 -100 -58 -108 -54 -116 Z";
  const ey = -122;
  const fecha = expr === "mastiga" || expr === "feliz" || pisca > 0.7;
  const olho = (l: number) => {
    const x = l * 23;
    if (fecha) return <path key={l} d={`M${x - 9} ${ey + 3} Q${x} ${ey - 9} ${x + 9} ${ey + 3}`} stroke={L} strokeWidth={4.4} fill="none" strokeLinecap="round" />;
    if (expr === "susto") return <g key={l}><ellipse cx={x} cy={ey} rx={10} ry={13} fill="#fffaf0" stroke={L} strokeWidth={3.4} /><circle cx={x} cy={ey + 1} r={4} fill={L} /></g>;
    const cid = `${id}so${l}`;
    return (
      <g key={l}>
        <clipPath id={cid}><path d={`M${x - 14} ${ey - 2 + l * 2} L${x + 14} ${ey - 2 - l * 2} L${x + 14} ${ey + 16} L${x - 14} ${ey + 16} Z`} transform={`scale(1 1)`} /></clipPath>
        <g clipPath={`url(#${cid})`}><ellipse cx={x} cy={ey} rx={8} ry={10.5} fill={L} /><circle cx={x - 2} cy={ey + 2} r={2.6} fill="#fff" /></g>
        <path d={`M${x - 11} ${ey - 2 + l * 2} L${x + 11} ${ey - 2 - l * 2}`} stroke={L} strokeWidth={4} strokeLinecap="round" />
      </g>
    );
  };
  const abre = expr === "susto" ? 0.8 : expr === "feliz" ? 0.6 : cl(boca);
  return (
    <g>
      <ellipse cx={0} cy={3} rx={80} ry={10} fill={L} opacity={0.14} />
      {/* rabo enrolado na frente */}
      <g transform={`rotate(${f1(Math.sin(a * 2.4) * 3)} 34 -20)`}>
        <path d={RABO} fill={cor} stroke={L} strokeWidth={SW} strokeLinejoin="round" />
      </g>
      {/* corpo */}
      <path d="M-46 -8 C-56 -40 -40 -86 0 -88 C40 -86 56 -40 46 -8 C30 2 -30 2 -46 -8 Z" fill={cor} stroke={L} strokeWidth={SW} strokeLinejoin="round" />
      {[-1, 1].map((l) => <path key={l} d={`M${l * 30} -4 C${l * 58} -6 ${l * 60} -40 ${l * 36} -46`} fill={cor} stroke={L} strokeWidth={SW} strokeLinejoin="round" />)}
      <path d="M-22 -80 C-24 -50 -16 -20 0 -14 C16 -20 24 -50 22 -80 Z" fill={RAP.creme} stroke={L} strokeWidth={3} strokeLinejoin="round" />
      {/* patinhas */}
      {[-1, 1].map((l) => (
        <g key={l}>
          <path d={`M${l * 14} -40 L${l * 15} -6`} stroke={L} strokeWidth={21} strokeLinecap="round" />
          <path d={`M${l * 14} -40 L${l * 15} -6`} stroke={RAP.meia} strokeWidth={13} strokeLinecap="round" />
          <ellipse cx={l * 16} cy={-3} rx={12} ry={7} fill={RAP.meia} stroke={L} strokeWidth={3.4} />
        </g>
      ))}
      {/* o rabo dá a volta e passa na frente das patas, com a ponta creme */}
      <g transform={`rotate(${f1(Math.sin(a * 2.4) * 3)} 34 -20)`}>
        <clipPath id={`${id}sf`}><rect x={-70} y={-16} width={150} height={50} /></clipPath>
        <clipPath id={`${id}sr`}><path d={RABO} /></clipPath>
        <g clipPath={`url(#${id}sf)`}>
          <path d={RABO} fill={cor} stroke={L} strokeWidth={SW} strokeLinejoin="round" />
          <g clipPath={`url(#${id}sr)`}><path d="M-10 -20 C-16 -4 -14 10 -6 30 L-70 30 L-70 -20 Z" fill={RAP.creme} /></g>
          <path d={RABO} fill="none" stroke={L} strokeWidth={SW} strokeLinejoin="round" />
        </g>
      </g>
      {/* cabeça */}
      <g>
        {[-1, 1].map((l) => (
          <g key={l} transform={`rotate(${l * (expr === "susto" ? 26 : 8) + tilt * (l > 0 ? 1 : -0.4)} ${l * 34} -150)`}>
            <path d={`M${l * 18} -152 C${l * 22} -170 ${l * 32} -184 ${l * 46} -194 C${l * 54} -178 ${l * 56} -160 ${l * 52} -140 Z`} fill={l < 0 ? cor : cor} stroke={L} strokeWidth={SW} strokeLinejoin="round" />
            <path d={`M${l * 28} -152 C${l * 31} -164 ${l * 37} -174 ${l * 44} -181 C${l * 48} -170 ${l * 48} -160 ${l * 45} -150 Z`} fill={RAP.interior} />
            {l > 0 && selo && <g transform="translate(52 -178)"><SeloNotif txt={selo} r={15} /></g>}
          </g>
        ))}
        <path d={CAB} fill={cor} stroke={L} strokeWidth={SW} strokeLinejoin="round" />
        <clipPath id={`${id}sc`}><path d={CAB} /></clipPath>
        <g clipPath={`url(#${id}sc)`}>
          <path d="M-70 -98 C-50 -104 -30 -110 -16 -106 C-10 -96 -6 -92 0 -92 C6 -92 10 -96 16 -106 C30 -110 50 -104 70 -98 L70 -60 L-70 -60 Z" fill={RAP.creme} />
          <path d="M-30 -160 C-14 -166 14 -166 30 -160" stroke="#fff" strokeWidth={3} fill="none" opacity={0.35} />
          <path d="M-8 -166 L0 -146 L8 -166 Z" fill={cor2} opacity={0.7} />
        </g>
        <path d={CAB} fill="none" stroke={L} strokeWidth={SW} strokeLinejoin="round" />
        <g opacity={0.6}><ellipse cx={-36} cy={-102} rx={8} ry={5} fill={RAP.rosa} /><ellipse cx={36} cy={-102} rx={8} ry={5} fill={RAP.rosa} /></g>
        {expr === "mastiga" && [-1, 1].map((l) => <ellipse key={l} cx={l * 30} cy={-94} rx={14} ry={11} fill={RAP.creme} stroke={L} strokeWidth={3} />)}
        {olho(-1)}{olho(1)}
        <ellipse cx={0} cy={-98} rx={8} ry={6} fill={L} />
        <circle cx={-2.5} cy={-100} r={2} fill="#fff" opacity={0.8} />
        {abre > 0.15 ? (
          <g strokeLinejoin="round">
            <path d={`M-10 -86 Q0 -82 10 -86 Q8 ${f1(-86 + 18 * abre)} 0 ${f1(-86 + 18 * abre)} Q-8 ${f1(-86 + 18 * abre)} -10 -86 Z`} fill={CEL.boca} stroke={L} strokeWidth={3.2} />
            {abre > 0.4 && <ellipse cx={0} cy={-86 + 18 * abre - 4} rx={5} ry={2.6} fill={CEL.lingua} />}
          </g>
        ) : expr === "travessa" ? (
          <path d="M-10 -88 q5 6 10 0 q5 6 12 -3" stroke={L} strokeWidth={3.2} fill="none" strokeLinecap="round" />
        ) : (
          <path d="M-10 -88 q5 6 10 0 q5 6 10 0" stroke={L} strokeWidth={3.2} fill="none" strokeLinecap="round" />
        )}
        {objBoca && <g transform="translate(0 -78)">{objBoca}</g>}
      </g>
    </g>
  );
};

// ================================================================== JÓ
type Pre = Omit<Pessoa2Props, "id">;
/** Jó idoso: cabelo curto branco, barba longa branca, túnica terrosa, manto capa marrom. Uso: <Pessoa2 id="jo" {...JO} /> */
export const JO: Pre = {
  tunica: "#c49a6c", faixa: "#775638", manto: { tipo: "capa", cor: "#8d6a4a", cor2: "#775638" }, cabeloTipo: "curto", cabelo: "#f1ece2",
  barba: "longa", barbaCor: "#f1ece2", pele: PELE.morena,
};
/** mão de joinha (punho com polegar pra cima). Origem = centro da mão. */
export const Joinha: React.FC<{ pele?: string; l?: number }> = ({ pele = PELE.morena, l = 1 }) => (
  <g transform={`scale(${l} 1)`} strokeLinejoin="round" strokeLinecap="round">
    <path d="M-6 -12 C-8 -24 -6 -38 2 -38 C9 -38 9 -26 7 -14 Z" fill={pele} stroke={L} strokeWidth={SW} />
    <rect x={-16} y={-16} width={32} height={30} rx={11} fill={pele} stroke={L} strokeWidth={SW} />
    <path d="M-15 -6 L4 -6 M-15 3 L4 3" stroke={L} strokeWidth={2.6} opacity={0.7} />
  </g>
);
/**
 * Jó pronto (Pessoa2 com JO). Pés na origem, altura ≈ 372. `joinha` troca a mão direita por um joinha;
 * `maoNoPeito` põe a mão esquerda no peito. Demais props = Pessoa2 (expr, maoD, vira…).
 */
export const Jo: React.FC<Omit<Pessoa2Props, "id"> & { id?: string; joinha?: boolean; maoNoPeito?: boolean }> = ({ id = "jo", joinha, maoNoPeito, ...p }) => (
  <g>
    <Pessoa2 id={id} {...JO} expr="sorri" {...p}
      maoE={p.maoE ?? (maoNoPeito ? [-12, -186] : undefined)}
      maoD={p.maoD ?? (joinha ? [86, -206] : undefined)}
      objD={joinha ? <g transform="translate(6 -2)"><Joinha pele={p.pele ?? JO.pele} /></g> : p.objD} />
    {/* rugas (pés de galinha) */}
    {!p.vira && !p.incl && <Fio d="M-44 -306 l-7 -3 M-44 -299 l-8 1 M44 -306 l7 -3 M44 -299 l8 1 M-12 -330 q12 -4 24 0" sw={2.4} op={0.45} cor={L} />}
  </g>
);

// ================================================================== OBJETOS
/**
 * Celular simples pra mão (não é o Terceiro). Centro na origem; 72×132.
 * rola = px rolados (os quadradinhos de vídeo sobem). paleta "azul" (dele) / "rosa" (dela). brilho 0..1 halo azul.
 */
export const CelularMao: React.FC<{ id?: string; rola?: number; paleta?: "azul" | "rosa"; brilho?: number; w?: number }> = ({ id = "cm", rola = 0, paleta = "azul", brilho = 0, w = 72 }) => {
  const h = w * 1.83, s = w / 72;
  const cores = paleta === "azul" ? ["#f2c14e", "#f08a6b", "#8ad08a", "#c79bf0", "#ff9fb5"] : ["#ff9fb5", "#8ad08a", "#f2c14e", "#7fd3ff", "#f08a6b"];
  const passo = 44 * s, n = 6, base = ((rola % passo) + passo) % passo;
  const ini = Math.floor(rola / passo);
  return (
    <g>
      <GradLuz />
      {brilho > 0 && <ellipse rx={w * 2.4} ry={h * 1.4} fill="url(#t3azul)" opacity={brilho} />}
      <defs>
        <linearGradient id={`${id}g`} x1="0" y1="0" x2="0.3" y2="1"><stop offset="0" stopColor={CEL.tela1} /><stop offset="1" stopColor={CEL.tela2} /></linearGradient>
        <clipPath id={`${id}c`}><rect x={-w / 2 + 6} y={-h / 2 + 6} width={w - 12} height={h - 12} rx={10 * s} /></clipPath>
      </defs>
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={14 * s} fill={CEL.corpo} stroke={L} strokeWidth={SW} />
      <rect x={-w / 2 + 6} y={-h / 2 + 6} width={w - 12} height={h - 12} rx={10 * s} fill={`url(#${id}g)`} />
      <g clipPath={`url(#${id}c)`}>
        {Array.from({ length: n }, (_, i) => {
          const y = -h / 2 + 12 * s + i * passo - base;
          const c = cores[(((i + ini) % cores.length) + cores.length) % cores.length];
          return (
            <g key={i} transform={`translate(0 ${f1(y)})`}>
              <rect x={-w / 2 + 12 * s} y={0} width={w - 24 * s} height={34 * s} rx={5 * s} fill={c} stroke={L} strokeWidth={2.4} />
              <path d={`M${-5 * s} ${9 * s} L${7 * s} ${17 * s} L${-5 * s} ${25 * s} Z`} fill="#fff" />
            </g>
          );
        })}
        <path d={`M${-w / 2} ${h * 0.2} L${w / 2} ${-h * 0.1} L${w / 2} ${h * 0.02} L${-w / 2} ${h * 0.32} Z`} fill="#fff" opacity={0.15} />
      </g>
      <rect x={-12 * s} y={-h / 2 + 10 * s} width={24 * s} height={7 * s} rx={3.5 * s} fill={CEL.borda} />
    </g>
  );
};

/** Relógio digital de criado-mudo. Base no centro de baixo (0,0); 200×96. `pisca`: some os dois-pontos (true) ou opacidade dos dígitos (0..1). */
export const RelogioDigital: React.FC<{ txt?: string; pisca?: boolean | number; cor?: string; w?: number }> = ({ txt = "23:47", pisca = false, cor = "#ff6a4a", w = 200 }) => {
  const s = w / 200;
  const opD = typeof pisca === "number" ? 1 - cl(pisca) * 0.85 : 1;
  const [hh, mm] = txt.includes(":") ? txt.split(":") : [txt, ""];
  return (
    <g transform={`scale(${s})`}>
      <ellipse cx={4} cy={2} rx={104} ry={8} fill={L} opacity={0.15} />
      <rect x={-80} y={-12} width={20} height={12} rx={4} fill="#26262c" stroke={L} strokeWidth={3.4} />
      <rect x={60} y={-12} width={20} height={12} rx={4} fill="#26262c" stroke={L} strokeWidth={3.4} />
      <path d="M-100 -12 L-92 -96 C-91 -104 -84 -108 -76 -108 L76 -108 C84 -108 91 -104 92 -96 L100 -12 Z" fill="#33333b" stroke={L} strokeWidth={SW} strokeLinejoin="round" />
      <rect x={-80} y={-96} width={160} height={70} rx={10} fill="#141418" stroke={L} strokeWidth={3} />
      <rect x={-72} y={-88} width={144} height={54} rx={8} fill={cor} opacity={0.12} />
      <g opacity={opD} fontFamily={FONTE.titulo} fontSize={56} textAnchor="middle" fill={cor} style={{ letterSpacing: 2 }}>
        <text x={-38} y={-41}>{hh}</text>
        {mm && <text x={40} y={-41}>{mm}</text>}
        {mm && pisca !== true && <g><circle cx={1} cy={-70} r={4.6} /><circle cx={1} cy={-52} r={4.6} /></g>}
      </g>
      <path d="M-74 -92 L-30 -92" stroke="#fff" strokeWidth={3} opacity={0.18} strokeLinecap="round" />
    </g>
  );
};

/** Bíblia aberta com luz dourada. Centro na origem; ≈ 320×170. luz 0..1, a = tempo (raios e brilhos), titulo = texto na página da esquerda (ex.: "CÂNTICOS"). */
export const BibliaDourada: React.FC<{ luz?: number; a?: number; titulo?: string; s?: number }> = ({ luz = 1, a = 0, titulo, s = 1 }) => (
  <g transform={`scale(${s})`}>
    <GradLuz />
    {luz > 0 && (
      <g opacity={luz}>
        <ellipse cx={0} cy={-90} rx={260} ry={200} fill="url(#t3ouro)" />
        <g transform="translate(0 -60)">
          {Array.from({ length: 9 }, (_, i) => {
            const ang = -90 + (i - 4) * 17 + Math.sin(a * 0.8 + i) * 3;
            const comp = 190 + 40 * Math.sin(a * 1.3 + i * 1.7);
            return <path key={i} transform={`rotate(${f1(ang)})`} d={`M0 -8 L${f1(comp)} -20 L${f1(comp)} 20 L0 8 Z`} fill="#fff3c4" opacity={0.32} />;
          })}
        </g>
      </g>
    )}
    <ellipse cx={4} cy={92} rx={150} ry={12} fill={L} opacity={0.14} />
    {/* capa */}
    <path d="M-164 -62 Q-84 -84 0 -60 Q84 -84 164 -62 L164 84 Q84 64 0 86 Q-84 64 -164 84 Z" fill="#8f3427" stroke={L} strokeWidth={SW} strokeLinejoin="round" />
    <path d="M-156 74 Q-84 56 0 76 Q84 56 156 74" stroke={DOUR.c} strokeWidth={3} fill="none" />
    {/* páginas (bloco) */}
    {[-1, 1].map((l) => (
      <g key={l} transform={`scale(${l} 1)`}>
        <path d="M0 -58 Q-74 -84 -150 -64 L-150 74 Q-74 56 0 78 Z" fill="#f3e2bd" stroke={L} strokeWidth={3} strokeLinejoin="round" />
        <path d="M0 -66 Q-74 -92 -146 -72 L-146 66 Q-74 48 0 72 Z" fill="#fffaf0" stroke={L} strokeWidth={SW} strokeLinejoin="round" />
        <path d="M-146 66 Q-74 48 0 72" stroke={DOUR.c} strokeWidth={3} fill="none" />
        <path d="M-18 -64 Q-6 -66 0 -66 L0 72 Q-8 68 -18 68 Z" fill={L} opacity={0.07} />
        <g stroke={L} strokeWidth={2.6} opacity={0.32} strokeLinecap="round">
          {(l < 0 && titulo ? [12, 26, 40] : [-34, -20, -6, 8, 22, 36]).map((y, i) => <path key={i} d={`M-128 ${y} Q-70 ${y - 14} -22 ${y + 2}`} />)}
        </g>
      </g>
    ))}
    {titulo && <text x={-74} y={-18} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={titulo.length > 8 ? 26 : 32} fill="#8f3427" transform="rotate(-5 -74 -18)">{titulo}</text>}
    {/* fitinha */}
    <path d="M6 72 L10 128 L18 116 L26 126 L20 72 Z" fill="#c8372d" stroke={L} strokeWidth={3.4} strokeLinejoin="round" />
    {luz > 0 && [[-90, -120, 0], [70, -150, 1.7], [130, -90, 3.1], [-140, -70, 4.2], [10, -190, 5.3]].map(([x, y, ph], i) => (
      <g key={i} transform={`translate(${x} ${y})`} opacity={luz * (0.4 + 0.6 * Math.abs(Math.sin(a * 2 + ph)))}><Cintila r={12 + 6 * Math.abs(Math.sin(a * 2 + ph))} /></g>
    ))}
  </g>
);

const INTERR = "M-56 -66 C-58 -122 54 -130 58 -68 C61 -26 4 -22 2 26";
/** "?" de luz dourada (≈ 150×240). Centro na origem. k 0..1 = aparece (traço se desenha e o ponto acende), a = tempo (cintila). */
export const InterrogacaoDourada: React.FC<{ k?: number; a?: number; s?: number }> = ({ k = 1, a = 0, s = 1 }) => {
  const kk = cl(k);
  const pulsa = 1 + 0.04 * Math.sin(a * 3);
  const ponto = cl((kk - 0.8) / 0.2);
  return (
    <g transform={`scale(${f1(s * pulsa)})`}>
      <GradLuz />
      <ellipse cx={0} cy={-10} rx={170} ry={200} fill="url(#t3ouro)" opacity={0.85 * kk} />
      <g fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path d={INTERR} stroke="#fff3c4" strokeWidth={64} opacity={0.5 * kk} filter="url(#bri2)" pathLength={1} strokeDasharray={`${kk} 1`} />
        <path d={INTERR} stroke={DOUR.escuro} strokeWidth={42} pathLength={1} strokeDasharray={`${kk} 1`} />
        <path d={INTERR} stroke={DOUR.c} strokeWidth={33} pathLength={1} strokeDasharray={`${kk} 1`} />
        <path d={INTERR} stroke="#fff6d8" strokeWidth={9} pathLength={1} strokeDasharray={`${kk * 0.85} 1`} transform="translate(-4 -4)" opacity={0.9} />
      </g>
      {ponto > 0 && (
        <g transform={`translate(2 86) scale(${f1(ponto)})`}>
          <circle r={36} fill="#fff3c4" opacity={0.5} filter="url(#bri2)" />
          <circle r={21} fill={DOUR.c} stroke={DOUR.escuro} strokeWidth={5} />
          <circle cx={-6} cy={-6} r={6} fill="#fff6d8" />
        </g>
      )}
      {[[-96, -100, 0], [92, -130, 1.3], [104, 30, 2.6], [-80, 60, 3.9], [30, -170, 5]].map(([x, y, ph], i) => {
        const tw = Math.abs(Math.sin(a * 2.2 + ph));
        return <g key={i} transform={`translate(${x} ${y}) rotate(${f1(a * 20 + i * 30)})`} opacity={kk * (0.3 + 0.7 * tw)}><Cintila r={10 + 10 * tw} /></g>;
      })}
    </g>
  );
};

/** Luz dourada de Deus (sem figura): halo suave + raios girando devagar + brilhos. Centro na origem. a = tempo, k 0..1 = acende, r = raio do núcleo (≈ alcance 1,8 r). */
export const LuzDeus: React.FC<{ a?: number; k?: number; r?: number }> = ({ a = 0, k = 1, r = 260 }) => {
  const kk = cl(k);
  if (kk <= 0) return null;
  const n = 16;
  return (
    <g opacity={kk} transform={`scale(${f1(0.6 + 0.4 * kk)})`}>
      <GradLuz />
      <circle r={r * 1.9} fill="url(#t3ouro)" opacity={0.75} />
      <g transform={`rotate(${f1(a * 6)})`}>
        {Array.from({ length: n }, (_, i) => {
          const comp = r * (i % 2 ? 1.25 : 1.75) * (1 + 0.06 * Math.sin(a * 1.5 + i));
          const lw = i % 2 ? 0.07 : 0.1;
          return <path key={i} transform={`rotate(${(360 / n) * i})`} d={`M0 0 L${f1(comp)} ${f1(-comp * lw)} Q${f1(comp * 1.04)} 0 ${f1(comp)} ${f1(comp * lw)} Z`} fill="#fff1b8" opacity={0.38} />;
        })}
      </g>
      <circle r={r * 0.55} fill="#fff8dc" opacity={0.85} filter="url(#bri2)" />
      <circle r={r * 0.32} fill="#fffdf3" opacity={0.95} filter="url(#bri2)" />
      {Array.from({ length: 8 }, (_, i) => {
        const ang = i * 0.785 + a * 0.3, rr = r * (0.75 + 0.3 * Math.sin(i * 2.1 + a * 0.7));
        const tw = Math.abs(Math.sin(a * 2 + i * 1.3));
        return <g key={i} transform={`translate(${f1(Math.cos(ang) * rr)} ${f1(Math.sin(ang) * rr)})`} opacity={0.35 + 0.65 * tw}><Cintila r={8 + 10 * tw} /></g>;
      })}
    </g>
  );
};

/** Aliança dourada (anel em leve perspectiva). Centro na origem; r = raio (padrão 70). desenha 0..1 = traço sendo desenhado. inclina = ry/rx. a = tempo (cintila). */
export const Alianca: React.FC<{ r?: number; desenha?: number; inclina?: number; a?: number; brilho?: boolean }> = ({ r = 70, desenha = 1, inclina = 0.8, a = 0, brilho = true }) => {
  const d = cl(desenha);
  const ry = r * inclina;
  const anel = `M0 ${f1(-ry)} A${r} ${f1(ry)} 0 1 1 -0.01 ${f1(-ry)}`;
  return (
    <g>
      <g fill="none" strokeLinecap="round">
        <path d={anel} stroke={L} strokeWidth={24} pathLength={1} strokeDasharray={`${d} 1`} />
        <path d={anel} stroke={DOUR.c} strokeWidth={15} pathLength={1} strokeDasharray={`${d} 1`} />
        <path d={anel} stroke="#d9a23a" strokeWidth={5} pathLength={1} strokeDasharray={`${d} 1`} transform="translate(0 4)" opacity={0.7} />
        {d > 0.3 && <path d={`M${f1(-r * 0.72)} ${f1(-ry * 0.5)} A${r} ${f1(ry)} 0 0 1 ${f1(-r * 0.2)} ${f1(-ry * 0.98)}`} stroke="#fff8dc" strokeWidth={4.4} opacity={0.9} />}
      </g>
      {brilho && d >= 1 && <g transform={`translate(${f1(r * 0.7)} ${f1(-ry * 0.72)})`} opacity={0.5 + 0.5 * Math.abs(Math.sin(a * 2.5))}><Cintila r={14} /></g>}
    </g>
  );
};

/** "Óculos de aliança": dois anéis dourados unidos (aliança com os olhos). Centro entre as lentes; cada anel r (padrão 40), lentes em x = ±(r+10). */
export const OculosAlianca: React.FC<{ r?: number; desenha?: number; a?: number }> = ({ r = 40, desenha = 1, a = 0 }) => {
  const dx = r + 10;
  return (
    <g>
      {[-1, 1].map((l) => <circle key={l} cx={l * dx} cy={0} r={r} fill="#fff6d6" opacity={0.25 * cl(desenha)} />)}
      <path d={`M-10 ${f1(-r * 0.25)} Q0 ${f1(-r * 0.5)} 10 ${f1(-r * 0.25)}`} stroke={L} strokeWidth={13} fill="none" strokeLinecap="round" opacity={cl(desenha * 2 - 1)} />
      <path d={`M-10 ${f1(-r * 0.25)} Q0 ${f1(-r * 0.5)} 10 ${f1(-r * 0.25)}`} stroke={DOUR.c} strokeWidth={6} fill="none" strokeLinecap="round" opacity={cl(desenha * 2 - 1)} />
      {[-1, 1].map((l) => <g key={l} transform={`translate(${l * dx} 0)`}><Alianca r={r} inclina={1} desenha={desenha} a={a + l} brilho={l > 0} /></g>)}
    </g>
  );
};

/**
 * Cordão de três dobras: fio creme (ele), coral (ela), dourado (Deus). Centro na origem, horizontal, comprimento `larg`.
 * tranca 0..1: de 3 fios soltos paralelos a trançados (a trança avança da esquerda pra direita). puxa 0..1: tensão (estica, aperta, treme). a = tempo (tremor).
 */
export const Cordao3: React.FC<{ tranca?: number; larg?: number; puxa?: number; a?: number; grossura?: number }> = ({ tranca = 1, larg = 600, puxa = 0, a = 0, grossura = 16 }) => {
  const tr = cl(tranca), pu = cl(puxa);
  const Lx = larg * (1 + 0.04 * pu);
  const A = 20 * (1 - 0.35 * pu), lambda = 120 * (1 - 0.1 * pu);
  const cores = [FIOS.ele, FIOS.ela, FIOS.deus];
  const tremor = (x: number) => pu * 3.2 * Math.sin(a * 55 + x * 0.05);
  const y = (i: number, x: number) => {
    const ph = (2 * Math.PI * x) / lambda + (2 * Math.PI * i) / 3;
    const solto = (i - 1) * 54 + Math.sin(x * 0.012 + i * 2) * 10;
    // a trança corre da esquerda pra direita (zona de transição de 260 px)
    const u = cl((tr * (Lx + 260) - (x + Lx / 2)) / 260), t = u * u * (3 - 2 * u);
    return lerp(solto, A * Math.sin(ph), t) + tremor(x);
  };
  const prof = (i: number, x: number) => Math.cos((2 * Math.PI * x) / lambda + (2 * Math.PI * i) / 3);
  const N = Math.ceil(Lx / 4);
  type Pedaco = { i: number; frente: boolean; pts: Pt[] };
  const pedacos: Pedaco[] = [];
  for (let i = 0; i < 3; i++) {
    let atual: Pedaco | null = null;
    for (let j = 0; j <= N; j++) {
      const x = -Lx / 2 + (Lx * j) / N;
      const fr = prof(i, x) >= 0;
      const pt: Pt = [x, y(i, x)];
      if (!atual || atual.frente !== fr) {
        if (atual) { atual.pts.push(pt); pedacos.push(atual); }
        atual = { i, frente: fr, pts: atual ? [atual.pts[atual.pts.length - 1], pt] : [pt] };
      } else atual.pts.push(pt);
    }
    if (atual) pedacos.push(atual);
  }
  const caminho = (pts: Pt[]) => "M" + pts.map((p) => `${f1(p[0])} ${f1(p[1])}`).join(" L");
  const ordem = tr < 0.25 ? pedacos : [...pedacos.filter((p) => !p.frente), ...pedacos.filter((p) => p.frente)];
  const fibra = (p: Pedaco) => {
    const out: string[] = [];
    for (let j = 2; j < p.pts.length - 1; j += 5) {
      const [x, yy] = p.pts[j];
      out.push(`M${f1(x - 4)} ${f1(yy - grossura * 0.3)} L${f1(x + 3)} ${f1(yy + grossura * 0.3)}`);
    }
    return out.join(" ");
  };
  const amarra = tr > 0.85;
  return (
    <g>
      {/* pontas desfiadas */}
      {[-1, 1].map((l) => (
        <g key={l}>
          {[0, 1, 2].map((i) => {
            const x0 = (l * Lx) / 2, y0 = y(i, x0);
            return <path key={i} d={`M${f1(x0)} ${f1(y0)} q${l * 10} ${(i - 1) * 4} ${l * 20} ${(i - 1) * 9 + 2}`} stroke={L} strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.8} />;
          })}
        </g>
      ))}
      <g fill="none" strokeLinejoin="round">
        {ordem.map((p, k) => (
          <g key={k}>
            <path d={caminho(p.pts)} stroke={L} strokeWidth={grossura + 8} strokeLinecap="butt" />
            <path d={caminho(p.pts)} stroke={cores[p.i]} strokeWidth={grossura} strokeLinecap="butt" />
            <path d={fibra(p)} stroke={L} strokeWidth={2.2} opacity={0.32} strokeLinecap="round" />
            {p.i === 2 && <path d={caminho(p.pts)} stroke="#fff6d0" strokeWidth={3} opacity={0.6} transform="translate(0 -3)" strokeLinecap="butt" />}
          </g>
        ))}
      </g>
      {/* pontas arredondadas */}
      {[-1, 1].map((l) => [0, 1, 2].map((i) => {
        const x0 = (l * Lx) / 2;
        return <circle key={`${l}${i}`} cx={x0} cy={y(i, x0)} r={grossura / 2 + 2} fill={cores[i]} stroke={L} strokeWidth={3.4} />;
      }))}
      {amarra && [-1, 1].map((l) => {
        const x0 = (l * Lx) / 2 - l * 26;
        return (
          <g key={l} opacity={cl((tr - 0.85) / 0.15)} transform={`translate(${f1(x0)} ${f1(tremor(x0))})`}>
            <rect x={-12} y={-A - 16} width={24} height={2 * A + 32} rx={9} fill="#b47543" stroke={L} strokeWidth={3.4} />
            <path d={`M-12 ${-A / 2} L12 ${-A / 2 - 5} M-12 ${A / 2} L12 ${A / 2 - 5}`} stroke={L} strokeWidth={2.2} opacity={0.5} />
          </g>
        );
      })}
      {pu > 0.2 && [-1, 1].map((l) => (
        <Fio key={l} d={`M${f1((l * Lx) / 2 + l * 34)} -30 l${l * 14} -8 M${f1((l * Lx) / 2 + l * 38)} 0 l${l * 18} 0 M${f1((l * Lx) / 2 + l * 34)} 30 l${l * 14} 8`} sw={4} op={cl((pu - 0.2) * 2)} cor={L} />
      ))}
    </g>
  );
};

/** Cacho de uvas. Origem = ponto onde o cabinho pendura (o cacho fica pra baixo, ≈ 130×190). comido 0..1 tira bagos um a um; murcha 0..1. */
export const Uvas: React.FC<{ comido?: number; murcha?: number; seed?: number; s?: number; cor?: string }> = ({ comido = 0, murcha = 0, seed = 1, s = 1, cor = "#7b4b94" }) => {
  const fileiras = [4, 4, 3, 3, 2, 1];
  const bagos: Pt[] = [];
  fileiras.forEach((n, row) => {
    for (let j = 0; j < n; j++) bagos.push([(j - (n - 1) / 2) * 29 + (row % 2 ? 3 : -3), 48 + row * 25]);
  });
  const r = rng(seed * 13 + 5);
  const ordem = bagos.map((_, i) => i).sort((x, y) => (bagos[y][1] - bagos[x][1]) + (r() - 0.5) * 40 - (x - y) * 0);
  const total = bagos.length;
  const sai = cl(comido) * total;
  const corB = mix(cor, "#8a7068", murcha * 0.8);
  const rb = 16 * (1 - 0.25 * murcha);
  return (
    <g transform={`scale(${s})`}>
      <path d="M0 0 C2 12 -2 22 0 36" stroke={L} strokeWidth={9} fill="none" strokeLinecap="round" />
      <path d="M0 0 C2 12 -2 22 0 36" stroke="#8a5631" strokeWidth={4} fill="none" strokeLinecap="round" />
      <g transform={`translate(6 16) rotate(${f1(-20 + murcha * 50)})`}>
        <path d="M0 0 C10 -18 40 -22 52 -6 C44 10 18 14 0 0 Z" fill={mix("#7fae5e", "#a88a4a", murcha)} stroke={L} strokeWidth={3.4} strokeLinejoin="round" />
        <Fio d="M2 -1 C16 -6 30 -8 46 -6" sw={2.2} op={0.5} cor={L} />
      </g>
      {[...bagos.keys()].reverse().map((i) => {
        const pos = ordem.indexOf(i);
        const ks = cl(sai - pos);
        if (ks >= 1) return null;
        const esc = 1 - ks;
        const [x, y] = bagos[i];
        return (
          <g key={i} transform={`translate(${x} ${y}) scale(${f1(esc)})`}>
            <circle r={rb} fill={corB} stroke={L} strokeWidth={3.4} />
            <circle cx={-rb * 0.35} cy={-rb * 0.38} r={rb * 0.28} fill="#fff" opacity={0.7 - murcha * 0.4} />
            {murcha > 0.3 && <Fio d={`M${-rb * 0.5} ${rb * 0.1} q${rb * 0.5} ${-rb * 0.3} ${rb} 0`} sw={2} op={0.5} cor={L} />}
          </g>
        );
      })}
    </g>
  );
};

/** Videira (tronco + galhos com folhas e cachos). Base do tronco na origem; ≈ 420×330. murcha 0..1; comido 0..1 (ou um por cacho); cachos 1..3. */
export const Videira: React.FC<{ murcha?: number; comido?: number | number[]; cachos?: number; a?: number }> = ({ murcha = 0, comido = 0, cachos = 3, a = 0 }) => {
  const m = cl(murcha);
  const verde = mix("#7fae5e", "#a88a4a", m), verde2 = mix("#5f8f45", "#8a6c3a", m);
  const sag = (x: number) => (Math.abs(x) / 200) ** 2 * 40 * m;
  const galho = (l: number) => `M0 -250 C${l * 60} -262 ${l * 120} ${f1(-262 + sag(120))} ${l * 200} ${f1(-256 + sag(200))}`;
  const folhas: [number, number, number][] = [[-170, -270, -30], [-110, -282, 10], [-40, -276, -10], [50, -284, 20], [120, -274, -20], [180, -266, 30], [-10, -230, 160]];
  const cachoPos: Pt[] = [[-120, -252], [30, -258], [150, -250]];
  const com = (i: number) => (Array.isArray(comido) ? comido[i] ?? 0 : comido);
  return (
    <g>
      <ellipse cx={4} cy={3} rx={60} ry={9} fill={L} opacity={0.14} />
      {/* tronco torcido */}
      <path d="M-14 0 C-8 -60 -22 -120 -8 -170 C2 -210 -10 -236 -4 -254 L10 -250 C6 -230 18 -206 10 -166 C0 -118 14 -60 14 0 Z" fill="#8a5631" stroke={L} strokeWidth={SW} strokeLinejoin="round" />
      <Fio d="M-2 -30 C2 -70 -8 -110 2 -150 M4 -180 C8 -200 2 -220 4 -240" sw={2.4} op={0.45} cor={L} />
      {[-1, 1].map((l) => (
        <g key={l} fill="none" strokeLinecap="round">
          <path d={galho(l)} stroke={L} strokeWidth={15} />
          <path d={galho(l)} stroke="#9a6740" strokeWidth={8} />
        </g>
      ))}
      {/* gavinhas */}
      <Fio d={`M-150 ${f1(-262 + sag(150))} c-6 -14 8 -22 12 -10 c3 8 -6 10 -6 4 M90 ${f1(-266 + sag(90))} c4 -16 18 -14 16 -2 c-2 7 -10 5 -8 0`} sw={3} op={0.9} cor={verde2} />
      {cachoPos.slice(0, cachos).map(([x, y], i) => (
        <g key={i} transform={`translate(${x} ${f1(y + sag(x))}) rotate(${f1(Math.sin(a * 1.5 + i) * 3)})`}><Uvas comido={com(i)} murcha={m} seed={i + 2} s={0.8} /></g>
      ))}
      {folhas.map(([x, y, rot], i) => (
        <g key={i} transform={`translate(${x} ${f1(y + sag(x))}) rotate(${f1(rot + m * (x < 0 ? -40 : 40) + Math.sin(a * 1.2 + i) * 3)}) scale(${f1(1 - 0.2 * m)})`}>
          <path d="M0 0 C-20 -6 -36 -24 -30 -40 C-24 -46 -16 -44 -12 -40 C-12 -54 0 -62 10 -54 C16 -60 30 -56 30 -44 C38 -40 40 -28 30 -20 C20 -6 8 -2 0 0 Z" fill={verde} stroke={L} strokeWidth={3.6} strokeLinejoin="round" />
          <Fio d="M0 0 L2 -48 M1 -20 L-20 -34 M1 -24 L24 -36" sw={2.2} op={0.45} cor={L} />
        </g>
      ))}
    </g>
  );
};

/** Coração com brilho. Centro na origem; ≈ 104×90 em s=1. */
export const Coracao: React.FC<{ s?: number; cor?: string }> = ({ s = 1, cor = "#e8574d" }) => (
  <g transform={`scale(${s})`}>
    <path d="M0 40 C-44 12 -56 -16 -42 -34 C-28 -50 -6 -44 0 -26 C6 -44 28 -50 42 -34 C56 -16 44 12 0 40 Z" fill={cor} stroke={L} strokeWidth={SW} strokeLinejoin="round" />
    <path d="M-30 -24 C-28 -34 -18 -36 -12 -32" stroke="#fff" strokeWidth={4.4} fill="none" strokeLinecap="round" opacity={0.75} />
  </g>
);

/** Ondinhas de calor subindo (contínuo). Origem = base, centro; sobe até `alt`. a = tempo. */
export const Calor: React.FC<{ a: number; n?: number; alt?: number; larg?: number; cor?: string }> = ({ a, n = 5, alt = 220, larg = 200, cor = "#f08a4b" }) => (
  <g fill="none" strokeLinecap="round">
    {Array.from({ length: n }, (_, i) => {
      const x = n > 1 ? (i / (n - 1) - 0.5) * larg : 0;
      const ph = (a * 0.6 + i * 0.37) % 1;
      const y0 = -ph * alt;
      const pts = Array.from({ length: 9 }, (_, j) => `${f1(x + Math.sin(j * 0.9 + a * 4 + i) * 9)} ${f1(y0 - j * 9)}`);
      const op = Math.sin(ph * Math.PI);
      return (
        <g key={i} opacity={op}>
          <path d={`M${pts.join(" L")}`} stroke={L} strokeWidth={11} opacity={0.5} />
          <path d={`M${pts.join(" L")}`} stroke={cor} strokeWidth={6} />
        </g>
      );
    })}
  </g>
);

/** Cristal de gelo (floco). Centro na origem, raio r. n > 1 = aglomerado de flocos em volta. a = tempo (gira devagar). */
export const Gelo: React.FC<{ r?: number; a?: number; n?: number }> = ({ r = 28, a = 0, n = 1 }) => {
  const floco = (rr: number, rot: number, k: number) => (
    <g key={k} transform={`rotate(${f1(rot)})`} strokeLinecap="round" fill="none">
      {[0, 1].map((camada) => (
        <g key={camada} stroke={camada ? "#d7f1ff" : L} strokeWidth={camada ? 4.6 : 10}>
          {Array.from({ length: 6 }, (_, i) => (
            <g key={i} transform={`rotate(${i * 60})`}>
              <path d={`M0 0 L0 ${-rr}`} />
              <path d={`M0 ${-rr * 0.55} L${-rr * 0.28} ${-rr * 0.8} M0 ${-rr * 0.55} L${rr * 0.28} ${-rr * 0.8}`} />
            </g>
          ))}
        </g>
      ))}
      <circle r={rr * 0.16} fill="#fff" stroke={L} strokeWidth={2.4} />
    </g>
  );
  if (n <= 1) return floco(r, a * 20, 0);
  const pos: [number, number, number][] = [[0, 0, 1], [r * 1.9, -r * 0.8, 0.6], [-r * 1.7, -r * 1.1, 0.7], [r * 0.8, r * 1.7, 0.55], [-r * 1.5, r * 1.2, 0.5], [r * 2.4, r * 0.9, 0.45]];
  return <g>{pos.slice(0, n).map(([x, y, s], i) => <g key={i} transform={`translate(${f1(x)} ${f1(y)})`}>{floco(r * s, a * 20 * (i % 2 ? -1 : 1) + i * 17, i)}</g>)}</g>;
};

/** Cartão de enquete (papel). Centro na origem; w × 150. txt aceita "\n". icone "coracao" | "celular". marcado 0..1 acende o check. */
export const PlacaEnquete: React.FC<{ txt: string; icone?: "coracao" | "celular"; marcado?: number; w?: number; destaque?: number }> = ({ txt, icone = "coracao", marcado = 0, w = 470, destaque = 0 }) => {
  const h = 150, linhas = txt.split("\n");
  const tam = linhas.length > 1 ? 44 : 52;
  const mk = cl(marcado);
  return (
    <g>
      <rect x={-w / 2 + 6} y={-h / 2 + 9} width={w} height={h} rx={28} fill={L} opacity={0.16} />
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={28} fill="#fffaf0" stroke={destaque > 0 ? mix(L, "#e0a92e", destaque) : L} strokeWidth={SW + destaque * 3} />
      <g transform={`translate(${-w / 2 + 74} 0)`}>
        <circle r={50} fill={icone === "coracao" ? "#fde1dc" : "#dcefff"} stroke={L} strokeWidth={SW} />
        {icone === "coracao" ? <g transform="translate(0 2)"><Coracao s={0.62} /></g> : (
          <g>
            <rect x={-20} y={-34} width={40} height={68} rx={9} fill={CEL.corpo} stroke={L} strokeWidth={3.4} />
            <rect x={-14} y={-28} width={28} height={56} rx={5} fill={CEL.tela1} />
            <circle cx={-5} cy={-6} r={3} fill={L} /><circle cx={5} cy={-6} r={3} fill={L} />
            <path d="M-5 6 q5 4 10 0" stroke={L} strokeWidth={2.4} fill="none" strokeLinecap="round" />
          </g>
        )}
      </g>
      <text x={-w / 2 + 140} y={(linhas.length > 1 ? -8 : 18)} fontFamily={FONTE.titulo} fontSize={tam} fill={L}>
        {linhas.map((t, i) => <tspan key={i} x={-w / 2 + 140} dy={i ? tam * 1.02 : 0}>{t}</tspan>)}
      </text>
      <g transform={`translate(${w / 2 - 44} 0)`}>
        <circle r={24} fill={mk > 0 ? mix("#fffaf0", "#5aa469", mk) : "#fffaf0"} stroke={L} strokeWidth={SW} />
        {mk > 0 && <path d="M-11 1 L-3 10 L13 -10" stroke="#fff" strokeWidth={6} fill="none" strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={`${mk} 1`} />}
      </g>
    </g>
  );
};

/** Balão de comentário estilo app, com seta grande pra baixo. Centro do balão na origem; w × 130 (+ seta ≈ 150 abaixo). a = tempo (seta quica). */
export const BalaoComentario: React.FC<{ txt?: string; w?: number; seta?: boolean; a?: number; avatar?: boolean }> = ({ txt = "RESPONDE AQUI", w = 560, seta = true, a = 0, avatar = true }) => {
  const h = 130;
  const tx = avatar ? -w / 2 + 128 : -w / 2 + 44;
  const tam = Math.min(58, ((w - (avatar ? 170 : 80)) / Math.max(6, txt.length)) * 1.85);
  const q = Math.abs(Math.sin(a * 4)) * 16;
  return (
    <g>
      <path d={`M${-w / 2 + 70} ${h / 2 - 2} L${-w / 2 + 54} ${h / 2 + 38} L${-w / 2 + 112} ${h / 2 - 2} Z`} fill="#fff" stroke={L} strokeWidth={SW} strokeLinejoin="round" />
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={44} fill="#fff" stroke={L} strokeWidth={SW} />
      <path d={`M${-w / 2 + 72} ${h / 2 - 4} L${-w / 2 + 108} ${h / 2 - 4}`} stroke="#fff" strokeWidth={8} />
      {avatar && (
        <g transform={`translate(${-w / 2 + 66} 0)`}>
          <circle r={38} fill="#f2b7a6" stroke={L} strokeWidth={SW} />
          <circle cy={-8} r={13} fill="#fffaf0" stroke={L} strokeWidth={3} />
          <path d="M-22 26 C-20 6 20 6 22 26" fill="#fffaf0" stroke={L} strokeWidth={3} />
        </g>
      )}
      <text x={tx} y={tam * 0.36} fontFamily={FONTE.titulo} fontSize={tam} fill={L}>{txt}</text>
      {seta && (
        <g transform={`translate(0 ${f1(h / 2 + 40 + q)})`}>
          <path d="M-26 0 L26 0 L26 56 L58 56 L0 118 L-58 56 L-26 56 Z" fill="#e0453a" stroke={L} strokeWidth={SW + 1} strokeLinejoin="round" />
          <path d="M-14 10 L-14 58" stroke="#fff" strokeWidth={4} opacity={0.4} strokeLinecap="round" />
        </g>
      )}
    </g>
  );
};

/**
 * Carimbo (tinta). Centro na origem. forma "redondo" (raio r) ou "retangulo" (largura w). txt aceita "\n".
 * k 0..1 = entrada: cai grande, amassa ao bater (k≈0,55) e assenta. rot em graus.
 */
export const CarimboSelo: React.FC<{ txt: string; cor?: string; forma?: "redondo" | "retangulo"; k?: number; rot?: number; r?: number; w?: number }> = ({ txt, cor = "#c8372d", forma = "retangulo", k = 1, rot = -9, r = 130, w }) => {
  const kk = cl(k);
  if (kk <= 0) return null;
  const s = kk < 0.55 ? lerp(2.3, 0.9, (kk / 0.55) ** 2) : kk < 0.8 ? lerp(0.9, 1.05, (kk - 0.55) / 0.25) : lerp(1.05, 1, (kk - 0.8) / 0.2);
  const sq = 0.14 * Math.sin(Math.PI * cl((kk - 0.5) / 0.35));
  const op = cl(kk * 3) * 0.92;
  const linhas = txt.split("\n");
  const maxC = Math.max(...linhas.map((t) => t.length));
  const ww = w ?? Math.max(260, maxC * 46 + 90);
  const tam = forma === "redondo" ? Math.min(64, (r * 1.5) / Math.max(4, maxC) * 1.7) : Math.min(78, ((ww - 70) / Math.max(3, maxC)) * 1.75);
  const hh = linhas.length * tam * 1.05 + 56;
  const falhas = rng(txt.length * 7 + 1);
  return (
    <g transform={`rotate(${rot}) scale(${f1(s * (1 + sq))} ${f1(s * (1 - sq))})`} opacity={op}>
      {forma === "redondo" ? (
        <g fill="none" stroke={cor}>
          <circle r={r} strokeWidth={10} />
          <circle r={r - 18} strokeWidth={4} />
          {[-1, 1].map((l) => <path key={l} transform={`translate(${l * (r - 40)} 0)`} d="M0 -9 L2.6 -2.8 L9 -2.8 L4 1.4 L6 8 L0 4 L-6 8 L-4 1.4 L-9 -2.8 L-2.6 -2.8 Z" fill={cor} stroke="none" />)}
        </g>
      ) : (
        <g fill="none" stroke={cor}>
          <rect x={-ww / 2} y={-hh / 2} width={ww} height={hh} rx={18} strokeWidth={10} />
          <rect x={-ww / 2 + 14} y={-hh / 2 + 14} width={ww - 28} height={hh - 28} rx={10} strokeWidth={4} />
        </g>
      )}
      <text textAnchor="middle" fontFamily={FONTE.titulo} fontSize={tam} fill={cor} y={tam * 0.36 - ((linhas.length - 1) * tam * 1.05) / 2}>
        {linhas.map((t, i) => <tspan key={i} x={0} dy={i ? tam * 1.05 : 0}>{t}</tspan>)}
      </text>
      {Array.from({ length: 9 }, (_, i) => {
        const fx = (falhas() - 0.5) * (forma === "redondo" ? r * 1.6 : ww * 0.9), fy = (falhas() - 0.5) * (forma === "redondo" ? r * 1.6 : hh * 0.8);
        return <circle key={i} cx={f1(fx)} cy={f1(fy)} r={f1(2 + falhas() * 4)} fill="#fffaf0" opacity={0.55} />;
      })}
    </g>
  );
};

/** Fita métrica amarela. Centro da fita na origem; estojo em x = −larg/2, gancho em +larg/2. txt = etiqueta em cima ("1 m"). */
export const FitaMetrica: React.FC<{ larg?: number; txt?: string }> = ({ larg = 520, txt = "1 m" }) => {
  const x0 = -larg / 2, x1 = larg / 2;
  const marcas: string[] = [];
  for (let x = x0 + 70; x < x1 - 10; x += 16) {
    const grande = Math.round((x - x0 - 70) / 16) % 5 === 0;
    marcas.push(`M${f1(x)} -16 L${f1(x)} ${grande ? -2 : -9}`);
  }
  const tam = 60;
  const tw = Math.max(140, txt.length * 34 + 40);
  return (
    <g>
      <rect x={x0 + 40} y={-17} width={larg - 40} height={34} fill="#ffe27a" stroke={L} strokeWidth={SW} />
      <path d={marcas.join(" ")} stroke={L} strokeWidth={2.6} />
      <path d={`M${f1(x1 - 2)} -24 L${f1(x1 + 12)} -24 L${f1(x1 + 12)} 24 L${f1(x1 - 2)} 24`} fill="#c3c8d2" stroke={L} strokeWidth={SW} strokeLinejoin="round" />
      <g transform={`translate(${f1(x0)} 0)`}>
        <rect x={-62} y={-60} width={124} height={120} rx={30} fill={DOUR.c} stroke={L} strokeWidth={SW} />
        <rect x={-50} y={-48} width={100} height={96} rx={22} fill="none" stroke="#d9a23a" strokeWidth={3} />
        <circle r={26} fill="#3a3d46" stroke={L} strokeWidth={SW} />
        <circle r={7} fill="#c3c8d2" stroke={L} strokeWidth={2.6} />
        <rect x={-14} y={54} width={28} height={14} rx={5} fill="#3a3d46" stroke={L} strokeWidth={3} />
      </g>
      <g transform="translate(0 -92)">
        <path d="M-14 36 L0 56 L14 36 Z" fill="#fffaf0" stroke={L} strokeWidth={SW} strokeLinejoin="round" />
        <rect x={-tw / 2} y={-38} width={tw} height={76} rx={20} fill="#fffaf0" stroke={L} strokeWidth={SW} />
        <path d="M-12 34 L12 34" stroke="#fffaf0" strokeWidth={6} />
        <text y={tam * 0.36} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={tam} fill={L}>{txt}</text>
      </g>
    </g>
  );
};

/** Despertador-timer "10 MIN". Centro do mostrador na origem; ≈ 230×260. k 0..1 = arco restante. toca 0..1 = treme (tocando). a = tempo. */
export const Relogio10: React.FC<{ txt?: string; sub?: string; k?: number; toca?: number; a?: number }> = ({ txt = "10", sub = "MIN", k = 1, toca = 0, a = 0 }) => {
  const R = 92, kk = cl(k);
  const tr = toca * Math.sin(a * 60) * 5;
  const arc = (frac: number) => {
    const ang = -Math.PI / 2 + frac * Math.PI * 2;
    const large = frac > 0.5 ? 1 : 0;
    return `M0 ${-R + 14} A${R - 14} ${R - 14} 0 ${large} 1 ${f1(Math.cos(ang) * (R - 14))} ${f1(Math.sin(ang) * (R - 14))}`;
  };
  return (
    <g transform={`rotate(${f1(tr)})`}>
      {[-1, 1].map((l) => (
        <g key={l}>
          <path d={`M${l * 50} 70 L${l * 66} 106`} stroke={L} strokeWidth={13} strokeLinecap="round" />
          <path d={`M${l * 50} 70 L${l * 66} 106`} stroke="#8a5631" strokeWidth={6} strokeLinecap="round" />
          <g transform={`rotate(${l * 38}) translate(0 ${-R - 6})`}>
            <path d="M-34 10 C-34 -26 34 -26 34 10 Z" fill={DOUR.c} stroke={L} strokeWidth={SW} strokeLinejoin="round" />
          </g>
        </g>
      ))}
      <rect x={-10} y={-R - 26} width={20} height={16} rx={5} fill="#8a5631" stroke={L} strokeWidth={3.4} />
      <circle r={R} fill="#f08a6b" stroke={L} strokeWidth={SW} />
      <circle r={R - 12} fill="#fffaf0" stroke={L} strokeWidth={3.4} />
      {kk > 0.001 && (kk >= 0.999 ? <circle r={R - 14} fill="none" stroke={DOUR.c} strokeWidth={12} opacity={0.9} /> : <path d={arc(kk)} fill="none" stroke={DOUR.c} strokeWidth={12} strokeLinecap="round" opacity={0.9} />)}
      <text y={14} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={78} fill={L}>{txt}</text>
      <text y={56} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={30} fill={L}>{sub}</text>
      {toca > 0.2 && <Fio d={`M${-R - 18} -40 l-18 -10 M${-R - 22} 0 l-20 0 M${R + 18} -40 l18 -10 M${R + 22} 0 l20 0`} sw={4} op={1} cor={L} />}
    </g>
  );
};

/** Ampulheta. Centro na origem; ≈ 140×230. k 0..1 = quanto da areia já caiu. */
export const Ampulheta: React.FC<{ k?: number; a?: number }> = ({ k = 0.4, a = 0 }) => {
  const kk = cl(k);
  const VIDRO = "M-48 -92 C-48 -40 -8 -22 -8 0 C-8 22 -48 40 -48 92 L48 92 C48 40 8 22 8 0 C8 -22 48 -40 48 -92 Z";
  const topoY = -80 + kk * 68, baseY = 88 - kk * 64;
  return (
    <g>
      <defs><clipPath id="t3amp"><path d={VIDRO} /></clipPath></defs>
      <path d={VIDRO} fill="#e6f4fb" opacity={0.7} />
      <g clipPath="url(#t3amp)">
        {kk < 1 && <rect x={-60} y={topoY} width={120} height={-topoY + 2} fill={DOUR.c} />}
        <path d={`M-60 92 L-60 ${f1(baseY + 20)} Q0 ${f1(baseY - 14)} 60 ${f1(baseY + 20)} L60 92 Z`} fill={DOUR.c} />
        {kk > 0 && kk < 1 && <path d={`M0 0 L0 ${f1(baseY)}`} stroke={DOUR.c} strokeWidth={4} strokeDasharray="6 5" strokeDashoffset={f1(-a * 60)} />}
      </g>
      <path d={VIDRO} fill="none" stroke={L} strokeWidth={SW} strokeLinejoin="round" />
      <path d="M-32 -80 C-32 -50 -14 -36 -12 -24" stroke="#fff" strokeWidth={4} fill="none" opacity={0.7} strokeLinecap="round" />
      {[-1, 1].map((l) => (
        <g key={l}>
          <rect x={-70} y={l > 0 ? 88 : -110} width={140} height={22} rx={8} fill="#8a5631" stroke={L} strokeWidth={SW} />
          <path d={`M-58 ${l > 0 ? 88 : -88} L-58 ${l > 0 ? -88 : 88}`} stroke={L} strokeWidth={0} />
        </g>
      ))}
      {[-1, 1].map((l) => <rect key={l} x={l * 58 - 5} y={-88} width={10} height={176} rx={4} fill="#9a6740" stroke={L} strokeWidth={3} />)}
    </g>
  );
};

/** Tesoura. Origem no pino. Aponta pra +x (lâminas ≈ 140, cabos ≈ 110 pra trás). abre 0..1. quebrada 0..1 = pontas entortam e voam faíscas. */
export const Tesoura: React.FC<{ abre?: number; quebrada?: number }> = ({ abre = 0.3, quebrada = 0 }) => {
  const ang = 5 + cl(abre) * 24, q = cl(quebrada);
  const lamina = (l: number) => (
    <g transform={`rotate(${l * -ang})`}>
      {/* cabo + argola */}
      <path d={`M-6 ${l * 2} C-30 ${l * 8} -46 ${l * 16} -58 ${l * 22}`} stroke={L} strokeWidth={18} fill="none" strokeLinecap="round" />
      <path d={`M-6 ${l * 2} C-30 ${l * 8} -46 ${l * 16} -58 ${l * 22}`} stroke="#e0453a" strokeWidth={10} fill="none" strokeLinecap="round" />
      <g transform={`rotate(${l * 16} -86 ${l * 30})`}>
        <ellipse cx={-86} cy={l * 30} rx={32} ry={22} fill="none" stroke={L} strokeWidth={20} />
        <ellipse cx={-86} cy={l * 30} rx={32} ry={22} fill="none" stroke="#e0453a" strokeWidth={11} />
        <path d={`M-108 ${l * 20} q10 ${l * -10} 26 ${l * -10}`} stroke="#ff8b7e" strokeWidth={3} fill="none" strokeLinecap="round" />
      </g>
      {/* lâmina: base reta + ponta (que entorta) */}
      <path d={`M-10 ${l * -2} L76 ${l * -2} L76 ${l * 18} C40 ${l * 20} 10 ${l * 16} -10 ${l * 10} Z`} fill="#d9dde3" stroke={L} strokeWidth={SW} strokeLinejoin="round" />
      <g transform={`rotate(${f1(l * q * (l > 0 ? 52 : -38))} 76 ${l * 8})`}>
        <path d={`M74 ${l * -2} L146 ${l * 0} C130 ${l * 8} 104 ${l * 16} 74 ${l * 18} Z`} fill="#d9dde3" stroke={L} strokeWidth={SW} strokeLinejoin="round" />
        <path d={`M82 ${l * 3} L128 ${l * 3}`} stroke="#fff" strokeWidth={3} opacity={0.8} strokeLinecap="round" />
      </g>
      <path d={`M4 ${l * 3} L66 ${l * 3}`} stroke="#fff" strokeWidth={3} opacity={0.8} strokeLinecap="round" />
      {q > 0.3 && <path d={`M72 ${l * -4} l6 ${l * 7} l-5 ${l * 5} l6 ${l * 7}`} stroke={L} strokeWidth={2.6} fill="none" />}
    </g>
  );
  return (
    <g>
      {lamina(-1)}
      {lamina(1)}
      <circle r={9} fill="#a9aeb8" stroke={L} strokeWidth={3.4} />
      <circle cx={-2} cy={-2} r={2.4} fill="#fff" />
      {q > 0.4 && (
        <g opacity={cl((q - 0.4) * 3)}>
          {[[166, -40, 0], [150, 50, 1], [186, 8, 2]].map(([x, y, i]) => <g key={i} transform={`translate(${x} ${y}) rotate(${i * 30})`}><Cintila r={15} cor="#fff6c4" /></g>)}
          <Fio d="M160 -76 l14 -14 M192 -34 l20 -6 M186 56 l18 8" sw={4} op={1} cor={L} />
        </g>
      )}
    </g>
  );
};

/** Nuvem de tempestade com raio, chuva e o letreiro "BRIGA". Centro na origem; ≈ 440×300. a = tempo (raio pisca, chuva cai). */
export const NuvemBriga: React.FC<{ a?: number; txt?: string; raio?: number }> = ({ a = 0, txt = "BRIGA", raio = 1 }) => {
  const NUV = "M-200 40 C-236 36 -244 -12 -210 -30 C-222 -78 -160 -104 -128 -80 C-110 -136 -24 -140 -4 -92 C20 -132 100 -124 112 -74 C160 -96 222 -60 206 -14 C244 -2 236 48 196 50 Z";
  const pisca = raio * (Math.sin(a * 9) > 0.2 ? 1 : 0.35);
  return (
    <g transform={`translate(0 ${f1(Math.sin(a * 1.8) * 6)})`}>
      {/* chuva */}
      <g stroke="#8fb6d9" strokeWidth={5} strokeLinecap="round">
        {Array.from({ length: 9 }, (_, i) => {
          const ph = (a * 1.6 + i * 0.29) % 1;
          const x = -170 + i * 42;
          return <path key={i} d={`M${x} ${f1(70 + ph * 110)} l-8 22`} opacity={1 - ph} />;
        })}
      </g>
      {/* raio */}
      <g transform="translate(80 60)" opacity={pisca}>
        <path d="M14 -30 L-26 46 L0 46 L-18 120 L40 24 L12 24 L28 -30 Z" fill="#f6d24a" stroke={L} strokeWidth={SW} strokeLinejoin="round" />
      </g>
      <path d={NUV} fill="#5e5b70" stroke={L} strokeWidth={SW} strokeLinejoin="round" />
      <clipPath id="t3nuv"><path d={NUV} /></clipPath>
      <g clipPath="url(#t3nuv)">
        <path d="M-260 10 C-120 30 80 30 260 0 L260 80 L-260 80 Z" fill="#46435a" />
        <path d="M-150 -70 C-130 -88 -100 -90 -84 -80 M-10 -100 C10 -116 40 -116 60 -104" stroke="#8c89a0" strokeWidth={4} fill="none" strokeLinecap="round" />
      </g>
      {/* carranca */}
      <path d="M-66 -84 L-30 -70 M66 -84 L30 -70" stroke={L} strokeWidth={6} strokeLinecap="round" />
      <ellipse cx={-46} cy={-56} rx={8} ry={9} fill={L} /><ellipse cx={46} cy={-56} rx={8} ry={9} fill={L} />
      <circle cx={-48} cy={-59} r={2.4} fill="#fff" /><circle cx={44} cy={-59} r={2.4} fill="#fff" />
      <text y={40} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={80} fill="#fffaf0" stroke={L} strokeWidth={10} paintOrder="stroke" strokeLinejoin="round">{txt}</text>
    </g>
  );
};

/** Avião de papel (ícone de enviar). Centro na origem; ≈ 170×120. rastro = linha tracejada atrás. a = tempo (o tracejado anda). */
export const AviaoPapel: React.FC<{ rastro?: boolean; a?: number; cor?: string }> = ({ rastro, a = 0, cor = "#fffaf0" }) => (
  <g>
    {rastro && <path d="M-80 30 C-150 50 -190 10 -250 40" stroke={L} strokeWidth={5} fill="none" strokeDasharray="14 12" strokeDashoffset={f1(a * 60)} strokeLinecap="round" opacity={0.7} />}
    <path d="M-84 -6 L86 -60 L-14 24 Z" fill={cor} stroke={L} strokeWidth={SW} strokeLinejoin="round" />
    <path d="M-14 24 L86 -60 L32 58 Z" fill={mix(cor, "#c9d6e6", 0.55)} stroke={L} strokeWidth={SW} strokeLinejoin="round" />
    <path d="M-14 24 L-6 56 L12 36" fill={mix(cor, "#9fb3cc", 0.6)} stroke={L} strokeWidth={SW} strokeLinejoin="round" />
  </g>
);
