// CENÁRIO · SALA DE JANTAR DO CASAL (ep. 02, cenas 1 e 7) — noite aconchegante, luz quente do lustre.
// Paleta quente creme/mostarda/laranja/terracota (≠ cozinha xadrez vermelho/menta do ep. 01).
//
// MUNDO: 1920x1080 padrão; desenhado em x −240…2160, y −160…1240 (sobra pra câmera).
// CAMADAS (trás → frente):
//   <JantarFundo a cadeiras/>  parede listrada, lambri, piso, janela c/ cidade e lua, lustre, quadro do casal, aparador, planta
//   …ELE sentado (pés em JANTAR.ele) e ELA (JANTAR.elaSentada ou JANTAR.elaEmPe)…
//   <JantarMesa a/>            mesa com toalha xadrez mostarda (cobre o colo dos sentados) + jogos americanos + centro de mesa
//   …pratos (JANTAR.pratoEle1/2, pratoEla), celular deslizando (JANTAR.celular.de → .ate), mãos por cima…
// Escala sugerida dos personagens: 1,15 (ELE ≈ 460 de altura em pé, ELA ≈ 414). Sentados: pés em y=945 (escondidos);
// colo ≈ pés − 95·s fica atrás do tampo (borda de trás 830, da frente 900); barra da toalha em y=975.
// PROPS: JantarFundo { a, cadeiras?: {ele?, ela?}, luz? 0…1 (lustre), balanco? (mult. do balanço) }
//        JantarMesa  { a, centro?: boolean (vaso/velas/suco no meio do tampo) }
//        lustrePonto(a, balanco) → [x, y] do bulbo (pra pôr brilho/partículas por cima)
import React from "react";
import { C, FONTE, Massa, Pt, Risco, useUid } from "../base";
import { h01, mistura } from "../fx";
import { curvaPor } from "./comum";
import { AREA, Chaminha, Halo, Penumbra, PisoTabuas, f1 } from "./ep02kit";

const { x0: X0, x1: X1, y0: Y0, y1: Y1 } = AREA;

export const JANTAR = {
  area: AREA,
  escala: 1.15,
  /** linha parede/chão (rodapé) */
  rodape: 800,
  /** pés do ELE sentado atrás da mesa (esquerda). Pés/colo ficam escondidos pela toalha; quadril ≈ pés − 95·s ≈ 836
   *  (logo abaixo da borda de trás do tampo) → cabeça e peito aparecem acima da mesa. */
  ele: { x: 640, y: 945, s: 1.15 },
  /** pés da ELA sentada (direita) — mesma regra do ELE */
  elaSentada: { x: 1280, y: 945, s: 1.15 },
  /** pés da ELA de pé ao lado da mesa (puxando o cós) */
  elaEmPe: { x: 1610, y: 1035, s: 1.15 },
  /** tampo: borda de trás (yFundo) e da frente (yFrente); x útil da superfície */
  tampo: { yFundo: 830, yFrente: 900, y: 866, x0: 400, x1: 1440 },
  /** barra da toalha (tudo acima disso nos sentados fica escondido) */
  barra: 975,
  /** centro (base) de cada prato sobre o tampo — prato ~ rx 95 */
  pratoEle1: [548, 862] as Pt,
  pratoEle2: [778, 866] as Pt,
  pratoEla: [1262, 862] as Pt,
  /** celular deslizando pela faixa da frente do tampo (ELA → ELE) */
  celular: { de: [1160, 888] as Pt, ate: [668, 890] as Pt },
  /** lustre: pivô no teto e bulbo em repouso */
  lustre: { pivo: [960, Y0] as Pt, bulbo: [960, 262] as Pt },
  janela: { x: 130, y: 130, w: 430, h: 400 },
  quadro: { x: 1330, y: 170, w: 270, h: 230 },
};

const PAREDE = "#fff0d2", LISTRA = "#ffdfa6", LAMBRI = "#e98a55", LAMBRI_S = "#c4673a", MADEIRA = "#b86a3c", MADEIRA_S = "#7f4122";
const MOSTARDA = "#f2b134", MOSTARDA_S = "#c98512";

/** posição do bulbo do lustre no tempo (segue o balanço) */
export const lustrePonto = (a: number, balanco = 1): Pt => {
  const g = (balanco * 1.6 * Math.sin(a * 0.9) * Math.PI) / 180, L = JANTAR.lustre.bulbo[1] - Y0;
  return [960 - Math.sin(g) * L, Y0 + Math.cos(g) * L];
};

