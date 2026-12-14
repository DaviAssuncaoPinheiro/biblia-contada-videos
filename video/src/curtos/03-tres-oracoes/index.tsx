// Curto 03 — "3 orações que Deus sempre ouve" (vertical 1080x1920, 30 fps, ~87 s). ESTILO MASCOTE (v2).
// Roteiro do dono do canal: tela cheia, 1 foco por cena, legenda corrida limpa (3–4 palavras, branca), EU QUERO após o item 1 e no fim, envio aos ~54 s.
// Zona segura do Instagram/TikTok: nada importante acima de y=260 nem abaixo de y=1660.
import React from "react";
import { AbsoluteFill, Audio, Easing, Img, staticFile, useCurrentFrame } from "remotion";
import words from "../../../episodios/curto-03-tres-oracoes/audio/words.json";
import { COR, FONTE, TintaDefs, Etiqueta } from "../../estilo/tintaPapel";
import { Defs2 } from "../../estilo/v2/base";
import { amassa } from "../../estilo/dinamica";
import { Ov, Ps } from "../../episodios/14-trombetas-nao-sao-o-fim/comum";
import { Halo, Zzz } from "../../episodios/14-trombetas-nao-sao-o-fim/elenco";
import { Brilhos, Em, Impacto, ir, q } from "../../episodios/04-como-vai-ser-o-ceu/kit";
import { PopIn, pk } from "../../episodios/07-juizo-final/fx";
import { Celular as Celular5, Aviaozinho } from "../../episodios/05-o-que-o-diabo-nao-pode/elenco";
import { Coracao, Lagrima } from "../../episodios/15-deus-guarda-suas-lagrimas/elenco";
import { Fundo, Papel, Quadro, Seta } from "../../stories/01-site/comum";
import { CRIANCA2, ANA2, PROFETA2, PELE } from "../../estilo/v2/pessoa2";

export const FPS = 30;
type Pt = [number, number];
type Palavra = { text: string; start: number; end: number; block: string };
type Bloco = { id: string; start: number; end: number };
const W = words as { total: number; blocks: Bloco[]; words: Palavra[] };
export const DURACAO = Math.min(W.total + 0.6, 89.97);
export const QUADROS_CURTO3 = Math.round(DURACAO * FPS);
const norm = (s: string) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9-]/g, "");
/** início (s, absoluto) da n-ésima ocorrência da palavra no bloco */
const w = (b: string, txt: string, n = 1) => {
  const l = W.words.filter((x) => x.block === b && norm(x.text) === norm(txt));
  if (!l[n - 1]) throw new Error(`palavra não achada: ${b} ${txt} ${n}`);
  return l[n - 1].start;
};
const T = Object.fromEntries(W.blocks.map((b) => [b.id, b.start])) as Record<string, number>;
const quica = (a: number, amp = 10, f = 1.6) => Math.sin(a * Math.PI * f) * amp;
const VERM = COR.verm, TINTA = COR.tinta, AMARELO = "#f6d98a", VERDE = "#3f7a52", L = "#3b2416";
const st = { stroke: L, strokeWidth: 5, strokeLinejoin: "round", strokeLinecap: "round" } as const;

// ------------------------------------------------------------------ marcas de tempo
const M = {
  naoH: w("H1", "não"), ouveH: w("H1", "ouve"), mas: w("H1", "Mas"), tres: w("H1", "três"), sempre: w("H1", "sempre"), ouveH2: w("H1", "ouve", 2), eH: w("H1", "E"), ultima: w("H1", "última"), voceH: w("H1", "você"), hoje: w("H1", "hoje"), perceber: w("H1", "perceber"),
  mae: w("P1a", "mãe"), filho: w("P1a", "filho"),
  ana: w("P1b", "Ana"), chorando: w("P1b", "chorando"), templo: w("P1b", "templo"), sem: w("P1b", "sem"), som: w("P1b", "som"), deusP1: w("P1b", "Deus"), ouviu: w("P1b", "ouviu"),
  anos: w("P1c", "anos"), banho: w("P1c", "banho"), onibus: w("P1c", "ônibus"), madrugada: w("P1c", "madrugada"),
  surdo: w("P1d", "surdo"), ele: w("P1d", "Ele"), preparando: w("P1d", "preparando"), mas1d: w("P1d", "Mas"), diferente: w("P1d", "diferente"),
  eu1: w("C1", "EU"), mando1: w("C1", "mando"), genesis1: w("C1", "Gênesis"), graca1: w("C1", "graça"), olha: w("C1", "olha"), quase: w("C1", "quase"), coragem: w("C1", "coragem"),
  quem2: w("P2a", "quem"), machucou: w("P2a", "machucou"),
  jo: w("P2b", "Jó"), orouJ: w("P2b", "orou"), amigos: w("P2b", "amigos"), acusaram: w("P2b", "acusaram"), depois: w("P2b", "depois"), restaurou: w("P2b", "restaurou"), tudo: w("P2b", "tudo"),
  quando: w("P2c", "Quando"), feriu: w("P2c", "feriu"), solta: w("P2c", "solta"), corrente: w("P2c", "corrente"), prendia: w("P2c", "prendia"),
  agora: w("P2d", "agora"), ultima2: w("P2d", "última"), fez2: w("P2d", "fez"), perceber2: w("P2d", "perceber"),
  pessoa: w("S1", "pessoa"), casa: w("S1", "casa"), silencio: w("S1", "silêncio"), semS: w("S1", "Sem"), soS: w("S1", "Só"),
  quem3: w("P3a", "quem"), palavras: w("P3a", "palavras"), soP: w("P3a", "Só"), chora: w("P3a", "chora"),
  oito: w("P3b", "oito"), naoSabe: w("P3b", "não"), espirito: w("P3b", "Espírito"), intercede: w("P3b", "intercede"), gemidos: w("P3b", "gemidos"), explicar: w("P3b", "explicar"),
  choro: w("P3c", "choro"), oracao3: w("P3c", "oração"), deus3: w("P3c", "Deus"), choro2: w("P3c", "choro", 2),
  naoF: w("F1", "não"), bonita: w("F1", "bonita"), ouveF: w("F1", "Ouve"), coracao: w("F1", "coração"), sincero: w("F1", "sincero"),
  eu2: w("F2", "EU"), mando2: w("F2", "mando"), genesis2: w("F2", "Gênesis"), graca2: w("F2", "graça"),
};

// ------------------------------------------------------------------ elenco
const MAE = { mulher: true, tunica: "#7fa3c4", faixa: "#5f86ad", cabeca: "nenhum" as const, cabeloTipo: "longo" as const, cabelo: "#3f2718", pele: PELE.morena };
const FILHO = { ...CRIANCA2, pele: PELE.morena };
const HOMEM = { tunica: "#c96a52", faixa: "#8a5631", cabeloTipo: "curto" as const, cabelo: "#4a2f1e", barba: "curta" as const, pele: PELE.media };
const JO = { tunica: "#a58563", faixa: "#775638", cabeloTipo: "curto" as const, cabelo: "#e3ddd0", barba: "longa" as const, barbaCor: "#e3ddd0", pele: PELE.morena };
const AMIGO = (tunica: string, cabecaCor: string) => ({ ...PROFETA2, tunica, cabecaCor, pele: PELE.media });
const REZA = { maoE: [-14, -210] as Pt, maoD: [14, -210] as Pt };
const ALTO = { maoE: [-110, -330] as Pt, maoD: [110, -330] as Pt };

