// CENÁRIO · CASA DE MÁQUINAS (dentro DELE / dentro DELA) — ep. 02, cenas 3 (músculo = motor) e 6 (os motores dela acendem).
// Salão de caldeira feito de MÚSCULO (painéis de fibras com estrias) misturado com chapas metálicas rebitadas, canos com
// manômetros e vapor, FORNALHA central com boca redonda e grade, ESTEIRA que leva a comida até a boca, CONTADOR de kcal
// num rolinho mecânico, passarela com escada e REDE pendurada (o Muque folgado de óculos escuros deita nela).
//
// MUNDO: 1920x1080 padrão; desenhado em x −240…2160, y −160…1240.
// CAMADAS (trás → frente):
//   <MaquinasFundo a dono fogo contador esteira itens/>  parede, canos, contador, fornalha (fogo emissivo), esteira,
//                                                      comida na esteira (itens) e a BOCA (aro + grade) por cima dela
//   <Rede a carga/>                                    rede entre os ganchos (MAQ.rede) — antes ou depois do Muque deitado
//   …MUQUES (MAQ.muques / MAQ.muquesEla)…
//   <MaquinasFrente a dono fogo/>                     cano grosso e corrente perto da câmera, em contraluz com brilho do fogo
// Para pôr comida PRÓPRIA na esteira: MaquinasFundo itens={0} → seus itens em esteiraPonto(u) → <BocaFornalha dono/>.
// PROPS: dono "ele" (laranja quente, lotada de canos e vapor) | "ela" (rosado/lilás, mesma arquitetura, mais vazia)
//        fogo 0…1,5 (0 = só brasa; 1 = fogo vivo; 1,5 = labareda saindo da boca + faíscas em chuva)
//        contador = kcal mostrada no rolinho (número; fração rola o último dígito) · esteira = velocidade (0 parada, 1 normal)
//        itens = quantos pratinhos/comidas andam na esteira (padrão 4; 0 = nenhum)
import React from "react";
import { C, FONTE, Massa, Pt, Risco, c01, useUid } from "../base";
import { Vapor, h01, hE, mistura } from "../fx";
import { Parafuso, Tubo, curvaPor } from "./comum";
import { AREA, Halo, PisoTabuas, f1 } from "./ep02kit";

const { x0: X0, x1: X1, y0: Y0, y1: Y1 } = AREA;
export type Dono = "ele" | "ela";
type Ponto = { x: number; y: number; s: number; plano?: "fundo" | "meio" | "frente" };

export const MAQ = {
  area: AREA,
  chao: 930,
  /** fornalha: centro do corpo (raio 250) e da boca (raio 115) */
  fornalha: { x: 960, y: 610, r: 250, boca: [960, 650] as Pt, rBoca: 115 },
  /** esteira: começa na escotilha da parede (esq., alto) e termina no aro da boca */
  esteira: { de: [-200, 372] as Pt, ate: [838, 628] as Pt },
  /** passarela da direita (pés dos Muques em y=500) */
  passarela: { y: 500, x0: 1330, x1: X1 },
  /** rede: dois ganchos e o ponto onde deita o Muque (centro da barriga da rede) */
  rede: { ganchoE: [1430, 700] as Pt, ganchoD: [1850, 700] as Pt, deitado: [1640, 812] as Pt },
  /** contador de kcal (centro do mostrador) */
  contador: { x: 1600, y: 236 },
  /** porta por onde chega o Muque novo (cena 6) */
  porta: { x: 2040, y: 930 },
  /** 10 lugares de Muque (dele). plano "frente" = perto da câmera (maior) */
  muques: [
    { x: 230, y: 930, s: 0.9 }, { x: 470, y: 945, s: 1 }, { x: 715, y: 938, s: 0.9 }, { x: 1235, y: 945, s: 0.95 },
    { x: 1490, y: 500, s: 0.78 }, { x: 1720, y: 500, s: 0.78 }, { x: 1960, y: 500, s: 0.78 },
    { x: 110, y: 1095, s: 1.2, plano: "frente" }, { x: 1830, y: 1100, s: 1.2, plano: "frente" },
  ] as Ponto[],
  /** 5 lugares de Muque (dela): mais espaço vazio entre eles */
  muquesEla: [{ x: 470, y: 945, s: 1 }, { x: 1235, y: 945, s: 0.95 }, { x: 1720, y: 500, s: 0.78 }, { x: 230, y: 930, s: 0.9 }, { x: 1830, y: 1100, s: 1.2, plano: "frente" }] as Ponto[],
  escalaMuque: 0.9,
};

/** paleta por dono */
const PAL = (d: Dono) => d === "ele"
  ? { fundo: "#4a160e", carne: "#e0604a", carneS: "#a8382a", carneB: "#ff9a80", estria: "#b8402e", chapa: "#d98a4a", chapaS: "#a35a26", chapaB: "#ffc48a", cano: "#e0904a", canoS: "#a0582a", canoB: "#ffd2a0", luz: "#ffb347", vapor: "#ffe8d0", piso: "#5a2a1a", piso2: "#4e2416" }
  : { fundo: "#3e1838", carne: "#e889a8", carneS: "#b8587a", carneB: "#ffc4d6", estria: "#c46a8c", chapa: "#b9a6d0", chapaS: "#8670a6", chapaB: "#e8dcff", cano: "#d4a0c8", canoS: "#9a6a92", canoB: "#f6dcf0", luz: "#ff9ac0", vapor: "#f8e6ff", piso: "#4a2446", piso2: "#40203c" };

/** ponto na superfície da esteira: u 0 (escotilha) … 1 (boca). Devolve [x, y, ângulo em graus]. */
export const esteiraPonto = (u: number): [number, number, number] => {
  const [x0, y0] = MAQ.esteira.de, [x1, y1] = MAQ.esteira.ate;
  const ang = Math.atan2(y1 - y0, x1 - x0);
  return [x0 + (x1 - x0) * u + Math.sin(ang) * 14, y0 + (y1 - y0) * u - Math.cos(ang) * 14, (ang * 180) / Math.PI];
};