/* ================================================================== FUNDO */
export const JantarFundo: React.FC<{ a: number; cadeiras?: { ele?: boolean; ela?: boolean }; luz?: number; balanco?: number }> = ({ a, cadeiras = { ele: true, ela: true }, luz = 1, balanco = 1 }) => {
  const id = useUid("jf");
  const R = JANTAR.rodape;
  return (
    <g>
      <defs>
        <pattern id={id + "l"} width={96} height={96} patternUnits="userSpaceOnUse">
          <rect width={96} height={96} fill={PAREDE} />
          <rect x={0} width={40} height={96} fill={LISTRA} />
          <path d="M20 0 L20 96" stroke="#f6c784" strokeWidth={2.5} strokeDasharray="2 10" strokeLinecap="round" />
          <path d="M68 30 l5 -8 l5 8 l-5 8 Z" fill="#f9cf93" />
        </pattern>
      </defs>
      {/* parede listrada */}
      <rect x={X0} y={Y0} width={X1 - X0} height={R - Y0} fill={`url(#${id}l)`} />
      {/* lambri terracota com quadros em relevo */}
      <rect x={X0} y={560} width={X1 - X0} height={R - 560} fill={LAMBRI} />
      {Array.from({ length: 13 }, (_, i) => {
        const x = X0 + 30 + i * 190;
        return (
          <g key={i}>
            <rect x={x} y={596} width={150} height={170} rx={8} fill={LAMBRI_S} opacity={0.55} />
            <rect x={x + 6} y={602} width={144} height={164} rx={8} fill={LAMBRI} />
            <rect x={x} y={596} width={150} height={170} rx={8} fill="none" stroke={C.linha} strokeWidth={2.6} opacity={0.55} />
          </g>
        );
      })}
      <Massa d={`M${X0} 548 L${X1} 548 L${X1} 574 L${X0} 574 Z`} cor={MADEIRA} sombra={MADEIRA_S} luz={5} brilho={null} />
      <path d={`M${X0} 554 L${X1} 554`} stroke="#e09a6a" strokeWidth={4} />
      {/* piso de tábuas + rodapé */}
      <rect x={X0} y={R} width={X1 - X0} height={Y1 - R} fill="#a65b33" />
      <PisoTabuas y0={R} vp={[960, 260]} cor="#b8693e" cor2="#a95e35" linha="#6e3418" />
      <Massa d={`M${X0} ${R - 22} L${X1} ${R - 22} L${X1} ${R + 4} L${X0} ${R + 4} Z`} cor="#fff0d2" sombra="#e8cfa4" luz={4} brilho={null} />
      {/* tapete oval mostarda debaixo da mesa */}
      <g>
        <ellipse cx={960} cy={1040} rx={880} ry={150} fill="#7a3a1e" opacity={0.25} />
        <ellipse cx={960} cy={1030} rx={860} ry={140} fill={MOSTARDA} stroke={C.linha} strokeWidth={4} />
        <ellipse cx={960} cy={1030} rx={800} ry={118} fill="none" stroke="#fff0d2" strokeWidth={10} strokeDasharray="26 16" />
        <ellipse cx={960} cy={1030} rx={740} ry={98} fill="none" stroke={MOSTARDA_S} strokeWidth={6} />
      </g>
      <Janela a={a} />
      <Aparador a={a} />
      <QuadroCasal a={a} />
      <Bastidor x={1755} y={300} a={a} />
      <Monstera a={a} x={1880} y={R + 60} s={1.25} />
      {/* cadeiras (encosto aparece atrás de quem senta) */}
      {cadeiras.ele && <Cadeira x={JANTAR.ele.x} />}
      {cadeiras.ela && <Cadeira x={JANTAR.elaSentada.x} />}
      <Lustre a={a} luz={luz} balanco={balanco} />
      <Penumbra cx={960} cy={420} r={1350} op={0.42} />
    </g>
  );
};

/** cadeira de encosto vazado (só a parte de cima do assento pra cima; a mesa cobre o resto) */
const Cadeira: React.FC<{ x: number }> = ({ x }) => (
  <g transform={`translate(${x} 0)`}>
    {[-1, 1].map((l) => (
      <Massa key={l} d={`M${l * 118 - 13} 610 L${l * 118 + 13} 610 L${l * 112 + 13} 900 L${l * 112 - 13} 900 Z`} cor={MADEIRA} sombra={MADEIRA_S} luz={5} brilho={null} sw={4.5} />
    ))}
    {[-1, 1].map((l) => <circle key={"b" + l} cx={l * 118} cy={600} r={18} fill={MADEIRA} stroke={C.linha} strokeWidth={4.5} />)}
    <Massa d="M-120 626 Q0 596 120 626 L120 668 Q0 640 -120 668 Z" cor={MADEIRA} sombra={MADEIRA_S} luz={5} brilho={[-40, 628, 40, 5, -4]} corBrilho="#e8a070" opBrilho={0.8} sw={4.5} />
    {[-50, 0, 50].map((dx) => <Massa key={dx} d={`M${dx - 9} 662 L${dx + 9} 662 L${dx + 8} 780 L${dx - 8} 780 Z`} cor={MADEIRA} sombra={MADEIRA_S} luz={3} brilho={null} sw={4} />)}
    <Massa d="M-118 770 Q0 752 118 770 L118 800 Q0 784 -118 800 Z" cor={MADEIRA} sombra={MADEIRA_S} luz={4} brilho={null} sw={4.5} />
  </g>
);