// ------------------------------------------------------------------ peças
/** cômodo da casa: parede + rodapé + piso (chão começa em y=1300) */
const Comodo: React.FC<{ parede?: string; piso?: string; janela?: { x: number; y?: number; ceu?: string; lua?: boolean } }> = ({ parede = "#e6cfa9", piso = "#b08660", janela }) => (
  <g>
    <rect x={-400} y={-400} width={1880} height={1720} fill={parede} />
    {[-200, 80, 360, 640, 920, 1200].map((x) => <path key={x} d={`M${x} -400 L${x} 1300`} stroke="#fff7ea" strokeWidth={46} opacity={0.14} />)}
    <rect x={-400} y={1300} width={1880} height={1100} fill={piso} />
    {[1390, 1500, 1640, 1800].map((y, i) => <path key={y} d={`M-400 ${y} L1480 ${y}`} stroke={L} strokeWidth={3} opacity={0.22 - i * 0.03} />)}
    <rect x={-400} y={1282} width={1880} height={30} fill="#8a5631" {...st} strokeWidth={4} />
    {janela && (
      <g transform={`translate(${janela.x} ${janela.y ?? 800})`} {...st}>
        <rect x={-150} y={-190} width={300} height={380} rx={10} fill={janela.ceu ?? "#bfe0f2"} />
        {janela.lua && <><circle cx={50} cy={-90} r={34} fill="#efe6c8" strokeWidth={4} /><circle cx={-70} cy={-40} r={3} fill="#fff7d8" stroke="none" /><circle cx={-20} cy={60} r={2.5} fill="#fff7d8" stroke="none" /><circle cx={90} cy={50} r={2.5} fill="#fff7d8" stroke="none" /></>}
        <path d="M0 -190 L0 190 M-150 0 L150 0" />
        <rect x={-172} y={186} width={344} height={24} rx={6} fill="#a37450" />
        <path d="M-150 -190 C-110 -80 -170 60 -150 190 L-196 190 L-196 -190 Z" fill="#9d82b5" />
        <path d="M150 -190 C110 -80 170 60 150 190 L196 190 L196 -190 Z" fill="#9d82b5" />
      </g>
    )}
  </g>
);
/** véu por cima da cena (noite / clima pesado) */
const Veu: React.FC<{ k: number; cor?: string }> = ({ k, cor = "#4a4a80" }) => (k > 0.001 ? <rect x={-400} y={-400} width={1880} height={2720} fill={cor} opacity={k} style={{ mixBlendMode: "multiply" }} /> : null);
/** cama de solteiro de frente: cabeceira + travesseiro (atrás) e coberta (na frente) */
const CamaFundo: React.FC = () => (
  <g {...st}>
    <rect x={-300} y={-520} width={600} height={400} rx={46} fill="#a37450" />
    <rect x={-200} y={-400} width={400} height={140} rx={50} fill="#fffaf0" />
  </g>
);
const CamaFrente: React.FC<{ a: number }> = ({ a }) => (
  <g {...st}>
    <path d={`M-320 -210 C-200 ${-250 - 6 * Math.sin(a * 1.6)} -80 -244 0 -226 C80 ${-244 - 6 * Math.sin(a * 1.6 + 1)} 200 -250 320 -210 L336 160 L-336 160 Z`} fill="#f0c768" />
    <path d="M-320 -210 C-200 -250 -80 -244 0 -226 C80 -244 200 -250 320 -210 L322 -162 C200 -200 80 -192 0 -172 C-80 -192 -200 -200 -322 -162 Z" fill="#fffaf0" />
    {[-180, 0, 180].map((x) => <circle key={x} cx={x} cy={-40} r={16} fill="#e3a54a" strokeWidth={3} />)}
    {[-90, 90].map((x) => <circle key={x} cx={x} cy={60} r={16} fill="#e3a54a" strokeWidth={3} />)}
  </g>
);
/** ônibus por dentro, à noite: janela comprida com luzes passando (atrás) */
const OnibusFundo: React.FC<{ a: number }> = ({ a }) => (
  <g {...st}>
    <rect x={-400} y={-400} width={1880} height={2720} fill="#5a6f86" />
    <rect x={-60} y={640} width={1200} height={420} rx={30} fill="#26243a" />
    <g opacity={0.9}>
      {Array.from({ length: 14 }, (_, i) => {
        const x = ((i * 170 - a * 420) % 1400 + 1400) % 1400 - 100;
        return <circle key={i} cx={x} cy={760 + (i % 3) * 90} r={10 + (i % 4) * 4} fill={i % 2 ? "#f6d98a" : "#cfe6ff"} stroke="none" opacity={0.8} />;
      })}
    </g>
    <path d="M500 640 L500 1060" strokeWidth={14} stroke="#3b4a5a" />
    <rect x={-400} y={1060} width={1880} height={40} fill="#3b4a5a" />
    <path d="M90 300 L90 640 M990 300 L990 640" stroke="#c9ced3" strokeWidth={16} />
    <rect x={-400} y={290} width={1880} height={22} fill="#c9ced3" />
  </g>
);
/** encosto de banco do ônibus (na frente da pessoa) */
const BancoOnibus: React.FC = () => (
  <g {...st}>
    <rect x={-250} y={-360} width={500} height={420} rx={40} fill="#b5654f" />
    <rect x={-210} y={-320} width={420} height={60} rx={20} fill="#c97a62" strokeWidth={3} />
    <rect x={-270} y={-380} width={540} height={46} rx={20} fill="#8a5631" />
  </g>
);
/** genuflexório / banco baixo de madeira (na frente da pessoa) */
const Banco: React.FC = () => (
  <g {...st}>
    <rect x={-300} y={-250} width={600} height={70} rx={14} fill="#a37450" />
    <rect x={-270} y={-180} width={540} height={250} fill="#8a5631" />
    <path d="M-270 -60 L270 -60" strokeWidth={3} opacity={0.4} />
  </g>
);
/** argola presa ao chão */
const Argola: React.FC = () => (
  <g {...st}>
    <rect x={-46} y={-20} width={92} height={30} rx={8} fill="#6f6a7a" />
    <ellipse cx={0} cy={-34} rx={28} ry={22} fill="none" stroke="#6f6a7a" strokeWidth={12} />
    <ellipse cx={0} cy={-34} rx={28} ry={22} fill="none" />
  </g>
);
/** corrente entre dois pontos (elos alternados); `quebra` 0→1 espalha os elos */
const Corrente: React.FC<{ p0: Pt; p1: Pt; quebra?: number; elos?: number; ceda?: number }> = ({ p0, p1, quebra = 0, elos = 11, ceda = 70 }) => {
  const out: React.ReactNode[] = [];
  for (let i = 0; i < elos; i++) {
    const t = (i + 0.5) / elos;
    let x = p0[0] + (p1[0] - p0[0]) * t, y = p0[1] + (p1[1] - p0[1]) * t + Math.sin(t * Math.PI) * ceda;
    const ang = (Math.atan2(p1[1] - p0[1], p1[0] - p0[0]) * 180) / Math.PI;
    let r = ang + (i % 2 ? 90 : 0);
    if (quebra > 0) {
      const dir = (i - elos / 2) / elos;
      x += dir * 700 * quebra; y += -260 * Math.sin(quebra * Math.PI) + 500 * quebra * quebra; r += 400 * quebra * (i % 2 ? 1 : -1);
    }
    out.push(
      <g key={i} transform={`translate(${x} ${y}) rotate(${r})`} opacity={1 - Math.max(0, quebra - 0.7) / 0.3}>
        <rect x={-26} y={-15} width={52} height={30} rx={15} fill="none" stroke={L} strokeWidth={20} />
        <rect x={-26} y={-15} width={52} height={30} rx={15} fill="none" stroke={i % 2 ? "#8d8896" : "#a7a2b0"} strokeWidth={11} />
      </g>,
    );
  }
  return <g>{out}</g>;
};
/** algema no pulso */
const Pulseira: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse rx={34} ry={20} fill="none" stroke={L} strokeWidth={22} />
    <ellipse rx={34} ry={20} fill="none" stroke="#8d8896" strokeWidth={12} />
  </g>
);
/** ondas de "gemido" subindo (linhas onduladas) */
const Gemido: React.FC<{ a: number; t: number; x: number; y: number }> = ({ a, t, x, y }) => {
  if (a < t) return null;
  return (
    <g fill="none" stroke="#fff6d0" strokeWidth={8} strokeLinecap="round">
      {[0, 1, 2].map((i) => {
        const p = ((a - t) * 0.6 + i / 3) % 1;
        return <path key={i} d={`M${x - 70} ${y - p * 520} q35 -26 70 0 t70 0`} opacity={Math.sin(p * Math.PI) * 0.9} />;
      })}
    </g>
  );
};
/** feixe de luz de cima */
const Feixe: React.FC<{ x: number; k: number; larg?: number }> = ({ x, k, larg = 260 }) => (k > 0.01 ? (
  <g opacity={k}>
    <path d={`M${x - larg * 0.35} -400 L${x + larg * 0.35} -400 L${x + larg} 1700 L${x - larg} 1700 Z`} fill="#fff6d0" opacity={0.45} filter="url(#nev2)" />
    <Halo x={x} y={1100} r={larg * 1.3} op={0.45} />
  </g>
) : null);
/** tela do celular com texto */
const Fone: React.FC<{ txt: string[]; cor?: string }> = ({ txt, cor = TINTA }) => (
  <Celular5>
    {txt.map((t, i) => <text key={i} y={-30 + i * 40} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={t.length > 7 ? 24 : 30} fill={cor}>{t}</text>)}
  </Celular5>
);

