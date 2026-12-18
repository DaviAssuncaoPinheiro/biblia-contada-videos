// Curto 06 — elenco do MÓDULO ELISEU / ITEM 3 (2Rs 6), só usado em cenasEliseu.tsx.
//   Eliseu (careca, barba branca, manto de profeta) · Geazi, o servo (frio, dentes batendo, bocejo, olhos de close)
//   Soldado arameu (fofo, capacete pontudo, lança, escudo; de frente ou de costas)
//   CavaloFogo · CarroFogo (biga com roda de fogo, puxada por um cavalo de fogo) · Labareda
//   OlhoCarta (o olho desenhado da carta "3") · BalaoGrito
// Mesmo traço do estilo Mascote v2: linha marrom #3b2416, cor chapada, cabeça grande.
import React from "react";
import { Pessoa2, PELE } from "../../estilo/v2/pessoa2";
import type { Pessoa2Props } from "../../estilo/v2/pessoa2";
import { Fio } from "../../estilo/v2/base";
import { FONTE } from "../../estilo/tintaPapel";

const L = "#3b2416";
const f1 = (n: number) => n.toFixed(1);
const c01 = (v: number) => Math.min(1, Math.max(0, v));
type Pt = [number, number];
type Pre = Omit<Pessoa2Props, "id">;

/** cores do fogo */
export const FOGO = { claro: "#fff0b0", amarelo: "#fbd46a", laranja: "#f29a3a", forte: "#e8762e", escuro: "#c9521f", brilho: "#ffb347" } as const;

// ================================================================== ELISEU
/** Eliseu: careca (2Rs 2:23), barba longa branca, túnica creme, manto capa marrom */
export const ELISEU2: Pre = {
  tunica: "#dccca4", faixa: "#775638", manto: { tipo: "capa", cor: "#8d6a4a", cor2: "#6f5238" }, cabeloTipo: "nenhum", cabeca: "nenhum",
  barba: "longa", barbaCor: "#f4efe5", pele: PELE.media,
};
/** Eliseu pronto (pés na origem, altura ≈ 372). Tufos brancos dos lados, brilho na careca e rugas. */
export const Eliseu: React.FC<Pre & { id?: string }> = ({ id = "eli", ...p }) => {
  const incl = p.incl ?? 0, dxF = (p.vira ?? 0) * 3;
  return (
    <g>
      <Pessoa2 id={id} {...ELISEU2} {...p} />
      <g transform={`rotate(${f1(incl)} 0 -246) translate(${f1(dxF)} 0)`}>
        {[-1, 1].map((l) => (
          <path key={l} transform={`translate(${l * 47} -316) scale(${l} 1)`} d="M-4 -12 C4 -22 18 -16 18 -6 C26 -2 24 12 14 14 C12 22 0 22 -2 14 C-8 8 -8 -4 -4 -12 Z"
            fill="#f4efe5" stroke={L} strokeWidth={3.4} strokeLinejoin="round" />
        ))}
        <path d="M-28 -334 Q-14 -347 6 -345" stroke="#fff" strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.75} />
        <Fio d="M-13 -327 q13 -4 26 0 M-9 -320 q9 -3 18 0" sw={2.4} op={0.4} cor={L} />
      </g>
    </g>
  );
};

