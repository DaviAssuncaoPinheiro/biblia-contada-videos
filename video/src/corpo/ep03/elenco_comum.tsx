// EP. 03 · LOTE A — helpers e munição compartilhados pelo elenco interno (Capitão, Florinhas, Infecta, Levedo, Bombadão).
// Tudo com o contrato de src/corpo/ESTILO.md: linha C.linha, SW/SWD, volume com Massa, função do tempo `a`.
import React from "react";
import { C, Massa, Pt, SW, SWD } from "../base";

export const f1 = (n: number) => (Math.round(n * 10) / 10).toString();
export const n3 = (n: number) => Math.round(n * 1000) / 1000;
/** retângulo arredondado como path (centro cx,cy) */
export const rret = (cx: number, cy: number, w: number, h: number, r: number) => {
  const x0 = cx - w / 2, y0 = cy - h / 2, rr = Math.min(r, w / 2, h / 2);
  return `M${f1(x0 + rr)} ${f1(y0)} L${f1(x0 + w - rr)} ${f1(y0)} A${f1(rr)} ${f1(rr)} 0 0 1 ${f1(x0 + w)} ${f1(y0 + rr)} L${f1(x0 + w)} ${f1(y0 + h - rr)} A${f1(rr)} ${f1(rr)} 0 0 1 ${f1(x0 + w - rr)} ${f1(y0 + h)} L${f1(x0 + rr)} ${f1(y0 + h)} A${f1(rr)} ${f1(rr)} 0 0 1 ${f1(x0)} ${f1(y0 + h - rr)} L${f1(x0)} ${f1(y0 + rr)} A${f1(rr)} ${f1(rr)} 0 0 1 ${f1(x0 + rr)} ${f1(y0)} Z`;
};
/** elipse como path */
export const elipP = (cx: number, cy: number, rx: number, ry: number) =>
  `M${f1(cx - rx)} ${f1(cy)} A${f1(rx)} ${f1(ry)} 0 1 1 ${f1(cx + rx)} ${f1(cy)} A${f1(rx)} ${f1(ry)} 0 1 1 ${f1(cx - rx)} ${f1(cy)} Z`;
export const lerpP = (p: Pt, q: Pt, t: number): Pt => [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t];
export const giraP = (p: Pt, ang: number, c: Pt = [0, 0]): Pt => {
  const g = (ang * Math.PI) / 180, x = p[0] - c[0], y = p[1] - c[1];
  return [c[0] + x * Math.cos(g) - y * Math.sin(g), c[1] + x * Math.sin(g) + y * Math.cos(g)];
};

/** Cores da CÁPSULA do antibiótico (Capitão, munição, halter) */
export const CAPS = {
  verm: "#e5343f", vermS: "#a71f2e", vermB: "#ff9a9a",
  branco: "#fbf5ec", brancoS: "#d8cbbf", brancoB: "#ffffff",
} as const;

/**
 * Cápsula de remédio bicolor (munição, projétil, peso do halter). Centro na origem, deitada no eixo x
 * (metade vermelha à DIREITA = ponta que vai na frente). `comp` = comprimento total, `larg` = diâmetro.
 */
export const MunicaoCapsula: React.FC<{ comp?: number; larg?: number; rot?: number; sw?: number; texto?: string }> = ({ comp = 60, larg = 26, rot = 0, sw = SW * 0.8, texto }) => {
  const r = larg / 2, L = comp / 2;
  const meiaB = `M0 ${f1(-r)} L${f1(-L + r)} ${f1(-r)} A${f1(r)} ${f1(r)} 0 0 0 ${f1(-L + r)} ${f1(r)} L0 ${f1(r)} Z`;
  const meiaV = `M${f1(-2)} ${f1(-r * 1.04)} L${f1(L - r)} ${f1(-r * 1.04)} A${f1(r * 1.04)} ${f1(r * 1.04)} 0 0 1 ${f1(L - r)} ${f1(r * 1.04)} L${f1(-2)} ${f1(r * 1.04)} Z`;
  return (
    <g transform={`rotate(${f1(rot)})`}>
      <Massa d={meiaB} cor={CAPS.branco} sombra={CAPS.brancoS} luz={r * 0.35} brilho={[-L * 0.45, -r * 0.45, L * 0.25, r * 0.18, 0]} corBrilho={CAPS.brancoB} opBrilho={0.95} sw={sw} />
      <Massa d={meiaV} cor={CAPS.verm} sombra={CAPS.vermS} luz={r * 0.35} brilho={[L * 0.35, -r * 0.5, L * 0.22, r * 0.17, 0]} corBrilho={CAPS.vermB} opBrilho={0.9} sw={sw} />
      {texto && <text x={L * 0.4} y={r * 0.32} textAnchor="middle" fontFamily="Mon" fontWeight={800} fontSize={r * 0.75} fill="#fff" opacity={0.9}>{texto}</text>}
    </g>
  );
};