/** cabeçalho de item: selo com o número + quadro com o nome */
const Cabec: React.FC<{ a: number; t: number; n: string; l1: string; l2: string; t2?: number; tam2?: number }> = ({ a, t, n, l1, l2, t2, tam2 = 96 }) => {
  const k = pk(a, t, 0.34);
  if (k <= 0.001) return null;
  return (
    <g>
      <Quadro x={570} y={430} rot={-1.5} k={k} linhas={[{ t: l1, tam: 70 }, { t: l2, tam: tam2, cor: VERM, k: t2 === undefined ? 1 : pk(a, t2, 0.3) }]} />
      <g transform={`translate(120 300) rotate(-8) scale(${pk(a, t + 0.12, 0.34)})`} filter="url(#tintaFixa)">
        <circle r={86} fill={VERM} stroke={TINTA} strokeWidth={8} />
        <text y={42} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={124} fill={COR.papelClaro}>{n}</text>
      </g>
    </g>
  );
};

// ------------------------------------------------------------------ legenda corrida: frases de 3–4 palavras, brancas, sem palavra-por-palavra
type Trecho = { de: number; ate: number; txt: string; bloco: string };
const TRECHOS: Trecho[] = (() => {
  const out: Trecho[] = [];
  let cur: Palavra[] = [];
  const fecha = () => {
    if (!cur.length) return;
    out.push({ de: cur[0].start, ate: cur[cur.length - 1].end, txt: cur.map((x) => x.text).join(" "), bloco: cur[0].block });
    cur = [];
  };
  W.words.forEach((p, i) => {
    if (cur.length && cur[0].block !== p.block) fecha();
    cur.push(p);
    const pont = /[.,:;?!]$/.test(p.text);
    const prox = W.words[i + 1];
    if (cur.length >= 4 || (pont && cur.length >= 2) || (pont && /[.:]$/.test(p.text)) || !prox) fecha();
  });
  return out.map((x, i) => ({ ...x, ate: Math.min(out[i + 1]?.de ?? Infinity, x.ate + 0.5) }));
})();
const SEM_LEGENDA = (a: number) => (a >= T.C1 - 0.1 && a < T.P2a - 0.2) || a >= T.F2 - 0.1;
const LegendaCorrida: React.FC<{ a: number }> = ({ a }) => {
  if (SEM_LEGENDA(a)) return null;
  const x = TRECHOS.find((t) => a >= t.de - 0.05 && a < t.ate);
  if (!x) return null;
  const txt = x.txt.replace(/[.,:;]$/g, "").toUpperCase();
  const tam = Math.min(78, 1500 / Math.max(10, txt.length));
  const k = Math.min(1, (a - x.de + 0.05) / 0.12);
  return (
    <text x={540} y={1530} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={tam} fill="#ffffff" stroke={TINTA} strokeWidth={14} paintOrder="stroke" strokeLinejoin="round"
      letterSpacing={1} opacity={k} transform={`translate(0 ${8 * (1 - k)})`}>{txt}</text>
  );
};