/* ================================================================== FUNDO */
export const MaquinasFundo: React.FC<{ a: number; dono?: Dono; fogo?: number; contador?: number; esteira?: number; itens?: number }> = ({
  a, dono = "ele", fogo = 1, contador = 0, esteira = 1, itens = 4,
}) => {
  const P = PAL(dono);
  const ele = dono === "ele";
  const fg = c01(fogo / 1.5);
  return (
    <g>
      <rect x={X0} y={Y0} width={X1 - X0} height={Y1 - Y0} fill={P.fundo} />
      <Parede a={a} dono={dono} />
      {/* piso de chapas + luz do fogo no chão */}
      <rect x={X0} y={MAQ.chao} width={X1 - X0} height={Y1 - MAQ.chao} fill={P.piso} />
      <PisoTabuas y0={MAQ.chao} vp={[960, 380]} cor={P.piso} cor2={P.piso2} linha="#1a0806" n={20} seed={2} />
      {Array.from({ length: 22 }, (_, i) => <circle key={i} cx={-200 + i * 110} cy={MAQ.chao + 10} r={4} fill={P.chapaS} stroke={C.linha} strokeWidth={1.5} />)}
      <path d={`M${X0} ${MAQ.chao} L${X1} ${MAQ.chao}`} stroke={C.linha} strokeWidth={5} />
      <ellipse cx={960} cy={980} rx={520 * (0.6 + fg * 0.5)} ry={90} fill={P.luz} opacity={0.12 + 0.22 * fg} />
      <Canos a={a} dono={dono} fogo={fogo} />
      <Contador a={a} v={contador} dono={dono} />
      <Passarela a={a} dono={dono} />
      <Ganchos dono={dono} />
      {ele && <Placa x={300} y={120} t="MOTOR LIGADO 24H" dono={dono} rot={-3} />}
      <Placa x={ele ? 1200 : 1180} y={ele ? 60 : 110} t={ele ? "NÃO DESLIGA NEM DORMINDO" : "ESPAÇO P/ MAIS MOTOR"} dono={dono} rot={2} />
      <Fornalha a={a} dono={dono} fogo={fogo} />
      <Esteira a={a} dono={dono} vel={esteira} />
      {itens > 0 && Array.from({ length: itens }, (_, i) => {
        const u = (((a * 0.09 * esteira + i / itens) % 1) + 1) % 1;
        const [x, y, g] = esteiraPonto(u * 1.04);
        return <g key={i} transform={`translate(${f1(x)} ${f1(y)}) rotate(${f1(g)})`}><ComidaEsteira tipo={i % 4} /></g>;
      })}
      <BocaFornalha dono={dono} fogo={fogo} a={a} />
      <Faiscas a={a} fogo={fogo} />
      <path d={`M${X0} -40 L${X1} -40`} stroke="#000" strokeWidth={1} opacity={0} />
    </g>
  );
};

/** parede: painéis de músculo (fibras com estrias) alternando com chapas rebitadas; teto com vigas */
const Parede: React.FC<{ a: number; dono: Dono }> = ({ a, dono }) => {
  const P = PAL(dono);
  const id = useUid("mp");
  const paineis = Array.from({ length: 10 }, (_, i) => ({ x: X0 + i * 240, w: 240, musc: i % 3 !== 1 }));
  const respira = 1 + 0.012 * Math.sin(a * 1.6);
  return (
    <g>
      {paineis.map((p, i) => p.musc ? (
        <g key={i}>
          <rect x={p.x} y={Y0} width={p.w} height={MAQ.chao - Y0} fill={P.carneS} />
          {Array.from({ length: 4 }, (_, k) => {
            // feixe de fibras: "linguiça" com gomos (barriga de músculo) e nós de tendão entre eles
            const fx = p.x + 12 + k * ((p.w - 24) / 4), fw = (p.w - 24) / 4 + 4;
            const cx = fx + fw / 2 - 2, larg = fw * respira * (0.97 + 0.05 * Math.sin(a * 1.6 + k + i));
            const seg = 230, off = ((k * 97 + i * 61) % seg);
            const n = 26, dir: Pt[] = [], esq: Pt[] = [];
            for (let j = 0; j <= n; j++) {
              const yy = Y0 - 30 + j * ((MAQ.chao + 60 - Y0) / n);
              const w = larg * (0.32 + 0.68 * Math.pow(Math.abs(Math.sin((Math.PI * (yy - off)) / seg)), 0.6));
              dir.push([cx + w / 2, yy]); esq.push([cx - w / 2, yy]);
            }
            const d = curvaPor([...dir, ...esq.reverse()], true, 0.9);
            let est = "";
            for (let yy = Y0 + 4 + (k % 2) * 8; yy < MAQ.chao; yy += 17) est += `M${f1(cx - larg * 0.5)} ${yy} Q${f1(cx)} ${yy + 5} ${f1(cx + larg * 0.5)} ${yy} `;
            const nos: number[] = [];
            for (let yy = off - seg; yy < MAQ.chao + seg; yy += seg) if (yy > Y0 - 20 && yy < MAQ.chao + 10) nos.push(yy);
            return (
              <g key={k}>
                <Massa d={d} cor={P.carne} sombra={P.carneS} luz={9} brilho={null} sw={3.5}>
                  <path d={est} stroke={P.estria} strokeWidth={3.4} fill="none" opacity={0.7} />
                  {nos.map((yy) => <ellipse key={yy} cx={cx - larg * 0.16} cy={yy + seg / 2 - 40} rx={larg * 0.09} ry={seg * 0.22} fill={P.carneB} opacity={0.55} />)}
                </Massa>
                {nos.map((yy) => <ellipse key={"n" + yy} cx={cx} cy={yy} rx={larg * 0.2} ry={9} fill={mistura(P.carneB, "#ffffff", 0.4)} stroke={C.linha} strokeWidth={2.5} />)}
              </g>
            );
          })}
        </g>
      ) : (
        <g key={i}>
          <Massa d={`M${p.x} ${Y0} L${p.x + p.w} ${Y0} L${p.x + p.w} ${MAQ.chao} L${p.x} ${MAQ.chao} Z`} cor={P.chapa} sombra={P.chapaS} luz={12} brilho={[p.x + 70, 200, 30, 260, 0]} corBrilho={P.chapaB} opBrilho={0.35}>
            {[180, 470, 760].map((yy) => <path key={yy} d={`M${p.x} ${yy} L${p.x + p.w} ${yy}`} stroke={P.chapaS} strokeWidth={6} />)}
          </Massa>
          {[180, 470, 760].map((yy) => <path key={"l" + yy} d={`M${p.x} ${yy + 3} L${p.x + p.w} ${yy + 3}`} stroke={C.linha} strokeWidth={2.5} />)}
          {Array.from({ length: 18 }, (_, k) => <Parafuso key={k} x={p.x + 16 + (k % 2) * (p.w - 32)} y={Y0 + 40 + Math.floor(k / 2) * 110} r={6} ang={k * 40} />)}
        </g>
      ))}
      {/* vigas do teto */}
      <defs>
        <pattern id={id} width={80} height={60} patternUnits="userSpaceOnUse">
          <rect width={80} height={60} fill={P.chapaS} />
          <path d="M0 0 L40 60 L80 0" stroke={C.linha} strokeWidth={3} fill="none" opacity={0.6} />
        </pattern>
      </defs>
      <rect x={X0} y={-90} width={X1 - X0} height={60} fill={`url(#${id})`} stroke={C.linha} strokeWidth={4} />
      <path d={`M${X0} -84 L${X1} -84 M${X0} -36 L${X1} -36`} stroke={P.chapa} strokeWidth={6} />
    </g>
  );
};

