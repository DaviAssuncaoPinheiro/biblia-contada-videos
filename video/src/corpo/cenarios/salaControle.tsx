// CENÁRIO · SALA DE CONTROLE (dentro da cabeça) — ep01, cenas 3 e 5.
//
// MUNDO: 1920x1080 padrão; desenhado de x −240…2160, y −160…1240 (câmera pode afastar até z≈0,85).
// Coordenadas úteis em SALA. Personagens: pés na origem, ~300 de altura em escala 1.
// CAMADAS:
//   <SalaFundo/>   parede curva cor de cérebro (giros), vigas, consoles do fundo, monitores, telão, faixa, chão, degrau do púlpito
//   <LuzAlerta/>   giroflex no teto com fachos (já incluído no SalaFundo via prop `alerta`; exportado p/ usar solto)
//   …Miolo (atrás do púlpito, pés em SALA.pulpito.y) e Tum-Tum (no chão, SALA.tumtum)…
//   <SalaFrente/>  púlpito (frente) + console em primeiro plano desfocado
//   <TintaAlerta/> (opcional, por cima de tudo) pisca a sala de vermelho/laranja
import React from "react";
import { C, FONTE, Massa, Pt, Risco, c01, useUid } from "../base";
import { Parafuso, Tubo, Zebra, curvaPor, linhaPor, seededList } from "./comum";

const f1 = (n: number) => (Math.round(n * 10) / 10).toString();
const X0 = -240, X1 = 2160, Y0 = -160, Y1 = 1240;

export const SALA = {
  area: { x0: X0, x1: X1, y0: Y0, y1: Y1 },
  /** linha onde a parede encontra o chão (horizonte) */
  chao: 780,
  /** telão: retângulo externo da tela (conteúdo `tela` desenhado em 0…760 x 0…380, origem no canto sup. esq.) */
  telao: { x: 560, y: 178, w: 800, h: 410 },
  /** púlpito: Miolo fica atrás, pés em (x, y); a frente do púlpito cobre até y=topo (130 acima dos pés) */
  pulpito: { x: 720, y: 960, topo: 830 },
  /** lugar sugerido do Tum-Tum (pés) */
  tumtum: { x: 1230, y: 985 },
  /** giroflex */
  luz: { x: 960, y: 30 },
  /** monitores laterais */
  monitores: [
    { x: 120, y: 230, w: 300, h: 190 }, { x: 1500, y: 230, w: 300, h: 190 },
    { x: 200, y: 450, w: 220, h: 140 }, { x: 1500, y: 450, w: 220, h: 140 },
  ],
};

const PAREDE = "#e3a3c6", PAREDE_S = "#c27ea7", PAREDE_B = "#f6cde2", GIRO = "#b8709b";
const METAL = "#5c5a78", METAL_S = "#3f3d58", METAL_B = "#8f8db0";
const CONSOLE = "#4d6fa3", CONSOLE_S = "#344f7c", CONSOLE_B = "#86a6d6";
const CORES_BOT = [C.verm, C.amarelo, C.acido, C.azul, "#ff7ad9", C.laranja];