// ================================================================== GEAZI (o servo)
export const GEAZI2: Pre = { tunica: "#ece2c8", faixa: "#5f86ad", cabeloTipo: "curto", cabelo: "#4a2f1e", barba: "nenhuma", pele: PELE.morena };
const ROSTO = "M0 -348 C32 -348 52 -328 52 -298 C52 -268 34 -246 0 -246 C-34 -246 -52 -268 -52 -298 C-52 -328 -32 -348 0 -348 Z";
export type OlhosClose = { abre: number; estrela?: number; aperta?: boolean; brilho?: number };
export type GeaziProps = Pre & {
  id?: string; a?: number;
  /** 0..1: rosto azulado, neve no cabelo, pingente no nariz */
  frio?: number;
  /** dentes batendo (usa `a`) */
  bater?: boolean;
  /** 0..1 boca de bocejo */
  bocejo?: number;
  /** topete arrepiado (0..1) */
  arrepio?: number;
  /** olhos de close (substitui os olhos da Pessoa2) */
  olhos?: OlhosClose;
  /** boca "O" de espanto grande (0..1) */
  boquiaberto?: number;
};
/** estrela de 5 pontas (centro na origem) */
export const Estrela5: React.FC<{ r: number; cor?: string; sw?: number }> = ({ r, cor = "#f6c945", sw = 2.2 }) => {
  const d = Array.from({ length: 10 }, (_, i) => { const ang = -Math.PI / 2 + (i * Math.PI) / 5, rr = i % 2 ? r * 0.45 : r; return `${i ? "L" : "M"}${f1(Math.cos(ang) * rr)} ${f1(Math.sin(ang) * rr)}`; }).join(" ") + " Z";
  return <path d={d} fill={cor} stroke={L} strokeWidth={sw} strokeLinejoin="round" />;
};
/** Geazi pronto (Pessoa2 + extras de comédia). Pés na origem. */
export const Geazi: React.FC<GeaziProps> = ({ id = "gz", a = 0, frio = 0, bater, bocejo = 0, arrepio = 0, olhos, boquiaberto = 0, ...p }) => {
  const pele = p.pele ?? (GEAZI2.pele as string);
  const vira = p.vira ?? 0, incl = p.incl ?? 0;
  const dx = vira * 10, dxF = vira * 3;
  const exE = -20 * (1 - 0.15 * Math.max(0, -vira)), exD = 20 * (1 - 0.15 * Math.max(0, vira));
  const bx = dx + vira * 4;
  const abreB = 2 + 6 * Math.abs(Math.sin(a * 44));
  return (
    <g>
      <Pessoa2 id={id} {...GEAZI2} {...p} />
      <g transform={`rotate(${f1(incl)} 0 -246)`}>
        {arrepio > 0 && (
          <g transform={`translate(${f1(dxF)} -356) scale(1 ${f1(0.3 + 0.7 * arrepio)})`}>
            {[-22, -8, 6, 20].map((x, i) => <path key={i} d={`M${x - 6} 6 L${f1(x + (i - 1.5) * 4)} -22 L${x + 6} 6 Z`} fill={p.cabelo ?? (GEAZI2.cabelo as string)} stroke={L} strokeWidth={3} strokeLinejoin="round" />)}
          </g>
        )}
        {frio > 0 && (
          <g>
            <path d={ROSTO} transform={`translate(${f1(dxF)} 0)`} fill="#cdeeff" opacity={0.5 * frio} />
            <path transform={`translate(${f1(dxF)} 0)`} d="M-48 -336 C-54 -352 -38 -366 -24 -360 C-18 -372 2 -374 10 -363 C20 -373 40 -366 42 -352 C54 -350 56 -335 46 -329 C24 -342 -22 -342 -48 -336 Z"
              fill="#f4fbff" stroke={L} strokeWidth={3} strokeLinejoin="round" opacity={c01(frio * 1.6)} />
            <path transform={`translate(${f1(dx)} 0)`} d={`M-4 -287 L4 -287 L1 ${f1(-287 + 15 * frio)} Z`} fill="#e3f6ff" stroke={L} strokeWidth={2.2} strokeLinejoin="round" opacity={c01(frio * 2 - 0.6)} />
          </g>
        )}
        {olhos && (
          <g transform={`translate(${f1(dx)} 0)`}>
            {[exE, exD].map((x, i) => {
              const l = i ? 1 : -1;
              const ry = 9 * olhos.abre, est = olhos.estrela ?? 0, br = olhos.brilho ?? 0;
              return (
                <g key={i}>
                  <ellipse cx={f1(x)} cy={-298} rx={11} ry={12.5} fill={pele} />
                  {frio > 0 && <ellipse cx={f1(x)} cy={-298} rx={11} ry={12.5} fill="#cdeeff" opacity={0.5 * frio} />}
                  {br > 0 && <circle cx={f1(x)} cy={-298} r={16} fill="#ffe9a8" opacity={0.8 * br} filter="url(#bri2)" />}
                  {olhos.aperta ? (
                    <path d={`M${f1(x + l * 7)} -305 L${f1(x - l * 6)} -298 L${f1(x + l * 7)} -291`} stroke={L} strokeWidth={3.4} fill="none" strokeLinecap="round" strokeLinejoin="round" />
                  ) : ry < 0.8 ? (
                    <path d={`M${f1(x - 8)} -297 q8 4 16 0`} stroke={L} strokeWidth={3.4} fill="none" strokeLinecap="round" />
                  ) : (
                    <g>
                      {est < 0.5 && <ellipse cx={f1(x)} cy={-298} rx={7} ry={f1(ry)} fill={L} />}
                      {est < 0.5 && <circle cx={f1(x - 2)} cy={-301} r={2.4} fill="#fff" />}
                      {est >= 0.01 && <g transform={`translate(${f1(x)} -298) rotate(${f1(-20 + 20 * Math.min(1, est))}) scale(${f1(est)})`}><Estrela5 r={10} sw={2} /><circle cx={-2.5} cy={-3} r={1.8} fill="#fff" /></g>}
                    </g>
                  )}
                </g>
              );
            })}
          </g>
        )}
        {bater && (
          <g transform={`translate(${f1(bx)} -271)`}>
            <rect x={-14} y={-6} width={28} height={f1(10 + abreB)} rx={5} fill="#6a2c24" stroke={L} strokeWidth={3} />
            <rect x={-12} y={-4.4} width={24} height={5} rx={1.5} fill="#fff" />
            <rect x={-12} y={f1(abreB - 0.6)} width={24} height={5} rx={1.5} fill="#fff" />
            <path d={`M-4 -4.4 v5 M4 -4.4 v5 M-4 ${f1(abreB - 0.6)} v5 M4 ${f1(abreB - 0.6)} v5`} stroke={L} strokeWidth={1.2} opacity={0.6} />
          </g>
        )}
        {bocejo > 0.02 && (
          <g transform={`translate(${f1(bx)} -264)`}>
            <ellipse rx={f1(8 + 3 * bocejo)} ry={f1(3 + 11 * bocejo)} fill="#8a3a30" stroke={L} strokeWidth={3} />
            <ellipse cy={f1(6 * bocejo)} rx={f1(5 * bocejo)} ry={f1(3.5 * bocejo)} fill="#e07a6a" />
          </g>
        )}
        {boquiaberto > 0.02 && (
          <g transform={`translate(${f1(bx)} -266)`}>
            <ellipse rx={f1(7 + 4 * boquiaberto)} ry={f1(4 + 10 * boquiaberto)} fill="#8a3a30" stroke={L} strokeWidth={3} />
            <ellipse cy={f1(6 * boquiaberto)} rx={f1(5 * boquiaberto)} ry={f1(3 * boquiaberto)} fill="#e07a6a" />
          </g>
        )}
      </g>
    </g>
  );
};

