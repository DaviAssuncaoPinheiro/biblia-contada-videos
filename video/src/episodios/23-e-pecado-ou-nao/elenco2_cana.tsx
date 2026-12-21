// Ep. 23 — PARTE 2: cena das Bodas de Caná (R1) e a rua do bêbado (Ef 5:18).
import React from "react";
import { Easing } from "remotion";
import { acao } from "../../estilo/dinamica";
import { Ceu2, Casa2 } from "../../estilo/v2/cenario2";
import { JESUS2, PELE } from "../../estilo/v2/pessoa2";
import { M } from "../../estilo/v2/ovelha2";
import { Brilhos, ir } from "../04-como-vai-ser-o-ceu/kit";
import { Ps } from "./comum";
import { c01, Estrelinhas, Garrafa, lerp } from "./elenco2_objetos";

const L = M.linha;
type Pt = [number, number];
const G: React.FC<{ children: React.ReactNode }> = ({ children }) => <g filter="url(#t2)">{children}</g>;

// ------------------------------------------------------------------ taça
const Taca: React.FC<{ vinho?: boolean; s?: number }> = ({ vinho = true, s = 1 }) => (
  <g transform={`translate(0 -4) scale(${s})`}>
    <path d="M-16 -46 L16 -46 L12 -22 Q0 -12 -12 -22 Z" fill={vinho ? "#9c2a40" : "#f6edd8"} stroke={L} strokeWidth={3.4} strokeLinejoin="round" />
    <path d="M0 -14 L0 -2 M-10 -2 L10 -2" stroke={L} strokeWidth={4} strokeLinecap="round" />
    <path d="M-9 -42 L-6 -28" stroke="#fffaf0" strokeWidth={3} strokeLinecap="round" opacity={0.7} />
  </g>
);

// ------------------------------------------------------------------ talha de pedra
const Talha: React.FC<{ a: number; x: number; y: number; s?: number; vinhoDe: number; i: number }> = ({ a, x, y, s = 1, vinhoDe, i }) => {
  const k = ir(a, vinhoDe, vinhoDe + 0.35, 0, 1);
  const cor = k < 0.5 ? "#8ec3df" : "#8d1f3a";
  const flash = a >= vinhoDe && a < vinhoDe + 0.7 ? Math.sin(((a - vinhoDe) / 0.7) * Math.PI) : 0;
  const ond = Math.sin(a * 6 + i) * 2;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <G>
        <path d="M-46 0 C-62 -60 -62 -120 -44 -166 L44 -166 C62 -120 62 -60 46 0 Z" fill="#c4b7a2" stroke={L} strokeWidth={5} strokeLinejoin="round" />
        <path d="M-46 0 C-62 -60 -62 -120 -44 -166 L-26 -166 C-42 -120 -42 -60 -28 0 Z" fill="#a89a84" opacity={0.55} />
        <path d="M-58 -110 Q0 -96 58 -110 M-54 -50 Q0 -38 54 -50" fill="none" stroke={L} strokeWidth={3.4} opacity={0.65} />
        <ellipse cx={0} cy={-168} rx={48} ry={13} fill="#b2a58f" stroke={L} strokeWidth={5} />
        <ellipse cx={0} cy={-168} rx={38} ry={8} fill={cor} stroke={L} strokeWidth={3} />
        <path d={`M-22 ${-168 + ond} q10 -4 20 0 q10 4 20 0`} fill="none" stroke="#fffaf0" strokeWidth={2.6} opacity={0.7} />
      </G>
      {flash > 0 && (
        <g opacity={flash}>
          <ellipse cx={0} cy={-190} rx={80} ry={60} fill="#fff3c4" filter="url(#bri2)" />
          <Brilhos a={a} pts={[[-34, -214, 24], [30, -230, 28], [4, -262, 20]]} />
        </g>
      )}
    </g>
  );
};