/** cano com contorno, cor e brilho por uma polilinha (cantos arredondados) */
const Cano: React.FC<{ pts: Pt[]; r?: number; dono: Dono; aneis?: number[] }> = ({ pts, r = 18, dono, aneis = [] }) => {
  const P = PAL(dono);
  const d = pts.map((p, i) => `${i ? "L" : "M"}${p[0]} ${p[1]}`).join(" ");
  return (
    <g fill="none" strokeLinejoin="round" strokeLinecap="round">
      <path d={d} stroke={C.linha} strokeWidth={r * 2 + 9} />
      <path d={d} stroke={P.canoS} strokeWidth={r * 2} />
      <path d={d} stroke={P.cano} strokeWidth={r * 1.3} transform={`translate(${-r * 0.2} ${-r * 0.2})`} />
      <path d={d} stroke={P.canoB} strokeWidth={r * 0.32} transform={`translate(${-r * 0.45} ${-r * 0.45})`} opacity={0.85} />
      {aneis.map((k, i) => {
        const seg = Math.min(pts.length - 2, Math.floor(k)), t = k - seg, a0 = pts[seg], a1 = pts[seg + 1];
        const x = a0[0] + (a1[0] - a0[0]) * t, y = a0[1] + (a1[1] - a0[1]) * t, hor = Math.abs(a1[0] - a0[0]) > Math.abs(a1[1] - a0[1]);
        return <rect key={i} x={hor ? x - 9 : x - r - 7} y={hor ? y - r - 7 : y - 9} width={hor ? 18 : r * 2 + 14} height={hor ? r * 2 + 14 : 18} rx={5} fill={P.canoS} stroke={C.linha} strokeWidth={4} />;
      })}
    </g>
  );
};

/** manômetro redondo com ponteiro que treme (mais forte com fogo alto) */
const Manometro: React.FC<{ x: number; y: number; r?: number; a: number; base: number; fogo: number; seed: number; dono: Dono }> = ({ x, y, r = 46, a, base, fogo, seed, dono }) => {
  const P = PAL(dono);
  const ang = -120 + 240 * c01(base * (0.5 + fogo * 0.5) + 0.06 * Math.sin(a * (6 + seed)) * fogo + 0.03 * Math.sin(a * 23 + seed));
  const verm = ang > 70;
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x={-8} y={r - 4} width={16} height={26} fill={P.canoS} stroke={C.linha} strokeWidth={3.5} />
      <circle r={r + 10} fill={P.cano} stroke={C.linha} strokeWidth={5} />
      <circle r={r} fill="#fffaf0" stroke={C.linha} strokeWidth={3.5} />
      <path d={`M${Math.cos((40 * Math.PI) / 180 - Math.PI / 2) * r * 0.8} ${Math.sin((40 * Math.PI) / 180 - Math.PI / 2) * r * 0.8} A${r * 0.8} ${r * 0.8} 0 0 1 ${Math.cos((120 * Math.PI) / 180 - Math.PI / 2) * r * 0.8} ${Math.sin((120 * Math.PI) / 180 - Math.PI / 2) * r * 0.8}`} stroke="#ff4a3a" strokeWidth={r * 0.16} fill="none" />
      {Array.from({ length: 9 }, (_, i) => <path key={i} d={`M0 ${-r * 0.92} L0 ${-r * 0.74}`} transform={`rotate(${-120 + i * 30})`} stroke={C.linha} strokeWidth={2.5} />)}
      <path d={`M0 ${r * 0.15} L0 ${-r * 0.78}`} transform={`rotate(${f1(ang)})`} stroke={verm ? "#e8221a" : C.linha} strokeWidth={4} strokeLinecap="round" />
      <circle r={6} fill={C.linha} />
      <ellipse cx={-r * 0.38} cy={-r * 0.45} rx={r * 0.22} ry={r * 0.1} transform={`rotate(-35 ${-r * 0.38} ${-r * 0.45})`} fill="#fff" opacity={0.8} />
    </g>
  );
};