// ================================================================== SOLDADO ARAMEU
export const SOLD = { tunica: "#6f8fa8", tunica2: "#5a7690", elmo: "#b3c0cd", bronze: "#c9a54a", escudo: "#4f6b86", escudo2: "#3d566c", pele: PELE.media, bota: "#5b4636", haste: "#9a6f48", madeira: "#8a6c4d" } as const;
export type ExprSold = "serio" | "engole" | "susto";
/**
 * Soldado arameu fofo (pés na origem, altura ≈ 290 com a lança). `costas` = visto de trás.
 * `lw` = espessura da linha no desenho local (passe ≈ 2,8/escala quando ele for pequeno).
 */
export const Soldado: React.FC<{ costas?: boolean; expr?: ExprSold; olhar?: number; lw?: number; pisca?: boolean }> = ({ costas, expr = "serio", olhar = 0, lw = 4, pisca }) => {
  const sw = lw;
  const lanca = (
    <g strokeLinecap="round">
      <path d="M58 8 L58 -292" stroke={L} strokeWidth={sw + 7} />
      <path d="M58 8 L58 -292" stroke={SOLD.haste} strokeWidth={7} />
      <path d="M58 -334 L70 -300 L58 -288 L46 -300 Z" fill="#d6dde4" stroke={L} strokeWidth={sw} strokeLinejoin="round" />
      <path d="M50 -292 L66 -292" stroke={L} strokeWidth={sw + 4} />
    </g>
  );
  const pernas = (
    <g>
      {[-1, 1].map((l) => (
        <g key={l}>
          <rect x={l * 15 - 9} y={-52} width={18} height={42} fill={SOLD.pele} stroke={L} strokeWidth={sw} />
          <path d={`M${l * 15 - 14} -26 L${l * 15 + 12} -26 L${l * 15 + 12} -6 C${l * 15 + 22} -6 ${l * 15 + 24} 6 ${l * 15 + 14} 6 L${l * 15 - 14} 6 Z`} fill={SOLD.bota} stroke={L} strokeWidth={sw} strokeLinejoin="round" />
        </g>
      ))}
    </g>
  );
  const corpo = (
    <g strokeLinejoin="round">
      <path d="M-40 -150 C-48 -112 -56 -76 -60 -46 C-30 -36 30 -36 60 -46 C56 -76 48 -112 40 -150 Z" fill={SOLD.tunica} stroke={L} strokeWidth={sw} />
      {!costas && <path d="M-28 -136 q7 7 14 0 q7 7 14 0 q7 7 14 0 q7 7 14 0 M-34 -118 q7 7 14 0 q7 7 14 0 q7 7 14 0 q7 7 14 0 q7 7 14 0" stroke={L} strokeWidth={sw * 0.6} fill="none" opacity={0.45} />}
      <path d="M-52 -100 C-20 -92 20 -92 52 -100 L54 -84 C20 -76 -20 -76 -54 -84 Z" fill={SOLD.bronze} stroke={L} strokeWidth={sw} />
      <path d="M-40 -82 L-48 -50 M-14 -78 L-16 -44 M14 -78 L16 -44 M40 -82 L48 -50" stroke={L} strokeWidth={sw * 0.6} opacity={0.4} />
    </g>
  );
  const bracoD = (
    <g>
      <path d="M34 -144 C48 -138 56 -128 58 -116" stroke={L} strokeWidth={sw + 18} fill="none" strokeLinecap="round" />
      <path d="M34 -144 C48 -138 56 -128 58 -116" stroke={SOLD.tunica2} strokeWidth={18} fill="none" strokeLinecap="round" />
      <circle cx={58} cy={-112} r={11} fill={SOLD.pele} stroke={L} strokeWidth={sw} />
    </g>
  );
  const elmo = (baixo: boolean) => (
    <g strokeLinejoin="round">
      <path d={`M-52 ${baixo ? -166 : -184} C-52 -232 -22 -262 0 -284 C22 -262 52 -232 52 ${baixo ? -166 : -184} Z`} fill={SOLD.elmo} stroke={L} strokeWidth={sw} />
      <path d={`M-56 ${baixo ? -170 : -190} Q0 ${baixo ? -186 : -206} 56 ${baixo ? -170 : -190} L56 ${baixo ? -156 : -176} Q0 ${baixo ? -172 : -192} -56 ${baixo ? -156 : -176} Z`} fill={SOLD.bronze} stroke={L} strokeWidth={sw} />
      <path d="M-24 -236 Q-14 -258 0 -270" stroke="#fff" strokeWidth={sw * 1.2} fill="none" strokeLinecap="round" opacity={0.55} />
      <circle cx={0} cy={-286} r={7} fill={SOLD.bronze} stroke={L} strokeWidth={sw * 0.8} />
    </g>
  );
  if (costas) {
    return (
      <g>
        <ellipse cx={4} cy={4} rx={62} ry={10} fill={L} opacity={0.14} />
        {pernas}
        {corpo}
        <g transform="translate(-36 -98)">
          <circle r={48} fill={SOLD.madeira} stroke={L} strokeWidth={sw} />
          <path d="M-30 -14 L30 -14 M-30 14 L30 14" stroke={L} strokeWidth={sw * 1.6} strokeLinecap="round" />
        </g>
        {bracoD}
        {lanca}
        <g>
          {[-1, 1].map((l) => <ellipse key={l} cx={l * 45} cy={-176} rx={8} ry={11} fill={SOLD.pele} stroke={L} strokeWidth={sw} />)}
          <circle cx={0} cy={-182} r={46} fill="#5a3a26" stroke={L} strokeWidth={sw} />
          {elmo(true)}
        </g>
      </g>
    );
  }
  const ox = olhar * 4;
  const engole = expr === "engole", susto = expr === "susto";
  const ry = engole || susto ? 10 : 8;
  return (
    <g>
      <ellipse cx={4} cy={4} rx={62} ry={10} fill={L} opacity={0.14} />
      {lanca}
      {pernas}
      {corpo}
      {bracoD}
      <g>
        {[-1, 1].map((l) => <ellipse key={l} cx={l * 45} cy={-176} rx={8} ry={11} fill={SOLD.pele} stroke={L} strokeWidth={sw} />)}
        <circle cx={0} cy={-180} r={46} fill={SOLD.pele} stroke={L} strokeWidth={sw} />
        <g opacity={0.55}><ellipse cx={-28} cy={-158} rx={9} ry={5.5} fill="#e98f7d" /><ellipse cx={28} cy={-158} rx={9} ry={5.5} fill="#e98f7d" /></g>
        {[-1, 1].map((l) => (
          <g key={l}>
            {pisca ? <path d={`M${l * 16 - 7 + ox} -166 q7 4 14 0`} stroke={L} strokeWidth={sw} fill="none" strokeLinecap="round" />
              : <g><ellipse cx={l * 16 + ox} cy={-166} rx={engole || susto ? 8 : 6.6} ry={ry} fill={L} /><circle cx={l * 16 - 2 + ox} cy={-169} r={engole || susto ? 3 : 2.4} fill="#fff" /></g>}
            <path d={engole || susto ? `M${l * 27} -180 L${l * 7} -188` : `M${l * 27} -186 L${l * 7} -178`} stroke={L} strokeWidth={sw * 1.1} strokeLinecap="round" />
          </g>
        ))}
        {expr === "serio" && <path d="M-8 -146 q8 -3 16 0" stroke={L} strokeWidth={sw} fill="none" strokeLinecap="round" />}
        {engole && <path d="M-11 -146 q4 -4 7 0 q4 4 7 0 q4 -4 7 0" stroke={L} strokeWidth={sw} fill="none" strokeLinecap="round" />}
        {susto && <ellipse cx={0} cy={-145} rx={6} ry={8} fill="#8a3a30" stroke={L} strokeWidth={sw * 0.8} />}
        {engole && <path transform="translate(50 -214) scale(1.3)" d="M0 -13 C5 -6 9 -1 9 4 C9 9 5 12 0 12 C-5 12 -9 9 -9 4 C-9 -1 -5 -6 0 -13 Z" fill="#bfe3f5" stroke={L} strokeWidth={sw * 0.6} />}
        {elmo(false)}
      </g>
      <g transform="translate(-34 -96)">
        <circle r={48} fill={SOLD.escudo} stroke={L} strokeWidth={sw} />
        <circle r={36} fill="none" stroke={SOLD.escudo2} strokeWidth={sw * 1.4} />
        {Array.from({ length: 8 }, (_, i) => <circle key={i} cx={f1(Math.cos(i * 0.785) * 42)} cy={f1(Math.sin(i * 0.785) * 42)} r={3.2} fill={SOLD.bronze} />)}
        <circle r={12} fill={SOLD.bronze} stroke={L} strokeWidth={sw} />
        <path d="M-32 -18 Q-22 -34 -4 -38" stroke="#fff" strokeWidth={sw} fill="none" opacity={0.35} strokeLinecap="round" />
      </g>
    </g>
  );
};

