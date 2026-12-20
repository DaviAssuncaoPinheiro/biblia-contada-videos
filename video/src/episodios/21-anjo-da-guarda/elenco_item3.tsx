// Ep. 21 — ELENCO do Item 3 (Pedro solto pelo anjo, At 12) + objeção. Estilo Mascote v2. Só cenasItem3.tsx usa. TUDO DE DIA.
//   presets: HERODES21 (o de ep. 19) · RODE2 · MARIA_MARCOS2 · IRMAO2 · JOVEM2
//   SorrisoTorto (por cima da Pessoa2 com barba) · Pena (de escrever) · ListaHerodes (rolo com TIAGO riscado e PEDRO marcado)
//   Cela (pedra clara, grade alta com sol, banco; `luz` 0..1 vira ouro) · Algema · PortaoFerro (abre sozinho, visto da rua)
//   RuaJerusalem (rua quente de dia) · Ficha (de orelhão) · PenaOuro · FachadaPortaAzul (postigo abre) · SalaOracao (de dia, porta azul à esquerda)
//   NuvemSonho (nuvenzinha de sonho) · Ferradura · Figa · Lirio · PaginaAtos (ATOS 12, v.2 TIAGO e v.7 PEDRO) · TronoLuz · RuaHoje (fundo da ovelha)
import React from "react";
import { Easing } from "remotion";
import { PELE } from "../../estilo/v2/pessoa2";
import type { Pessoa2Props } from "../../estilo/v2/pessoa2";
import { Fio } from "../../estilo/v2/base";
import { Nuvem2, Sol2, Palmeira2, Casa2 } from "../../estilo/v2/cenario2";
import { Glow } from "../../curtos/06-anjo-na-casa/elenco_casa_anjo";
import { HERODES2 } from "../19-deus-fala-por-sonho/elenco_item3";
import { mix } from "../20-maldicao-de-familia/elenco20";
import { L, FONTE, PEDRA_CELA, PEDRA_CELA_S, LUZ_CELA, CEU_DIA, CEU_DIA2, CALCADA, CALCADA_S, PAREDE_DIA, VERM } from "./comum";

const f1 = (n: number) => n.toFixed(1);
const c01 = (x: number) => Math.min(1, Math.max(0, x));
const eo = (x: number) => Easing.out(Easing.cubic)(c01(x));
type Pt = [number, number];
type Pre = Omit<Pessoa2Props, "id">;
/** ruído determinístico 0..1 */
export const hs21 = (i: number, k = 0) => { const v = Math.sin(i * 83.3 + k * 197.1 + 0.7) * 43758.5453; return v - Math.floor(v); };

// ================================================================== PRESETS
/** Herodes Agripa: o mesmo desenho do Herodes do ep. 19 (rei de capa vermelha, coroa) */
export const HERODES21: Pre = { ...HERODES2 };
/** Rode, a moça da casa (At 12:13) */
export const RODE2: Pre = { mulher: true, tunica: "#e8957a", faixa: "#f0c768", cabeloTipo: "longo", cabelo: "#4a2f1e", pele: PELE.morena };
/** Maria, mãe de Marcos (dona da casa, At 12:12) */
export const MARIA_MARCOS2: Pre = { mulher: true, tunica: "#7fa38a", faixa: "#e3b150", cabeca: "veu", cabecaCor: "#fbf2de", cabecaCor2: "#5d8a6e", cabelo: "#3f2718", pele: PELE.media };
export const IRMAO2: Pre = { tunica: "#c9a86e", faixa: "#8a5631", cabeca: "turbante", cabecaCor: "#f3e6c8", barba: "cheia", barbaCor: "#3a2a22", pele: PELE.escura };
export const JOVEM2: Pre = { tunica: "#8fa6c8", faixa: "#6b4a2e", cabeloTipo: "cacheado", cabelo: "#3a2418", barba: "nenhuma", pele: PELE.morena };

// ================================================================== ROSTO / MÃO
/** sorriso torto (vilão) por cima da boca de uma Pessoa2 com barba escura. Mesmas coordenadas e `incl`/`vira` da Pessoa2. k 0..1 = quão torto. */
export const SorrisoTorto: React.FC<{ incl?: number; vira?: number; barba: string; k?: number }> = ({ incl = 0, vira = 0, barba, k = 1 }) => {
  const x = vira * 14;
  return (
    <g transform={`rotate(${f1(incl)} 0 -246) translate(${f1(x)} 0)`}>
      <ellipse cx={0} cy={-264} rx={14} ry={8} fill={barba} />
      <path d={`M-11 -265 Q-2 ${f1(-259 + 2 * k)} 8 ${f1(-264 - 3 * k)} L${f1(12 + 2 * k)} ${f1(-270 - 4 * k)}`} stroke="#f6dcbc" strokeWidth={3.4} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </g>
  );
};
/** mão (punho) por cima de um objeto, na cor da pele; centro (0,0) */
export const MaoP: React.FC<{ pele: string; r?: number }> = ({ pele, r = 13 }) => (
  <g>
    <circle cx={0} cy={0} r={r} fill={pele} stroke={L} strokeWidth={4} />
    <path d={`M${-r * 0.5} ${-r * 0.2} q${r * 0.5} ${-r * 0.5} ${r} 0`} stroke={L} strokeWidth={2.6} fill="none" strokeLinecap="round" opacity={0.7} />
  </g>
);

