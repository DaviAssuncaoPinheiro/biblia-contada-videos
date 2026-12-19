// Anúncio V1 — elenco do gancho no estilo mascote v2 (traço marrom, cor chapada, sombra violeta em multiply).
// GoliasBusto (close do gigante com a couraça de escamas de bronze), Couraca, BalancaPonteiro, BalancaPratos, Siclo,
// BibliaGrande, Lupa, CarimboRef, Interrogacao, CeuEla (céu do vale de Elá no fim de tarde), Poeira.
// Coordenadas do Golias = as do Pessoa2 (cabeça em (0,-298), raio ≈ 54). Os outros objetos têm origem no centro.
import React from "react";
import { Fio, Somb } from "../../estilo/v2/base";
import { COR, FONTE, c01, mix, f1, hs, estrela4, Pt } from "./comum";

const L = "#3b2416";
const SW = 3.4;
export const BRONZE = { base: "#c98b3a", sombra: "#a3692a", luz: "#f4cf7d", escuro: "#7d4c1c", aro: "#b5792f" } as const;
const PELE = "#b5774f", PELE2 = "#965c39", BARBA = "#231813", TUNICA = "#5b4334", COURO = "#6b4329";

// ================================================================== COURAÇA (escamas de bronze)
const COURACA = "M-100 -228 C-74 -236 -50 -239 -32 -241 C-20 -224 20 -224 32 -241 C50 -239 74 -236 100 -228 C112 -180 114 -100 106 -40 C60 -26 -60 -26 -106 -40 C-114 -100 -112 -180 -100 -228 Z";

/** escamas em fileiras (as de cima por cima das de baixo), recortadas pela forma da couraça */
const Escamas: React.FC<{ id: string; brilho: number }> = ({ id, brilho }) => {
  const filas: React.ReactNode[] = [];
  const passo = 15, lw = 20;
  const ys: number[] = [];
  for (let y = -246; y < -30; y += passo) ys.push(y);
  ys.reverse().forEach((y, fi) => {
    const off = (ys.length - fi) % 2 ? 0 : lw / 2;
    for (let x = -130 + off; x < 130; x += lw) {
      const claro = hs(Math.round(x * 7 + y), 3) > 0.72;
      filas.push(
        <path key={`${x}_${y}`} d={`M${f1(x)} ${y} L${f1(x)} ${y + 7} A${lw / 2} ${lw / 2 + 1} 0 0 0 ${f1(x + lw)} ${y + 7} L${f1(x + lw)} ${y} Z`}
          fill={claro ? "#d89a45" : BRONZE.base} stroke={BRONZE.escuro} strokeWidth={1.6} strokeLinejoin="round" />,
      );
    }
  });
  const bx = mix(-260, 260, brilho);
  return (
    <g>
      <clipPath id={`${id}cc`}><path d={COURACA} /></clipPath>
      <g clipPath={`url(#${id}cc)`}>
        <rect x={-140} y={-260} width={280} height={240} fill={BRONZE.base} />
        {filas}
        {/* volume: lado direito e base mais escuros */}
        <path d="M40 -250 C90 -200 104 -120 96 -30 L140 -30 L140 -250 Z" fill="#5d3a6e" opacity={0.22} />
        <path d="M-140 -70 C-60 -50 60 -50 140 -70 L140 -20 L-140 -20 Z" fill="#5d3a6e" opacity={0.18} />
        {/* brilho do bronze (faixa diagonal que passa) */}
        {brilho > 0 && brilho < 1 && <path d={`M${f1(bx - 40)} -260 L${f1(bx + 10)} -260 L${f1(bx - 70)} -20 L${f1(bx - 120)} -20 Z`} fill="#fff6d8" opacity={0.55} />}
        <path d="M-70 -224 C-80 -180 -84 -130 -80 -70" stroke="#fff3cf" strokeWidth={7} opacity={0.35} fill="none" strokeLinecap="round" />
      </g>
      <path d={COURACA} fill="none" stroke={L} strokeWidth={SW} strokeLinejoin="round" />
      {/* gola e cinto de couro */}
      <path d="M-32 -241 C-20 -224 20 -224 32 -241" fill="none" stroke={BRONZE.luz} strokeWidth={5} strokeLinecap="round" />
      <path d="M-107 -54 C-60 -40 60 -40 107 -54 L106 -36 C60 -22 -60 -22 -106 -36 Z" fill={COURO} stroke={L} strokeWidth={SW} strokeLinejoin="round" />
      <rect x={-14} y={-52} width={28} height={22} rx={4} fill={BRONZE.luz} stroke={L} strokeWidth={2.6} />
    </g>
  );
};