// ------------------------------------------------------------------ CTA "COMENTA EU QUERO" + celular com Gênesis e as falas reais do site
const SITE = "curtos/02-tres-frases";
const FalaSite: React.FC<{ a: number; t: number; arq: string; x: number; y: number; larg: number; rot: number; ate?: number }> = ({ a, t, arq, x, y, larg, rot, ate }) => {
  const k = pk(a, t, 0.34) * (ate === undefined ? 1 : ir(a, ate - 0.14, ate, 1, 0));
  if (k <= 0.001) return null;
  return (
    <div style={{ position: "absolute", left: x, top: y, width: larg, transform: `rotate(${rot}deg) scale(${k})`, transformOrigin: "50% 50%", background: "#fff", border: `6px solid ${TINTA}`, borderRadius: 36, boxShadow: "10px 14px 0 rgba(43,29,23,0.28)", padding: "16px 10px 10px 16px", boxSizing: "border-box" }}>
      <Img src={staticFile(`${SITE}/${arq}.png`)} style={{ width: "100%", display: "block" }} />
    </div>
  );
};
const Livro: React.FC<{ a: number; k: number }> = ({ a, k }) => (k < 0.01 ? null :
  <g transform={`translate(540 ${960 + quica(a, 8, 0.8)}) rotate(-4) scale(${k * 2.1})`} {...st}>
    <path d="M-150 -110 Q-75 -130 0 -100 Q75 -130 150 -110 L150 110 Q75 90 0 120 Q-75 90 -150 110 Z" fill="#fffaf0" />
    <path d="M0 -100 L0 120" />
    {[-60, -30, 0, 30, 60].map((y) => <path key={y} d={`M-125 ${y} Q-70 ${y - 10} -20 ${y}`} strokeWidth={3} opacity={0.45} />)}
    <text x={78} y={-40} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={34} fill={VERM} stroke="none">GÊNESIS</text>
    <text x={78} y={4} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={24} fill={TINTA} stroke="none">CONTADO</text>
    <text x={78} y={34} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={24} fill={TINTA} stroke="none">COMO HISTÓRIA</text>
    <g transform="translate(78 70) scale(0.5)"><Coracao s={1} /></g>
  </g>
);
const cta = (t0: number, tEu: number, tMando: number, tGen: number, tGraca: number, falas: { t: number; arq: string; x: number; y: number; larg: number; rot: number; ate?: number }[]) => ({
  html: (a: number) => <>{falas.map((f, i) => <FalaSite key={i} a={a} {...f} />)}</>,
  hud: (a: number) => (
    <>
      <Livro a={a} k={pk(a, t0 - 0.05, 0.4) * ir(a, tGen, tGen + 0.25, 1, 0)} />
      <Quadro x={540} y={400} rot={-2} k={pk(a, tGen - 0.1, 0.3)} fundo={AMARELO} larg={760} linhas={[
        { t: "GÊNESIS EXPLICADO", tam: 78 },
        { t: "DE GRAÇA", tam: 118, cor: VERM, k: pk(a, tGraca - 0.12, 0.3) },
      ]} />
      <g transform={`translate(540 1390) rotate(-3) scale(${1 + 0.04 * Math.sin(Math.max(0, a - tEu) * 7)})`}>
        <Quadro x={0} y={0} rot={0} k={pk(a, t0 - 0.05, 0.32)} fundo={VERM} pad={30} linhas={[
          { t: "COMENTA", tam: 70, cor: COR.papelClaro },
          { t: "EU QUERO 👇", tam: 132, cor: COR.papelClaro, k: pk(a, tEu - 0.05, 0.3) },
        ]} />
      </g>
      <Quadro x={520} y={1606} rot={1.5} k={pk(a, tMando - 0.1, 0.3)} pad={20} linhas={[{ t: "QUE EU TE MANDO", tam: 54 }]} />
    </>
  ),
});
const CTA1 = cta(T.C1, M.eu1, M.mando1, M.genesis1, M.graca1, [
  { t: M.genesis1 + 0.1, arq: "fala_adao_feliz", x: 40, y: 560, larg: 600, rot: -3, ate: M.olha - 0.1 },
  { t: M.graca1 - 0.1, arq: "fala_eva", x: 440, y: 1040, larg: 600, rot: 2, ate: M.olha - 0.1 },
]);
const CTA2 = cta(T.F2, M.eu2, M.mando2, M.genesis2, M.graca2, [
  { t: M.genesis2 + 0.1, arq: "fala_adao_feliz", x: 40, y: 560, larg: 600, rot: -3 },
  { t: M.graca2 - 0.1, arq: "fala_eva", x: 440, y: 1040, larg: 600, rot: 2 },
]);

// ------------------------------------------------------------------ cenas reaproveitadas
/** quarto do filho à noite: mãe ajoelhada atrás da cama, mão sobre ele. `zoom` só muda a câmera do plano */
const CenaMaeCama: React.FC<{ a: number; lagrima?: number; luz?: number; acorda?: number }> = ({ a, lagrima = 0, luz = 0, acorda = 0 }) => {
  const mao = ir(a, 0, 0.6, 0, 1, Easing.out(Easing.cubic));
  return (
    <>
      <Comodo parede="#cdbfd6" piso="#8a6a58" janela={{ x: 830, y: 700, ceu: "#26243a", lua: true }} />
      <Em x={440} y={1520} s={1}><CamaFundo /></Em>
      <Ps id="fi" a={a + 1} x={400} y={1440} s={0.95} {...FILHO} expr={acorda > 0.5 ? "sorri" : "olhos-fechados"} vira={0.1} incl={-0.12 * (1 - acorda)} maoE={[-40, -150]} maoD={[40, -150]} />
      <Ps id="ma" a={a} x={660} y={1640} s={1.3} {...MAE} expr="olhos-fechados" vira={-0.5} incl={-0.1} lagrima={lagrima}
        maoE={[-60 - 110 * mao, -230 - 50 * mao]} maoD={[0, -250]} />
      <Em x={440} y={1520} s={1}><CamaFrente a={a} /></Em>
      <Veu k={0.42 * (1 - luz)} cor="#3d3d78" />
      {luz > 0 && <Halo x={600} y={1050} r={300 + 260 * luz} op={0.55 * luz} />}
      <PopIn a={a} t={0.4} x={330} y={980} s={1.1}><Zzz a={a} cor="#cfe6ff" /></PopIn>
    </>
  );
};
/** ovelha ("você") sozinha no chão do quarto, chorando; `luz` 0→1 abre a luz de cima */
const CenaOvelhaChao: React.FC<{ a: number; luz: number; maos?: number; expr?: "chora" | "triste" | "reza" | "doce" }> = ({ a, luz, maos = 0, expr = "chora" }) => (
  <>
    <Veu k={0.55 - 0.4 * luz} cor="#2e2e5a" />
    <Feixe x={540} k={luz} larg={260 + 120 * luz} />
    <Ov a={a} x={540} y={1430} s={2.1} sentada expr={expr} lagrima={expr === "chora" ? 1 : expr === "doce" ? 0.6 : 0} olho={[0, maos > 0.5 ? -20 : 14]} incl={0.05 * (1 - maos)}
      maoE={[-60 - 60 * maos, -110 - 120 * maos]} maoD={[60 + 60 * maos, -110 - 120 * maos]} ss={[1 + 0.02 * Math.sin(a * 5), 1 - 0.02 * Math.sin(a * 5)]} />
  </>
);

// ------------------------------------------------------------------ planos
type Cam = [number, number, number];
type Plano = { de: number; html?: (a: number) => React.ReactNode; fundo?: string; cx?: number; escuro?: (a: number) => number; cam?: (a: number, de: number, ate: number) => Cam; cena: (a: number) => React.ReactNode; hud?: (a: number) => React.ReactNode };
const leve = (z0 = 1, z1 = 1.06, x = 540, y = 1100): Plano["cam"] => (a, de, ate) => [ir(a, de, ate, z0, z1), x, y];