/** Comprimido redondo (visto de frente, levemente em 3/4) com risquinho do meio. Centro na origem. */
export const MunicaoComprimido: React.FC<{ r?: number; rot?: number; cor?: string; sombra?: string; sw?: number }> = ({ r = 13, rot = 0, cor = "#fdfaf4", sombra = "#d6ccc4", sw = SWD }) => (
  <g transform={`rotate(${f1(rot)})`}>
    <ellipse cx={1} cy={r * 0.22} rx={r} ry={r * 0.82} fill={sombra} stroke={C.linha} strokeWidth={sw} />
    <ellipse cx={0} cy={0} rx={r} ry={r * 0.82} fill={cor} stroke={C.linha} strokeWidth={sw} />
    <path d={`M${f1(-r * 0.55)} 0 L${f1(r * 0.55)} 0`} stroke={sombra} strokeWidth={sw * 0.9} strokeLinecap="round" />
    <ellipse cx={-r * 0.4} cy={-r * 0.36} rx={r * 0.26} ry={r * 0.14} fill="#fff" transform={`rotate(-25 ${f1(-r * 0.4)} ${f1(-r * 0.36)})`} />
  </g>
);

/**
 * PROJÉTIL da bazuca: cápsula voando para +x (gire com `rot` = direção do voo em graus) com rastro de velocidade e
 * foguinho de propulsão. `a` anima o fogo; `vel` 0…1 = quanto rastro. Centro da cápsula na origem.
 */
export const ProjetilCapsula: React.FC<{ a?: number; rot?: number; vel?: number; tam?: number }> = ({ a = 0, rot = 0, vel = 1, tam = 1 }) => {
  const fl = 1 + 0.25 * Math.sin(a * 41) + 0.15 * Math.sin(a * 23 + 1);
  return (
    <g transform={`rotate(${f1(rot)}) scale(${n3(tam)})`}>
      {vel > 0.05 && [-14, 0, 14].map((y, i) => (
        <path key={i} d={`M${f1(-48 - i * 8)} ${y} L${f1(-48 - (90 + i * 30) * vel)} ${y}`} stroke={C.branco} strokeWidth={6 - Math.abs(i - 1) * 2} strokeLinecap="round" opacity={0.85} />
      ))}
      <g filter="url(#glowP)" opacity={0.8}><ellipse cx={-46 - 10 * fl} cy={0} rx={22 * fl} ry={10} fill="#ffb347" /></g>
      <path d={`M-36 -8 Q${f1(-50 - 26 * fl)} 0 -36 8 Z`} fill="#ff7a1f" stroke={C.linha} strokeWidth={SWD} strokeLinejoin="round" />
      <path d={`M-36 -4 Q${f1(-44 - 14 * fl)} 0 -36 4 Z`} fill="#ffe27a" />
      <MunicaoCapsula comp={76} larg={30} />
    </g>
  );
};

/** notinha musical (♪) — centro da cabeça da nota na origem */
export const NotaMusical: React.FC<{ tam?: number; dupla?: boolean; cor?: string }> = ({ tam = 1, dupla, cor = C.branco }) => (
  <g transform={`scale(${n3(tam)})`}>
    {dupla && <path d="M6 -30 L30 -36 L30 -4" fill="none" stroke={C.linha} strokeWidth={9} strokeLinejoin="round" strokeLinecap="round" />}
    <path d="M6 0 L6 -30" fill="none" stroke={C.linha} strokeWidth={9} strokeLinecap="round" />
    {dupla && <path d="M6 -30 L30 -36 L30 -4" fill="none" stroke={cor} strokeWidth={3.5} strokeLinejoin="round" strokeLinecap="round" />}
    <path d="M6 0 L6 -30" fill="none" stroke={cor} strokeWidth={3.5} strokeLinecap="round" />
    {!dupla && <path d="M6 -30 Q16 -24 18 -14" fill="none" stroke={C.linha} strokeWidth={8} strokeLinecap="round" />}
    {!dupla && <path d="M6 -30 Q16 -24 18 -14" fill="none" stroke={cor} strokeWidth={3} strokeLinecap="round" />}
    <ellipse cx={0} cy={2} rx={9} ry={7} transform="rotate(-25 0 2)" fill={cor} stroke={C.linha} strokeWidth={4} />
    {dupla && <ellipse cx={24} cy={-2} rx={9} ry={7} transform="rotate(-25 24 -2)" fill={cor} stroke={C.linha} strokeWidth={4} />}
  </g>
);

/** olhos em X (nocaute) — centro entre os olhos na origem */
export const OlhosX: React.FC<{ dx: number; r: number; a?: number }> = ({ dx, r, a = 0 }) => (
  <g stroke={C.linha} strokeWidth={r * 0.42} strokeLinecap="round">
    {[-1, 1].map((l) => (
      <g key={l} transform={`translate(${f1(l * dx)} 0) rotate(${f1(Math.sin(a * 10 + l) * 10)})`}>
        <line x1={-r} y1={-r} x2={r} y2={r} /><line x1={r} y1={-r} x2={-r} y2={r} />
      </g>
    ))}
  </g>
);