/* ================================================================== FUNDO */
export const SalaFundo: React.FC<{
  a: number; tela?: React.ReactNode; monitores?: (React.ReactNode | undefined)[]; alerta?: number; corAlerta?: "vermelho" | "laranja"; telaLigada?: number;
}> = ({ a, tela, monitores = [], alerta = 0, corAlerta = "vermelho", telaLigada = 1 }) => {
  const dome = `M${X0} ${Y1} L${X0} 360 C120 -170 1800 -170 ${X1} 360 L${X1} ${Y1} Z`;
  const giros = Array.from({ length: 9 }, (_, k) => {
    const y0 = 40 + k * 90;
    const pts: Pt[] = Array.from({ length: 30 }, (_, i) => {
      const x = X0 + i * 85;
      return [x, y0 + 26 * Math.sin(x * 0.012 + k * 1.7) + 16 * Math.sin(x * 0.031 + k * 2.9) + Math.abs(x - 960) * 0.06 * (k < 4 ? 1 : -0.3)];
    });
    return pts;
  });
  return (
    <g>
      <rect x={X0} y={Y0} width={X1 - X0} height={Y1 - Y0} fill="#4b2a55" />
      {/* parede curva (cérebro) */}
      <Massa d={dome} cor={PAREDE} sombra={PAREDE_S} luz={50} brilho={[420, 160, 320, 90, -12]} corBrilho={PAREDE_B} opBrilho={0.45} linha={C.linhaLonge} sw={4}>
        {giros.map((pts, k) => (
          <g key={k}>
            <path d={linhaPor(pts)} fill="none" stroke={GIRO} strokeWidth={11} opacity={0.45} strokeLinecap="round" />
            <path d={linhaPor(pts.map(([x, y]) => [x, y - 9] as Pt))} fill="none" stroke={PAREDE_B} strokeWidth={4} opacity={0.5} strokeLinecap="round" />
          </g>
        ))}
        {/* faíscas de sinapse correndo nos giros */}
        {giros.map((pts, k) => {
          const q = (a * 0.18 + k * 0.29) % 1, i = Math.floor(q * (pts.length - 1)), fr = q * (pts.length - 1) - i;
          const p: Pt = [pts[i][0] + (pts[i + 1][0] - pts[i][0]) * fr, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * fr];
          return <g key={"s" + k}><circle cx={f1(p[0])} cy={f1(p[1])} r={7} fill="#fff7b0" opacity={0.9} /><circle cx={f1(p[0])} cy={f1(p[1])} r={14} fill="#fff7b0" opacity={0.25} /></g>;
        })}
      </Massa>
      {/* vigas de metal na abóbada */}
      {[[-60, 900, 260, -60], [1980, 900, 1660, -60]].map(([x0, y0, x1, y1], i) => (
        <g key={i}>
          <path d={`M${x0} ${y0} Q${(x0 + x1) / 2 + (i ? 120 : -120)} ${(y0 + y1) / 2 - 120} ${x1} ${y1}`} fill="none" stroke={C.linha} strokeWidth={52} />
          <path d={`M${x0} ${y0} Q${(x0 + x1) / 2 + (i ? 120 : -120)} ${(y0 + y1) / 2 - 120} ${x1} ${y1}`} fill="none" stroke={METAL} strokeWidth={42} />
          <path d={`M${x0} ${y0} Q${(x0 + x1) / 2 + (i ? 120 : -120)} ${(y0 + y1) / 2 - 120} ${x1} ${y1}`} fill="none" stroke={METAL_B} strokeWidth={8} opacity={0.6} transform={`translate(${i ? 8 : -8} -10)`} />
          <path d={`M${x0} ${y0} Q${(x0 + x1) / 2 + (i ? 120 : -120)} ${(y0 + y1) / 2 - 120} ${x1} ${y1}`} fill="none" stroke={METAL_S} strokeWidth={7} strokeDasharray="2 46" strokeLinecap="round" />
        </g>
      ))}
      {/* cabos pendurados */}
      {[[380, -20, 640, 130, 0], [1280, 130, 1540, -20, 1], [140, 60, 260, 220, 2], [1660, 220, 1780, 60, 3]].map(([x0, y0, x1, y1, k], i) => (
        <g key={"c" + i}>
          <path d={`M${x0} ${y0} Q${(x0 + x1) / 2} ${Math.max(y0, y1) + 90 + 6 * Math.sin(a * 1.5 + k)} ${x1} ${y1}`} fill="none" stroke={C.linha} strokeWidth={17} />
          <path d={`M${x0} ${y0} Q${(x0 + x1) / 2} ${Math.max(y0, y1) + 90 + 6 * Math.sin(a * 1.5 + k)} ${x1} ${y1}`} fill="none" stroke={["#7a5fd0", "#3fa6a0", "#d0567a", "#e0a23a"][i]} strokeWidth={9} />
        </g>
      ))}
      {/* chão */}
      <Chao a={a} />
      {/* consoles do fundo */}
      <ConsoleFundo a={a} x={-120} w={700} lado={-1} />
      <ConsoleFundo a={a} x={1340} w={700} lado={1} />
      {/* monitores laterais com braço */}
      {SALA.monitores.map((m, i) => (
        <g key={i}>
          <Tubo de={[i % 2 ? m.x + m.w + 60 : m.x - 60, m.y + m.h / 2]} ate={[i % 2 ? m.x + m.w - 10 : m.x + 10, m.y + m.h / 2]} r={8} cor={METAL} sombra={METAL_S} brilho={METAL_B} />
          <Monitor a={a} {...m} conteudo={monitores[i]} tipo={(["ecg", "radar", "barras", "ph"] as const)[i]} seed={i + 1} />
        </g>
      ))}
      {/* telão + faixa */}
      <Telao a={a} tela={tela} ligado={telaLigada} />
      <Faixa />
      <LuzAlerta a={a} alerta={alerta} cor={corAlerta} />
    </g>
  );
};