/** janela: céu noturno, lua com halo, estrelas piscando, prédios com janelas acendendo, cortina mostarda */
const Janela: React.FC<{ a: number }> = ({ a }) => {
  const { x, y, w, h } = JANTAR.janela;
  const id = useUid("jj");
  const predios = [[0, 210, 80], [78, 150, 70], [140, 250, 90], [222, 120, 64], [280, 190, 86], [360, 140, 80]];
  return (
    <g>
      <clipPath id={id}><rect x={x} y={y} width={w} height={h} /></clipPath>
      <g clipPath={`url(#${id})`}>
        <rect x={x} y={y} width={w} height={h} fill="#22285a" />
        <rect x={x} y={y + h * 0.45} width={w} height={h * 0.55} fill="#2e3470" />
        <rect x={x} y={y + h * 0.72} width={w} height={h * 0.28} fill="#3c3f80" />
        {/* lua */}
        <Halo x={x + w * 0.74} y={y + 92} r={70} cor="#fff2b8" op={0.55} />
        <circle cx={x + w * 0.74} cy={y + 92} r={46} fill="#fff6d0" stroke={C.linha} strokeWidth={4} />
        {[[-14, -10, 9], [12, 8, 7], [-4, 18, 5], [16, -16, 4]].map(([dx, dy, r], i) => <circle key={i} cx={x + w * 0.74 + dx} cy={y + 92 + dy} r={r} fill="#f1dc9c" />)}
        {/* estrelas */}
        {Array.from({ length: 14 }, (_, i) => {
          const sx = x + 20 + h01(i, 3) * (w - 40), sy = y + 20 + h01(i, 4) * h * 0.45;
          const k = 0.5 + 0.5 * Math.sin(a * (2 + h01(i, 5) * 3) + i * 2);
          const r = 3 + 4 * k;
          return <path key={i} d={`M${f1(sx)} ${f1(sy - r)} Q${f1(sx)} ${f1(sy)} ${f1(sx + r)} ${f1(sy)} Q${f1(sx)} ${f1(sy)} ${f1(sx)} ${f1(sy + r)} Q${f1(sx)} ${f1(sy)} ${f1(sx - r)} ${f1(sy)} Q${f1(sx)} ${f1(sy)} ${f1(sx)} ${f1(sy - r)} Z`} fill="#fff6c8" opacity={0.6 + 0.4 * k} />;
        })}
        {/* avião piscando */}
        {(() => { const px = x + ((a * 22) % (w + 80)) - 40, py = y + 60 + 6 * Math.sin(a * 0.5); return <circle cx={px} cy={py} r={4} fill={Math.floor(a * 2) % 2 ? "#ff5a5a" : "#fff"} />; })()}
        {/* prédios */}
        {predios.map(([bx, bh, bw], i) => {
          const px = x + bx, top = y + h - bh;
          return (
            <g key={i}>
              <rect x={px} y={top} width={bw} height={bh + 4} fill={i % 2 ? "#1a1c44" : "#23265a"} stroke={C.linha} strokeWidth={3} />
              {Array.from({ length: Math.floor(bh / 34) * 3 }, (_, k) => {
                const col = k % 3, row = Math.floor(k / 3), lit = h01(i * 40 + k, Math.floor(a * 0.6 + h01(k, i) * 3)) > 0.42;
                return <rect key={k} x={px + 10 + col * ((bw - 26) / 3 + 2)} y={top + 14 + row * 34} width={(bw - 30) / 3} height={16} rx={2} fill={lit ? "#ffd56a" : "#30336a"} />;
              })}
            </g>
          );
        })}
      </g>
      {/* caixilho */}
      <rect x={x} y={y} width={w} height={h} fill="none" stroke="#fff0d2" strokeWidth={22} />
      <path d={`M${x + w / 2} ${y} L${x + w / 2} ${y + h} M${x} ${y + h * 0.5} L${x + w} ${y + h * 0.5}`} stroke="#fff0d2" strokeWidth={13} />
      <rect x={x - 11} y={y - 11} width={w + 22} height={h + 22} fill="none" stroke={C.linha} strokeWidth={4.5} />
      <rect x={x + 11} y={y + 11} width={w - 22} height={h - 22} fill="none" stroke={C.linha} strokeWidth={3} />
      <path d={`M${x + 28} ${y + 28} L${x + 80} ${y + 28} L${x + 28} ${y + 110} Z`} fill="#fff" opacity={0.18} />
      <Massa d={`M${x - 36} ${y + h + 8} L${x + w + 36} ${y + h + 8} L${x + w + 36} ${y + h + 30} L${x - 36} ${y + h + 30} Z`} cor="#fff0d2" sombra="#e8cfa4" luz={5} brilho={null} />
      {/* gatinho de cerâmica no peitoril */}
      <g transform={`translate(${x + w - 70} ${y + h + 8})`}>
        <Massa d="M-22 0 C-26 -30 -18 -44 0 -44 C18 -44 26 -30 22 0 Z" cor="#fff6ea" sombra="#e3d2bd" luz={4} brilho={[-8, -34, 5, 3]} sw={3.5} />
        <path d="M-14 -40 L-12 -56 L-2 -44 M14 -40 L12 -56 L2 -44" fill="#fff6ea" stroke={C.linha} strokeWidth={3.5} strokeLinejoin="round" />
        <path d="M-7 -30 q3 -3 6 0 M3 -30 q3 -3 6 0" stroke={C.linha} strokeWidth={2.4} fill="none" strokeLinecap="round" />
        <path d={`M20 -6 Q${40 + 4 * Math.sin(a * 1.3)} -20 30 -34`} stroke={C.linha} strokeWidth={7} fill="none" strokeLinecap="round" />
        <path d={`M20 -6 Q${40 + 4 * Math.sin(a * 1.3)} -20 30 -34`} stroke="#fff6ea" strokeWidth={3} fill="none" strokeLinecap="round" />
        <circle cx={0} cy={-18} r={4} fill={C.rosaBochecha} opacity={0.8} />
      </g>
      {/* cortinas de veludo mostarda com prendedor */}
      {[-1, 1].map((l) => {
        const bx = l < 0 ? x - 50 : x + w + 50, sw = Math.sin(a * 0.8 + l) * 5;
        const s = l < 0 ? 1 : -1;
        const d = `M${bx} ${y - 34} L${bx + s * 116} ${y - 34} C${bx + s * 96} ${y + 120} ${bx + s * 40 + sw} ${y + 200} ${bx + s * 44} ${y + 250} C${bx + s * 58} ${y + 320} ${bx + s * 74} ${y + 380} ${bx + s * 86} ${y + h + 40} L${bx - s * 14} ${y + h + 40} Z`;
        return (
          <g key={l}>
            <Massa d={d} cor={MOSTARDA} sombra={MOSTARDA_S} luz={10} brilho={null}>
              <path d={`M${bx + s * 30} ${y} Q${bx + s * 18} ${y + 140} ${bx + s * 22} ${y + 240} M${bx + s * 60} ${y} Q${bx + s * 52} ${y + 120} ${bx + s * 36} ${y + 230}`} stroke={MOSTARDA_S} strokeWidth={6} fill="none" opacity={0.6} />
              <path d={`M${bx + s * 76} ${y - 20} Q${bx + s * 66} ${y + 100} ${bx + s * 52} ${y + 200}`} stroke="#ffe08a" strokeWidth={8} fill="none" opacity={0.7} />
            </Massa>
            <ellipse cx={bx + s * 44} cy={y + 252} rx={34} ry={13} fill={LAMBRI} stroke={C.linha} strokeWidth={4} />
            <circle cx={bx + s * 44} cy={y + 252} r={9} fill={MOSTARDA_S} stroke={C.linha} strokeWidth={3} />
          </g>
        );
      })}
      <path d={`M${x - 90} ${y - 44} L${x + w + 90} ${y - 44}`} stroke={C.linha} strokeWidth={16} strokeLinecap="round" />
      <path d={`M${x - 90} ${y - 44} L${x + w + 90} ${y - 44}`} stroke={MADEIRA} strokeWidth={8} strokeLinecap="round" />
      {[x - 96, x + w + 96].map((px) => <circle key={px} cx={px} cy={y - 44} r={15} fill={MOSTARDA} stroke={C.linha} strokeWidth={4} />)}
    </g>
  );
};

