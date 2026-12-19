// Ep. 18 — PARTE 4 (item 3 "SABER DE COR"): peças próprias. Estilo Mascote v2 (linha #3b2416, cor chapada, url(#t2) em quem chama).
//   Estantes / FundoBiblioteca (sala de pergaminhos até o teto, âmbar e poeira) · Poeira4 · FachoLuz
//   FariseuCostas (o fariseu DE COSTAS: tallit listrado, nó do filactério na nuca, rolo nas mãos) · RoloH (rolo de leitura) · TiraRolo
//   BibliaGrande4 (abre/fecha, folha virando) · Oculos4 (óculos de leitura da Sombra) + rostoSombra (encaixe no rosto da Sombra)
//   BracoFumaca (braço/garra de fumaça que rasteja) · Deserto4 (deserto quente contido + templo com pináculo ao longe)
//   FitaVerso (fita de papel com versículo) · Balao4 (balão que se escreve palavra por palavra) · Diferente4 (≠ carimbado)
// Brilhos = Glow (gradiente radial) FORA do url(#t2) (blur pequeno dentro do t2 vira caixa dura).
import React from "react";
import { COR, FONTE } from "../../estilo/tintaPapel";
import { Fio, Somb } from "../../estilo/v2/base";
import { Morro2, Pedra2 } from "../../estilo/v2/cenario2";
import { PELE } from "../../estilo/v2/pessoa2";
import { FARISEU, AZUL_FRANJA } from "../../curtos/08-oracao-rapida/elenco_templo";
import { Glow } from "../../curtos/06-anjo-na-casa/elenco_casa_anjo";

type Pt = [number, number];
const L = "#3b2416";
const LONGE = "#8a6c58";
const f1 = (n: number) => n.toFixed(1);
const c01 = (v: number) => Math.min(1, Math.max(0, v));
const mix = (x: number, y: number, t: number) => x + (y - x) * t;
/** hash determinístico 0..1 */
export const hs4 = (i: number, k = 0) => { const v = Math.sin(i * 127.1 + k * 311.7 + 0.5) * 43758.5453; return v - Math.floor(v); };

// ================================================================== BIBLIOTECA (âmbar, poeira)
export const BIB = {
  parede: "#cdb791", paredeS: "#b9a27c", mad: "#93704c", madE: "#6f5337", madC: "#ad8a63",
  rolo: "#eadbb8", roloS: "#cfbb92", roloP: "#a7865c", piso: "#bca37b", pisoS: "#a88f69", luz: "#fff1cf",
  codice: ["#8d5a3c", "#6f6a4a", "#7b5a62", "#9a7a4e"],
} as const;

/** estante de madeira cheia de pergaminhos (pontas redondas) e alguns códices; de (x0,y0) até (x1,y1). */
export const Estantes: React.FC<{ x0: number; x1: number; y0: number; y1: number; fileiras?: number; col?: number; seed?: number; longe?: boolean }> = ({
  x0, x1, y0, y1, fileiras = 7, col = 300, seed = 1, longe,
}) => {
  const ln = longe ? LONGE : L, sw = longe ? 2.6 : 3.4;
  const hF = (y1 - y0) / fileiras;
  const nC = Math.max(1, Math.round((x1 - x0) / col));
  const wC = (x1 - x0) / nC;
  const itens: React.ReactNode[] = [];
  for (let r = 0; r < fileiras; r++) {
    for (let c = 0; c < nC; c++) {
      const cx0 = x0 + c * wC + 14, cx1 = x0 + (c + 1) * wC - 14, base = y0 + (r + 1) * hF - 10;
      const i0 = r * 31 + c * 7 + seed * 101;
      if (hs4(i0, 1) < 0.22) {
        // códices em pé
        let x = cx0 + 6;
        let j = 0;
        while (x < cx1 - 30) {
          const w = 22 + hs4(i0 + j, 2) * 16, h = hF * (0.55 + 0.3 * hs4(i0 + j, 3));
          itens.push(<rect key={`c${r}-${c}-${j}`} x={f1(x)} y={f1(base - h)} width={f1(w)} height={f1(h)} rx={3} fill={BIB.codice[(i0 + j) % 4]} stroke={ln} strokeWidth={sw * 0.8} />);
          x += w + 3; j++;
        }
      } else {
        // pergaminhos deitados: pontas redondas em pilha
        const rr = Math.min(17, hF * 0.17);
        const nX = Math.max(1, Math.floor((cx1 - cx0) / (rr * 2.15)));
        const nY = Math.max(1, Math.floor((hF - 22) / (rr * 1.85)));
        for (let yy = 0; yy < nY; yy++) for (let xx = 0; xx < nX - (yy % 2); xx++) {
          if (hs4(i0 + xx * 3 + yy * 17, 4) < 0.12) continue;
          const px = cx0 + rr + xx * rr * 2.15 + (yy % 2) * rr, py = base - rr - yy * rr * 1.8;
          const tom = hs4(i0 + xx + yy * 5, 5);
          itens.push(
            <g key={`p${r}-${c}-${xx}-${yy}`}>
              <circle cx={f1(px)} cy={f1(py)} r={f1(rr)} fill={tom > 0.7 ? BIB.roloS : BIB.rolo} stroke={ln} strokeWidth={sw * 0.75} />
              <circle cx={f1(px + 1)} cy={f1(py + 1)} r={f1(rr * 0.32)} fill={BIB.roloP} />
            </g>,
          );
        }
        // etiquetinha pendurada
        if (hs4(i0, 6) > 0.6) itens.push(<path key={`e${r}-${c}`} d={`M${f1(cx0 + wC * 0.5)} ${f1(base - hF + 18)} l-10 22 l20 0 z`} fill="#efe2c2" stroke={ln} strokeWidth={sw * 0.6} />);
      }
    }
  }
  return (
    <g>
      {/* fundo escuro da estante */}
      <rect x={x0} y={y0} width={x1 - x0} height={y1 - y0} fill={BIB.madE} stroke={ln} strokeWidth={sw} />
      {itens}
      {/* prateleiras */}
      {Array.from({ length: fileiras + 1 }, (_, r) => <rect key={`h${r}`} x={x0 - 6} y={f1(y0 + r * hF - 9)} width={x1 - x0 + 12} height={18} fill={BIB.madC} stroke={ln} strokeWidth={sw} />)}
      {/* montantes */}
      {Array.from({ length: nC + 1 }, (_, c) => <rect key={`v${c}`} x={f1(x0 + c * wC - 11)} y={y0 - 10} width={22} height={y1 - y0 + 20} fill={BIB.mad} stroke={ln} strokeWidth={sw} />)}
    </g>
  );
};