/** chão em perspectiva com piso, círculo de comando e degrau do púlpito */
const Chao: React.FC<{ a: number }> = ({ a }) => {
  const h = SALA.chao, vp: Pt = [960, 260];
  const linhasH = [0, 24, 56, 100, 160, 240, 340, 470];
  return (
    <g>
      <path d={`M${X0} ${h} Q960 ${h - 40} ${X1} ${h} L${X1} ${Y1} L${X0} ${Y1} Z`} fill="#7c5a92" />
      {linhasH.slice(1).map((d, i) => <path key={i} d={`M${X0} ${h + d} Q960 ${h + d - 40 * (1 - d / 500)} ${X1} ${h + d}`} fill="none" stroke="#654a7c" strokeWidth={3} />)}
      {Array.from({ length: 21 }, (_, i) => {
        const xb = X0 + i * 120, k = (h - 20 - vp[1]) / (Y1 - vp[1]);
        const xt = vp[0] + (xb - vp[0]) * k;
        return <path key={"v" + i} d={`M${f1(xt)} ${h - 18} L${xb} ${Y1}`} stroke="#654a7c" strokeWidth={3} />;
      })}
      <path d={`M${X0} ${h} Q960 ${h - 40} ${X1} ${h}`} fill="none" stroke={C.linhaLonge} strokeWidth={4} />
      {/* reflexo do telão no piso */}
      <ellipse cx={960} cy={h + 70} rx={420} ry={40} fill="#9fe8ff" opacity={0.12} />
      {/* faixa amarela de segurança */}
      <path d={`M${X0} ${h + 28} Q960 ${h - 12} ${X1} ${h + 28}`} fill="none" stroke={C.amarelo} strokeWidth={8} strokeDasharray="40 26" opacity={0.85} />
      {/* círculo de comando + degrau do púlpito */}
      <ellipse cx={SALA.pulpito.x} cy={SALA.pulpito.y + 10} rx={250} ry={56} fill="#5f4476" stroke={C.linha} strokeWidth={4} />
      <ellipse cx={SALA.pulpito.x} cy={SALA.pulpito.y + 4} rx={232} ry={48} fill="#9478b0" stroke={C.linha} strokeWidth={4} />
      <ellipse cx={SALA.pulpito.x - 40} cy={SALA.pulpito.y - 8} rx={120} ry={16} fill="#c3a9dc" opacity={0.6} />
      <ellipse cx={SALA.pulpito.x} cy={SALA.pulpito.y + 4} rx={200} ry={38} fill="none" stroke={C.amarelo} strokeWidth={5} strokeDasharray="22 16" strokeDashoffset={-a * 30} />
    </g>
  );
};

/** console do fundo (mesa inclinada cheia de botões, alavancas, telinhas) */
const ConsoleFundo: React.FC<{ a: number; x: number; w: number; lado: number }> = ({ a, x, w, lado }) => {
  const yTopo = 630, yMesa = 690, yBase = 800;
  const r = seededList(lado > 0 ? 7 : 3, 80);
  const pisca = (i: number) => (Math.sin(a * (2 + r[i] * 5) + r[i + 1] * 9) > 0.1 ? 1 : 0.3);
  return (
    <g>
      <Massa d={`M${x} ${yBase} L${x} ${yMesa} L${x + 30} ${yTopo} L${x + w - 30} ${yTopo} L${x + w} ${yMesa} L${x + w} ${yBase} Z`} cor={CONSOLE} sombra={CONSOLE_S} luz={10} brilho={null}>
        <path d={`M${x} ${yMesa} L${x + 30} ${yTopo} L${x + w - 30} ${yTopo} L${x + w} ${yMesa} Z`} fill={CONSOLE_B} />
        <rect x={x} y={yBase - 22} width={w} height={22} fill={CONSOLE_S} />
        {Array.from({ length: 6 }, (_, i) => <rect key={i} x={x + 40 + i * (w - 80) / 6} y={yMesa + 18} width={(w - 80) / 6 - 16} height={62} rx={8} fill="none" stroke={CONSOLE_S} strokeWidth={4} />)}
      </Massa>
      <Risco d={`M${x} ${yMesa} L${x + w} ${yMesa}`} sw={3.5} />
      {/* botões no tampo */}
      {Array.from({ length: 22 }, (_, i) => {
        const bx = x + 50 + i * ((w - 100) / 21), by = yTopo + 18 + (i % 2) * 22, c = CORES_BOT[Math.floor(r[i] * 6)];
        const on = pisca(i);
        return (
          <g key={i}>
            <ellipse cx={f1(bx)} cy={by} rx={10} ry={6} fill={c} opacity={0.35 + 0.65 * on} stroke={C.linha} strokeWidth={2.5} />
            {on > 0.5 && <ellipse cx={f1(bx - 3)} cy={by - 2} rx={3.5} ry={1.8} fill="#fff" />}
          </g>
        );
      })}
      {/* telinhas e alavancas na frente */}
      {Array.from({ length: 6 }, (_, i) => {
        const cx = x + 40 + i * (w - 80) / 6 + ((w - 80) / 6 - 16) / 2, cy = yMesa + 49;
        if (i % 3 === 0) {
          const pts = Array.from({ length: 12 }, (_, k) => `${f1(cx - 36 + k * 6.5)},${f1(cy + Math.sin(k * 1.1 + a * (4 + i)) * 12 * (0.4 + r[i + 30]))}`).join(" ");
          return (
            <g key={i}>
              <rect x={cx - 42} y={cy - 24} width={84} height={48} rx={6} fill="#13202e" stroke={C.linha} strokeWidth={3} />
              <polyline points={pts} fill="none" stroke={i % 2 ? "#ffd45a" : "#7dff6a"} strokeWidth={3} />
            </g>
          );
        }
        if (i % 3 === 1) {
          const ang = -30 + 60 * (0.5 + 0.5 * Math.sin(a * 0.9 + i));
          return (
            <g key={i}>
              <rect x={cx - 30} y={cy + 6} width={60} height={14} rx={7} fill="#2a2e3c" stroke={C.linha} strokeWidth={3} />
              <g transform={`translate(${f1(cx)} ${cy + 13}) rotate(${f1(ang)})`}>
                <path d="M0 0 L0 -40" stroke={C.linha} strokeWidth={10} strokeLinecap="round" />
                <path d="M0 0 L0 -40" stroke={C.metal} strokeWidth={5} strokeLinecap="round" />
                <circle cx={0} cy={-44} r={10} fill={CORES_BOT[i % 6]} stroke={C.linha} strokeWidth={3} />
              </g>
            </g>
          );
        }
        return (
          <g key={i}>
            {[0, 1, 2].map((k) => {
              const v = 0.5 + 0.5 * Math.sin(a * 0.7 + k * 2 + i);
              return (
                <g key={k}>
                  <rect x={cx - 30 + k * 22} y={cy - 22} width={8} height={46} rx={4} fill="#2a2e3c" />
                  <rect x={cx - 34 + k * 22} y={f1(cy - 22 + v * 36)} width={16} height={10} rx={3} fill={C.metal} stroke={C.linha} strokeWidth={2.5} />
                </g>
              );
            })}
          </g>
        );
      })}
      {[[x + 14, yMesa + 12], [x + w - 14, yMesa + 12], [x + 14, yBase - 34], [x + w - 14, yBase - 34]].map(([px, py], i) => <Parafuso key={i} x={px} y={py} r={5} />)}
    </g>
  );
};