// ================================================================== FOGO
/** caminho de uma chama (base na origem, ponta pra cima); sw = balanço da ponta */
export const chamaD = (h: number, w: number, sw: number) =>
  `M${f1(sw)} ${f1(-h)} C${f1(w * 0.3 + sw * 0.5)} ${f1(-h * 0.62)} ${f1(w * 0.6)} ${f1(-h * 0.42)} ${f1(w * 0.5)} ${f1(-h * 0.12)} C${f1(w * 0.42)} ${f1(h * 0.05)} ${f1(-w * 0.42)} ${f1(h * 0.05)} ${f1(-w * 0.5)} ${f1(-h * 0.12)} C${f1(-w * 0.6)} ${f1(-h * 0.36)} ${f1(-w * 0.4)} ${f1(-h * 0.5)} ${f1(-w * 0.26 + sw * 0.3)} ${f1(-h * 0.72)} C${f1(-w * 0.12)} ${f1(-h * 0.54)} ${f1(-w * 0.04)} ${f1(-h * 0.56)} ${f1(sw * 0.2)} ${f1(-h * 0.5)} C${f1(sw * 0.4)} ${f1(-h * 0.72)} ${f1(sw * 0.8)} ${f1(-h * 0.86)} ${f1(sw)} ${f1(-h)} Z`;