/** escada de biblioteca encostada (pés em x,y; topo em yTopo) */
export const Escada: React.FC<{ x: number; y: number; yTopo: number; w?: number }> = ({ x, y, yTopo, w = 90 }) => {
  const n = Math.floor((y - yTopo) / 70);
  return (
    <g strokeLinecap="round">
      {[-1, 1].map((l) => <path key={l} d={`M${x + l * w * 0.5} ${y} L${x + l * w * 0.42 + 30} ${yTopo}`} stroke={L} strokeWidth={18} />)}
      {[-1, 1].map((l) => <path key={`b${l}`} d={`M${x + l * w * 0.5} ${y} L${x + l * w * 0.42 + 30} ${yTopo}`} stroke={BIB.madC} strokeWidth={10} />)}
      {Array.from({ length: n }, (_, i) => {
        const k = (i + 0.6) / n, yy = mix(y, yTopo, k), dx = 30 * k;
        return <path key={i} d={`M${x - w * 0.47 + dx} ${yy} L${x + w * 0.47 + dx - 6 * k} ${yy}`} stroke={L} strokeWidth={9} />;
      })}
    </g>
  );
};

/** partículas de poeira dourada flutuando (sem filtro; usar fora do t2) */
export const Poeira4: React.FC<{ a: number; x0: number; x1: number; y0: number; y1: number; n?: number; op?: number; seed?: number; vx?: number }> = ({ a, x0, x1, y0, y1, n = 26, op = 0.7, seed = 3, vx = 8 }) => (
  <g>
    {Array.from({ length: n }, (_, i) => {
      const u = hs4(i, seed), v = hs4(i, seed + 1);
      const x = x0 + ((u * (x1 - x0) + a * vx * (0.5 + v)) % (x1 - x0)) + Math.sin(a * 0.9 + i) * 14;
      const y = y0 + (((v * (y1 - y0) - a * 10 * (0.4 + u)) % (y1 - y0)) + (y1 - y0)) % (y1 - y0);
      const r = 2.2 + 3 * hs4(i, seed + 2);
      return <circle key={i} cx={f1(x)} cy={f1(y)} r={f1(r)} fill="#fff6dc" opacity={op * (0.45 + 0.55 * Math.abs(Math.sin(a * 1.3 + i * 2.1)))} />;
    })}
  </g>
);

/** facho de luz de uma janela alta (polígono claro borrado) */
export const FachoLuz: React.FC<{ pts: Pt[]; op?: number }> = ({ pts, op = 0.22 }) => (
  <path d={`M${pts.map((p) => `${f1(p[0])} ${f1(p[1])}`).join(" L")} Z`} fill={BIB.luz} opacity={op} filter="url(#nev2)" style={{ mixBlendMode: "screen" }} />
);

/** piso de pedra com juntas em perspectiva (do y0 até 1180) */
const Piso: React.FC<{ y0: number; vx?: number }> = ({ y0, vx = 960 }) => (
  <g>
    <rect x={-200} y={y0} width={2320} height={1300 - y0} fill={BIB.piso} />
    <g stroke={L} strokeWidth={2.6} opacity={0.32}>
      {[0.12, 0.3, 0.55, 0.85].map((k) => <path key={k} d={`M-200 ${f1(y0 + (1180 - y0) * k)} L2120 ${f1(y0 + (1180 - y0) * k)}`} />)}
      {Array.from({ length: 15 }, (_, i) => { const xb = -900 + i * 270; return <path key={i} d={`M${f1(vx + (xb - vx) * 0.18)} ${y0} L${xb} 1180`} />; })}
    </g>
    <path d={`M-200 ${y0} L2120 ${y0}`} stroke={L} strokeWidth={4} />
  </g>
);

/** pilha de pergaminhos no chão (base no meio em 0,0) */
export const PilhaRolos: React.FC<{ n?: number; seed?: number }> = ({ n = 6, seed = 2 }) => (
  <g>
    {Array.from({ length: n }, (_, i) => {
      const fila = i < 3 ? 0 : i < 5 ? 1 : 2, pos = i < 3 ? i : i < 5 ? i - 3 : 0;
      const x = (pos - (fila === 0 ? 1 : fila === 1 ? 0.5 : 0)) * 70 + (hs4(i, seed) - 0.5) * 8, y = -26 - fila * 46;
      return (
        <g key={i} transform={`translate(${f1(x)} ${f1(y)}) rotate(${f1((hs4(i, seed + 1) - 0.5) * 14)})`}>
          <rect x={-60} y={-24} width={120} height={48} rx={22} fill={BIB.rolo} stroke={L} strokeWidth={3.4} />
          <ellipse cx={52} cy={0} rx={14} ry={23} fill={BIB.roloS} stroke={L} strokeWidth={3} />
          <circle cx={53} cy={0} r={6} fill={BIB.roloP} />
          <Fio d="M-40 -10 L30 -10 M-40 6 L20 6" sw={2.2} op={0.3} cor={L} />
        </g>
      );
    })}
  </g>
);

/**
 * Fundo da biblioteca. modo "parede": estantes até o teto na parede do fundo (plano geral, o fariseu de costas lê olhando pra elas).
 * modo "porta": contraplano — estantes à esquerda e o vão da porta à direita (onde Jesus espera), com luz suave.
 * `lavado` clareia tudo (fundo de outro plano). Coordenadas da tela 1920x1080 (desenha um pouco além para a câmera).
 */