// ------------------------------------------------------------------ bandeirolas e toldo
const Festa: React.FC<{ a: number }> = ({ a }) => {
  const cores = ["#b4452f", "#dcaa48", "#5f8a62", "#4f7397", "#d6a13e", "#8a5b8c"];
  return (
    <g>
      {/* toldo listrado */}
      <G>
        {Array.from({ length: 14 }, (_, i) => (
          <path key={i} d={`M${-40 + i * 150} -60 L${110 + i * 150} -60 L${110 + i * 150} 150 Q${35 + i * 150} 190 ${-40 + i * 150} 150 Z`} fill={i % 2 ? "#fffaf0" : "#d97b5f"} stroke={L} strokeWidth={3.4} />
        ))}
      </G>
      {/* bandeirolas */}
      <G>
        <path d={`M-20 150 Q960 ${300 + Math.sin(a * 2) * 6} 1940 150`} fill="none" stroke={L} strokeWidth={4} />
        {Array.from({ length: 16 }, (_, i) => {
          const p = (i + 0.5) / 16, x = lerp(-20, 1940, p), y = 150 + 4 * p * (1 - p) * (150 + Math.sin(a * 2) * 3) * 1.0;
          const sw = Math.sin(a * 3 + i) * 5;
          return <path key={i} d={`M${x - 24} ${y} L${x + 24} ${y} L${x + sw} ${y + 56} Z`} fill={cores[i % 6]} stroke={L} strokeWidth={3.4} strokeLinejoin="round" />;
        })}
      </G>
    </g>
  );
};

// ------------------------------------------------------------------ jarra do servo
const Jarra: React.FC<{ rot?: number }> = ({ rot = 0 }) => (
  <g transform={`rotate(${rot})`}>
    <path d="M-22 6 C-34 -20 -30 -44 -14 -52 L14 -52 C30 -44 34 -20 22 6 Z" fill="#c46a3a" stroke={L} strokeWidth={4} strokeLinejoin="round" />
    <path d="M-14 -52 L-24 -62 L24 -62 L14 -52" fill="#c46a3a" stroke={L} strokeWidth={3.6} strokeLinejoin="round" />
    <path d="M22 -42 C48 -42 46 -8 24 -6" fill="none" stroke={L} strokeWidth={6} strokeLinecap="round" />
    <path d="M-16 -36 q10 -6 24 0" stroke="#e8a77a" strokeWidth={3.4} fill="none" strokeLinecap="round" />
  </g>
);

const SERVO = { tunica: "#d9bd8a", faixa: "#8a5631", cabeloTipo: "curto" as const, cabelo: "#4a2f1e", barba: "curta" as const, pele: PELE.morena };