/** couraça sozinha (coord. do Pessoa2). alcas: as tiras de pendurar até o gancho em (0, ganchoY) */
export const Couraca: React.FC<{ id: string; brilho?: number; ganchoY?: number }> = ({ id, brilho = 0, ganchoY }) => (
  <g>
    {ganchoY !== undefined && (
      <g fill="none" strokeLinecap="round">
        <path d={`M-62 -236 Q-30 ${ganchoY + 30} 0 ${ganchoY}`} stroke={L} strokeWidth={12} />
        <path d={`M62 -236 Q30 ${ganchoY + 30} 0 ${ganchoY}`} stroke={L} strokeWidth={12} />
        <path d={`M-62 -236 Q-30 ${ganchoY + 30} 0 ${ganchoY}`} stroke={COURO} strokeWidth={6} />
        <path d={`M62 -236 Q30 ${ganchoY + 30} 0 ${ganchoY}`} stroke={COURO} strokeWidth={6} />
      </g>
    )}
    <path d={COURACA} fill={L} opacity={0.2} transform="translate(6 8)" />
    <Escamas id={id} brilho={brilho} />
    {[-1, 1].map((l) => <circle key={l} cx={l * 62} cy={-232} r={6} fill={BRONZE.luz} stroke={L} strokeWidth={2.4} />)}
  </g>
);

// ================================================================== GOLIAS (busto, coord. do Pessoa2)
export type BracosGolias = "baixo" | "cruzados" | "aponta";
export type ExprGolias = "bravo" | "orgulho" | "espanto" | "ri";
export type GoliasProps = {
  a: number; id: string; expr?: ExprGolias; bracos?: BracosGolias; alvo?: Pt; bufa?: number; brilho?: number; olhar?: Pt; incl?: number; boca?: number;
};

const Braco: React.FC<{ omb: Pt; cot: Pt; mao: Pt; l: number; dedo?: boolean }> = ({ omb, cot, mao, l, dedo }) => {
  const d = `M${f1(omb[0])} ${f1(omb[1])} Q${f1(cot[0])} ${f1(cot[1])} ${f1(mao[0])} ${f1(mao[1])}`;
  const ang = (Math.atan2(mao[1] - cot[1], mao[0] - cot[0]) * 180) / Math.PI;
  // braçadeira de bronze no antebraço (perto da mão)
  const bx = mix(cot[0], mao[0], 0.55), by = mix(cot[1], mao[1], 0.55);
  return (
    <g strokeLinecap="round" strokeLinejoin="round">
      <path d={d} stroke={L} strokeWidth={50} fill="none" />
      <path d={d} stroke={TUNICA} strokeWidth={42} fill="none" />
      <path d={d} stroke="#4a3528" strokeWidth={10} fill="none" opacity={0.5} transform={`translate(${l * 8} 4)`} />
      <g transform={`translate(${f1(bx)} ${f1(by)}) rotate(${f1(ang)})`}>
        <rect x={-26} y={-25} width={52} height={50} rx={10} fill={BRONZE.base} stroke={L} strokeWidth={SW} />
        <path d="M-14 -22 L-14 22 M2 -22 L2 22" stroke={BRONZE.escuro} strokeWidth={2.2} opacity={0.7} />
        <path d="M-20 -16 L-20 16" stroke={BRONZE.luz} strokeWidth={4} opacity={0.8} />
      </g>
      <g transform={`translate(${f1(mao[0])} ${f1(mao[1])}) rotate(${f1(ang)})`}>
        {dedo && <g><path d="M14 -4 L46 -4" stroke={L} strokeWidth={17} /><path d="M14 -4 L46 -4" stroke={PELE} strokeWidth={9} /></g>}
        <circle cx={8} cy={0} r={22} fill={PELE} stroke={L} strokeWidth={SW} />
        <path d={`M2 ${l * -14} q8 ${l * -9} 15 ${l * -2}`} fill={PELE} stroke={L} strokeWidth={3} />
      </g>
    </g>
  );
};