export const FundoBiblioteca: React.FC<{ a: number; modo?: "parede" | "porta"; lavado?: number; chao?: number; escada?: boolean; poeira?: boolean }> = ({
  a, modo = "parede", lavado = 0, chao = 780, escada = true, poeira = true,
}) => (
  <g>
    <rect x={-200} y={-300} width={2320} height={1700} fill={BIB.parede} />
    <g filter="url(#t2)">
      {modo === "parede" ? (
        <>
          <Estantes x0={-120} x1={2040} y0={-140} y1={chao - 20} fileiras={8} col={310} seed={1} />
          {escada && <Escada x={330} y={chao + 30} yTopo={40} />}
          <Piso y0={chao} />
          <g transform={`translate(1720 ${chao + 70})`}><PilhaRolos /></g>
          <g transform={`translate(170 ${chao + 90}) scale(0.9)`}><PilhaRolos n={5} seed={5} /></g>
        </>
      ) : (
        <>
          <Estantes x0={-120} x1={1220} y0={-140} y1={chao - 20} fileiras={8} col={300} seed={4} />
          {/* parede com a porta (arco) */}
          <rect x={1220} y={-300} width={900} height={chao + 300} fill={BIB.parede} stroke={L} strokeWidth={3.4} />
          <Somb d={`M1220 -300 L1290 -300 L1290 ${chao} L1220 ${chao} Z`} op={0.16} />
          <path d={`M1330 ${chao} L1330 260 A190 190 0 0 1 1710 260 L1710 ${chao} Z`} fill="#fbf1d8" stroke={L} strokeWidth={4} />
          <path d={`M1300 ${chao} L1300 260 A220 220 0 0 1 1740 260 L1740 ${chao}`} fill="none" stroke={BIB.mad} strokeWidth={22} />
          <path d={`M1300 ${chao} L1300 260 A220 220 0 0 1 1740 260 L1740 ${chao}`} fill="none" stroke={L} strokeWidth={3.4} />
          <Fio d={`M1360 ${chao - 6} L1680 ${chao - 6}`} sw={3} op={0.3} cor={L} />
          <Piso y0={chao} vx={1520} />
          <g transform={`translate(200 ${chao + 80}) scale(0.95)`}><PilhaRolos n={6} seed={7} /></g>
        </>
      )}
    </g>
    {modo === "porta" && <Glow id="b4porta" cx={1520} cy={chao - 260} rx={420} ry={460} cor="#fff6dc" op={0.75} />}
    {modo === "parede" ? <FachoLuz pts={[[380, -200], [720, -200], [1180, chao + 120], [640, chao + 120]]} op={0.26} /> : <FachoLuz pts={[[1340, 300], [1700, 300], [1900, chao + 260], [1050, chao + 260]]} op={0.2} />}
    {poeira && <Poeira4 a={a} x0={modo === "parede" ? 380 : 1050} x1={modo === "parede" ? 1180 : 1900} y0={-60} y1={chao + 100} n={24} op={0.55} />}
    {lavado > 0 && <rect x={-200} y={-300} width={2320} height={1700} fill="#f4ead2" opacity={lavado} />}
  </g>
);

// ================================================================== FARISEU DE COSTAS
const TUN = "M-28 -244 C-44 -242 -54 -234 -56 -220 C-56 -196 -50 -170 -48 -156 C-56 -108 -68 -62 -74 -28 C-44 -16 44 -16 74 -28 C68 -62 56 -108 48 -156 C50 -170 56 -196 56 -220 C54 -234 44 -242 28 -244 C16 -236 -16 -236 -28 -244 Z";
const NUCA = "M0 -348 C32 -348 52 -328 52 -298 C52 -268 34 -246 0 -246 C-34 -246 -52 -268 -52 -298 C-52 -328 -32 -348 0 -348 Z";

/** rolete de madeira de um rolo (vertical; centro na origem, altura h) */
export const Rolete: React.FC<{ h?: number; giro?: number }> = ({ h = 170, giro = 0 }) => (
  <g>
    <rect x={-9} y={-h / 2} width={18} height={h} rx={6} fill={BIB.mad} stroke={L} strokeWidth={3.4} />
    <ellipse cx={0} cy={-h / 2 - 8} rx={13} ry={10} fill={BIB.madC} stroke={L} strokeWidth={3} />
    <ellipse cx={0} cy={h / 2 + 8} rx={13} ry={10} fill={BIB.madC} stroke={L} strokeWidth={3} />
    <path d={`M-9 ${f1(-h / 2 + 20 + ((giro * 40) % 30))} l18 0 M-9 ${f1(((giro * 40) % 30))} l18 0`} stroke={L} strokeWidth={2} opacity={0.45} />
  </g>
);

/**
 * O fariseu DE COSTAS (escala da Pessoa2: pés na origem, altura ≈ 372). Tallit branco com listras e franjas azuis, nó do filactério
 * na nuca com as tiras descendo pelas costas, rolo aberto nas mãos (os roletes aparecem dos dois lados). `incl` inclina a cabeça
 * (lendo), `abre` 0..1 afasta os roletes (rola o texto), `giro` gira os roletes.
 */