/** labareda animada (base na origem). */
export const Labareda: React.FC<{ a: number; h?: number; w?: number; seed?: number; lw?: number; nucleo?: boolean }> = ({ a, h = 70, w = 46, seed = 0, lw = 3, nucleo = true }) => {
  const hh = h * (1 + 0.14 * Math.sin(a * 11 + seed * 1.7) + 0.06 * Math.sin(a * 23 + seed));
  const sw = w * 0.22 * Math.sin(a * 8 + seed * 2.3);
  return (
    <g>
      <path d={chamaD(hh, w, sw)} fill={FOGO.laranja} stroke={L} strokeWidth={lw} strokeLinejoin="round" />
      {nucleo && <path d={chamaD(hh * 0.55, w * 0.55, sw * 0.6)} fill={FOGO.amarelo} />}
      {nucleo && <path d={chamaD(hh * 0.28, w * 0.3, sw * 0.3)} fill={FOGO.claro} />}
    </g>
  );
};

/** língua de fogo (crina/rabo): de (x,y) até a ponta (tx,ty) com meia largura w */
const lingua = (x: number, y: number, tx: number, ty: number, w: number) => {
  const nx = -(ty - y), ny = tx - x, n = Math.hypot(nx, ny) || 1;
  const px = (nx / n) * w, py = (ny / n) * w;
  const mx = (x + tx) / 2, my = (y + ty) / 2;
  return `M${f1(x + px)} ${f1(y + py)} Q${f1(mx + px * 0.9)} ${f1(my + py * 0.9)} ${f1(tx)} ${f1(ty)} Q${f1(mx - px * 0.5)} ${f1(my - py * 0.5)} ${f1(x - px)} ${f1(y - py)} Z`;
};