export const GoliasBusto: React.FC<GoliasProps> = ({ a, id, expr = "bravo", bracos = "baixo", alvo = [260, -300], bufa = 0, brilho = 0, olhar = [0, 0], incl = 0, boca = 0 }) => {
  const resp = Math.sin(a * 2.6) * 0.012;
  const bob = Math.sin(a * 2.6 + 0.6) * 2.2;
  const ombE: Pt = [-128, -208], ombD: Pt = [128, -208];
  let braco: React.ReactNode = null, bracoFrente: React.ReactNode = null;
  if (bracos === "baixo") {
    braco = <g>{[-1, 1].map((l) => <Braco key={l} l={l} omb={[l * 128, -208]} cot={[l * 158, -110]} mao={[l * 146, -10]} />)}</g>;
  } else if (bracos === "cruzados") {
    bracoFrente = (
      <g>
        <Braco l={-1} omb={ombE} cot={[-150, -120]} mao={[56, -112]} />
        <Braco l={1} omb={ombD} cot={[150, -112]} mao={[-56, -100]} />
      </g>
    );
  } else {
    // braço direito apontando para `alvo` (coord. do Golias); o esquerdo fica embaixo
    const dx = alvo[0] - ombD[0], dy = alvo[1] - ombD[1], dd = Math.hypot(dx, dy), k = Math.min(1, 170 / dd);
    const mao: Pt = [ombD[0] + dx * k, ombD[1] + dy * k];
    const cot: Pt = [mix(ombD[0], mao[0], 0.5) + 30, mix(ombD[1], mao[1], 0.5) + 40];
    braco = <Braco l={-1} omb={ombE} cot={[-158, -110]} mao={[-146, -10]} />;
    bracoFrente = <Braco l={1} omb={ombD} cot={cot} mao={mao} dedo />;
  }
  // rosto
  const bravo = expr === "bravo", esp = expr === "espanto", rindo = expr === "ri" || expr === "orgulho";
  const ox = olhar[0], oy = olhar[1];
  const sob = esp ? -8 : 0;
  return (
    <g transform={`translate(0 ${f1(bob * 0.3)})`}>
      <g transform={`translate(0 -30) scale(${f1(1 + resp)} ${f1(1 - resp)}) translate(0 30)`}>
        {braco}
        {/* tronco: túnica larga por baixo */}
        <path d="M-112 -226 C-134 -220 -150 -196 -150 -168 L-144 -14 C-90 -2 90 -2 144 -14 L150 -168 C150 -196 134 -220 112 -226 C70 -240 -70 -240 -112 -226 Z" fill={TUNICA} stroke={L} strokeWidth={SW} strokeLinejoin="round" />
        {/* pescoço grosso */}
        <path d="M-30 -268 L-34 -226 L34 -226 L30 -268 Z" fill={PELE} stroke={L} strokeWidth={SW} strokeLinejoin="round" />
        <path d="M-30 -250 C-10 -240 10 -240 30 -250 L32 -230 L-32 -230 Z" fill={PELE2} opacity={0.6} />
        <Couraca id={`${id}co`} brilho={brilho} />
        {/* ombreiras */}
        {[-1, 1].map((l) => (
          <g key={l} transform={`translate(${l * 110} -216) scale(${l} 1)`}>
            <path d="M-34 -14 C-30 -40 30 -46 50 -18 C58 -4 56 12 48 22 C20 12 -14 10 -38 18 C-44 6 -42 -6 -34 -14 Z" fill={BRONZE.base} stroke={L} strokeWidth={SW} strokeLinejoin="round" />
            <path d="M-30 4 C-6 -4 22 -2 46 8" stroke={BRONZE.escuro} strokeWidth={2.4} fill="none" opacity={0.7} />
            <path d="M-22 -18 C0 -32 24 -32 38 -18" stroke={BRONZE.luz} strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.85} />
            {[-14, 8, 30].map((x) => <circle key={x} cx={x} cy={-4 + Math.abs(x) * 0.05} r={3} fill={BRONZE.escuro} />)}
          </g>
        ))}
        {bracoFrente}
      </g>
      {/* cabeça */}
      <g transform={`rotate(${f1(incl)} 0 -250) translate(0 ${f1(bob)})`}>
        {/* proteção das bochechas (atrás do rosto) */}
        {[-1, 1].map((l) => (
          <path key={l} transform={`scale(${l} 1)`} d="M44 -318 L64 -312 C68 -290 66 -268 56 -252 L42 -258 Z" fill={BRONZE.sombra} stroke={L} strokeWidth={SW} strokeLinejoin="round" />
        ))}
        <path d="M0 -352 C34 -352 56 -330 56 -298 C56 -266 36 -244 0 -244 C-36 -244 -56 -266 -56 -298 C-56 -330 -34 -352 0 -352 Z" fill={PELE} stroke={L} strokeWidth={SW} strokeLinejoin="round" />
        <path d="M30 -340 C50 -326 56 -300 50 -276 C42 -262 30 -254 18 -250 C40 -280 42 -312 30 -340 Z" fill={PELE2} opacity={0.45} />
        {/* barba cheia preta */}
        <path d="M-57 -302 C-58 -286 -49 -274 -35 -274 C-21 -274 -11 -280 0 -276 C11 -280 21 -274 35 -274 C49 -274 58 -286 57 -302 C66 -256 48 -210 0 -198 C-48 -210 -66 -256 -57 -302 Z" fill={BARBA} stroke={L} strokeWidth={SW} strokeLinejoin="round" />
        <Fio d="M-26 -250 C-22 -236 -14 -226 -6 -220 M26 -250 C22 -236 14 -226 6 -220 M0 -238 L0 -214" sw={2.4} op={0.5} cor="#6b5040" />
        {/* boca */}
        {rindo
          ? <path d={`M-16 -262 Q0 ${-252 + 6 * boca} 16 -262`} stroke="#f6dcbc" strokeWidth={4.4} fill={boca > 0.2 ? "#7a3327" : "none"} strokeLinecap="round" />
          : esp
            ? <ellipse cx={0} cy={-259} rx={8} ry={10} fill="#7a3327" stroke="#f6dcbc" strokeWidth={3} />
            : <path d={`M-14 -260 Q0 ${-266 - 4 * boca} 14 -260`} stroke="#f6dcbc" strokeWidth={4.4} fill="none" strokeLinecap="round" />}
        {/* bochechas */}
        <ellipse cx={-36} cy={-286} rx={8} ry={4.5} fill="#d9826a" opacity={0.55} />
        <ellipse cx={36} cy={-286} rx={8} ry={4.5} fill="#d9826a" opacity={0.55} />
        {/* olhos */}
        {[-1, 1].map((l) => (
          <g key={l}>
            <ellipse cx={l * 21 + ox} cy={-297 + oy} rx={6.8} ry={esp ? 9 : 7.4} fill={L} />
            <circle cx={l * 21 + ox - 2} cy={-300 + oy} r={2.2} fill="#fff" />
          </g>
        ))}
        {/* sobrancelhas grossas */}
        {[-1, 1].map((l) => (
          <path key={l} transform={`scale(${l} 1) translate(0 ${sob})`}
            d={bravo ? "M-42 -321 L-8 -309 L-10 -301 L-42 -312 Z" : rindo ? "M-40 -317 L-10 -313 L-10 -306 L-40 -309 Z" : "M-40 -320 L-10 -318 L-10 -311 L-40 -312 Z"}
            fill={BARBA} stroke={BARBA} strokeWidth={2} strokeLinejoin="round" />
        ))}
        {/* nariz */}
        <path d="M-8 -290 C-10 -280 -2 -276 0 -276 C2 -276 10 -280 8 -290" fill={PELE2} stroke={L} strokeWidth={3} strokeLinejoin="round" />
        {/* bufada */}
        {bufa > 0.01 && [-1, 1].map((l) => (
          <g key={l} opacity={0.8 * Math.sin(Math.PI * bufa)} transform={`translate(${f1(l * (30 + 70 * bufa))} ${f1(-278 + 10 * bufa)}) scale(${f1(0.5 + 0.7 * bufa)})`}>
            <path d={`M${-l * 4} 0 L${l * 26} -4 M${-l * 2} 8 L${l * 22} 12`} stroke="#fff3dc" strokeWidth={5} strokeLinecap="round" />
          </g>
        ))}
        {/* elmo de bronze */}
        <path d="M-62 -302 C-66 -354 -34 -382 0 -382 C34 -382 66 -354 62 -302 C44 -318 22 -322 0 -322 C-22 -322 -44 -318 -62 -302 Z" fill={BRONZE.base} stroke={L} strokeWidth={SW} strokeLinejoin="round" />
        <path d="M18 -378 C46 -366 60 -342 60 -312 C52 -316 46 -318 40 -320 C42 -342 34 -362 18 -378 Z" fill={BRONZE.sombra} opacity={0.7} />
        <path d="M-36 -362 C-24 -374 -8 -378 4 -378" stroke={BRONZE.luz} strokeWidth={6} fill="none" strokeLinecap="round" />
        <path d="M-63 -306 C-44 -324 -22 -328 0 -328 C22 -328 44 -324 63 -306 L62 -296 C44 -312 22 -316 0 -316 C-22 -316 -44 -312 -62 -296 Z" fill={BRONZE.aro} stroke={L} strokeWidth={SW} strokeLinejoin="round" />
        {[-44, -22, 0, 22, 44].map((x) => <circle key={x} cx={x} cy={-322 + Math.abs(x) * 0.18} r={2.6} fill={BRONZE.escuro} />)}
        {/* crista */}
        <path d="M0 -382 L0 -398" stroke={L} strokeWidth={7} />
        <path d="M-6 -396 C-4 -420 30 -428 54 -414 C40 -410 28 -404 22 -396 C14 -398 4 -398 -6 -396 Z" fill={COR.verm} stroke={L} strokeWidth={3} strokeLinejoin="round" />
      </g>
    </g>
  );
};