export const FariseuCostas: React.FC<{ id: string; incl?: number; abre?: number; giro?: number; larg?: number }> = ({ id, incl = 0, abre = 0, giro = 0, larg = FARISEU.larg ?? 1.12 }) => {
  const pele = FARISEU.pele ?? PELE.clara, cab = FARISEU.cabelo ?? "#4a3226", tun = FARISEU.tunica ?? "#5a72b0";
  const capa = FARISEU.manto?.cor ?? "#fbf6ea";
  const rx = 98 + 26 * c01(abre), ry = -210;
  return (
    <g>
      <ellipse cx={4} cy={3} rx={96 * larg} ry={12} fill={L} opacity={0.14} />
      {/* folha do rolo (por trás da cabeça, aparece dos lados) */}
      <path d={`M${-rx} ${ry - 70} Q0 ${ry - 84} ${rx} ${ry - 70} L${rx} ${ry + 70} Q0 ${ry + 58} ${-rx} ${ry + 70} Z`} fill={BIB.rolo} stroke={L} strokeWidth={3.4} strokeLinejoin="round" />
      {[-1, 1].map((l) => <g key={l} transform={`translate(${l * rx} ${ry})`}><Rolete h={150} giro={giro * l} /></g>)}
      {/* calcanhares */}
      {[-1, 1].map((l) => (
        <g key={l} transform={`translate(${l * 26} -8)`}>
          <ellipse rx={17} ry={10} fill={pele} stroke={L} strokeWidth={3.4} />
          <path d="M-14 -4 Q0 4 14 -4" stroke="#8a5631" strokeWidth={4} fill="none" />
        </g>
      ))}
      {/* túnica (barra aparece embaixo do tallit) */}
      <g transform={`scale(${larg} 1)`}><path d={TUN} fill={tun} stroke={L} strokeWidth={3.6} strokeLinejoin="round" /></g>
      {/* mangas subindo para segurar o rolo */}
      {[-1, 1].map((l) => (
        <g key={`m${l}`}>
          <path d={`M${l * 40 * larg} -236 C${l * 70 * larg} -232 ${l * (rx - 4)} -230 ${l * (rx + 4)} ${ry - 8} L${l * (rx - 14)} ${ry + 20} C${l * 80} -190 ${l * 60} -190 ${l * 44 * larg} -196 Z`}
            fill={tun} stroke={L} strokeWidth={3.6} strokeLinejoin="round" />
          <circle cx={l * (rx - 2)} cy={ry + 2} r={14} fill={pele} stroke={L} strokeWidth={3.4} />
        </g>
      ))}
      {/* tallit nas costas */}
      <g transform={`scale(${larg} 1)`}>
        <clipPath id={`${id}cp`}><path d="M-58 -248 C-82 -200 -94 -110 -98 -34 C-60 -22 60 -22 98 -34 C94 -110 82 -200 58 -248 C30 -258 -30 -258 -58 -248 Z" /></clipPath>
        <path d="M-58 -248 C-82 -200 -94 -110 -98 -34 C-60 -22 60 -22 98 -34 C94 -110 82 -200 58 -248 C30 -258 -30 -258 -58 -248 Z" fill={capa} />
        <g clipPath={`url(#${id}cp)`}>
          <path d="M-110 -76 Q0 -64 110 -76 L110 -64 Q0 -52 -110 -64 Z M-110 -54 Q0 -42 110 -54 L110 -47 Q0 -35 -110 -47 Z" fill={AZUL_FRANJA} />
          <Somb d="M30 -260 C60 -200 76 -120 80 -20 L120 -20 L120 -260 Z" op={0.13} />
        </g>
        <path d="M-58 -248 C-82 -200 -94 -110 -98 -34 C-60 -22 60 -22 98 -34 C94 -110 82 -200 58 -248 C30 -258 -30 -258 -58 -248 Z" fill="none" stroke={L} strokeWidth={3.6} strokeLinejoin="round" />
        <Fio d="M-2 -236 C-4 -180 -6 -120 -8 -50 M-40 -200 C-50 -150 -56 -100 -60 -50 M40 -200 C48 -150 54 -100 58 -50" sw={2.6} op={0.35} cor={L} />
        {/* franjas (tsitsit) */}
        {[-1, 1].map((l) => (
          <g key={`f${l}`} transform={`scale(${l} 1)`} strokeLinecap="round">
            <path d="M86 -34 L84 -2 M92 -34 L93 0 M98 -35 L101 -4" stroke={L} strokeWidth={6} />
            <path d="M86 -34 L84 -2 M92 -34 L93 0 M98 -35 L101 -4" stroke={AZUL_FRANJA} strokeWidth={3} />
          </g>
        ))}
      </g>
      {/* nuca */}
      <path d="M-14 -258 L-15 -236 L15 -236 L14 -258 Z" fill={pele} stroke={L} strokeWidth={3.4} strokeLinejoin="round" />
      {/* cabeça de costas: orelhas, nuca de cabelo, tira e nó do filactério */}
      <g transform={`rotate(${f1(incl)} 0 -246)`}>
        {[-1, 1].map((l) => <ellipse key={l} cx={l * 52} cy={-294} rx={8} ry={11} fill={pele} stroke={L} strokeWidth={3.4} />)}
        {/* pontas da barba aparecendo dos lados do queixo */}
        {[-1, 1].map((l) => <path key={`b${l}`} d={`M${l * 40} -262 C${l * 56} -250 ${l * 52} -232 ${l * 40} -226 C${l * 34} -236 ${l * 32} -250 ${l * 40} -262 Z`} fill={cab} stroke={L} strokeWidth={3} />)}
        <path d={NUCA} fill={pele} stroke={L} strokeWidth={3.6} strokeLinejoin="round" />
        <path d="M-52 -296 C-54 -334 -30 -350 0 -350 C30 -350 54 -334 52 -296 C50 -276 40 -262 24 -256 C10 -262 -10 -262 -24 -256 C-40 -262 -50 -276 -52 -296 Z" fill={cab} stroke={L} strokeWidth={3.6} strokeLinejoin="round" />
        <Fio d="M-30 -330 C-20 -310 -18 -290 -20 -270 M8 -340 C12 -318 12 -296 8 -272 M34 -324 C38 -306 36 -290 30 -274" sw={2.4} op={0.4} cor="#f0d9c0" />
        {/* tira do filactério em volta da cabeça + nó na nuca */}
        <path d="M-53 -318 Q0 -304 53 -318" stroke="#2b1d17" strokeWidth={6} fill="none" strokeLinecap="round" />
        <path d="M-9 -318 L9 -318 L7 -298 L-7 -298 Z" fill="#2b1d17" stroke={L} strokeWidth={2.4} strokeLinejoin="round" />
      </g>
      {/* tiras pretas descendo pelas costas */}
      <path d={`M-4 -298 C-10 -270 -18 -232 -24 -170 M4 -298 C10 -268 20 -226 28 -150`} stroke="#2b1d17" strokeWidth={5} fill="none" strokeLinecap="round" />
    </g>
  );
};