const PLANOS: Plano[] = [
  // 1 · "Tem oração que Deus não ouve." — mãe ajoelhada na cama do filho; título gigante
  {
    de: 0, fundo: "nenhum", cam: leve(1.0, 1.08, 540, 1150),
    hud: (a) => {
      const b = 1 + 0.16 * ir(a, M.sempre - 0.05, M.sempre + 0.12, 0, 1) * ir(a, M.sempre + 0.12, M.sempre + 0.5, 1, 0);
      return (
        <Quadro x={540} y={470} rot={-2} k={1} larg={860} linhas={[
          { t: "3 ORAÇÕES", tam: 150 },
          { t: "QUE DEUS", tam: 96 },
          { t: "SEMPRE OUVE", tam: 132, cor: VERDE, k: b },
        ]} />
      );
    },
    cena: (a) => <CenaMaeCama a={a} luz={ir(a, M.sempre, M.ouveH2 + 0.4, 0, 0.6)} />,
  },
  // 2 · "E a última é a que você fez hoje, sem perceber." — a ovelha (você), uma lágrima
  {
    de: M.eH - 0.1, fundo: "quarto", cx: 700, cam: (a, de, ate) => [ir(a, de, ate, 1.0, 1.14), 540, 1200],
    hud: (a) => (
      <Quadro x={540} y={460} rot={1.5} k={pk(a, M.eH - 0.05, 0.3)} larg={800} linhas={[
        { t: "A ÚLTIMA", tam: 120, cor: VERM },
        { t: "VOCÊ FEZ HOJE", tam: 92, k: pk(a, M.voceH - 0.1, 0.3) },
        { t: "SEM PERCEBER", tam: 92, k: pk(a, M.perceber - 0.1, 0.3) },
      ]} />
    ),
    cena: (a) => (
      <>
        <CenaOvelhaChao a={a} luz={0.15} expr="triste" />
        <PopIn a={a} t={M.hoje} x={680} y={1020} s={1.6}><Lagrima s={1} /></PopIn>
        <PopIn a={a} t={M.perceber} x={420} y={930 + quica(a, 6)} s={1}><text textAnchor="middle" fontFamily={FONTE.titulo} fontSize={170} fill={VERM} stroke={COR.papelClaro} strokeWidth={10} paintOrder="stroke">?</text></PopIn>
      </>
    ),
  },
  // 3 · item 1: "Primeira: a oração de mãe pelo filho."
  {
    de: T.P1a - 0.2, fundo: "nenhum", cam: leve(1.1, 1.2, 600, 1200),
    hud: (a) => <Cabec a={a} t={T.P1a - 0.15} n="1" l1="ORAÇÃO DE MÃE" l2="PELO FILHO" t2={M.filho - 0.1} tam2={120} />,
    cena: (a) => <CenaMaeCama a={a + 3} lagrima={ir(a, M.mae, M.filho + 0.5, 0, 1)} />,
  },
  // 4 · "Ana orou chorando no templo, sem sair som da boca, e Deus ouviu."
  {
    de: T.P1b - 0.12, fundo: "patio", cx: 760, escuro: (a) => 0.25 * (1 - ir(a, M.deusP1 - 0.1, M.ouviu + 0.3, 0, 1)), cam: leve(1.0, 1.1, 540, 1150),
    hud: (a) => (
      <>
        {a > M.ana && <Etiqueta texto="ANA" de={q(M.ana)} x={300} y={620} tam={84} rot={-4} cor={COR.papelClaro} fundo={VERM} />}
        {a > M.sem - 0.1 && <Etiqueta texto="SEM SOM NENHUM" de={q(M.sem - 0.1)} x={560} y={460} tam={70} rot={2} cor={TINTA} fundo={COR.papelClaro} />}
        {a > M.ouviu - 0.1 && <Etiqueta texto="1 SAMUEL 1:13" de={q(M.ouviu - 0.1)} x={700} y={760} tam={60} rot={3} cor={COR.papelClaro} fundo={VERDE} />}
      </>
    ),
    cena: (a) => {
      const ouviu = ir(a, M.ouviu - 0.1, M.ouviu + 0.4, 0, 1);
      return (
        <>
          <Feixe x={560} k={ouviu} larg={280} />
          <Ps id="an" a={a} x={560} y={1560} s={1.55} {...ANA2} expr={ouviu > 0.5 ? "sorri" : "chora"} lagrima={1 - ouviu} {...REZA} vira={0.05} incl={0.04 * Math.sin(a * 2)}
            ss={amassa(a, [M.chorando], 0.05)} />
          <PopIn a={a} t={M.som - 0.1} x={820} y={900} s={1}><g>
            <circle r={70} fill={COR.papelClaro} stroke={TINTA} strokeWidth={6} />
            <path d="M-30 -10 L30 -10 M-30 14 L30 14" stroke={TINTA} strokeWidth={6} />
            <path d="M-50 50 L50 -50" stroke={VERM} strokeWidth={12} strokeLinecap="round" />
          </g></PopIn>
          <Brilhos a={a} pts={ouviu > 0.5 ? [[380, 1000, 18], [740, 980, 20], [700, 1300, 14]] : []} />
        </>
      );
    },
  },
  // 5 · "Tem mãe que ora pelo filho há anos, no banho," — rosto da mãe, lágrima
  {
    de: T.P1c - 0.12, fundo: "nenhum", cam: (a, de, ate) => [ir(a, de, ate, 1.5, 1.75, Easing.inOut(Easing.cubic)), 760, 1180],
    hud: (a) => (a > M.anos - 0.1 ? <Etiqueta texto="HÁ ANOS" de={q(M.anos - 0.1)} x={540} y={520} tam={110} rot={-3} cor={COR.papelClaro} fundo={VERM} /> : null),
    cena: (a) => <CenaMaeCama a={a + 6} lagrima={1} />,
  },
  // 6 · "no ônibus, de madrugada." — mãe no ônibus, olhos fechados, mão no peito
  {
    de: M.onibus - 0.25, fundo: "nenhum", cam: leve(1.0, 1.08, 540, 1150),
    hud: (a) => (a > M.madrugada - 0.1 ? <Etiqueta texto="5:12 DA MANHÃ" de={q(M.madrugada - 0.1)} x={560} y={470} tam={84} rot={2} cor={COR.papelClaro} fundo="#2b1d17" /> : null),
    cena: (a) => (
      <>
        <OnibusFundo a={a} />
        <Ps id="mo" a={a} x={540} y={1640 + Math.sin(a * 9) * 3} s={1.7} {...MAE} expr="olhos-fechados" vira={0.1} incl={0.06} maoD={[-6, -210]} maoE={[-60, -150]} />
        <Em x={540} y={1840} s={1.1}><BancoOnibus /></Em>
        <Veu k={0.3} cor="#3d3d78" />
      </>
    ),
  },
  // 7 · "Deus não tá surdo. Ele tá preparando."
  {
    de: T.P1d - 0.12, fundo: "gloria", cx: 960, cam: leve(1.0, 1.06, 540, 1150),
    hud: (a) => (
      <Quadro x={540} y={470} rot={-1.5} k={pk(a, T.P1d - 0.05, 0.3)} larg={820} linhas={[
        { t: "DEUS NÃO TÁ SURDO", tam: 96 },
        { t: "ELE TÁ", tam: 80, k: pk(a, M.ele - 0.1, 0.3) },
        { t: "PREPARANDO", tam: 140, cor: VERDE, k: pk(a, M.preparando - 0.1, 0.3) },
      ]} />
    ),
    cena: (a) => (
      <>
        <Halo x={540} y={1150} r={360 + 20 * Math.sin(a * 2)} op={0.7} />
        <Ps id="m7" a={a} x={360} y={1580} s={1.45} {...MAE} expr="olhos-fechados" {...REZA} vira={0.25} />
        <Ps id="f7" a={a + 1} x={760} y={1580} s={1.05} {...FILHO} expr={a > M.preparando ? "sorri" : "calmo"} vira={-0.3} ss={amassa(a, [M.preparando + 0.1], 0.08)} />
        <Brilhos a={a} pts={a > M.preparando ? [[640, 1040, 18], [880, 1080, 16], [760, 980, 14]] : []} />
      </>
    ),
  },
  // 8 · "Mas a última é diferente de todas." — a ovelha no escuro
  {
    de: M.mas1d - 0.1, fundo: "quarto", cx: 700, cam: (a, de, ate) => [ir(a, de, ate, 1.15, 1.3), 540, 1250],
    hud: (a) => (
      <Quadro x={540} y={470} rot={2} k={pk(a, M.mas1d, 0.3)} linhas={[
        { t: "A ÚLTIMA É", tam: 92 },
        { t: "DIFERENTE", tam: 140, cor: VERM, k: pk(a, M.diferente - 0.1, 0.3) },
      ]} />
    ),
    cena: (a) => <CenaOvelhaChao a={a} luz={0.05} expr="triste" />,
  },
  // 9 · "Comenta EU QUERO que eu te mando Gênesis explicado, de graça. E olha a segunda, que quase ninguém tem coragem de fazer."
  {
    de: T.C1 - 0.12, fundo: "ceuClaro", cx: 700, cam: () => [1, 540, 960],
    html: (a) => (a < M.olha - 0.1 ? CTA1.html(a) : null),
    hud: (a) => (
      <>
        {a < M.olha - 0.1 ? CTA1.hud(a) : null}
        <Quadro x={540} y={760} rot={2} k={pk(a, M.olha - 0.12, 0.3)} pad={30} linhas={[{ t: "E OLHA", tam: 96 }, { t: "A SEGUNDA…", tam: 120, cor: VERM }]} />
        <Quadro x={540} y={1130} rot={-2} k={pk(a, M.quase - 0.1, 0.3)} fundo={AMARELO} pad={26} linhas={[{ t: "QUASE NINGUÉM", tam: 84 }, { t: "TEM CORAGEM", tam: 104, cor: VERM, k: pk(a, M.coragem - 0.1, 0.3) }]} />
      </>
    ),
    cena: () => null,
  },
  // 10 · item 2: "Segunda: a oração por quem te machucou." — homem ajoelhado, corrente no pulso
  {
    de: T.P2a - 0.2, fundo: "nenhum", cam: leve(1.08, 1.16, 540, 1250),
    hud: (a) => <Cabec a={a} t={T.P2a - 0.15} n="2" l1="ORAR POR QUEM" l2="TE MACHUCOU" t2={M.machucou - 0.1} tam2={120} />,
    cena: (a) => <CenaCorrente a={a} quebra={0} />,
  },
  // 11 · "Jó orou pelos amigos que acusaram ele, e foi depois dessa oração que Deus restaurou tudo"
  {
    de: T.P2b - 0.12, fundo: "acampamento", cx: 900, escuro: (a) => 0.3 * (1 - ir(a, M.restaurou - 0.2, M.restaurou + 0.4, 0, 1)), cam: leve(1.0, 1.08, 540, 1150),
    hud: (a) => (
      <>
        {a > M.jo && <Etiqueta texto="JÓ" de={q(M.jo)} x={540} y={560} tam={96} rot={-4} cor={COR.papelClaro} fundo={VERM} />}
        {a > M.restaurou - 0.1 && <Etiqueta texto="JÓ 42:10" de={q(M.restaurou - 0.1)} x={600} y={760} tam={64} rot={3} cor={COR.papelClaro} fundo={VERDE} />}
        {a > M.restaurou && <Quadro x={540} y={420} rot={-2} k={pk(a, M.restaurou, 0.3)} linhas={[{ t: "RESTAUROU TUDO", tam: 104, cor: VERDE }]} />}
      </>
    ),
    cena: (a) => {
      const ora = a > M.orouJ - 0.1;
      const rest = ir(a, M.restaurou - 0.1, M.restaurou + 0.5, 0, 1);
      return (
        <>
          <Feixe x={540} k={rest} larg={300} />
          <Ps id="am1" a={a} x={170} y={1560} s={1.2} {...AMIGO("#9fb681", "#f3e6c8")} expr={a > M.acusaram ? "clama" : "firme"} dedoD maoD={[128, -236]} maoE={[-70, -160]} vira={0.6} />
          <Ps id="am2" a={a + 0.4} x={910} y={1560} s={1.2} {...AMIGO("#7fa3c4", "#e6c06a")} expr={a > M.acusaram ? "clama" : "firme"} dedoD maoD={[128, -236]} maoE={[-70, -160]} vira={0.6} esp />
          <Ps id="jo" a={a} x={540} y={1600} s={1.5} {...JO} expr={rest > 0.5 ? "sorri" : ora ? "olhos-fechados" : "triste"} {...(rest > 0.5 ? ALTO : ora ? REZA : {})} vira={0}
            ss={amassa(a, [M.restaurou + 0.05], 0.1)} />
          {[[300, 1300], [790, 1290], [540, 1000], [410, 1150], [680, 1140]].map(([x, y], i) => (
            <PopIn key={i} a={a} t={M.tudo - 0.1 + i * 0.12} x={x} y={y + quica(a + i, 6)} s={0.9}><Coracao s={1.3} /></PopIn>
          ))}
          <Brilhos a={a} pts={rest > 0.5 ? [[260, 1000, 18], [820, 980, 20], [540, 860, 16]] : []} />
        </>
      );
    },
  },
  // 12 · "Quando você ora por quem te feriu, você solta a corrente que prendia você."
  {
    de: T.P2c - 0.12, fundo: "nenhum", cam: (a) => [ir(a, M.solta - 0.2, M.solta + 0.6, 1.16, 1.0, Easing.out(Easing.cubic)), 540, 1200],
    hud: (a) => (a > M.corrente - 0.1 ? <Quadro x={540} y={460} rot={-2} k={pk(a, M.corrente - 0.1, 0.3)} linhas={[{ t: "VOCÊ SOLTA", tam: 96 }, { t: "A CORRENTE", tam: 132, cor: VERM }]} /> : null),
    cena: (a) => <CenaCorrente a={a} quebra={ir(a, M.solta, M.solta + 1.1, 0, 1, (x) => x)} />,
  },
  // 13 · "E agora a última, a que você fez hoje sem perceber."
  {
    de: T.P2d - 0.12, fundo: "quarto", cx: 700, cam: (a, de, ate) => [ir(a, de, ate, 1.0, 1.2), 540, 1220],
    hud: (a) => (
      <Quadro x={540} y={460} rot={1.5} k={pk(a, M.ultima2 - 0.1, 0.3)} linhas={[
        { t: "A ÚLTIMA", tam: 120, cor: VERM },
        { t: "VOCÊ FEZ HOJE", tam: 92, k: pk(a, M.fez2 - 0.1, 0.3) },
      ]} />
    ),
    cena: (a) => (
      <>
        <CenaOvelhaChao a={a} luz={0.1} expr="triste" />
        <PopIn a={a} t={M.perceber2} x={680} y={1020} s={1.6}><Lagrima s={1} /></PopIn>
      </>
    ),
  },
  // 14 · "Manda pra aquela pessoa da sua casa que ora por você em silêncio. Sem explicar nada. Só manda."
  {
    de: T.S1 - 0.12, fundo: "ceuClaro", cx: 1180, cam: leve(1.0, 1.05, 540, 1200),
    hud: (a) => (
      <>
        <Quadro x={540} y={470} rot={-2} k={pk(a, T.S1 - 0.05, 0.3)} larg={860} linhas={[
          { t: "MANDA PRA QUEM", tam: 88 },
          { t: "ORA POR VOCÊ", tam: 112, cor: VERM, k: pk(a, M.pessoa - 0.1, 0.3) },
          { t: "EM SILÊNCIO 👉", tam: 96, k: pk(a, M.silencio - 0.15, 0.3) },
        ]} />
        {a > M.semS - 0.05 && <Etiqueta texto="SEM EXPLICAR NADA" de={q(M.semS - 0.05)} x={540} y={790} tam={66} rot={2} cor={TINTA} fundo={AMARELO} />}
        <Seta x0={720} y0={1000} x1={930} y1={1120} curva={-0.25} k={ir(a, M.pessoa, M.pessoa + 0.35, 0, 1)} />
      </>
    ),
    cena: (a) => {
      const voo = (t0: number, key: string) => {
        const t1 = t0 + 1.1;
        const k = ir(a, t0, t1, 0, 1, Easing.inOut(Easing.cubic));
        if (a < t0 || a > t1 + 0.3) return null;
        return <Em key={key} x={640 + 300 * k} y={1170 - 200 * k + Math.sin(k * Math.PI) * -130} rot={-24 * k} s={1.3}><Aviaozinho /></Em>;
      };
      return (
        <>
          <Ov a={a} x={420} y={1530} s={1.9} expr="fala" olho={[18, -16]} maoE={[-60, -90]} maoD={[150, -170]}
            objE={<g transform="rotate(-10) scale(0.62)"><Fone txt={["ENVIAR"]} cor={VERM} /></g>} />
          {voo(M.casa, "v1")}{voo(M.soS, "v2")}
          <PopIn a={a} t={M.casa + 1.1} x={930} y={1150 + quica(a, 8)} s={1}><Coracao s={2} /></PopIn>
        </>
      );
    },
  },
  // 15 · item 3: "Terceira: a oração de quem não tem mais palavras. Só chora." — ovelha no chão do quarto
  {
    de: T.P3a - 0.2, fundo: "quarto", cx: 700, cam: leve(1.12, 1.22, 540, 1260),
    hud: (a) => <Cabec a={a} t={T.P3a - 0.15} n="3" l1="QUEM NÃO TEM PALAVRAS" l2="SÓ CHORA" t2={M.soP - 0.1} tam2={140} />,
    cena: (a) => <CenaOvelhaChao a={a} luz={0} expr={a > M.palavras ? "chora" : "triste"} />,
  },
  // 16 · "Romanos oito diz que quando você não sabe orar, o próprio Espírito intercede com gemidos"
  {
    de: T.P3b - 0.12, fundo: "quarto", cx: 700, cam: leve(1.0, 1.08, 540, 1200),
    hud: (a) => (
      <>
        <Quadro x={540} y={470} rot={-1.5} k={pk(a, M.espirito - 0.2, 0.3)} larg={820} linhas={[
          { t: "O PRÓPRIO ESPÍRITO", tam: 84 },
          { t: "INTERCEDE", tam: 136, cor: VERDE, k: pk(a, M.intercede - 0.1, 0.3) },
        ]} />
        {a > M.oito && <Etiqueta texto="ROMANOS 8:26" de={q(M.oito)} x={560} y={780} tam={66} rot={3} cor={COR.papelClaro} fundo={VERM} />}
      </>
    ),
    cena: (a) => (
      <>
        <CenaOvelhaChao a={a} luz={ir(a, M.espirito - 0.2, M.explicar, 0.1, 0.8)} expr="chora" />
        <Gemido a={a} t={M.gemidos - 0.1} x={540} y={980} />
      </>
    ),
  },
  // 17 · "Seu choro já é oração. E Deus ouve choro." — mãos levantadas, luz aumentando, lágrimas sobem
  {
    de: T.P3c - 0.12, fundo: "quarto", cx: 700, cam: (a, de, ate) => [ir(a, de, ate, 1.05, 1.0), 540, 1150],
    hud: (a) => (
      <Quadro x={540} y={460} rot={1.5} k={pk(a, T.P3c - 0.05, 0.3)} linhas={[
        { t: "SEU CHORO", tam: 104 },
        { t: "JÁ É ORAÇÃO", tam: 132, cor: VERDE, k: pk(a, M.oracao3 - 0.1, 0.3) },
      ]} />
    ),
    cena: (a) => {
      const maos = ir(a, T.P3c, M.oracao3 + 0.4, 0, 1, Easing.out(Easing.cubic));
      return (
        <>
          <CenaOvelhaChao a={a} luz={ir(a, T.P3c, M.choro2, 0.8, 1.2)} maos={maos} expr={a > M.deus3 ? "doce" : "chora"} />
          {[0, 1, 2, 3].map((i) => {
            const t0 = M.choro + i * 0.35;
            if (a < t0) return null;
            const p = Math.min(1, (a - t0) / 1.8);
            return <g key={i} opacity={1 - p} transform={`translate(${470 + i * 45} ${1000 - 600 * p})`}><Lagrima s={0.9} luz={1} /></g>;
          })}
          <Brilhos a={a} pts={a > M.choro2 ? [[380, 820, 18], [700, 760, 20], [540, 640, 16]] : []} />
        </>
      );
    },
  },
  // 18 · "Deus não ouve oração bonita. Ouve coração sincero." — mãe e filho abraçados, luz da manhã
  {
    de: T.F1 - 0.15, fundo: "nenhum", cam: leve(1.0, 1.07, 540, 1150),
    hud: (a) => (
      <Quadro x={540} y={460} rot={-2} k={pk(a, T.F1 - 0.05, 0.3)} larg={820} linhas={[
        { t: "DEUS OUVE", tam: 104 },
        { t: "CORAÇÃO", tam: 140, cor: VERM, k: pk(a, M.coracao - 0.1, 0.3) },
        { t: "SINCERO", tam: 120, k: pk(a, M.sincero - 0.1, 0.3) },
      ]} />
    ),
    cena: (a) => (
      <>
        <Comodo parede="#f3e4c4" piso="#c29a72" janela={{ x: 540, y: 820, ceu: "#fbe6a8" }} />
        <Halo x={540} y={820} r={440} op={0.5} />
        <Ps id="m18" a={a} x={460} y={1600} s={1.5} {...MAE} expr="sorri" vira={0.45} maoD={[150, -190]} maoE={[-40, -150]} />
        <Ps id="f18" a={a + 1} x={620} y={1600} s={1.05} {...FILHO} expr="sorri" vira={-0.5} maoE={[-110, -170]} maoD={[30, -150]} ss={amassa(a, [T.F1 + 0.2], 0.06)} />
        <PopIn a={a} t={M.coracao} x={560} y={1000 + quica(a, 8)} s={1}><Coracao s={2.4} /></PopIn>
        <Brilhos a={a} pts={a > M.sincero ? [[340, 1020, 16], [780, 1000, 18], [560, 880, 14]] : []} />
      </>
    ),
  },
  // 19 · "Comenta EU QUERO que eu te mando Gênesis explicado, de graça."
  {
    de: T.F2 - 0.15, fundo: "ceuClaro", cx: 700, cam: () => [1, 540, 960], html: CTA2.html,
    hud: (a) => <>{CTA2.hud(a)}<Brilhos a={a} pts={a > M.graca2 ? [[190, 700, 16], [900, 1020, 18], [170, 1080, 14]] : []} /></>,
    cena: () => null,
  },
];