// ================================================================== BALANÇA DE PONTEIRO (pendurada)
/** origem = centro do mostrador (r 190). kg = ponteiro. estica = quanto o gancho desceu (px). A alça encaixa em (-20, 278 + estica). */
export const BalancaPonteiro: React.FC<{ kg: number; estica?: number; marca57?: number; id?: string }> = ({ kg, estica = 0, marca57 = 0 }) => {
  const R = 190;
  const ang = (v: number) => ((-135 + 2.7 * v) * Math.PI) / 180;
  const pt = (v: number, r: number): Pt => [Math.sin(ang(v)) * r, -Math.cos(ang(v)) * r];
  const ticks: React.ReactNode[] = [];
  for (let v = 0; v <= 100; v += 5) {
    const maior = v % 10 === 0;
    const [x0, y0] = pt(v, R - 26), [x1, y1] = pt(v, R - (maior ? 52 : 40));
    ticks.push(<line key={v} x1={f1(x0)} y1={f1(y0)} x2={f1(x1)} y2={f1(y1)} stroke={L} strokeWidth={maior ? 5 : 3} strokeLinecap="round" />);
    if (v % 20 === 0) {
      const [tx, ty] = pt(v, R - 84);
      ticks.push(<text key={`t${v}`} x={f1(tx)} y={f1(ty + 13)} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={38} fill={L}>{v}</text>);
    }
  }
  const [px, py] = pt(kg, R - 40), [qx, qy] = pt(kg + 50, 34);
  const [mx, my] = pt(57, R - 22), [mx2, my2] = pt(57, R - 58);
  return (
    <g>
      {/* corda e argola */}
      <path d="M0 -236 L0 -1400" stroke={L} strokeWidth={12} /><path d="M0 -236 L0 -1400" stroke="#b08a5a" strokeWidth={5} />
      <circle cx={0} cy={-214} r={28} fill="none" stroke={L} strokeWidth={14} /><circle cx={0} cy={-214} r={28} fill="none" stroke={BRONZE.base} strokeWidth={7} />
      {/* haste e gancho */}
      <rect x={-16} y={R - 10} width={32} height={40 + estica} fill={BRONZE.sombra} stroke={L} strokeWidth={4} />
      <g transform={`translate(0 ${f1(R + 30 + estica)})`}>
        <path d="M0 0 L0 30 C0 62 -40 66 -42 36" fill="none" stroke={L} strokeWidth={18} strokeLinecap="round" />
        <path d="M0 0 L0 30 C0 62 -40 66 -42 36" fill="none" stroke="#9aa0a6" strokeWidth={9} strokeLinecap="round" />
      </g>
      {/* corpo */}
      <circle r={R + 14} fill={L} opacity={0.25} transform="translate(10 14)" />
      <circle r={R + 12} fill={BRONZE.aro} stroke={L} strokeWidth={7} />
      <path d={`M${-R * 0.7} ${-R * 0.72} A${R + 2} ${R + 2} 0 0 1 ${R * 0.7} ${-R * 0.72}`} stroke={BRONZE.luz} strokeWidth={6} fill="none" opacity={0.8} strokeLinecap="round" />
      <circle r={R - 12} fill="#fbf1d8" stroke={L} strokeWidth={4} />
      {ticks}
      <text x={0} y={92} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={46} fill={COR.verm} letterSpacing={3}>KG</text>
      {marca57 > 0 && <line x1={f1(mx)} y1={f1(my)} x2={f1(mx2)} y2={f1(my2)} stroke={COR.verm} strokeWidth={9} strokeLinecap="round" opacity={marca57} />}
      {/* ponteiro */}
      <path d={`M${f1(qx)} ${f1(qy)} L${f1(px)} ${f1(py)}`} stroke={L} strokeWidth={14} strokeLinecap="round" />
      <path d={`M${f1(qx)} ${f1(qy)} L${f1(px)} ${f1(py)}`} stroke={COR.verm} strokeWidth={7} strokeLinecap="round" />
      <circle r={20} fill={BRONZE.base} stroke={L} strokeWidth={4} />
      <path d={`M${-R * 0.45} ${-R * 0.45} Q${-R * 0.2} ${-R * 0.62} ${R * 0.05} ${-R * 0.6}`} stroke="#ffffff" strokeWidth={10} opacity={0.35} fill="none" strokeLinecap="round" />
    </g>
  );
};