/** faixa "CENTRAL DE COMANDO" presa no alto do telão */
const Faixa: React.FC = () => {
  const { x, y, w } = SALA.telao;
  return (
    <g>
      <path d={`M${x + 110} ${y - 50} L${x + 110} ${y - 2} M${x + w - 110} ${y - 50} L${x + w - 110} ${y - 2}`} stroke={C.linha} strokeWidth={5} />
      <Massa d={`M${x + 120} ${y - 96} L${x + w - 120} ${y - 96} L${x + w - 100} ${y - 70} L${x + w - 120} ${y - 44} L${x + 120} ${y - 44} L${x + 100} ${y - 70} Z`} cor={C.amarelo} sombra={C.amareloS} luz={6} brilho={null} />
      <text x={x + w / 2} y={y - 58} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={38} fill={C.linha} letterSpacing={3}>CENTRAL DE COMANDO</text>
      {[x + 132, x + w - 132].map((px) => <Parafuso key={px} x={px} y={y - 70} r={6} />)}
    </g>
  );
};

/* ================================================================== TELÃO */
/** TELÃO com moldura, scanlines, barra de varredura e brilho. `tela` é desenhado em coordenadas 0…(w−40) x 0…(h−40)
 *  (padrão 760x380). `ligado` 0…1 (liga com flash). `chiado` 0…1 sobrepõe estática. */