/** homem ajoelhado no banco, corrente do pulso até a argola no chão; `quebra` 0→1 parte a corrente */
function CenaCorrente({ a, quebra }: { a: number; quebra: number }) {
  const solto = quebra > 0.05;
  const x = 540, y = 1600, s = 1.45;
  const pulso: Pt = solto ? [x + 110 * s, y - 330 * s] : [x + 60 * s, y - 170 * s];
  return (
    <>
      <Comodo parede={solto ? "#f3e4c4" : "#bdb2a2"} piso="#8a6a58" />
      <Feixe x={540} k={ir(quebra, 0, 0.3, 0, 1)} larg={320} />
      <Ps id="ho" a={a} x={x} y={y} s={s} {...HOMEM} expr={solto ? "sorri" : "olhos-fechados"} vira={0} {...(solto ? ALTO : { maoE: [-14, -210] as Pt, maoD: [60, -170] as Pt })}
        ss={amassa(a, [M.solta + 0.05], 0.1)} />
      <Em x={540} y={1700} s={1.1}><Banco /></Em>
      <Em x={900} y={1560} s={1}><Argola /></Em>
      {quebra < 1 && <Corrente p0={pulso} p1={[900, 1520]} quebra={quebra} elos={10} ceda={solto ? 0 : 90} />}
      {!solto && <Pulseira x={pulso[0]} y={pulso[1]} s={1} />}
      <Veu k={0.25 * (1 - ir(quebra, 0, 0.3, 0, 1))} />
      <Impacto a={a} de={M.solta} x={pulso[0]} y={pulso[1]} r={150} n={12} />
      {solto && <Brilhos a={a} pts={[[300, 900, 18], [800, 880, 20], [540, 760, 16]]} />}
    </>
  );
}