// ================================================================== HERODES: PENA + LISTA
/** pena de escrever; a PONTA fica em (0,0), a pena sobe pra direita */
export const Pena: React.FC<{ tinta?: boolean }> = ({ tinta = true }) => (
  <g strokeLinejoin="round">
    <path d="M0 0 L16 -8 L18 -2 Z" fill={tinta ? VERM : "#3b2416"} stroke={L} strokeWidth={3} />
    <path d="M16 -8 C50 -30 92 -56 124 -82 C130 -64 118 -42 96 -30 C70 -16 40 -6 18 -2 Z" fill="#fffaf0" stroke={L} strokeWidth={4} />
    <path d="M20 -6 C54 -28 92 -52 120 -76" stroke={L} strokeWidth={2.6} fill="none" opacity={0.6} />
    <path d="M52 -26 l10 8 M74 -40 l10 8 M94 -54 l8 8" stroke={L} strokeWidth={2.2} opacity={0.4} />
  </g>
);
/**
 * Rolo/lista do rei (coordenadas de quem segura): enrolado no alto em y=top, papel desce até y=fim.
 * risca 0..1 = risco vermelho sobre TIAGO · circula 0..1 = círculo vermelho em PEDRO. Largura 170, centro em cx.
 */
export const LIS = { cx: -78, top: -252, fim: 0, w: 176, yTiago: -186, yPedro: -120, tam: 46 };
export const ListaHerodes: React.FC<{ risca?: number; circula?: number; brilho?: number }> = ({ risca = 0, circula = 0, brilho = 0 }) => {
  const { cx, top, fim, w, yTiago, yPedro, tam } = LIS;
  const x0 = cx - w / 2, x1 = cx + w / 2;
  const tw = tam * 3.0;
  const cR = c01(circula);
  return (
    <g strokeLinejoin="round">
      <path d={`M${x0} ${top} L${x1} ${top} L${x1 + 4} ${fim - 10} C${cx + 30} ${fim + 6} ${cx - 30} ${fim - 22} ${x0 - 2} ${fim} Z`} fill="#fbf1d8" stroke={L} strokeWidth={4.4} />
      <Fio d={`M${x0 + 18} ${yTiago - 60} h${w - 36} M${x0 + 18} ${yTiago + 26} h${w - 50} M${x0 + 18} ${yPedro + 28} h${w - 44} M${x0 + 18} ${yPedro + 54} h${w - 70} M${x0 + 18} ${yPedro + 80} h${w - 56}`} sw={3} op={0.3} cor={L} />
      <text x={cx} y={yTiago + tam * 0.36} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={tam} fill={L} letterSpacing={1}>TIAGO</text>
      <text x={cx} y={yPedro + tam * 0.36} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={tam} fill={L} letterSpacing={1}>PEDRO</text>
      {risca > 0.001 && (
        <path d={`M${f1(cx + tw * 0.62)} ${yTiago - 2} Q${cx} ${yTiago - 6} ${f1(cx - tw * 0.62)} ${yTiago + 3}`} stroke={VERM} strokeWidth={9} fill="none" strokeLinecap="round"
          pathLength={100} strokeDasharray="100 200" strokeDashoffset={f1(100 * (1 - c01(risca)))} />
      )}
      {cR > 0.001 && (
        <ellipse cx={cx} cy={yPedro} rx={tw * 0.66} ry={tam * 0.78} transform={`rotate(-4 ${cx} ${yPedro})`} stroke={VERM} strokeWidth={7} fill="none" strokeLinecap="round"
          pathLength={100} strokeDasharray="100 200" strokeDashoffset={f1(100 * (1 - cR))} />
      )}
      {brilho > 0.01 && <ellipse cx={cx} cy={yPedro} rx={tw * 0.8} ry={tam} fill="#ffe08a" opacity={0.35 * brilho} filter="url(#bri2)" />}
      {/* rolo de cima */}
      <rect x={x0 - 14} y={top - 16} width={w + 28} height={30} rx={15} fill="#e9d6ac" stroke={L} strokeWidth={4.4} />
      {[x0 - 18, x1 + 18].map((x, i) => <circle key={i} cx={x} cy={top - 1} r={11} fill="#c9a03e" stroke={L} strokeWidth={3.4} />)}
    </g>
  );
};