// ================================================================== ROLO DE LEITURA (dois roletes em pé) e TIRA no chão
/** rolo aberto (centro na origem): folha de w × h entre dois roletes; `frente` mostra o texto (senão, verso liso). `soltoD` esconde o rolete direito. */
export const RoloH: React.FC<{ w?: number; h?: number; frente?: boolean; soltoD?: boolean; giro?: number }> = ({ w = 170, h = 120, frente, soltoD, giro = 0 }) => (
  <g>
    <path d={`M${-w / 2} ${-h / 2} Q0 ${-h / 2 - 10} ${w / 2} ${-h / 2} L${w / 2} ${h / 2} Q0 ${h / 2 - 8} ${-w / 2} ${h / 2} Z`} fill={BIB.rolo} stroke={L} strokeWidth={3.4} strokeLinejoin="round" />
    {Array.from({ length: 5 }, (_, i) => (
      <path key={i} d={`M${-w / 2 + 18} ${f1(-h / 2 + 22 + i * (h - 40) / 4)} l${f1(w - 36 - (i === 4 ? 40 : 0))} 0`} stroke={L} strokeWidth={frente ? 3 : 2.4} opacity={frente ? 0.5 : 0.14} strokeDasharray={frente ? "10 6 18 6 6 6" : undefined} />
    ))}
    <g transform={`translate(${-w / 2} 0)`}><Rolete h={h + 26} giro={giro} /></g>
    {!soltoD && <g transform={`translate(${w / 2} 0)`}><Rolete h={h + 26} giro={-giro} /></g>}
  </g>
);

/** tira de pergaminho desenrolada: linha central com meia-largura em cada ponto [x, y, meiaLargura] */
export const TiraRolo: React.FC<{ pts: [number, number, number][]; texto?: boolean }> = ({ pts, texto = true }) => {
  if (pts.length < 2) return null;
  const esq: Pt[] = [], dir: Pt[] = [];
  pts.forEach((p, i) => {
    const a = pts[Math.max(0, i - 1)], b = pts[Math.min(pts.length - 1, i + 1)];
    const dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1;
    esq.push([p[0] - (dy / l) * p[2], p[1] + (dx / l) * p[2]]);
    dir.push([p[0] + (dy / l) * p[2], p[1] - (dx / l) * p[2]]);
  });
  const d = `M${esq.map((p) => `${f1(p[0])} ${f1(p[1])}`).join(" L")} L${dir.reverse().map((p) => `${f1(p[0])} ${f1(p[1])}`).join(" L")} Z`;
  return (
    <g>
      <path d={d} fill={BIB.rolo} stroke={L} strokeWidth={3.4} strokeLinejoin="round" />
      {texto && pts.slice(1, -1).map((p, i) => {
        const q = pts[i + 2];
        const ang = (Math.atan2(q[1] - p[1], q[0] - p[0]) * 180) / Math.PI;
        return <path key={i} transform={`translate(${f1(p[0])} ${f1(p[1])}) rotate(${f1(ang)})`} d={`M-${f1(p[2] * 0.5)} ${f1(-p[2] * 0.35)} l${f1(p[2])} 0 M-${f1(p[2] * 0.6)} ${f1(p[2] * 0.2)} l${f1(p[2] * 0.8)} 0`} stroke={L} strokeWidth={2.2} opacity={0.3} />;
      })}
    </g>
  );
};

// ================================================================== BÍBLIA GRANDE (abre/fecha, folha virando)
/**
 * Bíblia aberta (centro na origem, w = largura das duas páginas, h = altura). `fecha` 0..1 dobra a metade direita por cima da
 * esquerda (no fim, a capa marrom com a cruz fica pra cima, centrada em −w/4). `folha` 0..1 vira uma folha da direita pra esquerda.
 */
export const BibliaGrande4: React.FC<{ w?: number; h?: number; fecha?: number; folha?: number; destaque?: string }> = ({ w = 380, h = 250, fecha = 0, folha = 0, destaque }) => {
  const hw = w / 2;
  const k = c01(fecha);
  const sx = Math.cos(k * Math.PI); // metade direita: 1 → −1
  const pagina = (lado: 1 | -1, n = 6) => (
    <g>
      <path d={`M0 ${-h / 2} Q${lado * hw * 0.5} ${-h / 2 - 14} ${lado * hw} ${-h / 2 + 2} L${lado * hw} ${h / 2 - 4} Q${lado * hw * 0.5} ${h / 2 - 16} 0 ${h / 2} Z`} fill="#f7eed6" stroke={L} strokeWidth={3.6} strokeLinejoin="round" />
      {Array.from({ length: n }, (_, i) => {
        const y = -h / 2 + 34 + i * ((h - 64) / (n - 1));
        return <path key={i} d={`M${lado * 22} ${f1(y)} L${f1(lado * (hw - 24 - (i % 3) * 14))} ${f1(y - 3)}`} stroke={L} strokeWidth={3} opacity={0.32} />;
      })}
    </g>
  );
  const capaFora = (
    <g>
      <path d={`M0 ${-h / 2 - 6} L${hw + 12} ${-h / 2 - 4} L${hw + 12} ${h / 2 + 8} L0 ${h / 2 + 8} Z`} fill="#5e3220" stroke={L} strokeWidth={4} strokeLinejoin="round" />
      <path d={`M${hw * 0.5} ${-h * 0.28} L${hw * 0.5} ${h * 0.26} M${hw * 0.5 - h * 0.16} ${-h * 0.1} L${hw * 0.5 + h * 0.16} ${-h * 0.1}`} stroke="#c9a25a" strokeWidth={9} strokeLinecap="round" />
      <Fio d={`M${hw * 0.12} ${-h / 2 + 10} L${hw * 0.12} ${h / 2 - 2}`} sw={3} op={0.4} cor="#e3c18a" />
    </g>
  );
  return (
    <g>
      {/* capa de trás (aberta) */}
      <path d={`M${-hw - 12} ${-h / 2 - 4} L${k > 0.5 ? 0 : hw + 12} ${-h / 2 - 6} L${k > 0.5 ? 0 : hw + 12} ${h / 2 + 8} L${-hw - 12} ${h / 2 + 10} Z`} fill="#5e3220" stroke={L} strokeWidth={4} strokeLinejoin="round" />
      {/* lombada de folhas (espessura) */}
      <path d={`M${-hw} ${h / 2 - 2} L${-hw} ${h / 2 + 6} M${k > 0.5 ? 0 : hw} ${h / 2 - 2} L${k > 0.5 ? 0 : hw} ${h / 2 + 6}`} stroke={L} strokeWidth={3} />
      {pagina(-1)}
      {/* fita marcadora */}
      {k < 0.5 && <path d={`M4 ${h / 2 - 6} q6 30 -4 54 l10 -8 l8 10 q8 -26 0 -56`} fill={COR.verm} stroke={L} strokeWidth={2.6} strokeLinejoin="round" />}
      {/* metade direita dobrando */}
      <g transform={`scale(${f1(sx)} 1)`}>{sx >= 0 ? pagina(1) : capaFora}</g>
      {destaque && k < 0.3 && (
        <text x={hw * 0.5} y={12} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={h * 0.17} fill={COR.verm} opacity={1 - k * 3}>{destaque}</text>
      )}
      {/* folha virando */}
      {folha > 0.01 && folha < 0.99 && (
        <g transform={`scale(${f1(Math.cos(folha * Math.PI))} 1) skewY(${f1(-6 * Math.sin(folha * Math.PI))})`}>{pagina(1, 5)}</g>
      )}
      <path d={`M0 ${-h / 2} L0 ${h / 2}`} stroke={L} strokeWidth={3} opacity={0.6} />
    </g>
  );
};