export const Telao: React.FC<{ a: number; tela?: React.ReactNode; x?: number; y?: number; w?: number; h?: number; ligado?: number; cor?: string; chiado?: number }> = ({
  a, tela, x = SALA.telao.x, y = SALA.telao.y, w = SALA.telao.w, h = SALA.telao.h, ligado = 1, cor = "#7fe4ff", chiado = 0,
}) => {
  const id = useUid("tl");
  const pad = 20, iw = w - pad * 2, ih = h - pad * 2;
  const lig = c01(ligado);
  const barra = ((a * 0.35) % 1) * (ih + 80) - 40;
  return (
    <g>
      <defs>
        <clipPath id={id + "c"}><rect x={x + pad} y={y + pad} width={iw} height={ih} rx={10} /></clipPath>
        <pattern id={id + "s"} width={8} height={6} patternUnits="userSpaceOnUse"><rect width={8} height={2} fill="#000" /></pattern>
        <radialGradient id={id + "v"} cx="0.5" cy="0.5" r="0.7">
          <stop offset="0.6" stopColor="#000" stopOpacity={0} />
          <stop offset="1" stopColor="#000" stopOpacity={0.5} />
        </radialGradient>
      </defs>
      {lig > 0 && <rect x={x - 20} y={y - 10} width={w + 40} height={h + 30} rx={30} fill={cor} opacity={0.35 * lig} filter="url(#glowG)" />}
      {/* moldura */}
      <Massa d={`M${x - 14} ${y - 14} L${x + w + 14} ${y - 14} L${x + w + 14} ${y + h + 14} L${x - 14} ${y + h + 14} Z`} cor={METAL} sombra={METAL_S} luz={12} brilho={[x + 120, y - 6, 120, 5, 0]} corBrilho={METAL_B} opBrilho={0.8} />
      {[[x - 2, y - 2], [x + w + 2, y - 2], [x - 2, y + h + 2], [x + w + 2, y + h + 2], [x + w / 2, y + h + 2]].map(([px, py], i) => <Parafuso key={i} x={px} y={py} r={6} ang={i * 40} />)}
      {/* tela */}
      <rect x={x + pad} y={y + pad} width={iw} height={ih} rx={10} fill="#101a30" />
      <g clipPath={`url(#${id}c)`}>
        <g opacity={lig}>
          <g transform={`translate(${x + pad} ${y + pad})`}>{tela ?? <TelaPadrao a={a} w={iw} h={ih} />}</g>
          {chiado > 0 && Array.from({ length: 26 }, (_, i) => {
            const rr = seededList(Math.floor(a * 30) + i, 3);
            return <rect key={i} x={x + pad + rr[0] * iw * 0.8} y={y + pad + rr[1] * ih} width={40 + rr[2] * 200} height={3 + rr[2] * 6} fill="#fff" opacity={0.5 * chiado} />;
          })}
          <rect x={x + pad} y={y + pad} width={iw} height={ih} fill={`url(#${id}s)`} opacity={0.14} />
          <rect x={x + pad} y={y + pad + barra} width={iw} height={40} fill="#fff" opacity={0.06} />
          <rect x={x + pad} y={y + pad} width={iw} height={ih} fill={`url(#${id}v)`} />
          <path d={`M${x + pad} ${y + pad} L${x + pad + iw * 0.38} ${y + pad} L${x + pad + iw * 0.18} ${y + pad + ih} L${x + pad} ${y + pad + ih} Z`} fill="#fff" opacity={0.06} />
        </g>
        {lig < 1 && <ellipse cx={x + w / 2} cy={y + h / 2} rx={iw * 0.5 * lig + 4} ry={Math.max(2, ih * 0.5 * Math.pow(lig, 3))} fill="#e9fbff" opacity={1 - lig * 0.6} />}
      </g>
      <rect x={x + pad} y={y + pad} width={iw} height={ih} rx={10} fill="none" stroke={C.linha} strokeWidth={5} />
      {/* luzinha de "AO VIVO" */}
      <circle cx={x + w - 40} cy={y + h + 2} r={6} fill={Math.sin(a * 5) > 0 ? C.verm : "#6a2030"} stroke={C.linha} strokeWidth={2.5} />
    </g>
  );
};

/** conteúdo padrão do telão: mapa do corpo com o estômago marcado */
const TelaPadrao: React.FC<{ a: number; w: number; h: number }> = ({ a, w, h }) => (
  <g>
    {Array.from({ length: 12 }, (_, i) => <path key={i} d={`M${(i * w) / 11} 0 L${(i * w) / 11} ${h}`} stroke="#2a5a7a" strokeWidth={2} opacity={0.6} />)}
    {Array.from({ length: 7 }, (_, i) => <path key={"h" + i} d={`M0 ${(i * h) / 6} L${w} ${(i * h) / 6}`} stroke="#2a5a7a" strokeWidth={2} opacity={0.6} />)}
    <g transform={`translate(${w / 2} ${h / 2 + 10})`} fill="none" stroke="#7fe4ff" strokeWidth={5} strokeLinejoin="round">
      <circle cx={0} cy={-120} r={46} />
      <path d="M-30 -74 L-70 -40 L-80 80 M30 -74 L70 -40 L80 80 M-70 -40 L-60 140 L60 140 L70 -40" />
      <path d="M-28 10 C-50 -20 -10 -40 20 -20 C40 0 30 40 0 46 C-20 50 -10 30 -28 10 Z" fill="#a6f23a" fillOpacity={0.35 + 0.3 * Math.sin(a * 5)} stroke="#a6f23a" />
    </g>
    <circle cx={w / 2 - 6} cy={h / 2 + 22} r={10 + 6 * ((a * 2) % 1)} fill="none" stroke={C.verm} strokeWidth={4} opacity={1 - ((a * 2) % 1)} />
    <text x={22} y={40} fontFamily={FONTE.legenda} fontWeight={800} fontSize={24} fill="#7fe4ff">MAPA DO CORPO</text>
    <text x={w - 22} y={40} textAnchor="end" fontFamily={FONTE.legenda} fontWeight={800} fontSize={24} fill="#a6f23a">ESTÔMAGO: OK</text>
  </g>
);