/** canos, válvulas, manômetros, vapor e lâmpadas de gaiola */
const Canos: React.FC<{ a: number; dono: Dono; fogo: number }> = ({ a, dono, fogo }) => {
  const ele = dono === "ele";
  const P = PAL(dono);
  return (
    <g>
      <Cano dono={dono} pts={[[X0, 40], [560, 40], [560, 300]]} r={20} aneis={[0.4, 0.9, 1.5]} />
      <Cano dono={dono} pts={[[X1, 120], [1320, 120], [1320, 380], [1240, 380]]} r={18} aneis={[0.5, 1.4]} />
      {ele && <Cano dono={dono} pts={[[640, -100], [640, 200], [780, 200], [780, 330]]} r={14} aneis={[0.6, 1.5]} />}
      {ele && <Cano dono={dono} pts={[[X0, 640], [160, 640], [160, 930]]} r={16} aneis={[0.5, 1.6]} />}
      {ele && <Cano dono={dono} pts={[[1180, -100], [1180, 300]]} r={12} aneis={[0.5]} />}
      {ele && <Cano dono={dono} pts={[[2000, -100], [2000, 380], [X1, 380]]} r={14} aneis={[0.4, 1.4]} />}
      {/* chaminé da fornalha */}
      <Cano dono={dono} pts={[[960, 380], [960, -110]]} r={42} aneis={[0.15, 0.55]} />
      {/* volante de válvula */}
      <g transform={`translate(560 230) rotate(${a * 8})`}>
        <circle r={34} fill="none" stroke={C.linha} strokeWidth={13} />
        <circle r={34} fill="none" stroke="#e8221a" strokeWidth={6} />
        {[0, 60, 120].map((g) => <path key={g} d="M-32 0 L32 0" transform={`rotate(${g})`} stroke={C.linha} strokeWidth={6} />)}
        <circle r={8} fill={P.cano} stroke={C.linha} strokeWidth={3} />
      </g>
      <Manometro x={1320} y={300} a={a} base={0.55} fogo={fogo} seed={1} dono={dono} />
      <Manometro x={560} y={110} r={38} a={a} base={0.4} fogo={fogo} seed={2} dono={dono} />
      {ele && <Manometro x={780} y={260} r={34} a={a} base={0.7} fogo={fogo} seed={3} dono={dono} />}
      {ele && <Manometro x={160} y={720} r={36} a={a} base={0.6} fogo={fogo} seed={4} dono={dono} />}
      {/* vapor escapando das juntas */}
      <Vapor a={a} x={1240} y={380} cor={P.vapor} n={ele ? 9 : 5} alt={260} larg={60} tam={0.8} int={0.8} seed={11} vento={-0.2} />
      {ele && <Vapor a={a} x={560} y={300} cor={P.vapor} n={8} alt={220} larg={50} tam={0.7} int={0.7} seed={14} />}
      {ele && <Vapor a={a} x={2000} y={380} cor={P.vapor} n={7} alt={240} larg={50} tam={0.7} int={0.7} seed={17} />}
      {/* lâmpadas de gaiola (emissivas) */}
      {(ele ? [250, 1450, 1820] : [250, 1640]).map((lx, i) => {
        const bal = 3 * Math.sin(a * 1.3 + i);
        return (
          <g key={lx} transform={`rotate(${bal} ${lx} -40)`}>
            <path d={`M${lx} -40 L${lx} 40`} stroke={C.linha} strokeWidth={5} />
            <Halo x={lx} y={70} r={90} cor={P.luz} op={0.45} />
            <circle cx={lx} cy={70} r={22} fill="#fff4c8" stroke={C.linha} strokeWidth={3.5} />
            <path d={`M${lx - 26} 52 L${lx + 26} 52 M${lx - 26} 52 L${lx - 24} 92 L${lx + 24} 92 L${lx + 26} 52 M${lx} 52 L${lx} 94 M${lx - 26} 72 L${lx + 26} 72`} stroke={C.linha} strokeWidth={4} fill="none" strokeLinejoin="round" />
            <rect x={lx - 12} y={38} width={24} height={16} rx={3} fill={P.canoS} stroke={C.linha} strokeWidth={3} />
          </g>
        );
      })}
    </g>
  );
};

/** placa de aviso rebitada */
const Placa: React.FC<{ x: number; y: number; t: string; dono: Dono; rot?: number }> = ({ x, y, t, dono, rot = 0 }) => {
  const w = t.length * 17 + 50;
  return (
    <g transform={`rotate(${rot} ${x} ${y})`}>
      <Massa d={`M${x - w / 2} ${y - 30} L${x + w / 2} ${y - 30} L${x + w / 2} ${y + 30} L${x - w / 2} ${y + 30} Z`} cor={dono === "ele" ? C.amarelo : "#ffd0e4"} sombra={dono === "ele" ? C.amareloS : "#e09ab8"} luz={6} brilho={null} />
      <text x={x} y={y + 9} textAnchor="middle" fontFamily={FONTE.legenda} fontWeight={800} fontSize={24} fill={C.linha}>{t}</text>
      {[-1, 1].map((l) => <Parafuso key={l} x={x + l * (w / 2 - 14)} y={y} r={5} />)}
    </g>
  );
};