// ================================================================== SICLO (pesinho de bronze) e BALANÇA DE PRATOS
export const Siclo: React.FC<{ s?: number; v?: number }> = ({ s = 1, v = 0 }) => (
  <g transform={`scale(${s})`}>
    <path d="M-16 8 C-18 -6 -10 -14 0 -14 C10 -14 18 -6 16 8 Z" fill={v > 0.5 ? "#d89a45" : BRONZE.base} stroke={L} strokeWidth={3} strokeLinejoin="round" />
    <path d="M-8 -8 C-4 -11 2 -11 5 -10" stroke={BRONZE.luz} strokeWidth={3} strokeLinecap="round" />
  </g>
);

/** pilha de siclos no prato (origem no fundo do prato); n = quantos já caíram */
export const PilhaSiclos: React.FC<{ n: number }> = ({ n }) => {
  const out: React.ReactNode[] = [];
  let i = 0;
  for (let fila = 0; fila < 7 && i < n; fila++) {
    const qt = 8 - fila;
    for (let c = 0; c < qt && i < n; c++, i++) {
      const x = (c - (qt - 1) / 2) * 26 + (hs(i, 2) - 0.5) * 6, y = -8 - fila * 17 + (hs(i, 5) - 0.5) * 3;
      out.push(<g key={i} transform={`translate(${f1(x)} ${f1(y)}) rotate(${f1((hs(i, 7) - 0.5) * 24)})`}><Siclo v={hs(i, 9)} /></g>);
    }
  }
  return <g>{out}</g>;
};