// ================================================================== CELA (pedra clara, de dia)
/** paredes de pedra clara; janela gradeada alta à direita com sol entrando; chão de laje. luz 0..1 = tudo vira ouro (o anjo). */
export const CELA = { chao: 1250, jan: [742, 548] as Pt, janW: 210, janH: 150, banco: [372, 640] as Pt };
export const Cela: React.FC<{ a: number; luz?: number; id: string }> = ({ a, luz = 0, id }) => {
  const { chao, jan, janW, janH, banco } = CELA;
  const par = mix(PEDRA_CELA, LUZ_CELA, 0.55 * luz), parS = mix(PEDRA_CELA_S, "#e3b85e", 0.5 * luz);
  const chaoC = mix("#bca47f", "#ecc46c", 0.5 * luz);
  return (
    <g>
      <rect x={-300} y={-300} width={1680} height={2520} fill={par} />
      {/* pedras */}
      <g fill="none" stroke={L} strokeWidth={3.4} opacity={0.22}>
        {Array.from({ length: 12 }, (_, r) => Array.from({ length: 6 }, (_, c) => (
          <rect key={`${r}-${c}`} x={-120 + c * 240 + (r % 2) * 120 + 8 * hs21(r * 7 + c, 1)} y={60 + r * 100} width={226} height={90} rx={16} />
        )))}
      </g>
      <g opacity={0.5}>
        {Array.from({ length: 9 }, (_, i) => <rect key={i} x={f1(-80 + 150 * i + 40 * hs21(i, 3))} y={f1(200 + 110 * ((i * 3) % 9))} width={120} height={70} rx={14} fill={parS} opacity={0.35} />)}
      </g>
      {/* janela alta: céu de dia + 4 barras */}
      <g transform={`translate(${jan[0]} ${jan[1]})`}>
        <rect x={-janW / 2 - 16} y={-janH / 2 - 16} width={janW + 32} height={janH + 32} rx={12} fill={parS} stroke={L} strokeWidth={5} />
        <rect x={-janW / 2} y={-janH / 2} width={janW} height={janH} rx={6} fill={CEU_DIA2} stroke={L} strokeWidth={5} />
        <ellipse cx={-30} cy={-20} rx={60} ry={22} fill="#fff" opacity={0.8} />
        <circle cx={60} cy={-30} r={26} fill="#ffe08a" stroke={L} strokeWidth={3} />
        {[-0.3, -0.1, 0.1, 0.3].map((u, i) => (
          <g key={i}>
            <path d={`M${f1(u * janW * 1.2)} ${-janH / 2} V${janH / 2}`} stroke={L} strokeWidth={16} />
            <path d={`M${f1(u * janW * 1.2)} ${-janH / 2} V${janH / 2}`} stroke="#77737c" strokeWidth={8} />
          </g>
        ))}
      </g>
      {/* raio de sol da janela até o chão (da direita pra esquerda) */}
      <path d={`M${jan[0] - janW / 2} ${jan[1] - janH / 2 + 20} L${jan[0] + janW / 2} ${jan[1] + janH / 2} L${jan[0] - 60} ${chao} L${jan[0] - 520} ${chao} Z`} fill="#fff3c8" opacity={0.3 + 0.08 * Math.sin(a * 1.3) + 0.25 * luz} />
      {/* chão */}
      <rect x={-300} y={chao} width={1680} height={900} fill={chaoC} />
      <path d={`M-300 ${chao} H1380`} stroke={L} strokeWidth={5} />
      <g stroke={L} strokeWidth={3} opacity={0.22}>
        {Array.from({ length: 10 }, (_, i) => <path key={i} d={`M${-200 + i * 170} ${chao} L${-520 + i * 230} ${chao + 600}`} />)}
        <path d={`M-300 ${chao + 70} H1380 M-300 ${chao + 170} H1380`} />
      </g>
      {/* mancha de sol no chão */}
      <ellipse cx={jan[0] - 300} cy={chao + 26} rx={250} ry={26} fill="#fff3c8" opacity={0.45 + 0.2 * luz} />
      {/* banco de pedra (Pedro senta) */}
      <g transform={`translate(${banco[0]} ${chao})`}>
        <path d={`M0 0 L0 ${-96} C0 -110 ${banco[1] - banco[0]} -110 ${banco[1] - banco[0]} -96 L${banco[1] - banco[0]} 0 Z`} fill={mix("#b8a283", "#e7bf68", 0.4 * luz)} stroke={L} strokeWidth={5} strokeLinejoin="round" />
        <Fio d={`M20 -60 h60 M${banco[1] - banco[0] - 90} -40 h60`} sw={3} op={0.35} cor={L} />
      </g>
      {luz > 0.01 && <Glow id={`${id}lz`} cx={640} cy={900} rx={760} ry={820} cor="#ffe7a0" op={0.55 * luz} miolo={0.25} />}
    </g>
  );
};
/** algema de ferro aberta/fechada (centro no pulso); abre 0..1 */
export const Algema: React.FC<{ abre?: number; s?: number }> = ({ abre = 0, s = 1 }) => (
  <g transform={`scale(${s})`} strokeLinejoin="round">
    <g transform={`rotate(${f1(-70 * c01(abre))} -26 0)`}>
      <path d="M-28 -2 C-28 -26 28 -26 28 -2 L20 -2 C20 -16 -20 -16 -20 -2 Z" fill="#8b8792" stroke={L} strokeWidth={4} />
    </g>
    <path d="M-28 0 C-28 24 28 24 28 0 L20 0 C20 14 -20 14 -20 0 Z" fill="#77737c" stroke={L} strokeWidth={4} />
    <path d="M-14 12 q14 5 28 0" stroke="#c8c4cf" strokeWidth={2.4} fill="none" strokeLinecap="round" />
    <circle cx={26} cy={0} r={6} fill="#5d5a63" stroke={L} strokeWidth={3} />
  </g>
);
export const FERRO21 = { cor: "#7c7882", corS: "#605d66" } as const;