/** aparador (à esquerda, sob a janela): fruteira, garrafa de suco, vela, pilha de pratos */
const Aparador: React.FC<{ a: number }> = ({ a }) => {
  const top = 650, R = JANTAR.rodape;
  return (
    <g>
      {[-170, 300].map((lx) => <Massa key={lx} d={`M${lx - 10} ${top + 100} L${lx + 10} ${top + 100} L${lx + 6} ${R + 10} L${lx - 6} ${R + 10} Z`} cor={MADEIRA_S} sombra="#5a2a12" luz={3} brilho={null} sw={4} />)}
      <Massa d={`M-200 ${top} L330 ${top} L330 ${top + 110} L-200 ${top + 110} Z`} cor="#d9844e" sombra="#a95a2c" luz={8} brilho={null}>
        {[0, 1, 2].map((i) => <rect key={i} x={-186 + i * 172} y={top + 14} width={160} height={84} rx={8} fill="#c4713e" />)}
      </Massa>
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <rect x={-186 + i * 172} y={top + 14} width={160} height={84} rx={8} fill="none" stroke={C.linha} strokeWidth={3} />
          <path d={`M${-186 + i * 172 + 20} ${top + 30} l120 0`} stroke="#e8a070" strokeWidth={4} opacity={0.6} />
          <circle cx={-106 + i * 172} cy={top + 56} r={8} fill={MOSTARDA} stroke={C.linha} strokeWidth={3} />
        </g>
      ))}
      <Massa d={`M-214 ${top - 16} L344 ${top - 16} L344 ${top + 4} L-214 ${top + 4} Z`} cor={MADEIRA} sombra={MADEIRA_S} luz={4} brilho={[60, top - 12, 200, 3, 0]} corBrilho="#e8a070" opBrilho={0.8} />
      {/* fruteira */}
      <g transform={`translate(-80 ${top - 16})`}>
        {[[-38, -36, "#ff9a2a"], [0, -46, "#ff8a1a"], [36, -36, "#ffb02a"], [-18, -64, "#8fd16a"], [20, -66, "#e84a3a"]].map(([fx, fy, c], i) => (
          <g key={i}>
            <circle cx={fx as number} cy={fy as number} r={22} fill={c as string} stroke={C.linha} strokeWidth={3.5} />
            <ellipse cx={(fx as number) - 7} cy={(fy as number) - 8} rx={6} ry={4} fill="#fff" opacity={0.6} />
          </g>
        ))}
        <path d="M-40 -60 C-60 -96 10 -110 30 -84" stroke={C.linha} strokeWidth={14} fill="none" strokeLinecap="round" />
        <path d="M-40 -60 C-60 -96 10 -110 30 -84" stroke="#ffe24a" strokeWidth={8} fill="none" strokeLinecap="round" />
        <Massa d="M-70 -26 L70 -26 C60 0 -60 0 -70 -26 Z" cor="#fff6ea" sombra="#e3d2bd" luz={4} brilho={null} sw={4} />
        <path d="M-46 -14 L46 -14" stroke={LAMBRI} strokeWidth={4} strokeDasharray="8 8" />
      </g>
      {/* garrafa de suco */}
      <g transform={`translate(90 ${top - 16})`}>
        <Massa d="M-22 0 L22 0 L22 -70 C22 -90 10 -94 8 -110 L-8 -110 C-10 -94 -22 -90 -22 -70 Z" cor="#ffe8b8" sombra="#e8c890" luz={5} brilho={[-12, -64, 4, 18, 0]} corBrilho="#fff" opBrilho={0.9} sw={4}>
          <path d="M-24 -56 L24 -56 L24 2 L-24 2 Z" fill="#ff9a2a" />
        </Massa>
        <rect x={-10} y={-122} width={20} height={14} rx={3} fill={LAMBRI} stroke={C.linha} strokeWidth={3} />
      </g>
      {/* vela */}
      <g transform={`translate(170 ${top - 16})`}>
        <ellipse cx={0} cy={0} rx={28} ry={7} fill={MOSTARDA} stroke={C.linha} strokeWidth={3.5} />
        <Massa d="M-12 -2 L12 -2 L12 -70 L-12 -70 Z" cor="#fff6ea" sombra="#e3d2bd" luz={3} brilho={null} sw={3.5} />
        <path d="M-12 -62 q6 10 0 18" stroke="#e3d2bd" strokeWidth={4} fill="none" />
        <path d="M0 -70 L0 -78" stroke={C.linha} strokeWidth={3} />
        <Chaminha x={0} y={-76} a={a} h={24} seed={1} />
      </g>
      {/* pilha de pratos */}
      <g transform={`translate(260 ${top - 16})`}>
        {[0, 1, 2, 3].map((i) => <ellipse key={i} cx={0} cy={-6 - i * 9} rx={48} ry={10} fill="#fff6ea" stroke={C.linha} strokeWidth={3} />)}
        <ellipse cx={0} cy={-33} rx={34} ry={6} fill="none" stroke={LAMBRI} strokeWidth={3} />
      </g>
    </g>
  );
};