type CanaProps = { a: number; tVinho: number; tJesus: number; tFesta: number };
/** A festa de Caná inteira: festa à esquerda, 6 talhas no centro-direita, Jesus à direita. */
export const CanaCena: React.FC<CanaProps> = ({ a, tVinho, tJesus, tFesta }) => {
  const beat = Math.sin(a * Math.PI * 4);
  const festa = ir(a, tFesta - 0.1, tFesta + 0.2, 0, 1);
  const xs = [880, 1008, 1136, 1264, 1392, 1520];
  // Jesus aponta pras talhas ("Jesus" → mão sobe; segura até o vinho)
  const ap = acao(a, tJesus, 0, 1, { prep: 0.3, dur: 0.25, recuo: 0.05, sobra: 0.04, assenta: 0.4 });
  const maoE: Pt = [lerp(-70, -168, c01(ap)), lerp(-124, -214, c01(ap)) + (a > tVinho ? -14 * Math.sin((a - tVinho) * 4) * Math.exp(-(a - tVinho)) : 0)];
  return (
    <g>
      {/* parede de pátio e arcos */}
      <rect x={-200} y={-200} width={2320} height={1000} fill="#ecd6a8" />
      {Array.from({ length: 5 }, (_, i) => <path key={i} d={`M${60 + i * 400} 800 L${60 + i * 400} 380 Q${210 + i * 400} 250 ${360 + i * 400} 380 L${360 + i * 400} 800 Z`} fill="#c9e0e8" stroke={L} strokeWidth={4} opacity={0.9} />)}
      {Array.from({ length: 5 }, (_, i) => <ellipse key={i} cx={210 + i * 400} cy={520 + (i % 2) * 20} rx={80} ry={26} fill="#fffaf0" opacity={0.85} />)}
      <rect x={-200} y={780} width={2320} height={520} fill="#d6b98a" />
      <path d="M-200 780 L2120 780" stroke={L} strokeWidth={5} />
      {Array.from({ length: 12 }, (_, i) => <path key={i} d={`M${-200 + i * 220} 780 L${-320 + i * 260} 1300`} stroke={L} strokeWidth={2.6} opacity={0.22} />)}
      <Festa a={a} />

      {/* mesa da festa à esquerda + convidados atrás */}
      {[[200, "#9d82b5", true], [380, "#cf7f66", true], [600, "#8fb0a6", false], [790, "#e6c06a", false]].map(([x, tun, mulher], i) => {
        const brinde = festa * (Math.sin(a * 5 + i * 1.3) * 0.5 + 0.5);
        return (
          <g key={i} transform={`translate(0 ${Math.abs(Math.sin(a * 4 + i)) * -6 * festa})`}>
            <G>
              <Ps id={`cv${i}`} a={a} k={i + 3} x={x as number} y={800} s={1.05} tunica={tun as string} mulher={mulher as boolean} cabeloTipo={mulher ? "longo" : "curto"} cabelo={i % 2 ? "#4a2f1e" : "#6b4329"} expr={festa > 0.5 ? "sorri" : "calmo"}
                maoD={[66 - 10 * brinde, -128 - 130 * (0.3 + 0.7 * brinde) * festa]} maoE={[-66, -120]} objD={<Taca vinho />} />
            </G>
          </g>
        );
      })}
      <G>
        <path d="M80 690 L900 690 L900 800 L80 800 Z" fill="#fffaf0" stroke={L} strokeWidth={5} />
        <path d="M80 780 q30 30 60 0 q30 30 60 0 q30 30 60 0 q30 30 60 0 q30 30 60 0 q30 30 60 0 q30 30 60 0 q30 30 60 0 q30 30 60 0 q30 30 60 0 q30 30 60 0 q30 30 60 0 q30 30 60 0 q30 30 60 0" fill="#fffaf0" stroke={L} strokeWidth={4} />
        <path d="M80 690 L900 690" stroke={L} strokeWidth={7} />
        {[160, 300, 440, 580, 720].map((x, i) => (
          <g key={i} transform={`translate(${x} 692)`}>
            <ellipse cx={0} cy={-6} rx={46} ry={11} fill="#f0d9aa" stroke={L} strokeWidth={3.4} />
            {i % 2 === 0 ? <g><circle cx={-10} cy={-22} r={13} fill="#b4452f" stroke={L} strokeWidth={3} /><circle cx={12} cy={-20} r={12} fill="#d6a13e" stroke={L} strokeWidth={3} /></g> : <g transform="translate(0 -4)"><Taca vinho={a > tVinho + 0.4} s={1.1} /></g>}
          </g>
        ))}
      </G>
      {/* convites de dança: os noivos na frente */}
      <g transform={`translate(0 ${Math.abs(beat) * -10 * festa})`}>
        <G>
          <Ps id="noiva" a={a} k={7} x={500 + Math.sin(a * 2.4) * 22 * festa} y={1040} s={1.3} rot={festa * 5 * Math.sin(a * 4.8)} mulher tunica="#fffaf0" faixa="#dcaa48" cabeca="veu" cabecaCor="#fffaf0" cabecaCor2="#dcaa48" cabeloTipo="longo" cabelo="#4a2f1e" pele={PELE.clara} expr={festa > 0.3 ? "sorri" : "calmo"}
            maoD={[70, -200 - 40 * festa]} maoE={[-70, -140]} />
          <Ps id="noivo" a={a} k={9} x={660 + Math.sin(a * 2.4) * 22 * festa} y={1040} s={1.3} rot={festa * -5 * Math.sin(a * 4.8)} tunica="#4f7397" faixa="#dcaa48" cabeloTipo="curto" cabelo="#2a1b15" barba="curta" pele={PELE.media} expr={festa > 0.3 ? "sorri" : "calmo"}
            maoE={[-70, -200 - 40 * festa]} maoD={[70, -140]} />
        </G>
      </g>

      {/* servos atrás das talhas: inclinam a jarra e despejam água */}
      {([[1010, 1, 1136], [1500, 2, 1392]] as [number, number, number][]).map(([x, n, jx], i) => {
        const t0 = 28.7 + i * 0.3;
        const rot = ir(a, t0, t0 + 0.5, 0, 58, Easing.inOut(Easing.cubic));
        const jorra = a > t0 + 0.4 && a < tVinho + 0.25;
        const hx = i === 0 ? x + 66 : x - 66;
        return (
          <g key={i}>
            <G>
              <Ps id={`servo${n}`} a={a} k={n + 11} x={x} y={812} s={1.0} {...SERVO} esp={i === 1} expr="calmo" maoD={[66, -138 + 3 * Math.sin(a * 5 + i)]} maoE={[-70, -118]}
                objD={<g transform="translate(0 -6)"><Jarra rot={rot} /></g>} />
            </G>
            {jorra && (
              <path d={`M${hx + (i === 0 ? 52 : -52)} 640 L${jx + (i === 0 ? -4 : 4)} 764`} stroke="#8ec3df" strokeWidth={9} fill="none" strokeLinecap="round" strokeDasharray="16 9" strokeDashoffset={-a * 110} />
            )}
          </g>
        );
      })}
      {/* as 6 talhas */}
      {xs.map((x, i) => <Talha key={i} a={a} x={x} y={930 + (i % 2) * 10} vinhoDe={tVinho + i * 0.1} i={i} />)}

      {/* Jesus (direita) */}
      <G>
        <Ps id="jesus" a={a} k={5} x={1740} y={1030} s={1.55} {...JESUS2} expr={a > tVinho ? "sorri" : "calmo"} maoE={maoE} maoD={[70, -128]} />
      </G>
      {/* estrelinhas de brilho da festa */}
      {a > tVinho && <Brilhos a={a} pts={[[1000, 560, 26], [1300, 520, 30], [1560, 580, 24], [1180, 470, 20]]} />}
    </g>
  );
};