// ================================================================== PORTÃO DE FERRO (visto da rua)
/** muro de pedra clara com arco; portão de ferro de duas folhas que abrem PRA FRENTE (para a câmera). Centro da soleira em (0,0). */
export const PORT = { w: 460, h: 640 };
export const PortaoFerro: React.FC<{ abre: number; parte: "muro" | "folhas"; id: string }> = ({ abre, parte, id }) => {
  const { w, h } = PORT;
  const hw = w / 2;
  if (parte === "muro") {
    return (
      <g>
        <clipPath id={`${id}mur`}><path d={`M-2000 -2000 H2000 V200 H-2000 Z M${-hw} 0 V${-h + hw} A${hw} ${hw} 0 0 1 ${hw} ${-h + hw} V0 Z`} clipRule="evenodd" /></clipPath>
        <g clipPath={`url(#${id}mur)`}>
          <rect x={-1000} y={-1100} width={2000} height={1110} fill="#d9c7a6" />
          <g fill="none" stroke={L} strokeWidth={3.4} opacity={0.24}>
            {Array.from({ length: 11 }, (_, r) => Array.from({ length: 8 }, (_, c) => (
              <rect key={`${r}-${c}`} x={-1000 + c * 250 + (r % 2) * 125} y={-1100 + r * 100} width={236} height={90} rx={14} />
            )))}
          </g>
        </g>
        {/* arco de pedra em volta */}
        <path d={`M${-hw - 46} 0 V${-h + hw} A${hw + 46} ${hw + 46} 0 0 1 ${hw + 46} ${-h + hw} V0`} fill="none" stroke={L} strokeWidth={58} />
        <path d={`M${-hw - 46} 0 V${-h + hw} A${hw + 46} ${hw + 46} 0 0 1 ${hw + 46} ${-h + hw} V0`} fill="none" stroke="#c4ae88" strokeWidth={48} />
        {Array.from({ length: 13 }, (_, i) => {
          const t = Math.PI * (1 + i / 12);
          const r0 = hw + 22, r1 = hw + 70;
          return <path key={i} d={`M${f1(Math.cos(t) * r0)} ${f1(-h + hw + Math.sin(t) * r0)} L${f1(Math.cos(t) * r1)} ${f1(-h + hw + Math.sin(t) * r1)}`} stroke={L} strokeWidth={3} opacity={0.4} />;
        })}
        <path d={`M${-hw - 80} 0 H${hw + 80}`} stroke={L} strokeWidth={8} strokeLinecap="round" />
      </g>
    );
  }
  // folhas: cada uma gira na dobradiça (x=±hw); aberta = encurta e cresce um pouco (perspectiva: a ponta vem pra frente)
  const k = c01(abre);
  const ang = (k * 100 * Math.PI) / 180;
  const folha = (l: number) => {
    const xh = l * -hw; // dobradiça
    const xp = xh + l * hw * Math.cos(ang); // ponta livre
    const cresce = 70 * Math.sin(ang);
    const yt = -h + hw * 0.55, ytp = yt - cresce * 0.7, ybp = cresce * 0.5;
    const quad = (u: number, v: number): Pt => { const x = xh + (xp - xh) * u; const yT = yt + (ytp - yt) * u; const yB = 0 + (ybp - 0) * u; return [x, yT + (yB - yT) * v]; };
    const barras = Array.from({ length: 6 }, (_, i) => (i + 0.5) / 6);
    const P = (p: Pt) => `${f1(p[0])} ${f1(p[1])}`;
    const contorno = `M${P(quad(0, 0))} L${P(quad(1, 0))} L${P(quad(1, 1))} L${P(quad(0, 1))} Z`;
    return (
      <g key={l}>
        <path d={contorno} fill="#3d3a44" opacity={0.08} />
        {barras.map((u, i) => (
          <g key={i}>
            <path d={`M${P(quad(u, 0))} L${P(quad(u, 1))}`} stroke={L} strokeWidth={17} strokeLinecap="round" />
            <path d={`M${P(quad(u, 0))} L${P(quad(u, 1))}`} stroke="#6f6b76" strokeWidth={9} strokeLinecap="round" />
          </g>
        ))}
        {[0.02, 0.38, 0.98].map((v, i) => (
          <g key={i}>
            <path d={`M${P(quad(0, v))} L${P(quad(1, v))}`} stroke={L} strokeWidth={22} strokeLinecap="round" />
            <path d={`M${P(quad(0, v))} L${P(quad(1, v))}`} stroke="#5f5b66" strokeWidth={13} strokeLinecap="round" />
          </g>
        ))}
        {/* pontas de lança no alto */}
        {barras.map((u, i) => { const [x, y] = quad(u, 0); return <path key={`p${i}`} d={`M${f1(x - 9)} ${f1(y)} L${f1(x)} ${f1(y - 26)} L${f1(x + 9)} ${f1(y)} Z`} fill="#6f6b76" stroke={L} strokeWidth={3.4} />; })}
        {/* fechadura na ponta */}
        {k < 0.3 && <rect x={l > 0 ? -34 : 4} y={-h * 0.36} width={30} height={46} rx={6} fill="#c9a03e" stroke={L} strokeWidth={4} />}
      </g>
    );
  };
  return <g strokeLinejoin="round">{folha(-1)}{folha(1)}</g>;
};
/** corredor de dentro da prisão (atrás do portão): pedra clara iluminada pelo anjo */
export const CorredorDentro: React.FC<{ luz?: number; id: string }> = ({ luz = 1, id }) => (
  <g>
    <rect x={-400} y={-1100} width={800} height={1300} fill={mix("#cdbb9c", "#f2d48a", 0.5 * luz)} />
    <path d="M-400 -60 L-150 -300 L150 -300 L400 -60" fill="none" stroke={L} strokeWidth={3} opacity={0.25} />
    <path d="M-150 -300 V-900 M150 -300 V-900" stroke={L} strokeWidth={3} opacity={0.25} />
    <rect x={-150} y={-560} width={300} height={260} fill={mix("#b9a787", "#f6dc96", 0.6 * luz)} opacity={0.8} />
    <path d="M-400 -60 H400 V200 H-400 Z" fill={mix("#bca47f", "#ecc46c", 0.4 * luz)} />
    <Glow id={`${id}cd`} cx={0} cy={-300} rx={380} ry={480} cor="#ffe7a0" op={0.7 * luz} miolo={0.25} />
  </g>
);