/* ================================================================== MONITOR */
/** MONITOR pequeno com moldura. `conteudo` em 0…(w−24) x 0…(h−24). Sem conteúdo, usa `tipo`: ecg | radar | barras | ph. */
export const Monitor: React.FC<{ a: number; x: number; y: number; w: number; h: number; conteudo?: React.ReactNode; tipo?: "ecg" | "radar" | "barras" | "ph"; cor?: string; seed?: number; rot?: number }> = ({
  a, x, y, w, h, conteudo, tipo = "ecg", cor = "#7fe4ff", seed = 1, rot = 0,
}) => {
  const id = useUid("mn");
  const pad = 12, iw = w - pad * 2, ih = h - pad * 2;
  return (
    <g transform={rot ? `rotate(${rot} ${x + w / 2} ${y + h / 2})` : undefined}>
      <rect x={x - 6} y={y - 6} width={w + 12} height={h + 12} rx={18} fill={cor} opacity={0.25} filter="url(#glowP)" />
      <Massa d={`M${x} ${y + 10} Q${x} ${y} ${x + 10} ${y} L${x + w - 10} ${y} Q${x + w} ${y} ${x + w} ${y + 10} L${x + w} ${y + h - 10} Q${x + w} ${y + h} ${x + w - 10} ${y + h} L${x + 10} ${y + h} Q${x} ${y + h} ${x} ${y + h - 10} Z`} cor={METAL} sombra={METAL_S} luz={7} brilho={[x + 40, y + 4, 30, 3, 0]} corBrilho={METAL_B} opBrilho={0.8} />
      <clipPath id={id}><rect x={x + pad} y={y + pad} width={iw} height={ih} rx={6} /></clipPath>
      <rect x={x + pad} y={y + pad} width={iw} height={ih} rx={6} fill="#101a30" />
      <g clipPath={`url(#${id})`}>
        <g transform={`translate(${x + pad} ${y + pad})`}>{conteudo ?? <ConteudoMonitor a={a} w={iw} h={ih} tipo={tipo} seed={seed} />}</g>
        {Array.from({ length: Math.floor(ih / 6) }, (_, i) => <rect key={i} x={x + pad} y={y + pad + i * 6} width={iw} height={2} fill="#000" opacity={0.15} />)}
        <path d={`M${x + pad} ${y + pad} L${x + pad + iw * 0.3} ${y + pad} L${x + pad + iw * 0.12} ${y + pad + ih} L${x + pad} ${y + pad + ih} Z`} fill="#fff" opacity={0.06} />
      </g>
      <rect x={x + pad} y={y + pad} width={iw} height={ih} rx={6} fill="none" stroke={C.linha} strokeWidth={4} />
    </g>
  );
};

const ConteudoMonitor: React.FC<{ a: number; w: number; h: number; tipo: string; seed: number }> = ({ a, w, h, tipo, seed }) => {
  if (tipo === "ecg") {
    const pts = Array.from({ length: 60 }, (_, i) => {
      const x = (i / 59) * w, ph = (i / 59 * 3 + a * 1.2) % 1;
      const pico = ph > 0.45 && ph < 0.5 ? -h * 0.32 : ph >= 0.5 && ph < 0.55 ? h * 0.18 : 0;
      return `${f1(x)},${f1(h * 0.55 + pico + Math.sin(ph * 20) * 2)}`;
    }).join(" ");
    return (
      <g>
        <polyline points={pts} fill="none" stroke="#ff6a8a" strokeWidth={4} />
        <path d="M14 26 C14 16 28 14 30 24 C32 14 46 16 46 26 C46 38 30 44 30 48 C30 44 14 38 14 26 Z" fill="#ff6a8a" transform={`translate(0 0) scale(${1 + 0.1 * Math.max(0, Math.sin(a * 8))})`} />
        <text x={w - 10} y={30} textAnchor="end" fontFamily={FONTE.legenda} fontWeight={800} fontSize={22} fill="#ff6a8a">{72 + Math.round(4 * Math.sin(a))}</text>
      </g>
    );
  }
  if (tipo === "radar") {
    const g = a * 2.2;
    return (
      <g transform={`translate(${w / 2} ${h / 2})`}>
        {[0.3, 0.6, 0.9].map((k) => <circle key={k} r={(h / 2) * k} fill="none" stroke="#3fd0a0" strokeWidth={2} opacity={0.6} />)}
        <path d={`M0 0 L${Math.cos(g) * h * 0.45} ${Math.sin(g) * h * 0.45} A${h * 0.45} ${h * 0.45} 0 0 0 ${Math.cos(g - 0.7) * h * 0.45} ${Math.sin(g - 0.7) * h * 0.45} Z`} fill="#3fd0a0" opacity={0.35} />
        <path d={`M0 0 L${Math.cos(g) * h * 0.45} ${Math.sin(g) * h * 0.45}`} stroke="#9fffd8" strokeWidth={3} />
        {[[30, -20], [-40, 25], [10, 40]].map(([px, py], i) => <circle key={i} cx={px} cy={py} r={5} fill="#9fffd8" opacity={0.4 + 0.6 * ((Math.sin(a * 3 + i * 2) + 1) / 2)} />)}
      </g>
    );
  }
  if (tipo === "barras") {
    return (
      <g>
        {Array.from({ length: 7 }, (_, i) => {
          const v = 0.3 + 0.6 * (0.5 + 0.5 * Math.sin(a * (1.5 + i * 0.3) + i + seed));
          return <rect key={i} x={10 + i * ((w - 20) / 7)} y={h - 10 - v * (h - 30)} width={(w - 20) / 7 - 8} height={v * (h - 30)} rx={3} fill={["#7fe4ff", "#ffd45a", "#ff7ad9"][i % 3]} />;
        })}
      </g>
    );
  }
  return (
    <g>
      <text x={w / 2} y={h * 0.42} textAnchor="middle" fontFamily={FONTE.legenda} fontWeight={800} fontSize={20} fill="#a6f23a">pH ESTÔMAGO</text>
      <text x={w / 2} y={h * 0.85} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={46} fill="#a6f23a">{(2 + 0.3 * Math.sin(a)).toFixed(1).replace(".", ",")}</text>
    </g>
  );
};

