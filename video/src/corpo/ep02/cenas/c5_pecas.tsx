// EP. 02 · CENA 5 — peças auxiliares (só desta cena).
//   GlobiC5      Glóbi com acessório NOVO: fones de DJ neon ("fones") ou touca de banho de bolinhas ("touca") + patinho
//   Patinho      patinho de borracha (na mão do Glóbi no banheiro)
//   FundoRaios   fundo do plano da carta: roxo-noite com raios girando + halo (vira rosa depois da explosão)
//   BracoSobre   braço + mão de hormônio desenhados POR CIMA da mesa de som (a mesa cobre o braço original)
//   ChaoExtra    preenche o mundo da cabine além de AREA (câmera aberta/inclinada)
//   Trilha       câmera por chaves [t, Cam, easing]
//   IconeOk      ✓ desenhado (pro carimbo PROJETO)
//   IconeGota    gotinha (pro carimbo ÁGUA)
import React from "react";
import { C, Cam, Mao, Massa, Membro, Pt, SW, SWD, c01, curva, lerp, suave } from "../../base";
import { Globi, GlobiProps } from "../../personagens/globi";
import { CORES_HORMONIO, HormonioTipo } from "../../personagens/hormonios";
import { Halo } from "../../cenarios/ep02kit";
import { mistura } from "../../fx";
import { rret } from "../../props2";

const f1 = (n: number) => (Math.round(n * 10) / 10).toString();

/* ------------------------------------------------------------------ câmera por chaves */
export type Chave = [number, Cam, ((x: number) => number)?];
/** interpola a câmera entre chaves consecutivas; o easing é o da chave de CHEGADA */
export const Trilha = (a: number, ch: Chave[]): Cam => {
  if (a <= ch[0][0]) return ch[0][1];
  for (let i = 1; i < ch.length; i++) {
    const [t1, c1, e = suave] = ch[i], [t0, c0] = ch[i - 1];
    if (a <= t1) {
      const k = e(c01((a - t0) / Math.max(1e-6, t1 - t0)));
      return { z: lerp(c0.z ?? 1, c1.z ?? 1, k), x: lerp(c0.x ?? 960, c1.x ?? 960, k), y: lerp(c0.y ?? 540, c1.y ?? 540, k), rot: lerp(c0.rot ?? 0, c1.rot ?? 0, k) };
    }
  }
  return ch[ch.length - 1][1];
};

/* ------------------------------------------------------------------ GLÓBI com acessório */
export const Patinho: React.FC<{ s?: number; a?: number }> = ({ s = 1, a = 0 }) => (
  <g transform={`scale(${s}) rotate(${f1(Math.sin(a * 3) * 6)})`}>
    <Massa d="M-30 4 C-34 -14 -16 -22 2 -16 C6 -34 30 -36 34 -18 C36 -8 30 -2 24 0 C34 4 34 20 18 26 C0 32 -26 28 -30 4 Z" cor={C.amarelo} sombra={C.amareloS} luz={6} brilho={[-10, -6, 8, 4, -20]} sw={SW * 0.8} />
    <path d="M32 -20 Q46 -18 44 -12 Q40 -8 31 -12 Z" fill={C.laranja} stroke={C.linha} strokeWidth={3} strokeLinejoin="round" />
    <circle cx={22} cy={-22} r={4} fill={C.linha} />
    <circle cx={21} cy={-23.5} r={1.4} fill="#fff" />
    <path d="M-12 2 Q-2 10 8 2" fill="none" stroke={C.amareloS} strokeWidth={3} strokeLinecap="round" />
  </g>
);