/**
 * Cavalinho de fogo (olhando pra direita; origem no chão, sob a barriga). Comprimento ≈ 350, altura ≈ 310.
 * a = tempo; fase defasa o galope; vel = galopes por segundo (0 = parado); brilho 0..1; lw = linha local.
 */
export const CavaloFogo: React.FC<{ a: number; fase?: number; vel?: number; brilho?: number; lw?: number }> = ({ a, fase = 0, vel = 2.2, brilho = 1, lw = 4 }) => {
  const t = a * vel * Math.PI * 2 + fase;
  const bob = vel > 0 ? Math.sin(t * 2) * 6 : Math.sin(a * 3 + fase) * 2;
  const ondula = (k: number) => Math.sin(a * 12 + fase + k * 1.3);
  const perna = (hx: number, hy: number, ph: number, cor: string, i: number) => {
    const ang = (vel > 0 ? 30 * Math.sin(t + ph) : 4 * Math.sin(a * 2 + ph)) * (Math.PI / 180);
    const dobra = vel > 0 ? 40 * Math.max(0, Math.sin(t + ph + Math.PI / 2)) * (Math.PI / 180) : 0;
    const kx = hx + Math.sin(ang) * 50, ky = hy + Math.cos(ang) * 50;
    const a2 = ang + (hx > 0 ? -dobra : dobra);
    const px = kx + Math.sin(a2) * 48, py = ky + Math.cos(a2) * 48;
    const d = `M${f1(hx)} ${f1(hy)} L${f1(kx)} ${f1(ky)} L${f1(px)} ${f1(py)}`;
    return (
      <g key={i}>
        <path d={d} stroke={L} strokeWidth={24 + lw} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <path d={d} stroke={cor} strokeWidth={24 - lw} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <ellipse cx={f1(px)} cy={f1(py + 2)} rx={14} ry={8} fill={FOGO.escuro} stroke={L} strokeWidth={lw * 0.8} />
      </g>
    );
  };
  return (
    <g>
      {brilho > 0 && <circle cx={0} cy={-150} r={210} fill={FOGO.brilho} opacity={0.38 * brilho} filter="url(#bri2)" />}
      <g transform={`translate(0 ${f1(-bob)})`}>
        {perna(-48, -112, Math.PI + 0.7, "#d86a28", 0)}
        {perna(72, -112, 0.7, "#d86a28", 1)}
        {/* rabo de fogo */}
        <path d={lingua(-86, -140, -176 + 8 * ondula(1), -204 + 10 * ondula(2), 22)} fill={FOGO.laranja} stroke={L} strokeWidth={lw} strokeLinejoin="round" />
        <path d={lingua(-88, -128, -184 + 8 * ondula(3), -132 + 12 * ondula(4), 16)} fill={FOGO.laranja} stroke={L} strokeWidth={lw} strokeLinejoin="round" />
        <path d={lingua(-90, -136, -150 + 6 * ondula(1), -178 + 8 * ondula(2), 9)} fill={FOGO.amarelo} />
        {/* lambidas de fogo nas costas */}
        {[-60, -30, 0].map((x, i) => <path key={i} d={chamaD(26 + 8 * ondula(i + 7), 24, 6 * ondula(i))} transform={`translate(${x} -168)`} fill={FOGO.laranja} stroke={L} strokeWidth={lw * 0.8} strokeLinejoin="round" />)}
        {/* corpo */}
        <path d="M-94 -128 C-98 -160 -58 -176 -4 -174 C46 -172 86 -164 94 -138 C102 -108 72 -84 20 -82 L-30 -82 C-70 -84 -92 -100 -94 -128 Z" fill="#f39a3a" stroke={L} strokeWidth={lw} strokeLinejoin="round" />
        <ellipse cx={-6} cy={-114} rx={56} ry={16} fill={FOGO.amarelo} opacity={0.85} />
        <path d={chamaD(30 + 6 * ondula(5), 26, 6 * ondula(6))} transform="translate(-40 -118)" fill={FOGO.claro} opacity={0.9} />
        {perna(-62, -108, Math.PI, "#ee8a34", 2)}
        {perna(58, -108, 0, "#ee8a34", 3)}
        {/* pescoço */}
        <path d="M42 -160 C54 -196 78 -228 100 -246 L136 -226 C120 -204 104 -170 92 -130 Z" fill="#f39a3a" stroke={L} strokeWidth={lw} strokeLinejoin="round" />
        {/* crina */}
        {[0, 1, 2, 3, 4].map((i) => {
          const k = i / 4, bx = 50 + 52 * k, by = -166 - 98 * k;
          return <path key={i} d={lingua(bx, by, bx - 44 - 8 * ondula(i), by - 30 - 10 * ondula(i + 2), 12)} fill={i % 2 ? FOGO.amarelo : FOGO.laranja} stroke={L} strokeWidth={lw * 0.8} strokeLinejoin="round" />;
        })}
        {/* cabeça */}
        <path d="M108 -262 C104 -284 110 -298 120 -306 C124 -290 126 -276 122 -262 Z" fill={FOGO.laranja} stroke={L} strokeWidth={lw} strokeLinejoin="round" />
        <path d="M96 -258 C110 -282 152 -284 172 -256 C186 -236 184 -212 168 -206 C150 -200 124 -208 108 -220 C96 -230 90 -246 96 -258 Z" fill="#f6a845" stroke={L} strokeWidth={lw} strokeLinejoin="round" />
        <ellipse cx={164} cy={-222} rx={16} ry={12} fill={FOGO.amarelo} />
        <circle cx={173} cy={-228} r={3} fill={L} />
        <path d="M152 -210 q9 6 18 -2" stroke={L} strokeWidth={lw * 0.8} fill="none" strokeLinecap="round" />
        <ellipse cx={146} cy={-232} rx={8} ry={4.5} fill="#e8574d" opacity={0.45} />
        <ellipse cx={132} cy={-250} rx={7} ry={8.5} fill={L} />
        <circle cx={130} cy={-253} r={2.6} fill="#fff" />
      </g>
    </g>
  );
};