/** balança de dois pratos. origem = pivô. ang em graus (+ = prato direito desce). esq/dir = conteúdo (origem no fundo do prato) */
export const BalancaPratos: React.FC<{ ang: number; esq?: React.ReactNode; dir?: React.ReactNode }> = ({ ang, esq, dir }) => {
  const r = (ang * Math.PI) / 180, B = 330, H = 270;
  const ponta = (l: number): Pt => [l * B * Math.cos(r), l * B * Math.sin(r)];
  const prato = (l: number, conteudo?: React.ReactNode) => {
    const [x, y] = ponta(l);
    return (
      <g transform={`translate(${f1(x)} ${f1(y)})`}>
        {[-110, 0, 110].map((dx) => <line key={dx} x1={0} y1={0} x2={dx} y2={H - 6} stroke={L} strokeWidth={4} />)}
        <g transform={`translate(0 ${H})`}>
          {conteudo}
          <path d="M-140 0 C-120 44 120 44 140 0 Z" fill={BRONZE.base} stroke={L} strokeWidth={5} strokeLinejoin="round" />
          <path d="M-140 0 L140 0" stroke={BRONZE.luz} strokeWidth={5} strokeLinecap="round" />
          <path d="M40 6 C60 20 96 20 120 6" stroke={BRONZE.sombra} strokeWidth={6} fill="none" opacity={0.6} strokeLinecap="round" />
        </g>
        <circle r={9} fill={BRONZE.luz} stroke={L} strokeWidth={3} />
      </g>
    );
  };
  return (
    <g>
      {/* coluna e base */}
      <path d="M-18 0 L-24 640 L24 640 L18 0 Z" fill={COURO} stroke={L} strokeWidth={5} strokeLinejoin="round" />
      <path d="M-150 690 C-140 640 -60 628 0 628 C60 628 140 640 150 690 Z" fill={COURO} stroke={L} strokeWidth={5} strokeLinejoin="round" />
      <path d="M-120 676 C-90 650 -40 642 0 642" stroke="#a37450" strokeWidth={5} fill="none" strokeLinecap="round" />
      {prato(-1, esq)}
      {prato(1, dir)}
      {/* travessão */}
      <g transform={`rotate(${f1(ang)})`}>
        <path d={`M${-B - 10} -10 L${B + 10} -10 L${B + 10} 10 L${-B - 10} 10 Z`} fill={BRONZE.sombra} stroke={L} strokeWidth={5} strokeLinejoin="round" />
        <path d={`M${-B} -4 L${B} -4`} stroke={BRONZE.luz} strokeWidth={4} strokeLinecap="round" />
      </g>
      <path d="M0 -70 L-10 -10 L10 -10 Z" fill={BRONZE.base} stroke={L} strokeWidth={4} strokeLinejoin="round" />
      <circle r={24} fill={BRONZE.base} stroke={L} strokeWidth={5} />
      <circle r={8} fill={L} />
    </g>
  );
};

// ================================================================== BÍBLIA GRANDE e LUPA
/** página da Bíblia aberta (origem no centro, ~1000 × 660). alvoLinha: a linha escondida com "5.000 siclos de bronze" */
export const BIBLIA_ALVO: Pt = [262, 52];
/** linhas de impacto em volta de um ponto (rx × ry), de t a t + 0,4 s */
export const Impacto: React.FC<{ a: number; t: number; rx?: number; ry?: number }> = ({ a, t, rx = 260, ry = 220 }) => {
  if (a < t || a > t + 0.4) return null;
  const u = (a - t) / 0.4;
  return (
    <g opacity={1 - u * u}>
      {Array.from({ length: 12 }, (_, i) => {
        const g = (i / 12) * Math.PI * 2 + 0.2, d0 = 1 + 0.25 * u, d1 = 1.25 + 0.3 * u;
        return <path key={i} d={`M${f1(Math.cos(g) * rx * d0)} ${f1(Math.sin(g) * ry * d0)} L${f1(Math.cos(g) * rx * d1)} ${f1(Math.sin(g) * ry * d1)}`} stroke={L} strokeWidth={9} strokeLinecap="round" />;
      })}
    </g>
  );
};
export const BibliaGrande: React.FC<{ sublinha?: number; brilho?: number }> = ({ sublinha = 0, brilho = 0 }) => {
  const linhas = (x0: number, y0: number, n: number, larg: number, seed: number, pula?: number) =>
    Array.from({ length: n }, (_, i) => {
      if (i === pula) return null;
      const y = y0 + i * 40, w = larg * (0.78 + 0.22 * hs(i, seed));
      let d = `M${x0} ${y}`;
      for (let x = 0; x < w; x += 18) d += ` q4.5 ${(hs(i * 13 + x, seed) - 0.5) * 10} 9 0 t9 0`;
      return <path key={i} d={d} stroke="#6b5040" strokeWidth={3} fill="none" opacity={0.55} strokeLinecap="round" />;
    });
  return (
    <g>
      <path d="M-520 -300 L520 -300 L530 350 L-530 350 Z" fill={L} opacity={0.22} transform="translate(14 22)" />
      <path d="M-524 -296 C-300 -320 -60 -300 0 -280 C60 -300 300 -320 524 -296 L534 352 C300 330 60 340 0 362 C-60 340 -300 330 -534 352 Z" fill="#8a5631" stroke={L} strokeWidth={7} strokeLinejoin="round" />
      <path d="M-494 -276 C-300 -300 -70 -284 -6 -262 L-6 340 C-70 316 -300 306 -504 326 Z" fill="#fbf3df" stroke={L} strokeWidth={5} strokeLinejoin="round" />
      <path d="M494 -276 C300 -300 70 -284 6 -262 L6 340 C70 316 300 306 504 326 Z" fill="#f6ebcf" stroke={L} strokeWidth={5} strokeLinejoin="round" />
      <path d="M-6 -262 L-6 340 M6 -262 L6 340" stroke={L} strokeWidth={3} opacity={0.5} />
      <path d="M-60 -270 C-30 -262 -10 -258 -6 -250 L-6 330 C-20 320 -40 316 -60 318 Z" fill="#7a6c94" opacity={0.16} />
      {/* título e capítulo */}
      <text x={-250} y={-186} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={64} fill={L} letterSpacing={3}>1 SAMUEL</text>
      <text x={-420} y={-60} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={120} fill={COR.verm}>17</text>
      {linhas(-360, -120, 2, 300, 2)}
      {linhas(-460, -20, 8, 400, 3)}
      {linhas(70, -200, 6, 400, 5)}
      <text x={BIBLIA_ALVO[0]} y={BIBLIA_ALVO[1] + 7} textAnchor="middle" fontFamily={FONTE.mao} fontSize={27} fill="#4a3020">5.000 siclos de bronze</text>
      {sublinha > 0 && <path d={`M${BIBLIA_ALVO[0] - 112} ${BIBLIA_ALVO[1] + 14} L${BIBLIA_ALVO[0] - 112 + 224 * sublinha} ${BIBLIA_ALVO[1] + 12}`} stroke={COR.verm} strokeWidth={4} strokeLinecap="round" />}
      {linhas(70, 100, 6, 400, 7)}
      {/* fita marcadora */}
      <path d="M-24 -282 L-24 410 L-6 392 L12 412 L12 -282 Z" fill={COR.verm} stroke={L} strokeWidth={4} strokeLinejoin="round" />
      {brilho > 0 && <ellipse cx={0} cy={0} rx={620} ry={420} fill="#fff3c4" opacity={0.3 * brilho} filter="url(#nev2)" />}
    </g>
  );
};