/** Glóbi + acessório da cena 5. Mesmo contrato do Globi (pés na origem). `acc` "fones" (DJ neon) | "touca" (banho). */
export const GlobiC5: React.FC<GlobiProps & { acc?: "fones" | "touca"; a?: number }> = ({ acc = "fones", a = 0, ...p }) => {
  const s = p.s ?? [1, 1], vira = p.vira ?? 0, incl = p.incl ?? 0, ag = p.agacha ?? 0;
  const R = 105, rx = R * (1 - Math.abs(vira) * 0.3), cy = -178 + ag * 30, ry = R, borda = vira * 26;
  const pulso = 0.5 + 0.5 * Math.sin(a * 12.6);
  let extra: React.ReactNode = null;
  if (acc === "fones") {
    const arco = `M${f1(-rx - 4)} ${cy - 18} C${f1(-rx - 6)} ${cy - 158} ${f1(rx + 6)} ${cy - 158} ${f1(rx + 4)} ${cy - 18}`;
    const concha = (l: number, cor: string, corS: string) => (
      <g transform={`translate(${f1(l * (rx + 8))} ${cy - 6}) scale(${l} 1)`}>
        <Massa d="M-14 -40 Q-14 -46 -8 -46 L8 -46 Q14 -46 14 -40 L14 40 Q14 46 8 46 L-8 46 Q-14 46 -14 40 Z" cor={C.borracha} sombra={C.borrachaS} luz={5} brilho={null} sw={SW * 0.9} />
        <g opacity={0.55 * pulso} filter="url(#glowP)"><ellipse cx={14} cy={0} rx={16} ry={34} fill={cor} /></g>
        <Massa d="M4 -36 A20 36 0 1 1 4 36 A12 36 0 0 1 4 -36 Z" cor={cor} sombra={corS} luz={6} brilho={[16, -16, 5, 10, 0]} corBrilho="#fff" opBrilho={0.7} sw={SW * 0.9} />
        <circle cx={14} cy={0} r={8} fill={corS} stroke={C.linha} strokeWidth={2.6} />
      </g>
    );
    extra = (
      <g>
        <path d={arco} fill="none" stroke={C.linha} strokeWidth={14 + SW * 2} strokeLinecap="round" />
        <path d={arco} fill="none" stroke={C.borracha} strokeWidth={14} strokeLinecap="round" />
        <path d={arco} fill="none" stroke="#ff5ab8" strokeWidth={4} strokeLinecap="round" strokeDasharray="2 16" opacity={0.6 + 0.4 * pulso} />
        {concha(-1, "#5ae0ff", "#1d9ab8")}
        {concha(1, "#ff5ab8", "#c23477")}
      </g>
    );
  } else {
    // touca de banho: domo azul-bebê de bolinhas, franzido elástico na borda
    const y0 = cy - 46, topo = cy - ry - 34;
    const dome = `M${f1(-rx - 14)} ${y0} C${f1(-rx - 18)} ${topo - 10} ${f1(rx + 18)} ${topo - 10} ${f1(rx + 14)} ${y0} Z`;
    extra = (
      <g>
        <Massa d={dome} cor="#bfe8ff" sombra="#8cc6ea" luz={10} brilho={[-rx * 0.4, topo + 30, 26, 10, -20]} corBrilho="#fff" opBrilho={0.8}>
          {Array.from({ length: 12 }, (_, i) => <circle key={i} cx={-rx + 14 + (i % 6) * (rx * 2 - 28) / 5 + (i > 5 ? 18 : 0)} cy={i > 5 ? y0 - 22 : y0 - 58} r={7} fill="#ff9ec7" />)}
        </Massa>
        <path d={Array.from({ length: 15 }, (_, i) => {
          const x = -rx - 14 + i * ((rx + 14) * 2 / 14);
          return `${i ? "L" : "M"}${f1(x)} ${f1(y0 + (i % 2 ? 9 : -3))}`;
        }).join(" ")} fill="none" stroke={C.linha} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round" />
        <path d={Array.from({ length: 15 }, (_, i) => {
          const x = -rx - 14 + i * ((rx + 14) * 2 / 14);
          return `${i ? "L" : "M"}${f1(x)} ${f1(y0 + (i % 2 ? 9 : -3))}`;
        }).join(" ")} fill="none" stroke="#fff" strokeWidth={6} strokeLinejoin="round" strokeLinecap="round" />
      </g>
    );
  }
  return (
    <g>
      <Globi {...p} oculos={acc === "touca" ? ("nenhum" as "testa") : p.oculos} />
      <g transform={`scale(${s[0]} ${s[1]})`}>
        <g transform={`rotate(${incl} 0 ${cy + ry})`}>
          <g transform={`translate(${borda * 0.4} 0)`}>{extra}</g>
        </g>
      </g>
    </g>
  );
};

/* ------------------------------------------------------------------ fundo da carta */
export const FundoRaios: React.FC<{ a: number; rosa?: number; gira?: number; cx?: number; cy?: number }> = ({ a, rosa = 0, gira = 0, cx = 960, cy = 520 }) => {
  const k = c01(rosa);
  const base = k > 0 ? `rgb(${Math.round(42 + 60 * k)},${Math.round(15 + 8 * k)},${Math.round(58 + 20 * k)})` : "#2a0f3a";
  return (
    <g>
      <rect x={-400} y={-400} width={2720} height={1880} fill={base} />
      <g transform={`translate(${cx} ${cy}) rotate(${f1(gira)})`}>
        {Array.from({ length: 16 }, (_, i) => {
          const g0 = ((i * 22.5 - 5) * Math.PI) / 180, g1 = ((i * 22.5 + 5) * Math.PI) / 180;
          return <path key={i} d={`M0 0 L${f1(Math.cos(g0) * 1800)} ${f1(Math.sin(g0) * 1800)} L${f1(Math.cos(g1) * 1800)} ${f1(Math.sin(g1) * 1800)} Z`} fill={k > 0.5 ? "#ff7fbe" : "#5a2a78"} opacity={0.18 + 0.12 * k} />;
        })}
      </g>
      <Halo x={cx} y={cy} r={360 + 60 * Math.sin(a * 2)} cor={k > 0.5 ? "#ff8ac0" : "#a06aff"} op={0.45 + 0.25 * k} />
      {/* pontinhos de poeira de palco subindo */}
      {Array.from({ length: 26 }, (_, i) => {
        const x = (i * 263) % 1920, v = 40 + (i % 5) * 18, y = 1100 - (((a * v + i * 97) % 1250));
        return <circle key={i} cx={x + Math.sin(a + i) * 20} cy={f1(y)} r={2 + (i % 3)} fill="#ffd6ec" opacity={0.35} />;
      })}
    </g>
  );
};