/** contador de kcal: caixa de latão com 5 tambores que rolam (odômetro), engrenagem girando e rótulo */
const Contador: React.FC<{ a: number; v: number; dono: Dono }> = ({ a, v, dono }) => {
  const P = PAL(dono);
  const id = useUid("ct");
  const { x, y } = MAQ.contador;
  const n = 5, dw = 56, H = 76, w = n * dw + 20;
  const val = Math.max(0, v);
  return (
    <g>
      <path d={`M${x - 120} ${y - 100} L${x - 120} ${Y0} M${x + 120} ${y - 100} L${x + 120} ${Y0}`} stroke={C.linha} strokeWidth={7} />
      <Massa d={`M${x - w / 2 - 50} ${y - 100} L${x + w / 2 + 50} ${y - 100} L${x + w / 2 + 50} ${y + 90} L${x - w / 2 - 50} ${y + 90} Z`} cor={P.chapa} sombra={P.chapaS} luz={10} brilho={[x - 100, y - 80, 80, 8, 0]} corBrilho={P.chapaB} opBrilho={0.6} />
      {[[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([lx, ly], i) => <Parafuso key={i} x={x + lx * (w / 2 + 34)} y={y + ly * 76} r={7} />)}
      <text x={x} y={y - 58} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={38} fill={C.branco} stroke={C.linha} strokeWidth={7} paintOrder="stroke" letterSpacing={3}>KCAL QUEIMADAS</text>
      <rect x={x - w / 2} y={y - H / 2 - 4} width={w} height={H + 8} rx={10} fill="#2a1a14" stroke={C.linha} strokeWidth={5} />
      <clipPath id={id}><rect x={x - w / 2 + 10} y={y - H / 2} width={w - 20} height={H} /></clipPath>
      <g clipPath={`url(#${id})`}>
        {Array.from({ length: n }, (_, i) => {
          const k = n - 1 - i, unid = Math.pow(10, k);
          const base = Math.floor(val / unid) % 10, resto = val % unid;
          const rola = k === 0 ? val % 1 : c01((resto - (unid - 1)) / 1);
          const pos = base + rola, d0 = Math.floor(pos) % 10, fr = pos - Math.floor(pos);
          const cx = x - w / 2 + 10 + i * dw + dw / 2;
          return (
            <g key={i}>
              <rect x={cx - dw / 2 + 3} y={y - H / 2} width={dw - 6} height={H} fill={k === 0 ? "#fff0e0" : "#fffaf0"} />
              <g transform={`translate(0 ${f1(-fr * H)})`}>
                {[0, 1].map((j) => <text key={j} x={cx} y={y + 24 + j * H} textAnchor="middle" fontFamily={FONTE.legenda} fontWeight={800} fontSize={60} fill={k === 0 ? "#d02a1a" : C.linha}>{(d0 + j) % 10}</text>)}
              </g>
              <rect x={cx - dw / 2 + 3} y={y - H / 2} width={dw - 6} height={16} fill="#000" opacity={0.25} />
              <rect x={cx - dw / 2 + 3} y={y + H / 2 - 16} width={dw - 6} height={16} fill="#000" opacity={0.25} />
              <path d={`M${cx + dw / 2 - 1} ${y - H / 2} L${cx + dw / 2 - 1} ${y + H / 2}`} stroke={C.linha} strokeWidth={4} />
            </g>
          );
        })}
      </g>
      <path d={`M${x - w / 2 + 10} ${y} L${x - w / 2 - 6} ${y - 8} L${x - w / 2 - 6} ${y + 8} Z M${x + w / 2 - 10} ${y} L${x + w / 2 + 6} ${y - 8} L${x + w / 2 + 6} ${y + 8} Z`} fill="#e8221a" stroke={C.linha} strokeWidth={2.5} />
      {/* engrenagem que gira com o valor */}
      <g transform={`translate(${x + w / 2 + 30} ${y + 92}) rotate(${f1(val * 3.6 + a * 10)})`}>
        <polygon points={Array.from({ length: 20 }, (_, i) => { const g = (i / 20) * Math.PI * 2, r = i % 2 ? 26 : 34; return `${f1(Math.cos(g) * r)},${f1(Math.sin(g) * r)}`; }).join(" ")} fill={P.cano} stroke={C.linha} strokeWidth={4} strokeLinejoin="round" />
        <circle r={9} fill={P.canoS} stroke={C.linha} strokeWidth={3} />
      </g>
    </g>
  );
};

/** passarela da direita com guarda-corpo e escada */
const Passarela: React.FC<{ a: number; dono: Dono }> = ({ dono }) => {
  const P = PAL(dono);
  const { y, x0 } = MAQ.passarela;
  return (
    <g>
      {[x0 + 40, x0 + 360, x0 + 680].map((px) => <Tubo key={px} de={[px, y + 20]} ate={[px, MAQ.chao]} r={10} cor={P.cano} sombra={P.canoS} brilho={P.canoB} />)}
      <Massa d={`M${x0} ${y} L${X1} ${y} L${X1} ${y + 30} L${x0} ${y + 30} Z`} cor={P.chapa} sombra={P.chapaS} luz={6} brilho={null}>
        {Array.from({ length: 30 }, (_, i) => <path key={i} d={`M${x0 + i * 30} ${y} l14 30`} stroke={P.chapaS} strokeWidth={4} />)}
      </Massa>
      {/* guarda-corpo (fica atrás dos Muques da passarela) */}
      <Tubo de={[x0, y - 110]} ate={[X1, y - 110]} r={7} cor={P.cano} sombra={P.canoS} brilho={P.canoB} />
      <Tubo de={[x0, y - 55]} ate={[X1, y - 55]} r={5} cor={P.cano} sombra={P.canoS} brilho={P.canoB} />
      {[x0, x0 + 200, x0 + 400, x0 + 600, x0 + 800].map((px) => <Tubo key={px} de={[px, y - 110]} ate={[px, y]} r={6} cor={P.cano} sombra={P.canoS} brilho={P.canoB} />)}
      {/* escada */}
      {[x0 - 70, x0 - 10].map((px) => <Tubo key={px} de={[px, y - 30]} ate={[px, MAQ.chao]} r={7} cor={P.cano} sombra={P.canoS} brilho={P.canoB} />)}
      {Array.from({ length: 8 }, (_, i) => <Tubo key={i} de={[x0 - 70, y + 20 + i * 52]} ate={[x0 - 10, y + 20 + i * 52]} r={4} cor={P.cano} sombra={P.canoS} brilho={P.canoB} />)}
    </g>
  );
};

/** ganchos da rede presos em colunas */
const Ganchos: React.FC<{ dono: Dono }> = ({ dono }) => {
  const P = PAL(dono);
  return (
    <g>
      {[MAQ.rede.ganchoE, MAQ.rede.ganchoD].map(([gx, gy], i) => (
        <g key={i}>
          <path d={`M${gx} ${gy - 8} L${gx} ${gy - 40}`} stroke={C.linha} strokeWidth={9} strokeLinecap="round" />
          <path d={`M${gx} ${gy - 8} L${gx} ${gy - 40}`} stroke={P.cano} strokeWidth={4} strokeLinecap="round" />
          <path d={`M${gx} ${gy - 10} C${gx} ${gy + 14} ${gx + (i ? -22 : 22)} ${gy + 14} ${gx + (i ? -22 : 22)} ${gy - 2}`} stroke={C.linha} strokeWidth={9} fill="none" strokeLinecap="round" />
          <path d={`M${gx} ${gy - 10} C${gx} ${gy + 14} ${gx + (i ? -22 : 22)} ${gy + 14} ${gx + (i ? -22 : 22)} ${gy - 2}`} stroke={P.canoB} strokeWidth={3.5} fill="none" strokeLinecap="round" />
          <Parafuso x={gx} y={gy - 48} r={8} />
        </g>
      ))}
    </g>
  );
};

/** REDE listrada entre os ganchos. `carga` 0…1 = quanto afunda (peso do Muque), balança com `a` */
export const Rede: React.FC<{ a: number; carga?: number; balanco?: number }> = ({ a, carga = 1, balanco = 1 }) => {
  const [e, d] = [MAQ.rede.ganchoE, MAQ.rede.ganchoD];
  const sw = balanco * 10 * Math.sin(a * 1.4);
  const fundo = 90 + carga * 70;
  const L = d[0] - e[0];
  const bx0 = e[0] + 50 + sw * 0.3, bx1 = d[0] - 50 + sw * 0.3;
  const borda = (dy: number): Pt[] => Array.from({ length: 9 }, (_, i) => {
    const t = i / 8, x = bx0 + (bx1 - bx0) * t;
    return [x + sw * Math.sin(Math.PI * t), e[1] + 40 + dy + fundo * Math.sin(Math.PI * t)];
  });
  const cima = borda(-30), baixo = borda(20);
  const d0 = curvaPor([...cima, ...baixo.reverse()], true, 0.9);
  return (
    <g>
      {/* cordinhas */}
      {[0, 1, 2, 3].map((k) => <Risco key={k} d={`M${e[0] + 10} ${e[1]} L${bx0} ${cima[0][1] + k * 16}`} sw={2.5} />)}
      {[0, 1, 2, 3].map((k) => <Risco key={"d" + k} d={`M${d[0] - 10} ${d[1]} L${bx1} ${cima[8][1] + k * 16}`} sw={2.5} />)}
      <Massa d={d0} cor="#fff2d8" sombra="#e0c49a" luz={8} brilho={null}>
        {[0, 1, 2, 3, 4, 5, 6].map((k) => <path key={k} d={`M${e[0] + 60 + k * (L - 120) / 6} ${e[1]} L${e[0] + 60 + k * (L - 120) / 6 + sw * 0.5} ${e[1] + 300}`} stroke={k % 2 ? "#ff7a5c" : "#2a7f86"} strokeWidth={22} />)}
      </Massa>
      {[0, 1, 2, 3, 4, 5].map((k) => { const p = baixo[8 - Math.round(k * 1.4)] ?? baixo[0]; return <path key={k} d={`M${p[0]} ${p[1]} l${-3 + sw * 0.1} 22`} stroke="#fff2d8" strokeWidth={5} strokeLinecap="round" />; })}
    </g>
  );
};

/** corpo da fornalha (caldeira redonda rebitada) + interior da boca com fogo emissivo */
const Fornalha: React.FC<{ a: number; dono: Dono; fogo: number }> = ({ a, dono, fogo }) => {
  const P = PAL(dono);
  const { x, y, r } = MAQ.fornalha, [bx, by] = MAQ.fornalha.boca, rb = MAQ.fornalha.rBoca;
  const id = useUid("fb");
  const fg = c01(fogo / 1.5), pul = 1 + 0.04 * Math.sin(a * 9) * fg;
  return (
    <g>
      <Halo x={bx} y={by} r={(160 + 260 * fg) * pul} cor={P.luz} op={0.25 + 0.4 * fg} />
      {/* base */}
      <Massa d={`M${x - 210} ${MAQ.chao} L${x + 210} ${MAQ.chao} L${x + 170} ${y + r - 40} L${x - 170} ${y + r - 40} Z`} cor="#3a3036" sombra="#241c22" luz={8} brilho={null} />
      {/* corpo */}
      <Massa d={`M${x - r} ${y} A${r} ${r * 0.98} 0 1 1 ${x + r} ${y} A${r} ${r * 0.98} 0 1 1 ${x - r} ${y} Z`} cor="#4a3c44" sombra="#2c2228" luz={24} brilho={[x - 110, y - 140, 60, 26, -35]} corBrilho="#8a7a88" opBrilho={0.6}>
        <circle cx={bx} cy={by} r={rb + 70} fill={P.luz} opacity={0.12 + 0.25 * fg} />
        {[-0.62, 0.62].map((k) => <path key={k} d={`M${x + k * r} ${y - r} L${x + k * r} ${y + r}`} stroke="#2c2228" strokeWidth={10} />)}
        <path d={`M${x - r} ${y - 150} Q${x} ${y - 190} ${x + r} ${y - 150}`} stroke="#2c2228" strokeWidth={10} fill="none" />
      </Massa>
      {Array.from({ length: 16 }, (_, i) => { const g = (i / 16) * Math.PI * 2; return <Parafuso key={i} x={x + Math.cos(g) * (r - 18)} y={y + Math.sin(g) * (r - 18) * 0.98} r={7} ang={i * 30} />; })}
      {/* placa do dono */}
      <g transform={`translate(${x} ${MAQ.chao - 32})`}>
        <rect x={-74} y={-22} width={148} height={44} rx={8} fill={dono === "ele" ? C.amarelo : "#ffd0e4"} stroke={C.linha} strokeWidth={4} />
        <text y={11} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={34} fill={C.linha} letterSpacing={2}>{dono === "ele" ? "DELE" : "DELA"}</text>
      </g>
      {/* interior da boca + fogo */}
      <clipPath id={id}><circle cx={bx} cy={by} r={rb} /></clipPath>
      <g clipPath={`url(#${id})`}>
        <circle cx={bx} cy={by} r={rb} fill="#1e0804" />
        <circle cx={bx} cy={by + 30} r={rb * 0.9} fill={mistura("#5a1a08", "#ff7a1a", fg)} opacity={0.8} />
        <Chamas a={a} fogo={fogo} x={bx} y={by + rb - 14} larg={rb * 1.7} alt={rb * 1.6} />
        {/* brasas */}
        {Array.from({ length: 9 }, (_, i) => {
          const ex = bx - rb * 0.75 + i * (rb * 1.5 / 8), ey = by + rb - 12 - (i % 3) * 8;
          const k = 0.6 + 0.4 * Math.sin(a * (3 + i) + i);
          return <ellipse key={i} cx={ex} cy={ey} rx={18} ry={10} fill={mistura("#8a2a0a", "#ffcf5a", k * (0.4 + 0.6 * Math.max(0.25, fg)))} stroke={C.linha} strokeWidth={2.5} />;
        })}
      </g>
    </g>
  );
};

/** chamas emissivas: línguas que ondulam; `fogo` 0…1,5 controla altura e quantidade */
const Chamas: React.FC<{ a: number; fogo: number; x: number; y: number; larg: number; alt: number; fora?: boolean }> = ({ a, fogo, x, y, larg, alt }) => {
  if (fogo <= 0.02) return null;
  const n = 6;
  const lingua = (i: number, k: number) => {
    const fx = x - larg / 2 + (i + 0.5) * (larg / n);
    const h = alt * fogo * (0.55 + 0.45 * Math.abs(Math.sin(a * (5 + h01(i, 3) * 4) + i * 1.7))) * (i === 2 || i === 3 ? 1.15 : 0.85) * k;
    const w = (larg / n) * 0.95 * (k + 0.15);
    const tip = Math.sin(a * 7 + i * 2) * w * 0.6;
    return `M${f1(fx - w)} ${y} C${f1(fx - w)} ${f1(y - h * 0.45)} ${f1(fx - w * 0.2 + tip * 0.5)} ${f1(y - h * 0.7)} ${f1(fx + tip)} ${f1(y - h)} C${f1(fx + w * 0.3 + tip * 0.5)} ${f1(y - h * 0.62)} ${f1(fx + w)} ${f1(y - h * 0.4)} ${f1(fx + w)} ${y} Z`;
  };
  const camada = (k: number, cor: string, sw: number) => Array.from({ length: n }, (_, i) => <path key={i} d={lingua(i, k)} fill={cor} stroke={sw ? C.linha : "none"} strokeWidth={sw} strokeLinejoin="round" />);
  return (
    <g>
      <g filter="url(#glowP)" opacity={0.9}>{camada(1.1, "#ff8a1a", 0)}</g>
      {camada(1, "#ff6a1a", 3)}
      {camada(0.68, "#ffb02a", 0)}
      {camada(0.38, "#fff3b0", 0)}
    </g>
  );
};

/** aro + grade da boca (vai POR CIMA da comida que entra) + labareda que escapa por cima quando fogo > 1 */
export const BocaFornalha: React.FC<{ a: number; dono?: Dono; fogo?: number }> = ({ a, dono = "ele", fogo = 1 }) => {
  const P = PAL(dono);
  const [bx, by] = MAQ.fornalha.boca, rb = MAQ.fornalha.rBoca;
  const fora = c01((fogo - 0.95) / 0.55);
  return (
    <g>
      {fora > 0 && <Chamas a={a + 0.37} fogo={fora * 1.2} x={bx} y={by - rb + 34} larg={rb * 1.4} alt={rb * 1.3} />}
      {[-2, -1, 0, 1, 2].map((k) => {
        const gx = bx + k * 40, hh = Math.sqrt(Math.max(0, rb * rb - (k * 40) * (k * 40)));
        return <g key={k}>
          <path d={`M${gx} ${by - hh} L${gx} ${by + hh}`} stroke={C.linha} strokeWidth={15} />
          <path d={`M${gx} ${by - hh} L${gx} ${by + hh}`} stroke="#5a4a52" strokeWidth={8} />
          <path d={`M${gx - 2} ${by - hh} L${gx - 2} ${by + hh}`} stroke={mistura("#8a7a88", "#ffb347", c01(fogo / 1.5))} strokeWidth={2.5} />
        </g>;
      })}
      <circle cx={bx} cy={by} r={rb + 14} fill="none" stroke={C.linha} strokeWidth={36} />
      <circle cx={bx} cy={by} r={rb + 14} fill="none" stroke={P.chapa} strokeWidth={26} />
      <circle cx={bx} cy={by} r={rb + 14} fill="none" stroke={P.chapaB} strokeWidth={5} strokeDasharray="30 60" transform={`rotate(-150 ${bx} ${by})`} />
      {Array.from({ length: 10 }, (_, i) => { const g = (i / 10) * Math.PI * 2; return <Parafuso key={i} x={bx + Math.cos(g) * (rb + 14)} y={by + Math.sin(g) * (rb + 14)} r={5} ang={i * 50} />; })}
      {/* rim de luz do fogo no aro de baixo */}
      <path d={`M${bx - rb} ${by + 30} A${rb + 2} ${rb + 2} 0 0 0 ${bx + rb} ${by + 30}`} stroke={P.luz} strokeWidth={6} fill="none" opacity={0.6 * c01(fogo)} />
    </g>
  );
};

/** faíscas emissivas subindo da boca e da chaminé (quantidade e brilho seguem o fogo) */
const Faiscas: React.FC<{ a: number; fogo: number }> = ({ a, fogo }) => {
  if (fogo < 0.25) return null;
  const n = Math.round(6 + 14 * c01(fogo / 1.5));
  const [bx, by] = MAQ.fornalha.boca;
  const pts = Array.from({ length: n }, (_, i) => {
    const vida = hE(i, 8, 0.9, 1.6), off = h01(i, 9) * vida;
    const c = Math.floor((a + off) / vida), p = (a + off) / vida - c;
    const x = bx + hE(i * 7 + c, 10, -90, 90) + Math.sin(p * 6 + i) * 20, y = by - 80 - p * hE(i + c, 11, 220, 420) * (0.6 + fogo * 0.4);
    return { x, y, r: hE(i, 12, 3, 6) * (1 - p * 0.6), op: Math.sin(Math.PI * p), i };
  });
  return (
    <g>
      <g filter="url(#glowP)">{pts.map((p) => <circle key={p.i} cx={f1(p.x)} cy={f1(p.y)} r={p.r * 2.4} fill="#ffb347" opacity={p.op} />)}</g>
      {pts.map((p) => <circle key={p.i} cx={f1(p.x)} cy={f1(p.y)} r={p.r} fill="#fff3b0" opacity={p.op} />)}
    </g>
  );
};

/** esteira inclinada com roletes girando, faixa com listras andando, escotilha na parede e pernas */
const Esteira: React.FC<{ a: number; dono: Dono; vel: number }> = ({ a, dono, vel }) => {
  const P = PAL(dono);
  const [x0, y0] = MAQ.esteira.de, [x1, y1] = MAQ.esteira.ate;
  const ang = Math.atan2(y1 - y0, x1 - x0), L = Math.hypot(x1 - x0, y1 - y0), g = (ang * 180) / Math.PI;
  const mov = (a * 60 * vel) % 40;
  return (
    <g>
      {/* escotilha "COMIDA" */}
      <g transform={`translate(${x0 + 30} ${y0 - 40})`}>
        <Massa d="M-120 -110 L60 -110 L60 70 L-120 70 Z" cor={P.chapaS} sombra="#2a1410" luz={8} brilho={null} />
        <rect x={-100} y={-90} width={140} height={140} rx={20} fill="#1a0a08" stroke={C.linha} strokeWidth={4} />
        <path d="M-100 -60 L40 -60" stroke={P.chapa} strokeWidth={10} />
        <text x={-30} y={-122} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={32} fill={C.amarelo} stroke={C.linha} strokeWidth={6} paintOrder="stroke">COMIDA ↓</text>
      </g>
      {/* pernas */}
      {[0.28, 0.55, 0.82].map((u) => { const px = x0 + (x1 - x0) * u, py = y0 + (y1 - y0) * u; return <Tubo key={u} de={[px, py + 30]} ate={[px, MAQ.chao]} r={9} cor={P.cano} sombra={P.canoS} brilho={P.canoB} />; })}
      <g transform={`translate(${x0} ${y0}) rotate(${f1(g)})`}>
        {/* chassi */}
        <Massa d={`M-10 -6 L${L + 10} -6 L${L + 10} 46 L-10 46 Z`} cor="#3a3036" sombra="#241c22" luz={6} brilho={null} />
        {/* roletes */}
        {Array.from({ length: Math.floor(L / 70) + 1 }, (_, i) => (
          <g key={i} transform={`translate(${i * 70 + 10} 20) rotate(${f1(a * 220 * vel + i * 40)})`}>
            <circle r={15} fill="#8a7a88" stroke={C.linha} strokeWidth={3.5} />
            <path d="M-12 0 L12 0" stroke={C.linha} strokeWidth={3} />
          </g>
        ))}
        {/* lona */}
        <rect x={-14} y={-14} width={L + 28} height={14} rx={7} fill="#2c2228" stroke={C.linha} strokeWidth={4} />
        {Array.from({ length: Math.floor(L / 40) + 2 }, (_, i) => <path key={i} d={`M${f1(i * 40 + mov - 20)} -12 l8 0`} stroke="#6a5a66" strokeWidth={5} strokeLinecap="round" />)}
        <path d={`M-10 -16 L${L + 10} -16`} stroke={P.chapa} strokeWidth={3} opacity={0.7} />
      </g>
    </g>
  );
};

/** comida estilizada para a esteira (pés na origem, ~90 de largura): 0 pratinho de arroz e feijão, 1 coxinha de frango,
 *  2 pão francês, 3 pratinho de macarrão */
export const ComidaEsteira: React.FC<{ tipo?: number; s?: number }> = ({ tipo = 0, s = 1 }) => (
  <g transform={`scale(${s})`}>
    {(tipo === 0 || tipo === 3) && (
      <g>
        <ellipse cx={0} cy={-6} rx={50} ry={12} fill="#fffaf3" stroke={C.linha} strokeWidth={3.5} />
        {tipo === 0 ? (
          <g>
            <path d="M-34 -10 C-34 -42 0 -48 4 -12 Z" fill="#fffaf3" stroke={C.linha} strokeWidth={3} />
            {[-26, -18, -10].map((k) => <circle key={k} cx={k} cy={-26} r={2} fill="#e8dcc8" />)}
            <path d="M2 -12 C4 -34 36 -36 36 -12 Z" fill="#6a2a14" stroke={C.linha} strokeWidth={3} />
            {[10, 20, 28].map((k) => <circle key={k} cx={k} cy={-22} r={3} fill="#3a1408" />)}
          </g>
        ) : (
          <g>
            <path d="M-30 -10 C-30 -44 30 -44 30 -10 Z" fill="#ffd45a" stroke={C.linha} strokeWidth={3} />
            <path d="M-20 -20 q10 -10 20 0 q10 10 20 0 M-22 -30 q12 -8 24 0 q8 6 16 0" stroke="#e0a020" strokeWidth={3} fill="none" />
            <circle cx={-8} cy={-38} r={7} fill="#e8433a" stroke={C.linha} strokeWidth={2.5} />
          </g>
        )}
      </g>
    )}
    {tipo === 1 && (
      <g transform="rotate(-10)">
        <Massa d="M-34 -4 C-46 -34 -10 -58 16 -40 C30 -30 26 -10 10 -4 Z" cor="#e0903a" sombra="#b0601a" luz={5} brilho={[-14, -36, 9, 5]} sw={3.5} />
        <path d="M14 -16 L36 -4" stroke={C.linha} strokeWidth={13} strokeLinecap="round" />
        <path d="M14 -16 L36 -4" stroke="#fffaf3" strokeWidth={7} strokeLinecap="round" />
        <circle cx={38} cy={-8} r={6} fill="#fffaf3" stroke={C.linha} strokeWidth={3} /><circle cx={36} cy={1} r={6} fill="#fffaf3" stroke={C.linha} strokeWidth={3} />
      </g>
    )}
    {tipo === 2 && (
      <g>
        <Massa d="M-44 -6 C-50 -36 46 -40 44 -8 C40 2 -40 4 -44 -6 Z" cor="#e8a85a" sombra="#b8783a" luz={5} brilho={[-16, -26, 14, 4, -8]} corBrilho="#ffe0a8" opBrilho={0.8} sw={3.5} />
        {[-18, 2, 22].map((k) => <path key={k} d={`M${k - 8} -16 q8 -12 16 -4`} stroke="#b8783a" strokeWidth={4} fill="none" strokeLinecap="round" />)}
      </g>
    )}
  </g>
);

/* ================================================================== FRENTE */
/** cano grosso no canto inferior esquerdo + corrente com gancho no canto superior direito, em contraluz;
 *  o lado virado pro fogo ganha uma borda de luz (força = fogo). */
export const MaquinasFrente: React.FC<{ a: number; dono?: Dono; fogo?: number }> = ({ a, dono = "ele", fogo = 1 }) => {
  const P = PAL(dono);
  const esc = mistura(P.canoS, "#120606", 0.55), rim = P.luz, k = c01(fogo / 1.2);
  const tubo = `M${X0} 1010 L80 1010 Q160 1010 160 1090 L160 ${Y1}`;
  const bal = 4 * Math.sin(a * 0.9);
  return (
    <g>
      <path d={tubo} stroke={C.linha} strokeWidth={120} fill="none" />
      <path d={tubo} stroke={esc} strokeWidth={106} fill="none" />
      <path d={`M${X0} 966 L80 966 Q204 966 204 1090 L204 ${Y1}`} stroke={rim} strokeWidth={8} fill="none" opacity={0.55 * k} />
      <rect x={20} y={938} width={34} height={144} rx={8} fill={esc} stroke={C.linha} strokeWidth={5} />
      <rect x={96} y={1100} width={128} height={34} rx={8} fill={esc} stroke={C.linha} strokeWidth={5} />
      {/* corrente */}
      <g transform={`rotate(${bal} 1880 ${Y0})`}>
        {Array.from({ length: 12 }, (_, i) => <ellipse key={i} cx={1880} cy={Y0 + 20 + i * 30} rx={i % 2 ? 6 : 12} ry={18} fill="none" stroke={C.linha} strokeWidth={10} />)}
        {Array.from({ length: 12 }, (_, i) => <ellipse key={"c" + i} cx={1880} cy={Y0 + 20 + i * 30} rx={i % 2 ? 6 : 12} ry={18} fill="none" stroke={esc} strokeWidth={4} />)}
        <path d={`M1880 ${Y0 + 380} C1880 ${Y0 + 440} 1830 ${Y0 + 440} 1832 ${Y0 + 400}`} stroke={C.linha} strokeWidth={18} fill="none" strokeLinecap="round" />
        <path d={`M1880 ${Y0 + 380} C1880 ${Y0 + 440} 1830 ${Y0 + 440} 1832 ${Y0 + 400}`} stroke={esc} strokeWidth={9} fill="none" strokeLinecap="round" />
        <path d={`M1874 ${Y0 + 384} C1874 ${Y0 + 430} 1840 ${Y0 + 432} 1838 ${Y0 + 404}`} stroke={rim} strokeWidth={3} fill="none" opacity={0.6 * k} />
      </g>
    </g>
  );
};