/** câmera vertical: zoom z em torno de (x,y) */
const camCssV = ([z, x, y]: Cam): React.CSSProperties => {
  const cx = Math.min(Math.max(x, 540 / z), 1080 - 540 / z);
  const cy = Math.min(Math.max(y, 960 / z), 1920 - 960 / z);
  return { transform: `translate(540px, 960px) scale(${z}) translate(${-cx}px, ${-cy}px)`, transformOrigin: "0 0" };
};

const Cena: React.FC<{ p: Plano; a: number; ate: number }> = ({ p, a, ate }) => {
  const cam = p.cam ? p.cam(a, p.de, ate) : ([1, 540, 960] as Cam);
  const esc = p.escuro?.(a) ?? 0;
  const fundo = p.fundo ?? "ceuClaro";
  return (
    <AbsoluteFill style={{ background: COR.papel, overflow: "hidden" }}>
      <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920, ...camCssV(cam) }}>
        {fundo !== "nenhum" && <Fundo n={fundo === "quarto" || fundo === "patio" || fundo === "acampamento" ? `ep15/${fundo}` : fundo} cx={p.cx ?? 1180} />}
        <svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
          {esc > 0 && <rect x={-400} y={-400} width={1880} height={2720} fill="#1c1a2a" opacity={esc} />}
          {p.cena(a)}
        </svg>
      </div>
    </AbsoluteFill>
  );
};