/* ------------------------------------------------------------------ braço por cima da mesa */
/** braço + mão do hormônio em coordenadas do MUNDO (ombro → mão), na escala `s` do personagem */
export const BracoSobre: React.FC<{ tipo: HormonioTipo; de: Pt; ate: Pt; s?: number; fecha?: number; ang?: number; lado?: number }> = ({ tipo, de, ate, s = 1.3, fecha = 0.8, ang, lado = -1 }) => {
  const K = CORES_HORMONIO[tipo];
  const b = curva(de, ate, 0.12, lado);
  return (
    <g>
      <Membro de={de} ate={ate} larg={11 * s} cor={K.sombra} k={0.12} lado={lado} sw={SW * s} />
      <Mao x={ate[0]} y={ate[1]} ang={ang ?? b.ang} r={12.5 * s} cor={K.cor} sombra={K.sombra} lado={1} fecha={fecha} />
    </g>
  );
};

/* ------------------------------------------------------------------ preenchimentos do mundo da cabine */
export const ChaoExtra: React.FC<{ a: number }> = ({ a }) => (
  <g>
    <rect x={-700} y={1236} width={3300} height={700} fill="#1a0c22" />
    {Array.from({ length: 14 }, (_, i) => {
      const on = Math.floor(a * 2 + i * 0.7) % 3 === 0;
      return <rect key={i} x={-600 + i * 240} y={1262} width={220} height={150} rx={10} fill={on ? ["#ff5ab8", "#5ae0ff", "#ffe25a", "#a06aff"][i % 4] : "#2e1a3a"} opacity={on ? 0.4 : 1} />;
    })}
  </g>
);
export const CeuExtra: React.FC = () => <rect x={-700} y={-900} width={3300} height={2900} fill="#2a1238" />;

/* ------------------------------------------------------------------ ícones dos carimbos */
export const IconeOk: React.FC = () => (
  <g>
    <path d="M-34 2 L-10 26 L34 -26" fill="none" stroke={C.linha} strokeWidth={24} strokeLinecap="round" strokeLinejoin="round" />
    <path d="M-34 2 L-10 26 L34 -26" fill="none" stroke="#3ddc84" strokeWidth={13} strokeLinecap="round" strokeLinejoin="round" />
  </g>
);
export const IconeGota: React.FC<{ cor?: string }> = ({ cor = "#4aa8ff" }) => (
  <g transform="scale(1.6)">
    <path d="M0 -26 C10 -12 18 -2 18 8 A18 18 0 0 1 -18 8 C-18 -2 -10 -12 0 -26 Z" fill={cor} stroke={C.linha} strokeWidth={SWD} strokeLinejoin="round" />
    <ellipse cx={-6} cy={6} rx={4} ry={7} fill="#fff" opacity={0.85} />
  </g>
);

/* ------------------------------------------------------------------ visor ampliado da balança (callout) */
export const LCDGrande: React.FC<{ texto: string; a: number }> = ({ texto, a }) => {
  const on = Math.sin(a * 13) > -0.2 ? 1 : 0.2;
  const bg = mistura("#b8d6a4", "#ff4b4b", on), tx = mistura("#24331f", "#fff2f2", on);
  return (
    <g>
      <path d="M-40 112 L0 168 L40 112 Z" fill="#f4f7fb" stroke={C.linha} strokeWidth={SW} strokeLinejoin="round" />
      <Massa d={rret(0, 0, 620, 240, 46)} cor="#f4f7fb" sombra="#cfd8e4" luz={14} brilho={[-200, -90, 90, 12, -4]} opBrilho={0.9} />
      {on > 0.5 && <rect x={-260} y={-80} width={520} height={160} rx={22} fill="#ff4b4b" opacity={0.7} filter="url(#glowP)" />}
      <rect x={-260} y={-80} width={520} height={160} rx={22} fill={bg} stroke={C.linha} strokeWidth={SW} />
      <path d="M-240 -64 L-60 -64 L-74 -48 L-244 -48 Z" fill="#fff" opacity={0.35} />
      <text x={0} y={44} textAnchor="middle" fontFamily="Mon" fontWeight={800} fontSize={124} fill={tx} letterSpacing={-2}>{texto}</text>
    </g>
  );
};