/**
 * Carro de fogo (biga) puxado por um cavalo de fogo (olhando pra direita). Origem = chão sob a roda.
 * O cavalo fica a +250. a = tempo; giro = voltas/s da roda.
 */
export const CarroFogo: React.FC<{ a: number; fase?: number; giro?: number; lw?: number; brilho?: number }> = ({ a, fase = 0, giro = 1.6, lw = 4, brilho = 1 }) => {
  const rot = a * giro * 360 + fase * 40;
  const ond = (k: number) => Math.sin(a * 12 + fase + k * 1.4);
  return (
    <g>
      {brilho > 0 && <circle cx={60} cy={-130} r={240} fill={FOGO.brilho} opacity={0.3 * brilho} filter="url(#bri2)" />}
      <path d="M50 -96 L300 -128" stroke={L} strokeWidth={14 + lw} strokeLinecap="round" />
      <path d="M50 -96 L300 -128" stroke={FOGO.escuro} strokeWidth={14 - lw * 0.6} strokeLinecap="round" />
      <g transform="translate(250 0)"><CavaloFogo a={a} fase={fase} vel={2.6} lw={lw} brilho={0} /></g>
      {[-50, -10, 30].map((x, i) => <path key={i} d={chamaD(40 + 10 * ond(i), 34, 8 * ond(i + 3))} transform={`translate(${x} -192)`} fill={FOGO.laranja} stroke={L} strokeWidth={lw * 0.8} strokeLinejoin="round" />)}
      <path d="M-84 -86 L74 -86 C86 -130 72 -178 40 -200 L-62 -200 C-84 -168 -92 -126 -84 -86 Z" fill="#d9662a" stroke={L} strokeWidth={lw} strokeLinejoin="round" />
      <path d="M-70 -188 L44 -188 M-80 -150 C-40 -140 30 -140 70 -150" stroke={FOGO.amarelo} strokeWidth={lw * 2} fill="none" strokeLinecap="round" />
      <g transform={`translate(0 -74) rotate(${f1(rot)})`}>
        {Array.from({ length: 10 }, (_, i) => <path key={i} d={chamaD(30 + 6 * ond(i), 22, 0)} transform={`rotate(${i * 36}) translate(0 -68)`} fill={FOGO.laranja} stroke={L} strokeWidth={lw * 0.7} strokeLinejoin="round" />)}
        <circle r={70} fill="none" stroke={L} strokeWidth={20 + lw} />
        <circle r={70} fill="none" stroke="#f39a3a" strokeWidth={20 - lw} />
        <circle r={70} fill="none" stroke={FOGO.claro} strokeWidth={4} strokeDasharray="20 24" />
        {[0, 60, 120].map((g) => <g key={g} transform={`rotate(${g})`}><path d="M-62 0 L62 0" stroke={L} strokeWidth={8 + lw} strokeLinecap="round" /><path d="M-62 0 L62 0" stroke={FOGO.amarelo} strokeWidth={Math.max(2, 8 - lw * 0.5)} strokeLinecap="round" /></g>)}
        <circle r={15} fill={FOGO.amarelo} stroke={L} strokeWidth={lw} />
      </g>
    </g>
  );
};