/** óculos de leitura redondos (de vovó) com cordinha. Centro entre as lentes na origem; lentes em ±d. */
export const Oculos4: React.FC<{ d?: number; r?: number; brilho?: number; corda?: boolean }> = ({ d = 52, r = 36, brilho = 0, corda = true }) => (
  <g>
    {corda && <path d={`M${-d - r} 4 Q${-d - r - 18} 90 0 120 Q${d + r + 18} 90 ${d + r} 4`} fill="none" stroke="#c9a25a" strokeWidth={3} strokeDasharray="2 6" strokeLinecap="round" opacity={0.9} />}
    {[-1, 1].map((l) => (
      <g key={l}>
        <circle cx={l * d} cy={0} r={r} fill="#fff6dc" opacity={0.22} />
        <circle cx={l * d} cy={0} r={r} fill="none" stroke={L} strokeWidth={9} />
        <circle cx={l * d} cy={0} r={r} fill="none" stroke="#a7743f" strokeWidth={4.5} />
        <path d={`M${l * d - r * 0.55} ${-r * 0.25} q${r * 0.25} ${-r * 0.35} ${r * 0.6} ${-r * 0.42}`} stroke="#fffaf0" strokeWidth={4 + 4 * brilho} fill="none" strokeLinecap="round" opacity={0.75 + 0.25 * brilho} />
      </g>
    ))}
    <path d={`M${-d + r - 2} -4 Q0 -22 ${d - r + 2} -4`} fill="none" stroke={L} strokeWidth={8} strokeLinecap="round" />
    <path d={`M${-d + r - 2} -4 Q0 -22 ${d - r + 2} -4`} fill="none" stroke="#a7743f" strokeWidth={4} strokeLinecap="round" />
  </g>
);

// Encaixe no rosto da Sombra (cópia da geometria de src/curtos/09-portas/elenco_portas.tsx: GEO, pescoço = −370, faceX = 12 + olhar·0,6).
export type PoseS4 = "pe" | "estende" | "recua" | "golpe";
const GEO4: Record<PoseS4, { incl: number; cab: Pt; ic: number; olhar: number }> = {
  pe: { incl: 0, cab: [0, -462], ic: 0, olhar: 0 },
  estende: { incl: 8, cab: [4, -462], ic: 4, olhar: 6 },
  recua: { incl: -15, cab: [-4, -460], ic: -9, olhar: -3 },
  golpe: { incl: 12, cab: [6, -462], ic: 6, olhar: 5 },
};
/** transform (coords locais da Sombra, s = 1, vira = 1) que leva a origem para o meio entre os olhos, acompanhando respiração e inclinação */
export const rostoSombra = (a: number, pose: PoseS4) => {
  const g = GEO4[pose];
  const incl = g.incl + 0.8 * Math.sin(a * 2.1), ic = g.ic + 1.2 * Math.sin(a * 1.3);
  return `rotate(${f1(incl)}) rotate(${f1(ic)} 0 -370) translate(${f1(g.cab[0] + 12 + g.olhar * 0.6)} ${f1(g.cab[1] - 4)})`;
};

// ================================================================== BRAÇO DE FUMAÇA (a Sombra chegando sem aparecer)
/** braço de fumaça roxo-preto de `de` até `ate` (tela), com garra de 4 dedos; `fecha` 0..1 fecha a garra */
export const BracoFumaca: React.FC<{ a: number; de: Pt; ate: Pt; fecha?: number; larg?: number }> = ({ a, de, ate, fecha = 0, larg = 70 }) => {
  const n = 14, pts: [number, number, number][] = [];
  const dx = ate[0] - de[0], dy = ate[1] - de[1], len = Math.hypot(dx, dy) || 1;
  const nx = -dy / len, ny = dx / len;
  for (let i = 0; i <= n; i++) {
    const t = i / n, ond = Math.sin(t * 7 - a * 4) * 22 * Math.sin(Math.PI * t);
    pts.push([de[0] + dx * t + nx * ond, de[1] + dy * t + ny * ond - 60 * Math.sin(Math.PI * t), mix(larg, larg * 0.42, t) * (1 + 0.08 * Math.sin(a * 6 + i))]);
  }
  const esq: Pt[] = [], dir: Pt[] = [];
  pts.forEach((p, i) => {
    const q0 = pts[Math.max(0, i - 1)], q1 = pts[Math.min(n, i + 1)];
    const ex = q1[0] - q0[0], ey = q1[1] - q0[1], l = Math.hypot(ex, ey) || 1;
    esq.push([p[0] - (ey / l) * p[2] * 0.5, p[1] + (ex / l) * p[2] * 0.5]);
    dir.push([p[0] + (ey / l) * p[2] * 0.5, p[1] - (ex / l) * p[2] * 0.5]);
  });
  const d = `M${esq.map((p) => `${f1(p[0])} ${f1(p[1])}`).join(" L")} L${dir.reverse().map((p) => `${f1(p[0])} ${f1(p[1])}`).join(" L")} Z`;
  const ang = (Math.atan2(pts[n][1] - pts[n - 2][1], pts[n][0] - pts[n - 2][0]) * 180) / Math.PI;
  const ab = 1 - 0.75 * c01(fecha);
  const dedo = (phi: number, l: number, i: number) => (
    <g key={i} transform={`rotate(${f1(phi)})`}>
      <path d={`M10 -11 C${f1(l * 0.45)} -15 ${f1(l * 0.85)} -9 ${f1(l + 16)} 7 C${f1(l * 0.75)} 1 ${f1(l * 0.4)} 7 10 11 Z`} fill="#1d1726" stroke={L} strokeWidth={3.4} strokeLinejoin="round" />
      <path d={`M${f1(l * 0.5)} -7 C${f1(l * 0.8)} -6 ${f1(l + 4)} -2 ${f1(l + 11)} 3`} stroke="#6d4f9c" strokeWidth={3} fill="none" strokeLinecap="round" opacity={0.85} />
    </g>
  );
  return (
    <g>
      <path d={d} fill="#1d1726" stroke={L} strokeWidth={4} strokeLinejoin="round" />
      <path d={`M${pts.slice(2, n - 1).map((p) => `${f1(p[0])} ${f1(p[1] - p[2] * 0.25)}`).join(" L")}`} stroke="#6d4f9c" strokeWidth={4} fill="none" strokeLinecap="round" opacity={0.7} />
      <g transform={`translate(${f1(pts[n][0])} ${f1(pts[n][1])}) rotate(${f1(ang)})`}>
        {dedo(-48 * ab, 46, 0)}{dedo(-12 * ab, 54, 1)}{dedo(24 * ab, 48, 2)}{dedo(70 * ab, 34, 3)}
        <circle r={24} fill="#1d1726" stroke={L} strokeWidth={3.6} />
      </g>
    </g>
  );
};