/** lupa: centro da lente em (0,0), raio r; `dentro` = conteúdo já ampliado e centrado na lente */
export const Lupa: React.FC<{ r?: number; id: string; dentro: React.ReactNode }> = ({ r = 150, id, dentro }) => (
  <g>
    <path d={`M${r * 0.68} ${r * 0.68} L${r * 1.55} ${r * 1.55}`} stroke={L} strokeWidth={46} strokeLinecap="round" />
    <path d={`M${r * 0.74} ${r * 0.74} L${r * 1.52} ${r * 1.52}`} stroke="#6b4329" strokeWidth={30} strokeLinecap="round" />
    <circle r={r + 6} fill={L} opacity={0.25} transform="translate(10 14)" />
    <clipPath id={`${id}lc`}><circle r={r} /></clipPath>
    <g clipPath={`url(#${id}lc)`}>
      <circle r={r} fill="#fbf3df" />
      {dentro}
      <circle r={r} fill="#e8f3f7" opacity={0.12} />
      <path d={`M${-r * 0.6} ${-r * 0.3} Q${-r * 0.5} ${-r * 0.62} ${-r * 0.2} ${-r * 0.7}`} stroke="#ffffff" strokeWidth={14} opacity={0.55} fill="none" strokeLinecap="round" />
    </g>
    <circle r={r} fill="none" stroke={L} strokeWidth={22} />
    <circle r={r} fill="none" stroke={BRONZE.base} strokeWidth={12} />
  </g>
);

// ================================================================== CARIMBO "1 SM 17:5" e "?"
/** carimbo redondo vermelho que bate em t (centro na origem) */
export const CarimboRef: React.FC<{ a: number; t: number; r?: number; l1?: string; l2?: string }> = ({ a, t, r = 120, l1 = "1 SM", l2 = "17:5" }) => {
  if (a < t - 0.12) return null;
  const kk = c01((a - (t - 0.12)) / 0.45);
  const s = kk < 0.27 ? mix(2.3, 0.9, (kk / 0.27) ** 2) : kk < 0.6 ? mix(0.9, 1.05, (kk - 0.27) / 0.33) : mix(1.05, 1, (kk - 0.6) / 0.4);
  const sq = 0.12 * Math.sin(Math.PI * c01((kk - 0.25) / 0.3));
  return (
    <g transform={`scale(${f1(s * (1 + sq))} ${f1(s * (1 - sq))})`} opacity={c01(kk * 5)} filter="url(#tintaFixa)">
      <circle r={r} fill="#fffaf0" opacity={0.92} />
      <circle r={r} fill="none" stroke={COR.verm} strokeWidth={13} />
      <circle r={r - 20} fill="none" stroke={COR.verm} strokeWidth={4} />
      <text y={-r * 0.08} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={r * 0.5} fill={COR.verm} letterSpacing={2}>{l1}</text>
      <text y={r * 0.42} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={r * 0.5} fill={COR.verm} letterSpacing={2}>{l2}</text>
    </g>
  );
};

export const Interrogacao: React.FC<{ a: number; t: number; s?: number; rot?: number }> = ({ a, t, s = 1, rot = 0 }) => {
  if (a < t) return null;
  const k = c01((a - t) / 0.3), e = k < 1 ? Math.sin(k * Math.PI * 0.5) * (1 + 0.3 * Math.sin(k * Math.PI)) : 1;
  const bal = Math.sin((a - t) * 6) * 6;
  return (
    <g transform={`rotate(${f1(rot + bal)}) scale(${f1(s * e)})`}>
      <text y={44} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={140} fill="#f2c14e" stroke={L} strokeWidth={10} style={{ paintOrder: "stroke" }}>?</text>
    </g>
  );
};