/* ================================================================== LUZ DE ALERTA */
const corDe = (c: "vermelho" | "laranja") => (c === "laranja" ? { base: "#ff9a2a", luz: "#ffc46a", s: "#c96a10" } : { base: "#ff3b3b", luz: "#ff8a7a", s: "#b51f2a" });

/** GIROFLEX no teto. `alerta` 0 (apagado) … 1 (girando, fachos varrendo a sala). `cor` vermelho | laranja. */
export const LuzAlerta: React.FC<{ a: number; alerta?: number; cor?: "vermelho" | "laranja"; x?: number; y?: number; s?: number; fachos?: boolean }> = ({
  a, alerta = 0, cor = "vermelho", x = SALA.luz.x, y = SALA.luz.y, s = 1, fachos = true,
}) => {
  const k = c01(alerta), cc = corDe(cor);
  const g = a * Math.PI * 2 * 1.1;
  return (
    <g>
      {k > 0 && fachos && [0, Math.PI].map((d, i) => {
        const th = g + d, vis = Math.max(0, Math.cos(th)), sx = Math.sin(th);
        return <path key={i} d={`M${x} ${y} L${f1(x + sx * 1500 - 260)} 1200 L${f1(x + sx * 1500 + 260)} 1200 Z`} fill={cc.luz} opacity={0.2 * k * (0.25 + vis)} />;
      })}
      <g transform={`translate(${x} ${y}) scale(${s})`}>
        <path d="M0 -120 L0 -40" stroke={C.linha} strokeWidth={14} />
        <path d="M0 -120 L0 -40" stroke={METAL} strokeWidth={7} />
        {k > 0 && <circle cx={0} cy={-6} r={70} fill={cc.base} opacity={0.55 * k * (0.6 + 0.4 * Math.abs(Math.cos(g)))} filter="url(#glow)" />}
        <Massa d="M-38 -4 C-38 -50 38 -50 38 -4 Z" cor={k > 0 ? cc.base : "#9a5a62"} sombra={k > 0 ? cc.s : "#6e3a44"} luz={6} brilho={null} />
        {k > 0 && <path d={`M${f1(Math.sin(g) * 26 - 9)} -8 L${f1(Math.sin(g) * 26 + 9)} -8 L${f1(Math.sin(g) * 18 + 5)} -40 L${f1(Math.sin(g) * 18 - 5)} -40 Z`} fill="#fff" opacity={0.75 * k * Math.max(0, Math.cos(g))} />}
        <ellipse cx={-14} cy={-30} rx={9} ry={5} fill="#fff" opacity={0.6} />
        <Massa d="M-50 -6 L50 -6 L46 12 L-46 12 Z" cor={METAL} sombra={METAL_S} luz={4} brilho={null} />
        <Parafuso x={-34} y={3} r={4} />
        <Parafuso x={34} y={3} r={4} />
      </g>
    </g>
  );
};

/** pisca a sala inteira na cor do alerta (desenhe por último, por cima dos personagens) */
export const TintaAlerta: React.FC<{ a: number; alerta?: number; cor?: "vermelho" | "laranja" }> = ({ a, alerta = 0, cor = "vermelho" }) => {
  const k = c01(alerta);
  if (k <= 0) return null;
  const pulso = 0.5 + 0.5 * Math.cos(a * Math.PI * 2 * 1.1);
  return <rect x={X0} y={Y0} width={X1 - X0} height={Y1 - Y0} fill={corDe(cor).base} opacity={k * (0.06 + 0.12 * pulso)} />;
};

