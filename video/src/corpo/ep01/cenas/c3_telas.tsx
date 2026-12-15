// Conteúdos do TELÃO da cena 3 (coords da tela: 0…760 × 0…370, origem no canto sup. esq.).
//   TelaMapaGuerra — mapa de guerra: estômago em J, comida descendo pelo esôfago × tropa de ácido, setas correndo, choque no meio.
//   TelaAgenda     — "AGENDA DE ATAQUE": calendário folheando + 3 ícones de refeição que acendem 1-2-3 com carimbo.
//   TelaOlhos      — visão dos olhos: mãos trazem um hambúrguer que cresce até ficar GIGANTE, pálpebras arregalam.
import React from "react";
import { C, FONTE, Mao, Membro, Pt, c01, entrada, lerp, mola, ruido, saida, suave } from "../../base";
import { Carimbo, Estrela } from "../../fx";
import { Hamburguer, IconeRefeicao } from "../../props";
import { Chiado, TELA_H, TELA_W } from "./c3_sala";

const n1 = (v: number) => Math.round(v * 10) / 10;
const W = TELA_W, H = TELA_H;

const Grade: React.FC<{ cor?: string; op?: number; desl?: number }> = ({ cor = "#2a5a7a", op = 0.55, desl = 0 }) => (
  <g opacity={op}>
    {Array.from({ length: 14 }, (_, i) => <path key={i} d={`M${n1(((i * 60 + desl) % 840) - 40)} 0 L${n1(((i * 60 + desl) % 840) - 40)} ${H}`} stroke={cor} strokeWidth={2} />)}
    {Array.from({ length: 8 }, (_, i) => <path key={"h" + i} d={`M0 ${i * 52 + 10} L${W} ${i * 52 + 10}`} stroke={cor} strokeWidth={2} />)}
  </g>
);