// ================================================================== MIUDEZAS
/** O olho desenhado da carta "3": abre 0..1 (pálpebra), brilho 0..1 (íris dourada + raios). Centro na origem, largura ≈ 240. */
export const OlhoCarta: React.FC<{ abre: number; brilho?: number; a?: number; id?: string }> = ({ abre, brilho = 0, a = 0, id = "olC" }) => {
  const k = c01(abre);
  const h = 62 * k;
  const contorno = `M-120 0 Q0 ${f1(-h * 2)} 120 0 Q0 ${f1(h * 2)} -120 0 Z`;
  return (
    <g strokeLinecap="round" strokeLinejoin="round">
      {brilho > 0 && (
        <g opacity={brilho}>
          <circle r={190} fill="#ffe9a8" opacity={0.55} filter="url(#bri2)" />
          <g transform={`rotate(${f1(a * 12)})`}>{Array.from({ length: 12 }, (_, i) => <path key={i} transform={`rotate(${i * 30})`} d="M0 -150 L12 -226 L-12 -226 Z" fill="#f6c945" stroke={L} strokeWidth={3} />)}</g>
        </g>
      )}
      {k > 0.04 ? (
        <g>
          <defs><clipPath id={id}><path d={contorno} /></clipPath></defs>
          <path d={contorno} fill="#fffaf0" />
          <g clipPath={`url(#${id})`}>
            <circle r={50} fill={brilho > 0.3 ? "#e8b13a" : "#7a5a3a"} stroke={L} strokeWidth={5} />
            <circle r={21} fill={L} />
            {brilho > 0.3 && <g transform={`scale(${f1(brilho)})`}><Estrela5 r={20} cor="#fff3c4" sw={3} /></g>}
            <circle cx={-16} cy={-18} r={9} fill="#fff" />
          </g>
          <path d={contorno} fill="none" stroke={L} strokeWidth={8} />
        </g>
      ) : (
        <path d="M-120 0 Q0 30 120 0" fill="none" stroke={L} strokeWidth={8} />
      )}
      {/* cílios: pra baixo fechado, pra cima aberto */}
      {[-76, -38, 0, 38, 76].map((x, i) => {
        const aberto = k > 0.04;
        const y0 = aberto ? -h * (1 - (x / 120) ** 2) : 15 * (1 - (x / 120) ** 2);
        return <path key={i} d={`M${x} ${f1(y0)} l${f1(x * 0.14)} ${aberto ? -26 : 26}`} stroke={L} strokeWidth={7} />;
      })}
    </g>
  );
};

/** balão de grito (estouro), centro na origem; cauda = ponta, relativa ao centro */
export const BalaoGrito: React.FC<{ txt: string; w?: number; h?: number; tam?: number; cauda?: Pt }> = ({ txt, w = 420, h = 200, tam = 72, cauda = [-150, 120] }) => {
  const n = 16;
  const pts = Array.from({ length: n * 2 }, (_, i) => {
    const ang = (i / (n * 2)) * Math.PI * 2, r = i % 2 ? 0.84 : 1;
    return `${f1(Math.cos(ang) * (w / 2) * r)},${f1(Math.sin(ang) * (h / 2) * r)}`;
  }).join(" ");
  return (
    <g strokeLinejoin="round">
      <path d={`M-30 ${h * 0.3} L${cauda[0]} ${cauda[1]} L30 ${h * 0.3} Z`} fill="#fff" stroke={L} strokeWidth={6} />
      <polygon points={pts} fill="#fff" stroke={L} strokeWidth={6} />
      <path d={`M-24 ${h * 0.32} L24 ${h * 0.32}`} stroke="#fff" strokeWidth={14} />
      <text y={tam * 0.36} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={tam} fill="#c8372d" letterSpacing={2}>{txt}</text>
    </g>
  );
};