/** quadro com foto do casal (desenho simples: ELE de topete e camiseta azul-petróleo, ELA de rabo de cavalo e blusa coral) */
const QuadroCasal: React.FC<{ a: number }> = ({ a }) => {
  const { x, y, w, h } = JANTAR.quadro;
  const id = useUid("qc");
  const cx = x + w / 2;
  return (
    <g transform={`rotate(${-2 + 0.25 * Math.sin(a * 0.7)} ${cx} ${y - 50})`}>
      <path d={`M${cx} ${y - 50} L${x + 40} ${y} M${cx} ${y - 50} L${x + w - 40} ${y}`} stroke={C.linha} strokeWidth={3} />
      <circle cx={cx} cy={y - 50} r={7} fill={MOSTARDA} stroke={C.linha} strokeWidth={3} />
      <Massa d={`M${x} ${y} L${x + w} ${y} L${x + w} ${y + h} L${x} ${y + h} Z`} cor={MADEIRA} sombra={MADEIRA_S} luz={8} brilho={null} />
      <rect x={x + 16} y={y + 16} width={w - 32} height={h - 32} fill="#fff6ea" stroke={C.linha} strokeWidth={3} />
      <clipPath id={id}><rect x={x + 30} y={y + 30} width={w - 60} height={h - 60} /></clipPath>
      <g clipPath={`url(#${id})`}>
        <rect x={x + 30} y={y + 30} width={w - 60} height={h - 60} fill="#ffc9a0" />
        <circle cx={x + w - 70} cy={y + 64} r={22} fill="#fff0a0" />
        <path d={`M${x + 30} ${y + h - 70} Q${cx} ${y + h - 110} ${x + w - 30} ${y + h - 76} L${x + w - 30} ${y + h} L${x + 30} ${y + h} Z`} fill="#8fd16a" />
        {/* ELE */}
        <g transform={`translate(${cx - 44} ${y + h - 30})`}>
          <path d="M-40 0 C-40 -40 40 -40 40 0 Z" fill="#1f6f78" stroke={C.linha} strokeWidth={3} />
          <circle cx={0} cy={-62} r={32} fill={C.pele} stroke={C.linha} strokeWidth={3} />
          <path d="M-30 -74 C-30 -104 24 -110 30 -80 C22 -92 6 -90 4 -84 C0 -98 -20 -94 -30 -74 Z" fill="#4a2a1a" stroke={C.linha} strokeWidth={3} strokeLinejoin="round" />
          <circle cx={-10} cy={-62} r={4} fill={C.linha} /><circle cx={10} cy={-62} r={4} fill={C.linha} />
          <path d="M-10 -48 Q0 -40 10 -48" stroke={C.linha} strokeWidth={3} fill="none" strokeLinecap="round" />
          {[-16, -8, 8, 16, 0].map((dx, i) => <circle key={i} cx={dx} cy={-38 - (i % 2) * 3} r={1.6} fill="#6a4a3a" />)}
        </g>
        {/* ELA */}
        <g transform={`translate(${cx + 46} ${y + h - 30})`}>
          <path d="M-36 0 C-36 -36 36 -36 36 0 Z" fill="#ff7a5c" stroke={C.linha} strokeWidth={3} />
          <path d="M26 -78 C50 -76 52 -48 40 -36 C42 -54 36 -64 22 -66 Z" fill="#5a2a18" stroke={C.linha} strokeWidth={3} strokeLinejoin="round" />
          <circle cx={0} cy={-58} r={30} fill={C.pele} stroke={C.linha} strokeWidth={3} />
          <path d="M-30 -62 C-32 -96 30 -98 30 -62 C20 -76 -4 -84 -30 -62 Z" fill="#5a2a18" stroke={C.linha} strokeWidth={3} strokeLinejoin="round" />
          <circle cx={-9} cy={-56} r={4} fill={C.linha} /><circle cx={9} cy={-56} r={4} fill={C.linha} />
          <path d="M-9 -44 Q0 -37 9 -44" stroke={C.linha} strokeWidth={3} fill="none" strokeLinecap="round" />
          <circle cx={-16} cy={-48} r={5} fill={C.rosaBochecha} opacity={0.7} /><circle cx={16} cy={-48} r={5} fill={C.rosaBochecha} opacity={0.7} />
        </g>
        <path d={`M${cx} ${y + 62} c-8 -12 -24 -4 -14 8 l14 12 l14 -12 c10 -12 -6 -20 -14 -8 Z`} fill="#ff5a6a" stroke={C.linha} strokeWidth={2.5} />
      </g>
      <rect x={x + 30} y={y + 30} width={w - 60} height={h - 60} fill="none" stroke={C.linha} strokeWidth={3} />
      <path d={`M${x + 36} ${y + 36} l40 0 l-40 46 Z`} fill="#fff" opacity={0.35} />
    </g>
  );
};

/** bastidor de bordado com coração em ponto-cruz */
const Bastidor: React.FC<{ x: number; y: number; a: number }> = ({ x, y, a }) => {
  const cor = (i: number, j: number) => {
    const u = (i - 3.5) / 3.2, v = (j - 3.8) / 3.2;
    const q = u * u + Math.pow(-v - Math.sqrt(Math.abs(u)) * 0.9, 2);
    return q < 0.95;
  };
  return (
    <g transform={`rotate(${3 + 0.3 * Math.sin(a * 0.6)} ${x} ${y - 90})`}>
      <path d={`M${x} ${y - 90} L${x} ${y - 70}`} stroke={C.linha} strokeWidth={3} />
      <circle cx={x} cy={y} r={72} fill="#fff6ea" stroke={MADEIRA} strokeWidth={14} />
      <circle cx={x} cy={y} r={79} fill="none" stroke={C.linha} strokeWidth={3.5} />
      <circle cx={x} cy={y} r={65} fill="none" stroke={C.linha} strokeWidth={3} />
      <rect x={x - 12} y={y - 88} width={24} height={14} rx={3} fill={MADEIRA_S} stroke={C.linha} strokeWidth={3} />
      {Array.from({ length: 64 }, (_, k) => {
        const i = k % 8, j = Math.floor(k / 8);
        if (!cor(i, j)) return null;
        const px = x - 38 + i * 10.5, py = y - 44 + j * 10.5;
        return <path key={k} d={`M${px - 4} ${py - 4} L${px + 4} ${py + 4} M${px + 4} ${py - 4} L${px - 4} ${py + 4}`} stroke="#e8433a" strokeWidth={3} strokeLinecap="round" />;
      })}
      <text x={x} y={y + 50} textAnchor="middle" fontFamily={FONTE.mao} fontSize={24} fill={LAMBRI_S}>nosso lar</text>
    </g>
  );
};