// ================================================================== DESERTO (laranja contido) + TEMPLO AO LONGE
/** templo com o pináculo no alto de um morro, bem longe (lavado). Base no meio em (0,0); ≈ 360 × 200. */
export const TemploLonge: React.FC<{ marca?: number }> = ({ marca = 0 }) => (
  <g stroke={LONGE} strokeWidth={2.6} strokeLinejoin="round">
    <path d="M-260 0 C-180 -60 -110 -80 -40 -86 C60 -92 150 -70 260 0 Z" fill="#e6c59a" />
    {/* muralha */}
    <path d="M-170 -58 L-170 -96 L150 -96 L150 -62" fill="#efdcba" />
    {Array.from({ length: 9 }, (_, i) => <path key={i} d={`M${-166 + i * 36} -96 l0 -8 l14 0 l0 8`} fill="#efdcba" />)}
    {/* esplanada + santuário */}
    <rect x={-60} y={-150} width={90} height={54} fill="#f5ead2" />
    <path d="M-60 -150 L30 -150 L46 -162 L-44 -162 Z" fill="#e2c58e" />
    <rect x={-40} y={-138} width={22} height={42} fill="#e2c58e" />
    {/* pináculo: torre no canto */}
    <rect x={92} y={-176} width={30} height={80} fill="#f5ead2" />
    <path d="M90 -176 L124 -176 L107 -198 Z" fill="#e2c58e" />
    {marca > 0.01 && <circle cx={107} cy={-186} r={8 + 6 * marca} fill="none" stroke={COR.verm} strokeWidth={3} opacity={marca} />}
  </g>
);

/** chão/céu do deserto. `cidade` = mostra o templo ao longe (x,y). `vento` 0..1 = grãos de areia passando. */
export const Deserto4: React.FC<{ a: number; cidade?: Pt | null; vento?: number; horizonte?: number; sol?: Pt }> = ({ a, cidade = null, vento = 0.6, horizonte = 690, sol = [1560, 190] }) => {
  const H = horizonte;
  return (
    <g>
      <defs>
        <linearGradient id="d4ceu" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f1d9b5" /><stop offset="0.7" stopColor="#efcd9e" /><stop offset="1" stopColor="#ebc28f" />
        </linearGradient>
      </defs>
      <rect x={-300} y={-300} width={2520} height={H + 340} fill="url(#d4ceu)" />
      <Glow id="d4sol" cx={sol[0]} cy={sol[1]} rx={360} ry={300} cor="#fff3d0" op={0.8} />
      <circle cx={sol[0]} cy={sol[1]} r={78} fill="#fbe6b2" stroke={L} strokeWidth={4} />
      <g filter="url(#t2)">
        <Morro2 d={`M-300 ${H + 10} C0 ${H - 70} 300 ${H - 60} 640 ${H - 30} C900 ${H - 10} 1200 ${H - 80} 1500 ${H - 66} C1760 ${H - 56} 2000 ${H - 20} 2220 ${H} L2220 ${H + 400} L-300 ${H + 400} Z`} cor="#e7c393" longe />
        {cidade && <g transform={`translate(${cidade[0]} ${cidade[1]})`}><TemploLonge /></g>}
        <Morro2 d={`M-300 ${H + 70} C200 ${H + 20} 560 ${H + 40} 900 ${H + 70} C1240 ${H + 100} 1600 ${H + 30} 2220 ${H + 60} L2220 ${H + 600} L-300 ${H + 600} Z`} cor="#dfb07a" />
        <Morro2 d={`M-300 ${H + 190} C300 ${H + 150} 800 ${H + 170} 1200 ${H + 200} C1600 ${H + 230} 1900 ${H + 180} 2220 ${H + 190} L2220 1500 L-300 1500 Z`} cor="#d6a26c">
          <Fio d={`M-200 ${H + 260} q120 -16 240 0 M500 ${H + 300} q140 -18 280 0 M1300 ${H + 280} q160 -16 320 0 M200 ${H + 360} q120 -14 240 0`} sw={3} op={0.35} cor={L} />
        </Morro2>
        <Pedra2 x={160} y={H + 230} s={1.3} cor="#c99c72" />
        <Pedra2 x={1780} y={H + 250} s={1.6} cor="#c39468" />
      </g>
      {/* calor subindo */}
      <g fill="none" strokeLinecap="round">
        {Array.from({ length: 9 }, (_, i) => {
          const x = 80 + i * 225, t = (a * 0.45 + i * 0.37) % 1, yb = H + 120 - t * 300, amp = 9 + (i % 3) * 3, ph = a * 6 + i;
          return <path key={i} d={`M${x} ${f1(yb)} q${f1(amp * Math.sin(ph))} -30 0 -60 q${f1(-amp * Math.sin(ph))} -30 0 -60`} stroke="#fff4d6" strokeWidth={5} opacity={0.3 * Math.sin(Math.PI * t)} />;
        })}
      </g>
      {/* grãos de areia no vento */}
      {vento > 0.01 && (
        <g stroke="#f3ddb6" strokeLinecap="round">
          {Array.from({ length: 16 }, (_, i) => {
            const y = H + 40 + hs4(i, 7) * 360, x = 2100 - ((a * (700 + 400 * hs4(i, 8)) + hs4(i, 9) * 2200) % 2400);
            return <path key={i} d={`M${f1(x)} ${f1(y)} l${f1(30 + 30 * hs4(i, 10))} -4`} strokeWidth={4} opacity={0.75 * vento} />;
          })}
        </g>
      )}
    </g>
  );
};