// ------------------------------------------------------------------ rua do bêbado
export const RuaFundo: React.FC<{ a: number }> = ({ a }) => (
  <g>
    <Ceu2 tipo="tarde" id="ruaB" />
    <G>
      <Casa2 x={180} y={760} w={300} h={260} cor="#e8cfa0" />
      <Casa2 x={1560} y={760} w={380} h={300} cor="#d9b8a0" />
      <Casa2 x={1000} y={730} w={220} h={190} cor="#f1e0b8" longe />
    </G>
    <rect x={-200} y={760} width={2320} height={540} fill="#b9a587" />
    <path d="M-200 760 L2120 760" stroke={L} strokeWidth={5} />
    {Array.from({ length: 10 }, (_, i) => <path key={i} d={`M${-200 + i * 260} 760 L${-420 + i * 340} 1300`} stroke={L} strokeWidth={2.6} opacity={0.2} />)}
    {/* poste */}
    <G>
      <path d="M1230 790 L1230 330" stroke={L} strokeWidth={14} strokeLinecap="round" />
      <path d="M1230 790 L1230 330" stroke="#6b5a4a" strokeWidth={7} strokeLinecap="round" />
      <path d="M1190 340 L1270 340 L1256 280 L1204 280 Z" fill="#f4d58d" stroke={L} strokeWidth={4.4} strokeLinejoin="round" />
      <circle cx={1230} cy={310} r={80} fill="#fff3c4" opacity={0.28 + 0.06 * Math.sin(a * 5)} filter="url(#bri2)" />
    </G>
  </g>
);

export { Garrafa, Estrelinhas };