/** costela-de-adão (monstera) em vaso de cerâmica listrado */
const Monstera: React.FC<{ a: number; x: number; y: number; s?: number }> = ({ a, x, y, s = 1 }) => {
  const folha = (L: number) => {
    const W = L * 0.62;
    return curvaPor([[0, 0], [-W * 0.55, -L * 0.18], [-W * 0.62, -L * 0.6], [-W * 0.2, -L * 0.98], [0, -L * 0.86], [W * 0.25, -L * 0.98], [W * 0.62, -L * 0.6], [W * 0.55, -L * 0.18]], true);
  };
  const fol = [[-55, 150, 0], [-20, 175, 1], [18, 165, 2], [52, 140, 3], [-82, 120, 4], [80, 118, 5]];
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {fol.map(([g, L, i]) => {
        const bal = 2.6 * Math.sin(a * 1.1 + i * 1.3);
        return (
          <g key={i} transform={`translate(0 -96) rotate(${g + bal})`}>
            <path d={`M0 0 L0 ${-L * 0.55}`} stroke={C.linha} strokeWidth={9} />
            <path d={`M0 0 L0 ${-L * 0.55}`} stroke="#4a9a3a" strokeWidth={4} />
            <g transform={`translate(0 ${-L * 0.5})`}>
              <Massa d={folha(L)} cor={i % 2 ? "#3f9a4a" : "#4aa95a"} sombra="#2c7a3a" luz={8} brilho={null} sw={4}>
                {[-1, 1].map((l) => [0.32, 0.55, 0.75].map((t, k) => <path key={`${l}${k}`} d={`M${l * L * 0.36} ${-L * t} L${l * L * 0.08} ${-L * (t + 0.05)}`} stroke="#2c6a32" strokeWidth={7} strokeLinecap="round" />))}
                <path d={`M0 -6 L0 ${-L * 0.84}`} stroke="#8fd16a" strokeWidth={3} />
              </Massa>
            </g>
          </g>
        );
      })}
      <Massa d="M-62 0 L62 0 L72 -104 L-72 -104 Z" cor="#fff0d2" sombra="#e3c99c" luz={8} brilho={[-40, -80, 8, 14, 0]} corBrilho="#fff" opBrilho={0.8}>
        {[-80, -56, -32].map((yy) => <path key={yy} d={`M-80 ${yy} L80 ${yy}`} stroke={LAMBRI} strokeWidth={9} />)}
      </Massa>
      <Massa d="M-80 -104 L80 -104 L80 -120 L-80 -120 Z" cor="#fff6ea" sombra="#e3c99c" luz={3} brilho={null} />
    </g>
  );
};

/** lustre pendente de cúpula mostarda com franja de contas; balança leve; halo quente + cone de luz */
const Lustre: React.FC<{ a: number; luz: number; balanco: number }> = ({ a, luz, balanco }) => {
  const g = balanco * 1.6 * Math.sin(a * 0.9);
  const tre = 1 + 0.03 * Math.sin(a * 11) * Math.sin(a * 3.1);
  const [bx, by] = JANTAR.lustre.bulbo;
  return (
    <g>
      {/* cone de luz no tampo (não gira, só acompanha um pouco) */}
      <path d={`M${bx - 70 - g * 6} ${by + 20} L360 900 L1560 900 L${bx + 70 - g * 6} ${by + 20} Z`} fill="#ffe7a8" opacity={0.08 * luz} />
      <ellipse cx={960 - g * 8} cy={866} rx={600} ry={70} fill="#fff1c0" opacity={0.18 * luz} />
      <g transform={`rotate(${f1(g)} 960 ${Y0})`}>
        <Halo x={bx} y={by + 10} r={230 * tre} cor="#ffcf6a" op={0.55 * luz} />
        <path d={`M960 ${Y0} L960 ${by - 96}`} stroke={C.linha} strokeWidth={6} />
        <path d={`M960 ${Y0} L960 ${by - 96}`} stroke="#c98a52" strokeWidth={2} strokeDasharray="6 6" />
        <Massa d={`M945 ${by - 112} L975 ${by - 112} L980 ${by - 92} L940 ${by - 92} Z`} cor={MADEIRA} sombra={MADEIRA_S} luz={3} brilho={null} sw={4} />
        {/* cúpula */}
        <Massa d={`M840 ${by + 6} C846 ${by - 64} 900 ${by - 96} 960 ${by - 96} C1020 ${by - 96} 1074 ${by - 64} 1080 ${by + 6} Z`} cor={MOSTARDA} sombra={MOSTARDA_S} luz={10} brilho={[905, by - 60, 22, 10, -30]} corBrilho="#fff4c0" opBrilho={0.7}>
          <path d={`M846 ${by - 24} Q960 ${by - 46} 1074 ${by - 24}`} stroke={LAMBRI} strokeWidth={14} fill="none" />
          <path d={`M846 ${by - 24} Q960 ${by - 46} 1074 ${by - 24}`} stroke="#fff0d2" strokeWidth={4} fill="none" strokeDasharray="8 10" />
        </Massa>
        {/* boca da cúpula com o bulbo */}
        <ellipse cx={960} cy={by + 6} rx={120} ry={16} fill="#ffe7a8" stroke={C.linha} strokeWidth={4} />
        <g filter="url(#glowP)" opacity={luz}><ellipse cx={960} cy={by + 14} rx={46} ry={22} fill="#fff7c8" /></g>
        <ellipse cx={960} cy={by + 14} rx={28} ry={16} fill={luz > 0.2 ? "#fffbe6" : "#e8dcc0"} stroke={C.linha} strokeWidth={3.5} />
        {/* franja de contas (cada fio balança com atraso) */}
        {Array.from({ length: 13 }, (_, i) => {
          const fx = 846 + i * 19, ph = Math.sin(a * 0.9 - 0.4 - i * 0.05) * balanco * 3;
          return (
            <g key={i}>
              <path d={`M${fx} ${by + 6} L${fx + ph} ${by + 34}`} stroke={C.linha} strokeWidth={2} />
              <circle cx={fx + ph} cy={by + 38} r={5} fill={i % 2 ? LAMBRI : "#fff0d2"} stroke={C.linha} strokeWidth={2.2} />
            </g>
          );
        })}
      </g>
    </g>
  );
};