export const Curto3: React.FC<{ semAudio?: boolean }> = ({ semAudio }) => {
  const a = useCurrentFrame() / FPS;
  let i = 0;
  while (i + 1 < PLANOS.length && PLANOS[i + 1].de <= a) i++;
  const p = PLANOS[i], ate = PLANOS[i + 1]?.de ?? DURACAO;
  const flash = ir(a, p.de, p.de + 0.12, 0.35, 0);
  return (
    <AbsoluteFill style={{ background: COR.papel }}>
      <svg width={0} height={0} style={{ position: "absolute" }}><TintaDefs /><Defs2 /></svg>
      <Cena p={p} a={a} ate={ate} />
      {p.html?.(a)}
      <svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
        {p.hud?.(a)}
        <LegendaCorrida a={a} />
        {i > 0 && flash > 0 && <rect width={1080} height={1920} fill="#fffaf0" opacity={flash} />}
      </svg>
      <Papel />
      {!semAudio && <Audio src={staticFile("curtos/03-tres-oracoes/mix.wav")} />}
    </AbsoluteFill>
  );
};

/** início de cada plano (para folhas de contato) */
export const INICIOS_CURTO3 = PLANOS.map((p) => p.de);
/** capa vertical: mãe orando ao lado da cama, título menor e centralizado */
export const CapaCurto3: React.FC = () => {
  const a = 5;
  return (
    <AbsoluteFill style={{ background: COR.papel, overflow: "hidden" }}>
      <svg width={0} height={0} style={{ position: "absolute" }}><TintaDefs ferver={false} /><Defs2 /></svg>
      <svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0 }}>
        <g transform="translate(540 1200) scale(0.8) translate(-470 -1250)">
          <CenaMaeCama a={a} luz={0.55} />
        </g>
        <Quadro x={540} y={600} rot={-2} larg={700} linhas={[
          { t: "3 ORAÇÕES", tam: 120 },
          { t: "QUE DEUS", tam: 80 },
          { t: "SEMPRE OUVE", tam: 104, cor: VERDE },
        ]} />
      </svg>
      <Papel />
    </AbsoluteFill>
  );
};