// ================================================================== RUA DE JERUSALÉM (de dia, quente)
export const RuaJerusalem: React.FC<{ a: number; chao?: number; sol?: number; id: string }> = ({ a, chao = 1180, sol = 0, id }) => (
  <g>
    <defs><linearGradient id={`${id}ceu`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#9fd0e8" /><stop offset="0.6" stopColor={CEU_DIA} /><stop offset="1" stopColor="#f6e7c4" /></linearGradient></defs>
    <rect x={-300} y={-300} width={1680} height={chao + 300} fill={`url(#${id}ceu)`} />
    <Sol2 x={900} y={420} r={74} halo={0.8 + 0.4 * sol} />
    {sol > 0.01 && (
      <g transform={`translate(900 420) rotate(${f1(a * 6)})`} opacity={0.35 * sol}>
        {Array.from({ length: 12 }, (_, i) => <path key={i} transform={`rotate(${i * 30})`} d="M-30 0 L30 0 L120 -1200 L-120 -1200 Z" fill="#fff3c0" />)}
      </g>
    )}
    <Nuvem2 x={200 + 8 * Math.sin(a * 0.4)} y={560} s={0.9} />
    <Nuvem2 x={640 - 6 * Math.sin(a * 0.3)} y={470} s={0.7} espelha />
    {/* casario do fundo */}
    <g filter="url(#t2)">
      <Casa2 x={-60} y={chao - 110} w={250} h={260} cor="#f0d7a6" porta={false} />
      <Casa2 x={170} y={chao - 120} w={200} h={340} cor="#e8c38a" porta={false} />
      <Casa2 x={560} y={chao - 120} w={230} h={300} cor="#f3dfb4" porta={false} />
      <Casa2 x={780} y={chao - 110} w={260} h={240} cor="#e5bf86" porta={false} />
      {/* arco no meio (passagem) */}
      <g transform={`translate(470 ${chao - 110})`}>
        <path d="M-110 0 V-250 H110 V0 Z" fill="#e9cb96" stroke={L} strokeWidth={4} strokeLinejoin="round" />
        <path d="M-60 0 V-130 A60 60 0 0 1 60 -130 V0 Z" fill="#b98a58" stroke={L} strokeWidth={4} />
      </g>
      <Palmeira2 x={120} y={chao - 60} s={1.05} />
      {/* calçada / meio-fio do fundo */}
      <path d={`M-300 ${chao - 110} H1380 V${chao} H-300 Z`} fill="#e6cfa4" stroke={L} strokeWidth={4} />
    </g>
    {/* chão de pedra quente */}
    <rect x={-300} y={chao} width={1680} height={900} fill="#d9b27c" />
    <path d={`M-300 ${chao} H1380`} stroke={L} strokeWidth={5} />
    <g fill="none" stroke={L} strokeWidth={3} opacity={0.2}>
      {Array.from({ length: 5 }, (_, r) => Array.from({ length: 8 }, (_, c) => (
        <rect key={`${r}-${c}`} x={-200 + c * 190 + (r % 2) * 95} y={chao + 14 + r * 70} width={176} height={60} rx={18} />
      )))}
    </g>
  </g>
);
/** ficha de orelhão (latão com dois sulcos). Centro (0,0), raio r. */
export const Ficha: React.FC<{ r?: number; rot?: number; brilho?: number }> = ({ r = 30, rot = 0, brilho = 0 }) => (
  <g transform={`rotate(${f1(rot)})`}>
    {brilho > 0.01 && <circle r={r * 2.2} fill="#ffe08a" opacity={0.5 * brilho} filter="url(#bri2)" />}
    <circle r={r} fill="#d9a441" stroke={L} strokeWidth={4} />
    <circle r={r * 0.78} fill="none" stroke="#b9852c" strokeWidth={3} />
    {[-0.3, 0.3].map((u) => <rect key={u} x={f1(u * r - r * 0.09)} y={f1(-r * 0.55)} width={f1(r * 0.18)} height={f1(r * 1.1)} rx={3} fill="#8a5f1c" stroke={L} strokeWidth={2.4} />)}
    <path d={`M${f1(-r * 0.6)} ${f1(-r * 0.45)} q${f1(r * 0.25)} ${f1(-r * 0.3)} ${f1(r * 0.6)} ${f1(-r * 0.32)}`} stroke="#fff3c0" strokeWidth={3} fill="none" strokeLinecap="round" />
  </g>
);
/** pena dourada (cai flutuando). Centro (0,0), comprimento ≈ 120 */
export const PenaOuro: React.FC = () => (
  <g strokeLinejoin="round">
    <path d="M0 64 C-4 30 -30 4 -26 -30 C-22 -56 -4 -66 6 -64 C20 -50 30 -20 22 10 C16 34 6 48 0 64 Z" fill="#f6d77a" stroke={L} strokeWidth={4} />
    <path d="M0 64 C2 30 4 -10 4 -60" stroke={L} strokeWidth={3} fill="none" />
    <path d="M-16 -20 l18 6 M-18 0 l20 6 M14 -30 l-12 8 M18 -8 l-14 8" stroke={L} strokeWidth={2.2} opacity={0.4} />
  </g>
);

// ================================================================== CASA DA IGREJA
/** fachada com porta azul (postigo na porta). Base no chão em y=0; porta centrada em x=0. `postigo` 0..1 abre a janelinha; `rosto` = quem espia (já recortado na janelinha). */
export const POSTIGO: Pt = [0, -330];
export const FachadaPortaAzul: React.FC<{ postigo?: number; treme?: number; rosto?: React.ReactNode; id: string }> = ({ postigo = 0, treme = 0, rosto, id }) => {
  const pw = 112, ph = 92, [px, py] = POSTIGO;
  const ab = c01(postigo);
  return (
    <g strokeLinejoin="round">
      <rect x={-1000} y={-1200} width={2200} height={1200} fill="#efd6a6" />
      <g fill="none" stroke={L} strokeWidth={3} opacity={0.18}>
        {Array.from({ length: 12 }, (_, r) => Array.from({ length: 9 }, (_, c) => <rect key={`${r}-${c}`} x={-1000 + c * 230 + (r % 2) * 115} y={-1200 + r * 100} width={216} height={90} rx={12} />))}
      </g>
      {/* batente */}
      <path d="M-170 0 V-470 A170 150 0 0 1 170 -470 V0 Z" fill="#c9ab7c" stroke={L} strokeWidth={6} />
      <g transform={`translate(${f1(treme)} 0)`}>
        <path d="M-140 0 V-462 A140 124 0 0 1 140 -462 V0 Z" fill="#4f86b8" stroke={L} strokeWidth={6} />
        <path d="M-110 -40 V-250 M-40 -40 V-250 M40 -40 V-250 M110 -40 V-250" stroke="#3d6d99" strokeWidth={8} strokeLinecap="round" opacity={0.6} />
        <circle cx={96} cy={-200} r={12} fill="#c9a03e" stroke={L} strokeWidth={4} />
        {/* postigo: buraco + quem espia + tampinha que abre pra dentro */}
        <clipPath id={`${id}pg`}><rect x={px - pw / 2} y={py - ph / 2} width={pw} height={ph} rx={10} /></clipPath>
        <rect x={px - pw / 2} y={py - ph / 2} width={pw} height={ph} rx={10} fill="#3a2a24" stroke={L} strokeWidth={5} />
        {ab > 0.02 && <g clipPath={`url(#${id}pg)`}><rect x={px - pw / 2} y={py - ph / 2} width={pw} height={ph} fill="#f3e2c2" />{rosto}</g>}
        <g transform={`translate(${px - pw / 2} ${py}) scale(${f1(1 - 0.9 * ab)} 1)`}>
          <rect x={0} y={-ph / 2} width={pw} height={ph} rx={10} fill="#5b94c6" stroke={L} strokeWidth={5} />
          <path d={`M${pw * 0.2} ${-ph / 2 + 14} V${ph / 2 - 14} M${pw * 0.5} ${-ph / 2 + 14} V${ph / 2 - 14} M${pw * 0.8} ${-ph / 2 + 14} V${ph / 2 - 14}`} stroke="#3d6d99" strokeWidth={5} opacity={0.6} />
        </g>
      </g>
      {/* degrau */}
      <rect x={-200} y={-14} width={400} height={30} rx={6} fill="#bfa27a" stroke={L} strokeWidth={5} />
    </g>
  );
};
/** sala da casa de dia: parede clara, janela com céu, chão de madeira; porta azul na parede da esquerda (treme quando batem). */
export const SalaOracao: React.FC<{ a: number; chao?: number; treme?: number; id: string }> = ({ a, chao = 1250, treme = 0, id }) => (
  <g strokeLinejoin="round">
    <rect x={-300} y={-300} width={1680} height={chao + 300} fill={PAREDE_DIA} />
    <rect x={-300} y={chao - 150} width={1680} height={150} fill="#e6cfa6" />
    <path d={`M-300 ${chao - 150} H1380`} stroke={L} strokeWidth={4} opacity={0.5} />
    {/* janela com o dia lá fora */}
    <g transform="translate(560 640)">
      <rect x={-150} y={-120} width={300} height={240} rx={10} fill="#c9ab7c" stroke={L} strokeWidth={5} />
      <rect x={-128} y={-98} width={256} height={196} rx={6} fill={CEU_DIA} stroke={L} strokeWidth={4} />
      <ellipse cx={-40} cy={-40} rx={70} ry={22} fill="#fff" opacity={0.85} />
      <path d="M0 -98 V98 M-128 0 H128" stroke={L} strokeWidth={6} />
    </g>
    <Glow id={`${id}jn`} cx={560} cy={700} rx={520} ry={500} cor="#fff1c4" op={0.45 + 0.05 * Math.sin(a * 2)} miolo={0.2} />
    {/* porta azul na esquerda */}
    <g transform={`translate(${f1(130 + treme)} ${chao})`}>
      <path d="M-120 0 V-470 A120 100 0 0 1 120 -470 V0 Z" fill="#c9ab7c" stroke={L} strokeWidth={6} />
      <path d="M-96 0 V-462 A96 82 0 0 1 96 -462 V0 Z" fill="#4f86b8" stroke={L} strokeWidth={6} />
      <path d="M-60 -40 V-250 M0 -40 V-250 M60 -40 V-250" stroke="#3d6d99" strokeWidth={7} strokeLinecap="round" opacity={0.6} />
      <rect x={-46} y={-376} width={92} height={76} rx={10} fill="#5b94c6" stroke={L} strokeWidth={5} />
      <circle cx={70} cy={-200} r={11} fill="#c9a03e" stroke={L} strokeWidth={4} />
    </g>
    {/* chão de madeira */}
    <rect x={-300} y={chao} width={1680} height={900} fill="#c99a64" />
    <path d={`M-300 ${chao} H1380`} stroke={L} strokeWidth={5} />
    <g stroke={L} strokeWidth={3} opacity={0.22}>{Array.from({ length: 8 }, (_, i) => <path key={i} d={`M-300 ${chao + 40 + i * 60} H1380`} />)}</g>
    {/* tapete */}
    <path d={`M330 ${chao + 20} L940 ${chao + 20} L1000 ${chao + 140} L280 ${chao + 140} Z`} fill="#c8573f" stroke={L} strokeWidth={5} />
    <path d={`M350 ${chao + 40} L920 ${chao + 40} L968 ${chao + 122} L306 ${chao + 122} Z`} fill="none" stroke="#edbd4f" strokeWidth={4} />
  </g>
);

// ================================================================== SONHO
/** nuvenzinha de sonho (creme com bolinhas douradas). Centro (0,0); k 0..1 pipoca. */
export const NuvemSonho: React.FC<{ k: number; s?: number; a?: number; seed?: number }> = ({ k, s = 1, a = 0, seed = 0 }) => {
  if (k <= 0.001) return null;
  return (
    <g transform={`scale(${f1(s * k)}) translate(0 ${f1(4 * Math.sin(a * 2 + seed))})`} opacity={c01(k * 1.5)}>
      <path d="M-70 18 C-96 18 -98 -8 -76 -14 C-80 -40 -46 -54 -30 -34 C-20 -64 28 -66 38 -34 C58 -48 84 -32 76 -8 C96 -4 94 18 74 18 Z" fill="#fffaf0" stroke={L} strokeWidth={4} strokeLinejoin="round" />
      <path d="M-44 -4 q10 -10 22 -3 M10 -16 q12 -9 26 0" stroke={L} strokeWidth={2.6} fill="none" strokeLinecap="round" opacity={0.4} />
      {[[-50, -46], [60, -44], [0, -70]].map(([x, y], i) => (
        <path key={i} transform={`translate(${x} ${y}) rotate(${f1(a * 40 + i * 30)}) scale(0.9)`} d="M0 -10 Q1.8 -1.8 10 0 Q1.8 1.8 0 10 Q-1.8 1.8 -10 0 Q-1.8 -1.8 0 -10 Z" fill="#f6d77a" stroke={L} strokeWidth={2} />
      ))}
    </g>
  );
};

// ================================================================== AMULETOS
/** ferradura (aberta pra cima), centro (0,0), ≈ 100 de altura */
export const Ferradura: React.FC = () => (
  <g>
    <path d="M-38 -40 C-50 20 -26 52 0 52 C26 52 50 20 38 -40" fill="none" stroke={L} strokeWidth={34} strokeLinecap="round" />
    <path d="M-38 -40 C-50 20 -26 52 0 52 C26 52 50 20 38 -40" fill="none" stroke="#a3a7b0" strokeWidth={24} strokeLinecap="round" />
    <path d="M-36 -10 C-36 20 -20 40 0 42" fill="none" stroke="#e7e9ee" strokeWidth={4} strokeLinecap="round" opacity={0.8} />
    {[[-40, -28], [-42, 0], [-32, 28], [40, -28], [42, 0], [32, 28]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={3.6} fill={L} />)}
  </g>
);
/** figa (amuleto de mão fechada com o polegar entre os dedos), pendurada; centro (0,0), ≈ 110 de altura */
export const Figa: React.FC<{ cor?: string }> = ({ cor = "#d0573f" }) => {
  const claro = mix(cor, "#ffffff", 0.22), esc = mix(cor, "#000000", 0.2);
  return (
    <g strokeLinejoin="round">
      {/* argolinha */}
      <circle cx={-6} cy={-78} r={11} fill="none" stroke={L} strokeWidth={10} />
      <circle cx={-6} cy={-78} r={11} fill="none" stroke="#c9a03e" strokeWidth={4.4} />
      {/* braço (manga) */}
      <path d="M-24 -66 C-26 -46 -26 -26 -24 -10 L16 -10 C18 -26 18 -46 14 -66 Z" fill={esc} stroke={L} strokeWidth={4.4} />
      <rect x={-30} y={-22} width={52} height={16} rx={6} fill="#e3b150" stroke={L} strokeWidth={4} />
      {/* punho fechado */}
      <path d="M-34 -8 C-40 14 -38 40 -26 54 C-14 66 14 64 24 54 L24 -8 Z" fill={cor} stroke={L} strokeWidth={4.4} />
      {/* dedos dobrados (de lado, virados pra direita) */}
      {[0, 1, 2, 3].map((i) => (
        <path key={i} d={`M22 ${-8 + i * 16} C40 ${-8 + i * 16} 42 ${8 + i * 16} 24 ${8 + i * 16}`} fill={cor} stroke={L} strokeWidth={4} />
      ))}
      {/* polegar saindo entre o 1º e o 2º dedo */}
      <path d="M18 6 C34 0 52 2 54 10 C56 18 40 22 22 16 Z" fill={claro} stroke={L} strokeWidth={4} />
      <path d="M44 6 q6 4 0 9" stroke={L} strokeWidth={2.4} fill="none" opacity={0.6} />
      <path d="M-22 6 C-20 24 -14 40 -4 50" stroke={L} strokeWidth={3} fill="none" opacity={0.35} />
    </g>
  );
};
/** lírio branco (respeito ao Tiago); base do caule em (0,0) */
export const Lirio: React.FC<{ k?: number }> = ({ k = 1 }) => {
  if (k <= 0.001) return null;
  return (
    <g transform={`scale(${f1(k)})`} strokeLinejoin="round">
      <path d="M0 0 C2 -30 -2 -60 4 -90" stroke={L} strokeWidth={11} fill="none" strokeLinecap="round" />
      <path d="M0 0 C2 -30 -2 -60 4 -90" stroke="#6f9a4e" strokeWidth={6} fill="none" strokeLinecap="round" />
      <path d="M0 -36 C-22 -44 -34 -36 -40 -24 C-24 -22 -10 -26 0 -36 Z" fill="#7fae5a" stroke={L} strokeWidth={3.4} />
      <g transform="translate(4 -96)">
        {[-50, -10, 30].map((g, i) => (
          <path key={i} transform={`rotate(${g})`} d="M0 0 C-14 -12 -16 -38 0 -56 C16 -38 14 -12 0 0 Z" fill="#fffaf0" stroke={L} strokeWidth={3.6} />
        ))}
        <circle cx={0} cy={-6} r={6} fill="#f0c768" stroke={L} strokeWidth={2.4} />
      </g>
    </g>
  );
};

// ================================================================== PÁGINA "ATOS 12"
/** folha da Bíblia (papel claro) com cabeçalho ATOS 12 e linhas; v.2 TIAGO e v.7 PEDRO. Centro (0,0), 700 × 800. */
export const PAG21 = { w: 700, h: 800, yV2: -150, yV7: 150 };
export const PaginaAtos: React.FC<{ marcaT?: number; marcaP?: number; lirio?: number; cab?: number }> = ({ marcaT = 0, marcaP = 0, lirio = 0, cab = 1 }) => {
  const { w, h, yV2, yV7 } = PAG21;
  const x0 = -w / 2 + 50;
  const linha = (y: number, l: number, i: number) => <path key={i} d={`M${x0} ${y} h${f1(l)}`} stroke="#bba98a" strokeWidth={12} strokeLinecap="round" />;
  const verso = (y: number, n: string, nome: string, marca: number, cor: string) => (
    <g>
      <text x={x0} y={y + 18} fontFamily={FONTE.titulo} fontSize={40} fill={VERM}>{n}</text>
      <path d={`M${x0 + 44} ${y} h120`} stroke="#bba98a" strokeWidth={12} strokeLinecap="round" />
      {marca > 0.001 && <rect x={x0 + 190} y={y - 46} width={f1(270 * c01(marca))} height={84} rx={14} fill={cor} opacity={0.85} />}
      <text x={x0 + 200} y={y + 24} fontFamily={FONTE.titulo} fontSize={70} fill={L} letterSpacing={2}>{nome}</text>
      <path d={`M${x0 + 480} ${y} h100`} stroke="#bba98a" strokeWidth={12} strokeLinecap="round" />
    </g>
  );
  return (
    <g strokeLinejoin="round">
      <rect x={-w / 2 + 14} y={-h / 2 + 18} width={w} height={h} rx={18} fill={L} opacity={0.16} />
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={18} fill="#fbf4e2" stroke={L} strokeWidth={6} />
      <path d={`M${-w / 2 + 24} ${-h / 2 + 24} H${w / 2 - 24} V${h / 2 - 24} H${-w / 2 + 24} Z`} fill="none" stroke="#d9c7a6" strokeWidth={3} />
      <g opacity={c01(cab)}>
        <text x={0} y={-h / 2 + 118} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={92} fill={L} letterSpacing={4}>ATOS <tspan fill={VERM}>12</tspan></text>
        <path d={`M${-200} ${-h / 2 + 150} H200`} stroke={L} strokeWidth={4} opacity={0.5} />
      </g>
      {[-235, -60, -10, 60, 230, 280].map((y, i) => linha(y, [520, 560, 470, 540, 500, 380][i], i))}
      {verso(yV2, "2", "TIAGO", marcaT, "#d6e2ec")}
      {verso(yV7, "7", "PEDRO", marcaP, "#f7d98b")}
      <g transform={`translate(${x0 + 500} ${yV2 + 40})`}><Lirio k={lirio} /></g>
    </g>
  );
};

// ================================================================== TRONO DE LUZ
/** trono de luz (sem figura): silhueta clara com contorno dourado, raios e brilho. Base no chão em (0,0). pulso 0..1 */
export const TronoLuz: React.FC<{ a: number; pulso?: number; id: string }> = ({ a, pulso = 0, id }) => (
  <g>
    <g transform={`translate(0 -330) rotate(${f1(a * 5)})`} opacity={0.45 + 0.25 * pulso}>
      {Array.from({ length: 16 }, (_, i) => <path key={i} transform={`rotate(${i * 22.5})`} d="M-26 0 L26 0 L90 -900 L-90 -900 Z" fill="#fff3c0" />)}
    </g>
    <Glow id={`${id}g1`} cx={0} cy={-330} rx={520 + 80 * pulso} ry={560 + 80 * pulso} cor="#ffe7a0" op={0.75} miolo={0.25} />
    <Glow id={`${id}g2`} cx={0} cy={-330} rx={240} ry={280} cor="#fffaf0" op={0.9} miolo={0.4} />
    <g strokeLinejoin="round" filter="url(#t2)">
      <path d="M-150 -110 L-150 -520 C-110 -600 110 -600 150 -520 L150 -110 Z" fill="#fff6d8" stroke="#e0a93c" strokeWidth={7} />
      <path d="M-110 -150 L-110 -490 C-80 -548 80 -548 110 -490 L110 -150" fill="none" stroke="#f2c14e" strokeWidth={5} opacity={0.8} />
      <rect x={-170} y={-140} width={340} height={40} rx={10} fill="#fffaf0" stroke="#e0a93c" strokeWidth={6} />
      {[-1, 1].map((l) => <rect key={l} x={l > 0 ? 120 : -184} y={-170} width={64} height={170} rx={12} fill="#fff1c8" stroke="#e0a93c" strokeWidth={6} />)}
      <rect x={-230} y={-20} width={460} height={34} rx={8} fill="#fff1c8" stroke="#e0a93c" strokeWidth={6} />
      <rect x={-280} y={14} width={560} height={34} rx={8} fill="#fdebb8" stroke="#e0a93c" strokeWidth={6} />
    </g>
  </g>
);

// ================================================================== FUNDO DA OVELHA (hoje, de dia)
export const RuaHoje: React.FC<{ a: number; chao?: number; id: string }> = ({ a, chao = 1220, id }) => (
  <g>
    <defs><linearGradient id={`${id}ceu`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#a8d8ee" /><stop offset="0.7" stopColor={CEU_DIA} /><stop offset="1" stopColor={CEU_DIA2} /></linearGradient></defs>
    <rect x={-300} y={-300} width={1680} height={chao + 300} fill={`url(#${id}ceu)`} />
    <Sol2 x={880} y={470} r={70} />
    <Nuvem2 x={250 + 10 * Math.sin(a * 0.4)} y={560} s={0.85} />
    <Nuvem2 x={720} y={720} s={0.6} espelha op={0.9} />
    <g filter="url(#t2)">
      <Casa2 x={-80} y={chao - 60} w={220} h={250} cor="#f3c9b4" porta={false} />
      <Casa2 x={150} y={chao - 60} w={170} h={320} cor="#cfe1c4" porta={false} />
      <Casa2 x={640} y={chao - 60} w={210} h={280} cor="#f6e1a8" porta={false} />
      <Casa2 x={860} y={chao - 60} w={240} h={230} cor="#c9dbe8" porta={false} />
      <path d={`M-300 ${chao - 60} H1380 V${chao} H-300 Z`} fill={CALCADA} stroke={L} strokeWidth={4} />
    </g>
    <rect x={-300} y={chao} width={1680} height={900} fill={CALCADA} />
    <path d={`M-300 ${chao} H1380`} stroke={L} strokeWidth={5} />
    <g stroke={CALCADA_S} strokeWidth={4}>{Array.from({ length: 9 }, (_, i) => <path key={i} d={`M${-200 + i * 170} ${chao} L${-360 + i * 210} ${chao + 500}`} />)}</g>
  </g>
);

export { eo };