/* ================================================================== MESA (frente) */
/** Mesa comprida com toalha xadrez mostarda/creme (vichy) caindo na frente e nas pontas, jogos americanos de palha,
 *  centro com tulipas, castiçais com velas e jarra de suco. Cobre o colo de quem senta atrás. Mundo fixo (sem origem própria). */
export const JantarMesa: React.FC<{ a: number; centro?: boolean }> = ({ a, centro = true }) => {
  const id = useUid("jm");
  const { yFundo: TB, yFrente: TF } = JANTAR.tampo;
  const XB0 = 410, XB1 = 1430, XF0 = 372, XF1 = 1468, BAR = JANTAR.barra;
  const tampo = `M${XB0} ${TB} L${XB1} ${TB} L${XF1} ${TF} L${XF0} ${TF} Z`;
  const ondas = Array.from({ length: 17 }, (_, i) => [XF0 - 6 + i * ((XF1 - XF0 + 12) / 16), BAR + (i % 2 ? 6 : -4) + 3 * Math.sin(a * 1.2 + i)] as Pt);
  const frente = `M${XF0 - 6} ${TF} L${XF1 + 6} ${TF} ` + curvaPor([...ondas].reverse(), false).replace(/^M/, "L") + " Z";
  const pontaE = `M${XF0 - 6} ${TF} L${XB0} ${TB} C${XB0 - 40} ${TB + 60} ${XF0 - 60} ${BAR - 10} ${XF0 - 44} ${BAR + 28} L${XF0 - 6} ${BAR - 4} Z`;
  const pontaD = `M${XF1 + 6} ${TF} L${XB1} ${TB} C${XB1 + 40} ${TB + 60} ${XF1 + 60} ${BAR - 10} ${XF1 + 44} ${BAR + 28} L${XF1 + 6} ${BAR - 4} Z`;
  return (
    <g>
      <defs>
        <pattern id={id + "x"} width={44} height={44} patternUnits="userSpaceOnUse">
          <rect width={44} height={44} fill="#fff6e0" />
          <rect width={22} height={44} fill={MOSTARDA} opacity={0.62} />
          <rect width={44} height={22} fill={MOSTARDA} opacity={0.62} />
        </pattern>
        <pattern id={id + "t"} width={44} height={44} patternUnits="userSpaceOnUse" patternTransform="scale(1 0.42)">
          <rect width={44} height={44} fill="#fff6e0" />
          <rect width={22} height={44} fill={MOSTARDA} opacity={0.62} />
          <rect width={44} height={22} fill={MOSTARDA} opacity={0.62} />
        </pattern>
      </defs>
      {/* pernas (aparecem abaixo da barra) e sombra no chão */}
      <ellipse cx={920} cy={1052} rx={640} ry={30} fill="#5a2410" opacity={0.25} />
      {[XF0 + 50, XF1 - 50].map((lx) => (
        <g key={lx}>
          <Massa d={`M${lx - 17} ${BAR - 10} L${lx + 17} ${BAR - 10} L${lx + 12} 1030 C${lx + 12} 1046 ${lx - 12} 1046 ${lx - 12} 1030 Z`} cor={MADEIRA} sombra={MADEIRA_S} luz={5} brilho={null} />
          <path d={`M${lx - 16} 1004 L${lx + 16} 1004`} stroke={C.linha} strokeWidth={3} />
        </g>
      ))}
      {/* pontas da toalha (dobra caindo) */}
      <path d={pontaE} fill={`url(#${id}x)`} stroke={C.linha} strokeWidth={4.5} strokeLinejoin="round" />
      <path d={pontaD} fill={`url(#${id}x)`} stroke={C.linha} strokeWidth={4.5} strokeLinejoin="round" />
      <path d={pontaE} fill="#7a3a10" opacity={0.18} />
      <path d={pontaD} fill="#7a3a10" opacity={0.22} />
      {/* frente da toalha com barra ondulada e dobras */}
      <path d={frente} fill={`url(#${id}x)`} stroke={C.linha} strokeWidth={4.5} strokeLinejoin="round" />
      <path d={frente} fill="#7a3a10" opacity={0.1} />
      {[0.12, 0.31, 0.5, 0.69, 0.88].map((t, i) => {
        const fx = XF0 + (XF1 - XF0) * t;
        return <path key={i} d={`M${fx} ${TF + 8} Q${fx - 6} ${TF + 40} ${fx + 4} ${BAR - 6}`} stroke="#b0700a" strokeWidth={5} fill="none" opacity={0.45} strokeLinecap="round" />;
      })}
      <path d={`M${XF0 - 4} ${TF + 14} L${XF1 + 4} ${TF + 14}`} stroke="#ffe8b0" strokeWidth={5} opacity={0.6} />
      {/* tampo */}
      <path d={tampo} fill={`url(#${id}t)`} stroke={C.linha} strokeWidth={4.5} strokeLinejoin="round" />
      <path d={tampo} fill="#fff4c4" opacity={0.25} />
      {/* jogos americanos de palha (redondos) */}
      {[JANTAR.pratoEle1, JANTAR.pratoEle2, JANTAR.pratoEla].map(([px, py], i) => (
        <g key={i}>
          <ellipse cx={px} cy={py + 2} rx={i === 1 ? 108 : 118} ry={i === 1 ? 23 : 25} fill="#e0a95a" stroke={C.linha} strokeWidth={3.5} />
          <ellipse cx={px} cy={py + 2} rx={i === 1 ? 88 : 96} ry={i === 1 ? 17 : 19} fill="none" stroke="#b97a30" strokeWidth={3} strokeDasharray="6 5" />
          <ellipse cx={px} cy={py + 2} rx={i === 1 ? 60 : 66} ry={i === 1 ? 11 : 12} fill="none" stroke="#b97a30" strokeWidth={3} strokeDasharray="6 5" />
        </g>
      ))}
      {/* guardanapo dobrado ao lado da ELA */}
      <g transform={`translate(1388 872)`}>
        <path d="M-30 0 L24 -6 L34 10 L-20 16 Z" fill={LAMBRI} stroke={C.linha} strokeWidth={3} strokeLinejoin="round" />
        <path d="M-24 4 L28 -2" stroke="#fff0d2" strokeWidth={3} />
      </g>
      {centro && (
        <g>
          {/* jarra de suco */}
          <g transform="translate(900 846)">
            <Massa d="M-26 0 L26 0 L30 -66 C30 -76 -30 -76 -30 -66 Z" cor="#fff6e0" sombra="#ead6b0" luz={5} brilho={[-16, -48, 4, 14, 0]} corBrilho="#fff" opBrilho={0.9} sw={4}>
              <path d="M-32 -46 L32 -46 L32 2 L-32 2 Z" fill="#ffa53a" />
              <path d={`M-32 -46 Q0 ${-50 + 3 * Math.sin(a * 2)} 32 -46`} stroke="#ffd27a" strokeWidth={4} fill="none" />
            </Massa>
            <path d="M28 -56 C48 -56 48 -20 28 -20" fill="none" stroke={C.linha} strokeWidth={10} />
            <path d="M28 -56 C48 -56 48 -20 28 -20" fill="none" stroke="#fff6e0" strokeWidth={4.5} />
            <path d="M-30 -66 L-40 -72" stroke={C.linha} strokeWidth={4} strokeLinecap="round" />
          </g>
          {/* vaso com tulipas */}
          <g transform="translate(1010 846)">
            {[[-22, -96, "#ff6a4a"], [0, -112, MOSTARDA], [22, -94, "#ff8a3a"]].map(([fx, fy, c], i) => {
              const sw = 2.5 * Math.sin(a * 1.2 + i);
              return (
                <g key={i} transform={`rotate(${sw} 0 -40)`}>
                  <path d={`M0 -40 Q${(fx as number) * 0.4} ${(fy as number) * 0.6} ${fx} ${fy}`} stroke={C.linha} strokeWidth={8} fill="none" />
                  <path d={`M0 -40 Q${(fx as number) * 0.4} ${(fy as number) * 0.6} ${fx} ${fy}`} stroke="#4aa64a" strokeWidth={3.5} fill="none" />
                  <path d={`M${(fx as number) - 13} ${(fy as number) + 2} C${(fx as number) - 14} ${(fy as number) - 18} ${(fx as number) - 6} ${(fy as number) - 22} ${fx} ${(fy as number) - 14} C${(fx as number) + 6} ${(fy as number) - 22} ${(fx as number) + 14} ${(fy as number) - 18} ${(fx as number) + 13} ${(fy as number) + 2} C${(fx as number) + 10} ${(fy as number) + 12} ${(fx as number) - 10} ${(fy as number) + 12} ${(fx as number) - 13} ${(fy as number) + 2} Z`} fill={c as string} stroke={C.linha} strokeWidth={3} />
                </g>
              );
            })}
            <path d="M-10 -40 C-40 -60 -36 -30 -20 -30" fill="#4aa64a" stroke={C.linha} strokeWidth={3} />
            <Massa d="M-22 0 L22 0 C30 -16 24 -34 12 -42 L-12 -42 C-24 -34 -30 -16 -22 0 Z" cor="#3fae9a" sombra="#2a8676" luz={5} brilho={[-10, -28, 4, 8, 0]} corBrilho="#bff0e6" opBrilho={0.8} sw={4} />
          </g>
          {/* castiçais com velas */}
          {[1092, 822].map((vx, i) => (
            <g key={vx} transform={`translate(${vx} 842)`}>
              <ellipse cx={0} cy={0} rx={20} ry={6} fill={MOSTARDA} stroke={C.linha} strokeWidth={3} />
              <path d="M-5 -2 L-5 -14 L5 -14 L5 -2" fill={MOSTARDA} stroke={C.linha} strokeWidth={3} />
              <ellipse cx={0} cy={-16} rx={14} ry={4} fill={MOSTARDA} stroke={C.linha} strokeWidth={3} />
              <Massa d="M-8 -18 L8 -18 L8 -66 L-8 -66 Z" cor="#fff6ea" sombra="#e3d2bd" luz={2} brilho={null} sw={3} />
              <path d="M0 -66 L0 -72" stroke={C.linha} strokeWidth={2.5} />
              <Chaminha x={0} y={-70} a={a} h={20} seed={i + 4} />
            </g>
          ))}
          {/* saleiro e pimenteiro */}
          {[[1140, "#fff6ea", "S"], [1166, "#3a3640", "P"]].map(([sx, c, t], i) => (
            <g key={i} transform={`translate(${sx} 848)`}>
              <Massa d="M-9 0 L9 0 L10 -26 C10 -34 -10 -34 -10 -26 Z" cor={c as string} sombra={mistura(c as string, C.linha, 0.25)} luz={3} brilho={null} sw={3} />
              <text x={0} y={-10} textAnchor="middle" fontFamily={FONTE.legenda} fontWeight={800} fontSize={11} fill={i ? "#fff" : C.linha}>{t}</text>
            </g>
          ))}
        </g>
      )}
      <Risco d={`M${XB0 + 20} ${TB + 6} L${XB1 - 20} ${TB + 6}`} sw={3} cor="#fff6e0" op={0.6} />
    </g>
  );
};