/** pedra grande de topo chato (mesa) para a Bíblia (topo no meio em 0,0; largura ≈ 2w) */
export const PedraMesa: React.FC<{ w?: number }> = ({ w = 360 }) => (
  <g>
    <ellipse cx={10} cy={252} rx={w * 1.12} ry={30} fill={L} opacity={0.16} />
    <path d={`M${-w * 0.86} -6 C${-w * 1.02} 40 ${-w * 1.04} 150 ${-w * 0.88} 236 C${-w * 0.4} 262 ${w * 0.4} 262 ${w * 0.9} 232 C${w * 1.04} 150 ${w * 1.02} 40 ${w * 0.86} -10 C${w * 0.5} 14 ${-w * 0.5} 16 ${-w * 0.86} -6 Z`} fill="#c99c72" stroke={L} strokeWidth={4.5} strokeLinejoin="round" />
    <path d={`M${-w * 0.86} -6 C${-w * 0.5} -34 ${w * 0.5} -36 ${w * 0.86} -10 C${w * 0.5} 14 ${-w * 0.5} 16 ${-w * 0.86} -6 Z`} fill="#dcb68c" stroke={L} strokeWidth={4} strokeLinejoin="round" />
    <path d={`M${w * 0.55} 30 C${w * 0.7} 100 ${w * 0.72} 170 ${w * 0.62} 236`} stroke={L} strokeWidth={3} fill="none" opacity={0.3} />
    <Fio d={`M${-w * 0.6} 110 q60 -20 130 4 M${w * 0.1} 160 q70 -16 150 6 M${-w * 0.3} 206 q50 -10 100 2`} sw={3} op={0.35} cor={L} />
  </g>
);

// ================================================================== TEXTO DESENHADO
/** fita de papel com versículo (centro na origem); pontas em rabo de andorinha */
export const FitaVerso: React.FC<{ txt: string; tam?: number }> = ({ txt, tam = 40 }) => {
  const w = txt.length * tam * 0.5 + tam * 1.4, h = tam * 1.35;
  return (
    <g>
      <path d={`M${-w / 2} ${-h / 2} Q0 ${-h / 2 - 10} ${w / 2} ${-h / 2} L${w / 2 + 22} ${-h / 2 - 6} L${w / 2 + 6} 0 L${w / 2 + 22} ${h / 2 + 6} L${w / 2} ${h / 2} Q0 ${h / 2 + 10} ${-w / 2} ${h / 2} L${-w / 2 - 22} ${h / 2 + 6} L${-w / 2 - 6} 0 L${-w / 2 - 22} ${-h / 2 - 6} Z`}
        fill={COR.papelClaro} stroke={L} strokeWidth={4} strokeLinejoin="round" />
      <text x={0} y={tam * 0.36} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={tam} fill={L} letterSpacing={1}>{txt}</text>
    </g>
  );
};

/** balão de fala que se escreve: `linhas` de palavras, mostra as `n` primeiras (n contínuo; a palavra entra com escala) */
export const Balao4: React.FC<{ w: number; h: number; cauda: Pt; linhas: string[][]; n: number; tam?: number; k?: number }> = ({ w, h, cauda, linhas, n, tam = 50, k = 1 }) => {
  if (k <= 0.01) return null;
  let idx = 0;
  return (
    <g transform={`scale(${f1(0.6 + 0.4 * c01(k))})`} opacity={c01(k * 2)}>
      <path d={`M${-w / 2} ${-h / 2} Q0 ${-h / 2 - 16} ${w / 2} ${-h / 2} Q${w / 2 + 16} 0 ${w / 2} ${h / 2} L${f1(cauda[0] * 0.3 + 34)} ${h / 2} L${cauda[0]} ${cauda[1]} L${f1(cauda[0] * 0.3 - 24)} ${h / 2} L${-w / 2} ${h / 2} Q${-w / 2 - 16} 0 ${-w / 2} ${-h / 2} Z`}
        fill={COR.papelClaro} stroke={L} strokeWidth={5} strokeLinejoin="round" />
      {linhas.map((ln, i) => {
        const y = -h / 2 + (h / (linhas.length + 0.3)) * (i + 0.95);
        const total = ln.join(" ").length * tam * 0.5;
        let x = -total / 2;
        return ln.map((pal, j) => {
          const vis = c01(n - idx); idx++;
          const wp = (pal.length + 1) * tam * 0.5, cx = x + (pal.length * tam * 0.5) / 2;
          x += wp;
          return vis > 0 ? (
            <text key={`${i}-${j}`} x={0} y={0} transform={`translate(${f1(cx)} ${f1(y)}) scale(${f1(0.7 + 0.3 * vis)})`} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={tam} fill={L} opacity={vis}>{pal}</text>
          ) : null;
        });
      })}
    </g>
  );
};

/** sinal ≠ pintado em vermelho (centro na origem, altura ≈ r·2) */
export const Diferente4: React.FC<{ r?: number }> = ({ r = 80 }) => (
  <g strokeLinecap="round">
    {[-0.3, 0.3].map((y) => (
      <g key={y}>
        <path d={`M${-r} ${y * r} L${r} ${y * r - 4}`} stroke={L} strokeWidth={r * 0.34} />
        <path d={`M${-r} ${y * r} L${r} ${y * r - 4}`} stroke={COR.verm} strokeWidth={r * 0.22} />
      </g>
    ))}
    <path d={`M${r * 0.42} ${-r * 0.95} L${-r * 0.42} ${r * 0.95}`} stroke={L} strokeWidth={r * 0.3} />
    <path d={`M${r * 0.42} ${-r * 0.95} L${-r * 0.42} ${r * 0.95}`} stroke={COR.verm} strokeWidth={r * 0.18} />
  </g>
);