/* ================================================================== FRENTE */
/** PÚLPITO de comando: Miolo fica atrás (pés em SALA.pulpito). Frente cobre do chão até y≈785. */
export const Pulpito: React.FC<{ a: number; x?: number; y?: number; s?: number }> = ({ a, x = SALA.pulpito.x, y = SALA.pulpito.y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {/* microfone de haste */}
    <path d="M78 -122 C88 -160 122 -170 130 -196" fill="none" stroke={C.linha} strokeWidth={11} strokeLinecap="round" />
    <path d="M78 -122 C88 -160 122 -170 130 -196" fill="none" stroke={C.metal} strokeWidth={5} strokeLinecap="round" />
    <Massa d="M116 -204 A16 20 -30 1 1 144 -188 L136 -182 Z" cor="#3a3640" sombra="#24212a" luz={4} brilho={[122, -204, 5, 3, 0]} sw={4} />
    {/* corpo do púlpito */}
    <Massa d="M-124 0 L-108 -110 L108 -110 L124 0 Z" cor="#8c62b8" sombra="#62408c" luz={14} brilho={[-70, -90, 22, 36, 8]} corBrilho="#c4a2e8" opBrilho={0.5}>
      <rect x={-130} y={-30} width={260} height={30} fill="#62408c" />
    </Massa>
    {/* tampo inclinado */}
    <Massa d="M-132 -106 L132 -106 L118 -132 L-118 -132 Z" cor="#b48ae0" sombra="#8c62b8" luz={4} brilho={null} />
    {[-92, -66, 66, 92].map((bx, i) => <ellipse key={i} cx={bx} cy={-119} rx={9} ry={5} fill={CORES_BOT[i]} opacity={Math.sin(a * 4 + i * 1.7) > 0 ? 1 : 0.4} stroke={C.linha} strokeWidth={2.5} />)}
    {/* emblema: cérebro */}
    <g transform="translate(0 -62) scale(0.8)">
      <circle cx={0} cy={0} r={44} fill={C.amarelo} stroke={C.linha} strokeWidth={5} />
      <path d="M-24 0 C-30 -22 -8 -30 0 -18 C8 -30 30 -22 24 0 C34 10 20 26 8 20 C2 28 -14 26 -12 18 C-28 22 -34 6 -24 0 Z" fill={C.miolo} stroke={C.linha} strokeWidth={4} strokeLinejoin="round" />
      <path d="M0 -18 Q-4 -4 2 4 Q-2 12 4 20" fill="none" stroke={C.mioloS} strokeWidth={3.5} />
    </g>
    <Zebra x={-122} y={-24} w={244} h={18} larg={12} sw={3.5} rx={2} />
    {[[-104, -96], [104, -96], [-112, -36], [112, -36]].map(([px, py], i) => <Parafuso key={i} x={px} y={py} r={5} />)}
  </g>
);

/** Frente: púlpito (opcional) + console em primeiro plano, desfocado, com botões acesos. */
export const SalaFrente: React.FC<{ a: number; pulpito?: boolean; desfoque?: boolean; console?: boolean }> = ({ a, pulpito = true, desfoque = true, console: con = true }) => {
  const r = seededList(41, 60);
  return (
    <g>
      {pulpito && <Pulpito a={a} />}
      {con && (
        <g filter={desfoque ? "url(#desfoque)" : undefined}>
          <Massa d={curvaPor([[X0, Y1], [X0, 960], [180, 930], [420, 1010], [560, 1110], [1360, 1110], [1500, 1010], [1740, 930], [X1, 960], [X1, Y1]], true, 0.5)} cor="#3a4e78" sombra="#26365a" luz={14} brilho={null} sw={7}>
            <path d={`M${X0} 972 Q180 940 420 1020`} stroke="#6f8cc4" strokeWidth={14} fill="none" opacity={0.7} />
            <path d={`M${X1} 972 Q1740 940 1500 1020`} stroke="#6f8cc4" strokeWidth={14} fill="none" opacity={0.7} />
          </Massa>
          {Array.from({ length: 16 }, (_, i) => {
            const esq = i < 8, k = i % 8;
            const bx = esq ? -120 + k * 70 : 1500 + k * 70, by = (esq ? 1000 - k * 5 + (k > 5 ? (k - 5) * 25 : 0) : 965 + k * 8) + 26;
            const on = Math.sin(a * (2 + r[i] * 4) + r[i + 20] * 7) > 0;
            const c = CORES_BOT[Math.floor(r[i + 40] * 6)];
            return <g key={i}>{on && <circle cx={bx} cy={by} r={22} fill={c} opacity={0.5} />}<ellipse cx={bx} cy={by} rx={16} ry={10} fill={c} opacity={on ? 1 : 0.45} stroke={C.linha} strokeWidth={4} /></g>;
          })}
        </g>
      )}
    </g>
  );
};