/** gotinha-ícone de ácido (com olhinhos e presas) */
const IcGota: React.FC<{ x: number; y: number; s?: number; a: number; i: number }> = ({ x, y, s = 1, a, i }) => {
  const pulo = Math.abs(Math.sin(a * 6 + i * 1.3)) * 6;
  return (
    <g transform={`translate(${n1(x)} ${n1(y - pulo)}) scale(${s})`}>
      <path d="M0 -30 C5 -20 16 -12 16 -2 A16 15 0 0 1 -16 -2 C-16 -12 -5 -20 0 -30 Z" fill={C.acido} stroke={C.linha} strokeWidth={3.5} strokeLinejoin="round" />
      <circle cx={-5} cy={-6} r={2.6} fill={C.linha} /><circle cx={5} cy={-6} r={2.6} fill={C.linha} />
      <path d="M-6 2 L-3 6 L0 2 L3 6 L6 2" fill="none" stroke={C.linha} strokeWidth={2} strokeLinejoin="round" />
    </g>
  );
};
/** hamburguinho-ícone */
const IcHamb: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${n1(x)} ${n1(y)}) scale(${s})`}>
    <path d="M-22 -4 C-22 -24 22 -24 22 -4 Z" fill={C.amarelo} stroke={C.linha} strokeWidth={3.5} strokeLinejoin="round" />
    <rect x={-24} y={-4} width={48} height={7} rx={3} fill={C.acido} stroke={C.linha} strokeWidth={3} />
    <rect x={-22} y={3} width={44} height={8} rx={4} fill="#7a3f22" stroke={C.linha} strokeWidth={3} />
    <path d="M-22 11 L22 11 C22 20 -22 20 -22 11 Z" fill={C.amarelo} stroke={C.linha} strokeWidth={3.5} strokeLinejoin="round" />
  </g>
);
const IcMicrobio: React.FC<{ x: number; y: number; s?: number; a: number }> = ({ x, y, s = 1, a }) => (
  <g transform={`translate(${n1(x)} ${n1(y)}) scale(${s}) rotate(${n1(a * 40)})`}>
    {Array.from({ length: 8 }, (_, i) => { const g = (i / 8) * Math.PI * 2; return <line key={i} x1={Math.cos(g) * 14} y1={Math.sin(g) * 14} x2={Math.cos(g) * 22} y2={Math.sin(g) * 22} stroke={C.linha} strokeWidth={4} strokeLinecap="round" />; })}
    <circle r={15} fill={C.microbio} stroke={C.linha} strokeWidth={3.5} />
    <rect x={-11} y={-6} width={22} height={7} rx={3} fill={C.linha} />
  </g>
);

/** seta de ataque: desenha (prog) e depois corre tracejada (fluxo). Coordenadas da tela. */
const SetaAtaque: React.FC<{ de: Pt; ate: Pt; curva?: number; cor: string; prog: number; a: number; larg?: number }> = ({ de, ate, curva = 0.2, cor, prog, a, larg = 12 }) => {
  if (prog <= 0) return null;
  const mx = (de[0] + ate[0]) / 2, my = (de[1] + ate[1]) / 2, dx = ate[0] - de[0], dy = ate[1] - de[1];
  const c: Pt = [mx - dy * curva, my + dx * curva];
  const d = `M${n1(de[0])} ${n1(de[1])} Q${n1(c[0])} ${n1(c[1])} ${n1(ate[0])} ${n1(ate[1])}`;
  const L = Math.hypot(dx, dy) * 1.15 + 10;
  const p = saida(c01(prog));
  const ang = Math.atan2(ate[1] - c[1], ate[0] - c[0]);
  const k = c01((p - 0.8) / 0.2);
  const cab = `M${n1(ate[0] + Math.cos(ang + 2.5) * 30 * k)} ${n1(ate[1] + Math.sin(ang + 2.5) * 30 * k)} L${n1(ate[0])} ${n1(ate[1])} L${n1(ate[0] + Math.cos(ang - 2.5) * 30 * k)} ${n1(ate[1] + Math.sin(ang - 2.5) * 30 * k)}`;
  return (
    <g fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path d={d} stroke={cor} strokeWidth={larg * 2.4} opacity={0.25} strokeDasharray={L} strokeDashoffset={L * (1 - p)} />
      <path d={d} stroke={C.linha} strokeWidth={larg + 6} strokeDasharray={L} strokeDashoffset={L * (1 - p)} />
      <path d={d} stroke={cor} strokeWidth={larg} strokeDasharray={L} strokeDashoffset={L * (1 - p)} />
      {p > 0.98 && <path d={d} stroke="#fff" strokeWidth={larg * 0.35} strokeDasharray="10 26" strokeDashoffset={n1(-a * 160)} opacity={0.85} />}
      {k > 0 && <path d={cab} stroke={C.linha} strokeWidth={larg + 6} />}
      {k > 0 && <path d={cab} stroke={cor} strokeWidth={larg} />}
    </g>
  );
};

const J = "M300 92 C360 82 410 112 420 162 C430 202 420 222 412 232 C426 234 450 224 462 208 C480 190 510 202 502 228 C490 268 446 294 398 300 C350 322 280 322 240 294 C190 264 180 192 210 142 C230 108 262 94 300 92 Z";

/** MAPA DE GUERRA. `t0` = quando aparece (as setas se desenham em cascata depois). */
export const TelaMapaGuerra: React.FC<{ a: number; t0: number }> = ({ a, t0 }) => {
  const s = a - t0;
  const pr = (d: number) => c01((s - d) / 0.45);
  const choque = 0.5 + 0.5 * Math.sin(a * 11);
  const rad = (a * 2.2) % (Math.PI * 2);
  return (
    <g>
      <rect width={W} height={H} fill="#0f2433" />
      <Grade desl={a * 20} />
      {/* varredura de radar a partir do estômago */}
      <path d={`M380 210 L${n1(380 + Math.cos(rad) * 420)} ${n1(210 + Math.sin(rad) * 420)} A420 420 0 0 0 ${n1(380 + Math.cos(rad - 0.5) * 420)} ${n1(210 + Math.sin(rad - 0.5) * 420)} Z`} fill="#3fd0a0" opacity={0.12} />
      {/* esôfago (tubo) e estômago */}
      <path d="M150 -10 C170 40 230 60 300 92" fill="none" stroke="#7fe4ff" strokeWidth={22} opacity={0.18} />
      <path d="M150 -10 C170 40 230 60 300 92" fill="none" stroke="#7fe4ff" strokeWidth={5} strokeDasharray="14 8" />
      <path d={J} fill="#a6f23a" fillOpacity={0.12 + 0.08 * choque} stroke="#7fe4ff" strokeWidth={6} strokeDasharray="16 8" strokeDashoffset={n1(-a * 30)} />
      {/* COMIDA (alto-esq.) */}
      <g opacity={pr(0)}>
        <IcHamb x={70} y={120} s={1.15} />
        <IcMicrobio x={130} y={180} s={0.8} a={a} />
        <IcMicrobio x={46} y={196} s={0.65} a={-a} />
        <text x={84} y={248} textAnchor="middle" fontFamily={FONTE.legenda} fontWeight={800} fontSize={20} fill={C.amarelo}>COMIDA</text>
      </g>
      {/* ÁCIDO (baixo-dir.) */}
      <g opacity={pr(0.12)}>
        {[[612, 238], [652, 262], [692, 236], [636, 300], [684, 306], [722, 280]].map(([x, y], i) => <IcGota key={i} x={x} y={y} s={1.05} a={a} i={i} />)}
        <text x={666} y={350} textAnchor="middle" fontFamily={FONTE.legenda} fontWeight={800} fontSize={20} fill={C.acido}>ÁCIDO</text>
      </g>
      {/* setas */}
      <SetaAtaque de={[118, 150]} ate={[300, 150]} curva={-0.18} cor={C.amarelo} prog={pr(0.18)} a={a} />
      <SetaAtaque de={[150, 214]} ate={[290, 250]} curva={0.15} cor={C.amarelo} prog={pr(0.3)} a={a} />
      <SetaAtaque de={[600, 230]} ate={[440, 212]} curva={0.2} cor={C.acido} prog={pr(0.26)} a={a} />
      <SetaAtaque de={[630, 310]} ate={[420, 280]} curva={-0.15} cor={C.acido} prog={pr(0.38)} a={a} />
      {/* choque no meio */}
      {s > 0.75 && (
        <g transform={`translate(372 214) scale(${n1((0.8 + 0.25 * choque) * mola(a, t0 + 0.75, 14, 7) * 100) / 100}) rotate(${n1(a * 30)})`}>
          <path d="M0 -50 L12 -16 L48 -22 L20 4 L40 36 L4 20 L-14 50 L-16 14 L-50 10 L-20 -8 L-36 -40 L-4 -20 Z" fill={C.amarelo} stroke={C.linha} strokeWidth={5} strokeLinejoin="round" />
          <text x={0} y={12} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={30} fill={C.verm} transform={`rotate(${n1(-a * 30)})`}>VS</text>
        </g>
      )}
      {/* cabeçalho */}
      <g transform={`translate(22 46) scale(${n1(mola(a, t0, 16, 8) * 100) / 100})`}>
        <text x={0} y={0} fontFamily={FONTE.titulo} fontSize={46} fill={Math.sin(a * 9) > -0.2 ? "#ff5a5a" : "#ffd0c8"} stroke={C.linha} strokeWidth={7} paintOrder="stroke" letterSpacing={2}>MAPA DE GUERRA</text>
      </g>
      <circle cx={W - 34} cy={34} r={11} fill={Math.sin(a * 8) > 0 ? C.verm : "#6a2030"} stroke={C.linha} strokeWidth={3} />
      <text x={W - 54} y={42} textAnchor="end" fontFamily={FONTE.legenda} fontWeight={800} fontSize={20} fill="#ff8a8a">AO VIVO</text>
      {/* flash da troca */}
      {s >= 0 && s < 0.15 && <rect width={W} height={H} fill="#fff" opacity={0.7 * (1 - s / 0.15)} />}
      <Chiado a={a} k={s < 0 ? 1 : c01(1 - s / 0.12)} />
    </g>
  );
};

/** posição (tela) dos 3 ícones da agenda e do calendário */
export const AGENDA = { icones: [[140, 196], [380, 196], [620, 196]] as Pt[], cal: [76, 64] as Pt, esc: 0.8 };
const DIAS = ["SEG", "TER", "QUA", "QUI", "SEX", "SÁB", "DOM"];

/** AGENDA DE ATAQUE. `tempos` = instantes em que café, almoço e jantar acendem; `tTodo` = calendário folheia. */
export const TelaAgenda: React.FC<{ a: number; t0: number; tTodo: number; tempos: number[] }> = ({ a, t0, tTodo, tempos }) => {
  const tipos = ["cafe", "almoco", "jantar"] as const;
  const folheia = a >= tTodo && a < tempos[0] - 0.05;
  const dia = folheia ? Math.floor((a - tTodo) * 14) : a < tTodo ? 0 : 6;
  const fl = folheia ? (a - tTodo) * 14 - Math.floor((a - tTodo) * 14) : 0;
  const todos = tempos[2] + 0.22; // pulinho em onda no fim
  return (
    <g>
      <rect width={W} height={H} fill="#142238" />
      <Grade cor="#2a4a7a" op={0.4} desl={-a * 14} />
      {/* trilha ligando os ícones (acende junto) */}
      {[0, 1].map((i) => {
        const [x0, y0] = AGENDA.icones[i], [x1] = AGENDA.icones[i + 1], on = c01((a - tempos[i + 1]) / 0.15);
        return <path key={i} d={`M${x0 + 80} ${y0} L${x1 - 80} ${y0}`} stroke={on > 0 ? C.amarelo : "#4a5a7a"} strokeWidth={8} strokeDasharray="4 14" strokeLinecap="round" strokeDashoffset={n1(-a * 40)} />;
      })}
      {tipos.map((tp, i) => {
        const [x, y] = AGENDA.icones[i];
        const ent = mola(a, t0 + i * 0.07, 15, 8);
        const k = c01((a - tempos[i]) / 0.16);
        const bate = a >= tempos[i] && a < tempos[i] + 0.3 ? 1 + 0.16 * Math.exp(-10 * (a - tempos[i])) * Math.cos((a - tempos[i]) * 34) : 1;
        const onda = a > todos + i * 0.08 ? Math.max(0, Math.sin(c01((a - todos - i * 0.08) / 0.32) * Math.PI)) * 22 : 0;
        return (
          <g key={tp}>
            <Estrela a={a} t={tempos[i]} x={x} y={y} r={110} quadros={3} seed={i + 3} />
            <g transform={`translate(${x} ${n1(y - onda)}) scale(${n1(AGENDA.esc * ent * bate * 1000) / 1000} ${n1(AGENDA.esc * ent * (2 - bate) * 1000) / 1000})`}>
              <IconeRefeicao tipo={tp} aceso={k} a={a} />
            </g>
            <Carimbo a={a} t={tempos[i] + 0.03} texto={String(i + 1)} x={x + 64} y={y - 62} tam={0.62} rot={-14 + i * 6} seed={30 + i} cor={C.verm} />
          </g>
        );
      })}
      {/* calendário que folheia no "Todo dia" */}
      <g transform={`translate(${AGENDA.cal[0]} ${AGENDA.cal[1]}) scale(${n1(mola(a, t0, 15, 8) * 100) / 100})`}>
        <rect x={-50} y={-44} width={100} height={92} rx={10} fill={C.branco} stroke={C.linha} strokeWidth={4} />
        <rect x={-50} y={-44} width={100} height={28} rx={10} fill={C.verm} stroke={C.linha} strokeWidth={4} />
        {[-24, 24].map((x) => <rect key={x} x={x - 4} y={-54} width={8} height={20} rx={4} fill={C.metal} stroke={C.linha} strokeWidth={2.5} />)}
        <text x={0} y={28} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={32} fill={C.linha}>{DIAS[dia % 7]}</text>
        {folheia && <path d={`M-50 ${n1(-16 + fl * 60)} L50 ${n1(-16 + fl * 60)} L50 ${n1(-16 + fl * 40)} Z`} fill="#e3d8cc" stroke={C.linha} strokeWidth={3} opacity={1 - fl} />}
        {a > tTodo + 0.25 && <text x={0} y={70} textAnchor="middle" fontFamily={FONTE.legenda} fontWeight={800} fontSize={16} fill={C.amarelo}>TODO DIA</text>}
      </g>
      <g transform={`translate(${W / 2 + 40} 52) scale(${n1(mola(a, t0 + 0.05, 15, 8) * 100) / 100})`}>
        <text x={0} y={0} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={46} fill={C.branco} stroke={C.linha} strokeWidth={7} paintOrder="stroke" letterSpacing={2}>AGENDA DE ATAQUE</text>
      </g>
      {/* flashes nas batidas */}
      {tempos.map((t, i) => a >= t && a < t + 0.1 && <rect key={i} width={W} height={H} fill="#fff" opacity={0.28 * (1 - (a - t) / 0.1)} />)}
      <Chiado a={a} k={c01(1 - (a - t0) / 0.1)} />
    </g>
  );
};

/** VISÃO DOS OLHOS: `perto` 0…1 (hambúrguer chegando), `abre` 0…1 (pálpebras arregalam), `tBanner` = "ALMOÇO À VISTA!". */
export const TelaOlhos: React.FC<{ a: number; t0: number; perto: number; abre: number; tBanner: number; treme?: number }> = ({ a, t0, perto, abre, tBanner, treme = 1 }) => {
  const sh: Pt = [ruido(a * 7, 3) * 7 * treme, ruido(a * 6, 9) * 5 * treme];
  const zf = 1 + 0.12 * perto; // fundo aproxima um pouco
  const s = lerp(0.5, 3.6, entrada(c01(perto)) * 0.82 + c01(perto) * 0.18);
  const cx = 380 + 10 * Math.sin(a * 2.2), by = lerp(292, 560, suave(c01((perto - 0.35) / 0.65)));
  const mao = (lado: number) => {
    const hx = cx + lado * 112 * s, hy = by - 70 * s;
    const ombro: Pt = [cx + lado * (330 + 120 * s), H + 160];
    return (
      <g key={lado}>
        <Membro de={ombro} ate={[hx, hy]} larg={Math.min(70, 26 * s)} cor={C.laranja} k={0.12} lado={lado} />
        <Mao x={hx} y={hy} ang={lado > 0 ? 200 : -20} r={Math.min(46, 17 * s)} cor={C.pele} sombra={C.peleS} lado={lado} fecha={0.7} />
      </g>
    );
  };
  // pálpebras (olho em forma de amêndoa): fecham meio relaxadas, ARREGALAM no grito
  const yT = lerp(78, -30, abre), yB = lerp(312, 400, abre), curv = lerp(70, 40, abre);
  const cil = (y: number, sinal: number) => Array.from({ length: 9 }, (_, i) => {
    const x = 60 + i * 80, yy = y + sinal * curv * (1 - Math.pow((x - 380) / 400, 2)) * 0.95;
    return <path key={i} d={`M${x} ${n1(yy)} l${(i - 4) * 4} ${sinal * -22}`} stroke={C.linha} strokeWidth={7} strokeLinecap="round" />;
  });
  const dist = Math.max(2, Math.round(lerp(60, 2, perto)));
  return (
    <g>
      <g transform={`translate(${n1(sh[0])} ${n1(sh[1])})`}>
        <g transform={`translate(380 185) scale(${n1(zf * 1000) / 1000}) translate(-380 -185)`}>
          {/* parede da cozinha */}
          <rect x={-60} y={-60} width={W + 120} height={H + 120} fill="#ffe2ad" />
          {Array.from({ length: 12 }, (_, i) => <rect key={i} x={-60 + i * 80} y={-60} width={40} height={290} fill="#ffd38f" opacity={0.6} />)}
          <rect x={-60} y={200} width={W + 120} height={40} fill="#bfeee0" stroke={C.linha} strokeWidth={4} />
          {Array.from({ length: 16 }, (_, i) => <path key={i} d={`M${-60 + i * 56} 200 L${-60 + i * 56} 240`} stroke="#8fd3c1" strokeWidth={3} />)}
          {/* janela com sol */}
          <rect x={560} y={30} width={150} height={120} rx={8} fill="#9fe0ff" stroke={C.linha} strokeWidth={5} />
          <circle cx={668} cy={70} r={20} fill={C.amarelo} stroke={C.linha} strokeWidth={3} />
          <path d="M635 30 L635 150 M560 90 L710 90" stroke={C.linha} strokeWidth={5} />
          {/* toalha xadrez */}
          <rect x={-60} y={262} width={W + 120} height={180} fill="#fff4f4" stroke={C.linha} strokeWidth={5} />
          {Array.from({ length: 14 }, (_, i) => Array.from({ length: 3 }, (_, j) => (i + j) % 2 ? null : <rect key={`${i}${j}`} x={-60 + i * 66} y={262 + j * 50} width={66} height={50} fill="#ff8fa3" opacity={0.85} />))}
          <ellipse cx={380} cy={305} rx={150} ry={26} fill={C.branco} stroke={C.linha} strokeWidth={4} />
        </g>
        {/* hambúrguer chegando nas mãos */}
        <ellipse cx={cx} cy={by + 4} rx={110 * s} ry={14 * s} fill="#3a0d1f" opacity={0.2 * (1 - perto)} />
        <g transform={`translate(${n1(cx)} ${n1(by)}) scale(${n1(s * 1000) / 1000})`}><Hamburguer a={a} /></g>
        {mao(-1)}{mao(1)}
      </g>
      {/* pálpebras */}
      <path d={`M-20 -20 L${W + 20} -20 L${W + 20} ${n1(yT)} Q380 ${n1(yT + curv * 2)} -20 ${n1(yT)} Z`} fill="#7a3048" stroke={C.linha} strokeWidth={6} />
      <path d={`M-20 ${H + 20} L${W + 20} ${H + 20} L${W + 20} ${n1(yB)} Q380 ${n1(yB - curv * 2)} -20 ${n1(yB)} Z`} fill="#7a3048" stroke={C.linha} strokeWidth={6} />
      {cil(yT, 1)}
      {/* HUD */}
      <circle cx={30} cy={26} r={9} fill={Math.sin(a * 7) > 0 ? C.verm : "#6a2030"} stroke={C.linha} strokeWidth={2.5} />
      <text x={48} y={34} fontFamily={FONTE.legenda} fontWeight={800} fontSize={20} fill={C.branco} stroke={C.linha} strokeWidth={5} paintOrder="stroke">VISÃO DOS OLHOS</text>
      <text x={W - 22} y={34} textAnchor="end" fontFamily={FONTE.legenda} fontWeight={800} fontSize={20} fill={dist < 15 ? "#ff6a6a" : C.branco} stroke={C.linha} strokeWidth={5} paintOrder="stroke">DIST.: {dist} cm</text>
      {a >= tBanner && (
        <g transform={`translate(380 96) rotate(-3) scale(${n1(mola(a, tBanner, 15, 6.5) * 100) / 100})`}>
          <text x={0} y={0} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={70} fill={Math.floor(a * 8) % 2 ? C.verm : C.amarelo} stroke={C.linha} strokeWidth={11} paintOrder="stroke" letterSpacing={2}>ALMOÇO À VISTA!</text>
        </g>
      )}
      <Chiado a={a} k={c01(1 - (a - t0) / 0.1)} />
    </g>
  );
};