// ================================================================== CÉU DO VALE DE ELÁ (fim de tarde) e POEIRA
export const CeuEla: React.FC<{ a: number; id: string; sol?: Pt; morros?: boolean }> = ({ a, id, sol = [540, 760], morros = true }) => (
  <g>
    <defs>
      <linearGradient id={`${id}g`} x1={0} y1={0} x2={0} y2={1}>
        <stop offset={0} stopColor="#4a3a63" />
        <stop offset={0.42} stopColor="#b86a5e" />
        <stop offset={0.7} stopColor="#eea865" />
        <stop offset={1} stopColor="#f6cf8c" />
      </linearGradient>
      <radialGradient id={`${id}s`}>
        <stop offset={0} stopColor="#fff1c4" stopOpacity={1} />
        <stop offset={0.32} stopColor="#ffd98a" stopOpacity={0.85} />
        <stop offset={1} stopColor="#f2a65e" stopOpacity={0} />
      </radialGradient>
    </defs>
    <rect x={-400} y={-400} width={1880} height={2720} fill={`url(#${id}g)`} />
    <circle cx={sol[0]} cy={sol[1]} r={560} fill={`url(#${id}s)`} />
    <circle cx={sol[0]} cy={sol[1]} r={170} fill="#ffe6a6" stroke="#f3b25e" strokeWidth={6} opacity={0.95} />
    {Array.from({ length: 5 }, (_, i) => (
      <path key={i} d={`M${-200 + i * 330 + ((a * 8) % 40)} ${300 + i * 70} q60 -26 120 0 t120 0`} stroke="#fbe3c0" strokeWidth={7} fill="none" opacity={0.35} strokeLinecap="round" />
    ))}
    {morros && (
      <g>
        <path d="M-400 1330 C-100 1200 200 1260 420 1210 C640 1160 900 1240 1480 1180 L1480 2400 L-400 2400 Z" fill="#8c5a66" stroke={L} strokeWidth={4} opacity={0.85} />
        <path d="M-400 1450 C0 1360 300 1420 600 1380 C900 1340 1100 1420 1480 1370 L1480 2400 L-400 2400 Z" fill="#6f4458" stroke={L} strokeWidth={4} />
        {Array.from({ length: 9 }, (_, i) => (
          <path key={i} transform={`translate(${60 + i * 120} ${1238 + (i % 3) * 8})`} d="M-18 0 L0 -26 L18 0 Z" fill="#e9c99a" stroke={L} strokeWidth={2.4} opacity={0.75} />
        ))}
      </g>
    )}
  </g>
);

/** grãos de poeira subindo devagar (ou explodindo de um ponto, se `boom` > 0) */
export const Poeira: React.FC<{ a: number; n?: number; x0?: number; x1?: number; y0?: number; y1?: number; cor?: string; seed?: number }> = ({ a, n = 40, x0 = 0, x1 = 1080, y0 = 300, y1 = 1900, cor = "#fbe3c0", seed = 1 }) => (
  <g>
    {Array.from({ length: n }, (_, i) => {
      const vel = 18 + hs(i, seed) * 40;
      const y = y1 - ((hs(i, seed + 1) * (y1 - y0) + a * vel) % (y1 - y0));
      const x = x0 + hs(i, seed + 2) * (x1 - x0) + Math.sin(a * 0.8 + i) * 14;
      const r = 2 + hs(i, seed + 3) * 5;
      return <circle key={i} cx={f1(x)} cy={f1(y)} r={f1(r)} fill={cor} opacity={0.25 + 0.4 * hs(i, seed + 4)} />;
    })}
  </g>
);

/** nuvem de poeira que explode em t (centro na origem) */
export const Baforada: React.FC<{ a: number; t: number; larg?: number }> = ({ a, t, larg = 300 }) => {
  if (a < t || a > t + 0.9) return null;
  const u = (a - t) / 0.9;
  return (
    <g opacity={1 - u}>
      {Array.from({ length: 9 }, (_, i) => {
        const ang = Math.PI * (0.05 + 0.9 * (i / 8)), d = larg * (0.3 + 0.7 * Math.sqrt(u));
        return <circle key={i} cx={f1(-Math.cos(ang) * d)} cy={f1(-Math.sin(ang) * d * 0.35)} r={f1(26 + 40 * u)} fill="#f1dcb8" stroke={L} strokeWidth={3} />;
      })}
    </g>
  );
};

/** brilhinhos dourados (estrelas de 4 pontas) em volta de um ponto, de t a t + dur */
export const Brilhos4: React.FC<{ a: number; t: number; dur?: number; r?: number; cor?: string; n?: number }> = ({ a, t, dur = 0.7, r = 160, cor = "#ffe08a", n = 6 }) => {
  if (a < t || a > t + dur) return null;
  const u = (a - t) / dur;
  return (
    <g>
      {Array.from({ length: n }, (_, i) => {
        const ang = (i / n) * Math.PI * 2 + 0.4, d = r * (0.6 + 0.5 * u);
        return <path key={i} transform={`translate(${f1(Math.cos(ang) * d)} ${f1(Math.sin(ang) * d)}) scale(${f1(Math.sin(u * Math.PI))})`} d={estrela4(22)} fill={cor} stroke={L} strokeWidth={2.4} />;
      })}
    </g>
  );
};

export { Somb };
