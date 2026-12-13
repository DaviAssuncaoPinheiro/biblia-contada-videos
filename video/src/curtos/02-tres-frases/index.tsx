// Curto 02 — "3 frases que a Bíblia manda você nunca falar no casamento" (vertical 1080x1920, 30 fps, ~86 s). ESTILO MASCOTE (v2).
// O casal (ELE e ELA) dentro de casa; a ovelha só aparece no pedido de envio. "EU QUERO" falado cedo (depois da 1ª frase) e no fim.
// Zona segura do Instagram/TikTok: nada importante acima de y=260 nem abaixo de y=1660.
import React from "react";
import { AbsoluteFill, Audio, Easing, Img, staticFile, useCurrentFrame } from "remotion";
import words from "../../../episodios/curto-02-tres-frases/audio/words.json";
import { COR, FONTE, TintaDefs, Etiqueta } from "../../estilo/tintaPapel";
import { Defs2 } from "../../estilo/v2/base";
import { amassa } from "../../estilo/dinamica";
import { Ov, Ps } from "../../episodios/14-trombetas-nao-sao-o-fim/comum";
import { Halo, Chama, Zzz } from "../../episodios/14-trombetas-nao-sao-o-fim/elenco";
import { Brilhos, Em, Impacto, Xis, ir, q } from "../../episodios/04-como-vai-ser-o-ceu/kit";
import { PopIn, pk } from "../../episodios/07-juizo-final/fx";
import { Celular as Celular5, Aviaozinho } from "../../episodios/05-o-que-o-diabo-nao-pode/elenco";
import { Balao } from "../../episodios/05-o-que-o-diabo-nao-pode/comum";
import { Coracao } from "../../episodios/15-deus-guarda-suas-lagrimas/elenco";
import { Fundo, Papel, Quadro, Celular, Seta } from "../../stories/01-site/comum";
import { PEDRO2, PELE } from "../../estilo/v2/pessoa2";

export const FPS = 30;
type Pt = [number, number];
type Palavra = { text: string; start: number; end: number; block: string };
type Bloco = { id: string; start: number; end: number };
const W = words as { total: number; blocks: Bloco[]; words: Palavra[] };
export const DURACAO = Math.min(W.total + 0.6, 89.97);
export const QUADROS_CURTO2 = Math.round(DURACAO * FPS);
const norm = (s: string) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9-]/g, "");
/** início (s, absoluto) da n-ésima ocorrência da palavra no bloco */
const w = (b: string, txt: string, n = 1) => {
  const l = W.words.filter((x) => x.block === b && norm(x.text) === norm(txt));
  if (!l[n - 1]) throw new Error(`palavra não achada: ${b} ${txt} ${n}`);
  return l[n - 1].start;
};
const T = Object.fromEntries(W.blocks.map((b) => [b.id, b.start])) as Record<string, number>;
const fala = (a: number) => {
  const p = W.words.find((x) => a >= x.start && a <= x.end);
  return p ? 0.25 + 0.6 * Math.abs(Math.sin((a - p.start) * 15)) : 0;
};
const quica = (a: number, amp = 10, f = 1.6) => Math.sin(a * Math.PI * f) * amp;
const VERM = COR.verm, TINTA = COR.tinta, AMARELO = "#f6d98a", VERDE = "#3f7a52", L = "#3b2416";
const st = { stroke: L, strokeWidth: 5, strokeLinejoin: "round", strokeLinecap: "round" } as const;

// ------------------------------------------------------------------ marcas de tempo
const M = {
  nunca: w("H1", "nunca"), frases: w("H1", "frases"), casamento: w("H1", "casamento"), eH: w("H1", "E", 1), ouve: w("H1", "ouve"), dentro: w("H1", "dentro"), casa: w("H1", "casa"),
  voceP: w("P1a", "você"), nada: w("P1a", "nada"), direito: w("P1a", "direito"),
  correcao: w("P1b", "correção"), eDesp: w("P1b", "É", 2), desprezo: w("P1b", "desprezo"),
  doze: w("P1c", "doze"), ha: w("P1c", "há"), ferem: w("P1c", "ferem"), como: w("P1c", "como"), espada: w("P1c", "espada"), mas: w("P1c", "mas"), lingua: w("P1c", "língua"), traz: w("P1c", "traz"), cura: w("P1c", "cura"),
  todo: w("P1d", "todo"), dia: w("P1d", "dia"), uma: w("P1d", "uma"), para: w("P1d", "pára"), tentar: w("P1d", "tentar"),
  eu1: w("C1", "EU"), mando1: w("C1", "mando"), biblia1: w("C1", "Bíblia"), como1: w("C1", "como"), hist1: w("C1", "história"), facil1: w("C1", "fácil"), olha: w("C1", "olha"),
  tanto: w("P2a", "tanto"), faz: w("P2a", "faz"),
  resposta: w("P2b", "resposta"), pessoa: w("P2b", "pessoa"), dorme: w("P2b", "dorme"), masP: w("P2b", "mas"), embora: w("P2b", "embora"),
  quinze: w("P2c", "quinze"), aResp: w("P2c", "a"), branda: w("P2c", "branda"), desvia: w("P2c", "desvia"), furor: w("P2c", "furor"),
  grito: w("P2d", "grito"), morre2: w("P2d", "Morre", 2), indif: w("P2d", "indiferença"),
  divide: w("S1", "divide"), voceS: w("S1", "você"), sem: w("S1", "Sem"), nadaS: w("S1", "nada"), soS: w("S1", "Só"), manda2: w("S1", "manda", 2),
  mais: w("P3a", "mais"), perigosa: w("P3a", "perigosa"), euP: w("P3a", "eu"), casado: w("P3a", "casado"), voce3: w("P3a", "você"),
  quatro: w("P3b", "quatro"), naoS: w("P3b", "não"), nenhuma: w("P3b", "nenhuma"), destrua: w("P3b", "destrua"), soE: w("P3b", "só"), edifica: w("P3b", "edifica"),
  desouvir: w("P3c", "desouvir"), ela: w("P3c", "Ela"), morando: w("P3c", "morando"), casaF: w("P3c", "casa"),
  soF: w("F1", "só"), oracao: w("F1", "oração"), bonita: w("F1", "bonita"), domingo: w("F1", "domingo"), restaura: w("F1", "Restaura", 2), muda: w("F1", "muda"), conversa: w("F1", "conversa"), na: w("F1", "na"), segunda: w("F1", "segunda"),
  eu2: w("F2", "EU"), mando2: w("F2", "mando"), biblia2: w("F2", "Bíblia"), como2: w("F2", "como"), comeca2: w("F2", "Começa"), prim2: w("F2", "primeiro"), casal2: w("F2", "casal"),
};

// ------------------------------------------------------------------ elenco
const ELE = { ...PEDRO2, tunica: "#6f8fa8", faixa: "#3b4a5a" };
const ELA = { mulher: true, tunica: "#cf7f66", faixa: "#8a5631", cabeca: "nenhum" as const, cabeloTipo: "longo" as const, cabelo: "#4a2f1e", pele: PELE.clara };
const CRUZA = { maoE: [24, -176] as Pt, maoD: [-24, -186] as Pt };

// ------------------------------------------------------------------ peças
/** cômodo da casa: parede + rodapé + piso (chão começa em y=1300) */
const Comodo: React.FC<{ parede?: string; piso?: string; janela?: { x: number; y?: number; ceu?: string }; quadro?: Pt; porta?: { x: number }; luminaria?: number }> = ({ parede = "#e6cfa9", piso = "#b08660", janela, quadro, porta, luminaria }) => (
  <g>
    <rect x={-400} y={-400} width={1880} height={1720} fill={parede} />
    {[-200, 80, 360, 640, 920, 1200].map((x) => <path key={x} d={`M${x} -400 L${x} 1300`} stroke="#fff7ea" strokeWidth={46} opacity={0.14} />)}
    <rect x={-400} y={1300} width={1880} height={1100} fill={piso} />
    {[1390, 1500, 1640, 1800].map((y, i) => <path key={y} d={`M-400 ${y} L1480 ${y}`} stroke={L} strokeWidth={3} opacity={0.22 - i * 0.03} />)}
    <rect x={-400} y={1282} width={1880} height={30} fill="#8a5631" {...st} strokeWidth={4} />
    {janela && (
      <g transform={`translate(${janela.x} ${janela.y ?? 800})`} {...st}>
        <rect x={-150} y={-190} width={300} height={380} rx={10} fill={janela.ceu ?? "#bfe0f2"} />
        <path d="M0 -190 L0 190 M-150 0 L150 0" />
        <rect x={-172} y={186} width={344} height={24} rx={6} fill="#a37450" />
        <path d="M-150 -190 C-110 -80 -170 60 -150 190 L-196 190 L-196 -190 Z" fill="#c96a52" />
        <path d="M150 -190 C110 -80 170 60 150 190 L196 190 L196 -190 Z" fill="#c96a52" />
      </g>
    )}
    {quadro && (
      <g transform={`translate(${quadro[0]} ${quadro[1]}) rotate(-3)`} {...st}>
        <rect x={-90} y={-70} width={180} height={140} rx={6} fill="#a37450" />
        <rect x={-70} y={-52} width={140} height={104} fill="#fffaf0" strokeWidth={3} />
        <g transform="translate(0 6)"><Coracao s={1.3} /></g>
      </g>
    )}
    {porta && (
      <g transform={`translate(${porta.x} 1300)`} {...st}>
        <rect x={-170} y={-640} width={340} height={640} fill="#8a5631" />
        <rect x={-146} y={-616} width={292} height={616} fill="#26243a" />
        <circle cx={60} cy={-520} r={3} fill="#fff7d8" stroke="none" /><circle cx={-70} cy={-440} r={2.4} fill="#fff7d8" stroke="none" /><circle cx={10} cy={-380} r={2} fill="#fff7d8" stroke="none" />
        <path d="M146 -616 L250 -560 L250 30 L146 0 Z" fill="#a37450" />
        <circle cx={166} cy={-290} r={10} fill="#edbd4f" strokeWidth={3} />
      </g>
    )}
    {luminaria !== undefined && (
      <g transform={`translate(${luminaria} 0)`} {...st}>
        <path d="M0 -400 L0 760" strokeWidth={4} />
        <path d="M-90 850 Q-80 760 0 760 Q80 760 90 850 Z" fill="#edbd4f" />
        <ellipse cx={0} cy={856} rx={40} ry={16} fill="#fff7d8" />
      </g>
    )}
  </g>
);
/** véu escuro por cima da cena (noite / clima pesado) */
const Veu: React.FC<{ k: number; cor?: string }> = ({ k, cor = "#4a4a80" }) => (k > 0.001 ? <rect x={-400} y={-400} width={1880} height={2720} fill={cor} opacity={k} style={{ mixBlendMode: "multiply" }} /> : null);
/** mesa de jantar (centro do tampo na origem) */
const Mesa: React.FC<{ w?: number; a?: number; vapor?: boolean }> = ({ w = 720, a = 0, vapor }) => (
  <g stroke={TINTA} strokeWidth={5} strokeLinejoin="round">
    <path d={`M${-w / 2 + 40} 20 L${-w / 2 + 50} 250 M${w / 2 - 40} 20 L${w / 2 - 50} 250`} strokeWidth={22} stroke="#7a4f2e" />
    <path d={`M${-w / 2} -16 L${w / 2} -16 L${w / 2 + 10} 34 L${-w / 2 - 10} 34 Z`} fill="#a37450" />
    <path d={`M${-w / 2 + 6} -18 L${w / 2 - 6} -18 L${w / 2 - 20} 70 Q${w / 4} 84 0 70 Q${-w / 4} 84 ${-w / 2 + 20} 70 Z`} fill="#f3e2bd" />
    <ellipse cx={-170} cy={-24} rx={76} ry={15} fill="#fffaf0" />
    <ellipse cx={170} cy={-24} rx={76} ry={15} fill="#fffaf0" />
    <path d="M-214 -30 Q-170 -72 -126 -30 Z M126 -30 Q170 -72 214 -30 Z" fill="#d9a35f" />
    <path d="M-22 -22 L-16 -84 L16 -84 L22 -22 Z" fill="#b5654f" />
    {vapor && [-170, 170].map((x, i) => (
      <g key={x} fill="none" stroke="#fffaf0" strokeWidth={6} strokeLinecap="round" opacity={0.75}>
        <path d={`M${x - 18} -84 q${10 * Math.sin(a * 3 + i)} -26 0 -52 q${-10 * Math.sin(a * 3 + i)} -26 0 -50`} />
        <path d={`M${x + 18} -90 q${-10 * Math.sin(a * 3.4 + i)} -26 0 -52 q${10 * Math.sin(a * 3.4 + i)} -26 0 -44`} />
      </g>
    ))}
  </g>
);
/** sofá de largura `w`: encosto (atrás das pessoas) e assento (na frente) */
const SofaFundo: React.FC<{ w: number }> = ({ w }) => (
  <g {...st}>
    <rect x={-w / 2} y={-360} width={w} height={300} rx={46} fill="#8fb0a6" />
    <path d={`M0 -350 L0 -120`} strokeWidth={3} opacity={0.4} />
  </g>
);
const SofaFrente: React.FC<{ w: number }> = ({ w }) => (
  <g {...st}>
    <rect x={-w / 2 - 20} y={-170} width={w + 40} height={150} rx={34} fill="#7b9c92" />
    <rect x={-w / 2 - 70} y={-260} width={96} height={250} rx={40} fill="#8fb0a6" />
    <rect x={w / 2 - 26} y={-260} width={96} height={250} rx={40} fill="#8fb0a6" />
    <path d={`M${-w / 2 + 10} -10 L${-w / 2 + 10} 20 M${w / 2 - 10} -10 L${w / 2 - 10} 20`} strokeWidth={16} stroke="#7a4f2e" />
  </g>
);
/** cama vista de frente: cabeceira + travesseiros (atrás) e coberta (na frente) */
const CamaFundo: React.FC = () => (
  <g {...st}>
    <rect x={-430} y={-560} width={860} height={420} rx={50} fill="#a37450" />
    <rect x={-380} y={-430} width={330} height={150} rx={50} fill="#fffaf0" />
    <rect x={50} y={-430} width={330} height={150} rx={50} fill="#fffaf0" />
  </g>
);
const CamaFrente: React.FC<{ a: number }> = ({ a }) => (
  <g {...st}>
    <path d={`M-450 -210 C-300 ${-262 - 6 * Math.sin(a * 1.6)} -120 -250 0 -226 C120 ${-250 - 6 * Math.sin(a * 1.6 + 1)} 300 -262 450 -210 L470 160 L-470 160 Z`} fill="#7fa3c4" />
    <path d="M-450 -210 C-300 -262 -120 -250 0 -226 C120 -250 300 -262 450 -210 L452 -160 C300 -206 120 -196 0 -172 C-120 -196 -300 -206 -452 -160 Z" fill="#fffaf0" />
    <path d="M0 -172 L0 150" strokeWidth={3} opacity={0.35} />
  </g>
);
/** casinha (base no chão, centro na origem) */
const Casinha: React.FC<{ luz?: number; racha?: number }> = ({ luz = 1, racha = 0 }) => (
  <g {...st}>
    <rect x={150} y={-640} width={70} height={150} fill="#b5654f" />
    <rect x={-300} y={-420} width={600} height={420} fill="#f3e2bd" />
    <path d="M-360 -410 L0 -690 L360 -410 Z" fill="#b5654f" />
    <rect x={-230} y={-250} width={140} height={250} rx={8} fill="#8a5631" />
    <circle cx={-112} cy={-120} r={8} fill="#edbd4f" strokeWidth={3} />
    <rect x={20} y={-320} width={210} height={180} rx={8} fill={luz > 0.5 ? "#f6d98a" : "#8fa6b8"} />
    <path d="M125 -320 L125 -140 M20 -230 L230 -230" />
    {racha > 0 && <path d="M40 -640 L-10 -520 L50 -430 L-30 -300 L40 -190 L-20 -90 L20 0" fill="none" stroke={VERM} strokeWidth={12} strokeDasharray={760} strokeDashoffset={760 * (1 - racha)} />}
  </g>
);
/** espada (ponta para +x, centro na origem) */
const Espada: React.FC = () => (
  <g {...st}>
    <path d="M-60 -16 L150 -10 L196 0 L150 10 L-60 16 Z" fill="#dfe5ea" />
    <path d="M-50 -5 L150 -3" stroke="#fff" strokeWidth={3} opacity={0.8} />
    <rect x={-80} y={-50} width={20} height={100} rx={6} fill="#edbd4f" />
    <rect x={-136} y={-13} width={56} height={26} rx={6} fill="#8a5631" />
    <circle cx={-146} cy={0} r={15} fill="#edbd4f" />
  </g>
);
/** vaso com flor (base na origem) */
const Vaso: React.FC = () => (
  <g {...st}>
    <path d="M0 -70 C-6 -110 10 -130 0 -168" fill="none" />
    <path d="M0 -120 q26 -10 30 12" fill="#5f8a4e" />
    {[0, 72, 144, 216, 288].map((r) => <ellipse key={r} cx={0} cy={-190} rx={12} ry={20} fill="#f2b7a6" transform={`rotate(${r} 0 -168)`} />)}
    <circle cx={0} cy={-168} r={11} fill="#edbd4f" />
    <path d="M-30 -72 L30 -72 L42 0 L-42 0 Z" fill="#7fa3c4" />
    <path d="M-34 -52 L34 -52" strokeWidth={3} opacity={0.5} />
  </g>
);
/** mala (base na origem) */
const Mala: React.FC = () => (
  <g {...st}>
    <path d="M-34 -150 Q-34 -186 0 -186 Q34 -186 34 -150" fill="none" strokeWidth={10} />
    <rect x={-100} y={-150} width={200} height={150} rx={18} fill="#8a5631" />
    <path d="M-100 -96 L100 -96" />
    <rect x={-70} y={-150} width={22} height={150} fill="#5a3923" strokeWidth={3} />
    <rect x={48} y={-150} width={22} height={150} fill="#5a3923" strokeWidth={3} />
  </g>
);
const Tijolo: React.FC = () => <rect x={-52} y={-26} width={104} height={52} rx={6} fill="#c9744f" {...st} />;
/** curativo em X (centro na origem) */
const Curativo: React.FC = () => (
  <g {...st} strokeWidth={4}>
    <rect x={-52} y={-15} width={104} height={30} rx={14} fill="#f3d9b8" transform="rotate(35)" />
    <rect x={-52} y={-15} width={104} height={30} rx={14} fill="#f3d9b8" transform="rotate(-35)" />
  </g>
);
/** tela do celular com texto */
const Fone: React.FC<{ txt: string[]; cor?: string }> = ({ txt, cor = TINTA }) => (
  <Celular5>
    {txt.map((t, i) => <text key={i} y={-30 + i * 40} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={t.length > 7 ? 24 : 30} fill={cor}>{t}</text>)}
  </Celular5>
);

// ------------------------------------------------------------------ texto de apoio (embaixo, centro)
type Ap = { t: number; txt: string; ate?: number };
const APOIO: Ap[] = [
  { t: T.P1b, txt: "ISSO NÃO É *CORREÇÃO*" },
  { t: M.eDesp - 0.05, txt: "É *DESPREZO*", ate: T.P1c - 0.1 },
  { t: T.P1d, txt: "QUEM OUVE ISSO *TODO DIA*…" },
  { t: M.uma - 0.05, txt: "…UMA HORA *PARA DE TENTAR*", ate: T.C1 - 0.1 },
  { t: T.P2b, txt: "SILÊNCIO TAMBÉM É *RESPOSTA*" },
  { t: M.pessoa - 0.08, txt: "DORME DO *SEU LADO*…" },
  { t: M.masP - 0.05, txt: "…MAS POR DENTRO *JÁ FOI EMBORA*", ate: T.P2c - 0.1 },
  { t: T.P2d, txt: "CASAMENTO NÃO MORRE *SÓ DE GRITO*" },
  { t: M.morre2 - 0.05, txt: "MORRE DE *INDIFERENÇA*", ate: T.S1 - 0.1 },
  { t: M.sem - 0.05, txt: "*SEM* EXPLICAR NADA" },
  { t: M.soS - 0.05, txt: "*SÓ MANDA*", ate: T.P3a - 0.15 },
  { t: T.P3c, txt: "TEM FRASE QUE NÃO DÁ PRA *DESOUVIR*" },
  { t: M.ela - 0.05, txt: "ELA FICA *MORANDO NA CASA*", ate: T.F1 - 0.1 },
  { t: T.F1, txt: "DEUS NÃO RESTAURA CASAMENTO…" },
  { t: M.soF - 0.05, txt: "…SÓ COM *ORAÇÃO BONITA* NO DOMINGO" },
  { t: M.restaura - 0.05, txt: "RESTAURA QUANDO *MUDA A CONVERSA*…" },
  { t: M.na - 0.05, txt: "…NA *SEGUNDA*", ate: T.F2 - 0.12 },
];
const APOIO_F = APOIO.map((x, i) => {
  const prox = APOIO[i + 1]?.t ?? Infinity;
  const ate = Math.min(x.ate ?? Infinity, prox - 0.03);
  return { ...x, ate, emenda: ate >= prox - 0.03 };
});
const partes = (s: string) => s.split("*").map((p, i) => ({ p, d: i % 2 === 1 })).filter((x) => x.p);
const Apoio: React.FC<{ a: number }> = ({ a }) => {
  const i = APOIO_F.findIndex((x) => a >= x.t - 0.03 && a < x.ate);
  if (i < 0) return null;
  const x = APOIO_F[i];
  const n = x.txt.replace(/\*/g, "").length;
  const tam = Math.min(66, 980 / (n * 0.5 + 1.1));
  const k = pk(a, x.t, 0.28);
  const sai = x.emenda ? 1 : ir(a, x.ate - 0.12, x.ate, 1, 0);
  const wd = n * tam * 0.5 + tam * 1.1, h = tam * 1.36, rot = i % 2 ? 1.2 : -1.4;
  return (
    <g filter="url(#tinta)" transform={`translate(540 1585) rotate(${rot}) scale(${0.65 + 0.35 * Math.min(1.1, k)})`} opacity={Math.min(1, k * 2) * sai}>
      <path d={`M${-wd / 2 - 4} ${-h / 2 + 3} L${wd / 2 + 2} ${-h / 2 - 2} L${wd / 2 + 5} ${h / 2 + 1} L${-wd / 2 - 2} ${h / 2 + 4} Z`} fill={COR.papelClaro} stroke={TINTA} strokeWidth={5} strokeLinejoin="round" />
      <text x={0} y={tam * 0.36} fontFamily={FONTE.titulo} fontSize={tam} textAnchor="middle" letterSpacing={1}>
        {partes(x.txt).map((p, j) => <tspan key={j} fill={p.d ? VERM : TINTA}>{p.p}</tspan>)}
      </text>
    </g>
  );
};

/** cabeçalho de item: selo com o número + quadro com a frase */
const Cabec: React.FC<{ a: number; t: number; n: string; l1: string; l2: string; t2?: number; tam2?: number }> = ({ a, t, n, l1, l2, t2, tam2 = 84 }) => {
  const k = pk(a, t, 0.34);
  if (k <= 0.001) return null;
  return (
    <g>
      <Quadro x={570} y={430} rot={-1.5} k={k} linhas={[{ t: l1, tam: 64 }, { t: l2, tam: tam2, cor: VERM, k: t2 === undefined ? 1 : pk(a, t2, 0.3) }]} />
      <g transform={`translate(120 300) rotate(-8) scale(${pk(a, t + 0.12, 0.34)})`} filter="url(#tintaFixa)">
        <circle r={86} fill={VERM} stroke={TINTA} strokeWidth={8} />
        <text y={42} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={124} fill={COR.papelClaro}>{n}</text>
      </g>
    </g>
  );
};

/** balão de fala capturado do site (imagem real da página), ampliado para fora do celular */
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

/** "COMENTA EU QUERO" + celular com a gravação do site (usado cedo e no fim) */
type Fala = { t: number; arq: string; x: number; y: number; larg: number; rot: number; ate?: number };
const cta = (t0: number, tEu: number, tMando: number, tBib: number, tComo: number, clipes: { arq: string; de: number; ini?: number; vel?: number }[], falas: Fala[]) => ({
  html: (a: number) => (
    <>
      <Celular a={a} x={350} y={570} larg={380} k={ir(a, t0 - 0.1, t0 + 0.35, 0, 1, Easing.out(Easing.back(1.2)))} rot={ir(a, t0, t0 + 0.6, 5, 1.5)} clipes={clipes.map((c) => ({ ...c, pasta: SITE }))} />
      {falas.map((f, i) => <FalaSite key={i} a={a} {...f} />)}
    </>
  ),
  hud: (a: number) => (
    <>
      <Quadro x={540} y={400} rot={-2} k={pk(a, tBib - 0.1, 0.3)} fundo={AMARELO} larg={760} linhas={[
        { t: "A BÍBLIA CONTADA", tam: 82 },
        { t: "COMO HISTÓRIA", tam: 106, cor: VERM, k: pk(a, tComo - 0.12, 0.3) },
      ]} />
      <g transform={`translate(540 1390) rotate(-3) scale(${1 + 0.04 * Math.sin(Math.max(0, a - tEu) * 7)})`}>
        <Quadro x={0} y={0} rot={0} k={pk(a, t0 - 0.05, 0.32)} fundo={VERM} pad={30} linhas={[
          { t: "COMENTA", tam: 70, cor: COR.papelClaro },
          { t: "EU QUERO", tam: 140, cor: COR.papelClaro, k: pk(a, tEu - 0.05, 0.3) },
        ]} />
      </g>
      <Quadro x={520} y={1606} rot={1.5} k={pk(a, tMando - 0.1, 0.3)} pad={20} linhas={[{ t: "QUE EU TE MANDO", tam: 54 }]} />
      <Seta x0={850} y0={1540} x1={900} y1={1650} curva={-0.3} k={ir(a, tEu + 0.1, tEu + 0.45, 0, 1)} />
    </>
  ),
});
// cedo: o primeiro casal jogando a culpa um no outro (Gn 3:12-13); fim: "finalmente alguém igual a mim" (Gn 2:23)
const CTA1 = cta(T.C1, M.eu1, M.mando1, M.biblia1, M.como1, [{ arq: "K1", de: M.eu1 + 0.2, ini: 0.07, vel: 1.25 }], [
  { t: M.hist1 - 0.05, arq: "fala_adao_culpa", x: 50, y: 560, larg: 620, rot: -2, ate: M.olha - 0.1 },
  { t: M.facil1 + 0.25, arq: "fala_eva", x: 410, y: 975, larg: 620, rot: 2, ate: M.olha - 0.1 },
]);
const CTA2 = cta(T.F2, M.eu2, M.mando2, M.biblia2, M.como2, [
  { arq: "K2A", de: M.eu2 + 0.2, ini: 0, vel: 1.2 },
  { arq: "K2B", de: M.comeca2 - 0.1, ini: 0.07, vel: 1.2 },
], [{ t: M.prim2 - 0.05, arq: "fala_adao_feliz", x: 230, y: 640, larg: 620, rot: -2 }]);

// ------------------------------------------------------------------ planos
type Cam = [number, number, number];
type Plano = { de: number; html?: (a: number) => React.ReactNode; fundo?: string; cx?: number; escuro?: (a: number) => number; cam?: (a: number, de: number, ate: number) => Cam; cena: (a: number) => React.ReactNode; hud?: (a: number) => React.ReactNode };
const leve = (z0 = 1, z1 = 1.06, x = 540, y = 1100): Plano["cam"] => (a, de, ate) => [ir(a, de, ate, z0, z1), x, y];

/** mesa de jantar com o casal: `junto` 0 = de costas um pro outro · 1 = de frente, mãos se aproximando */
const CenaJantar: React.FC<{ a: number; junto: number; manha?: boolean; vira?: number }> = ({ a, junto, manha, vira = 0 }) => {
  const v = 0.95 - 1.75 * junto + 0.05 * vira;
  return (
    <>
      <Comodo parede={manha ? "#f3e4c4" : "#d9bd95"} piso={manha ? "#c29a72" : "#a87b55"} janela={manha ? { x: 540, y: 640, ceu: "#fbe6a8" } : undefined} luminaria={manha ? undefined : 540} quadro={manha ? undefined : [900, 760]} />
      {manha && <Halo x={540} y={640} r={420} op={0.45} />}
      <Ps id="jm" a={a} x={225} y={1520} s={1.5} {...ELE} expr={junto > 0.5 ? "sorri" : "firme"} vira={-v} {...(junto > 0.5 ? { maoD: [70 + 62 * junto, -120] as Pt, maoE: [-60, -128] as Pt } : CRUZA)} />
      <Ps id="jf" a={a + 0.5} x={855} y={1520} s={1.5} {...ELA} expr={junto > 0.5 ? "sorri" : "triste"} vira={v} {...(junto > 0.5 ? { maoE: [-70 - 62 * junto, -120] as Pt, maoD: [60, -128] as Pt } : CRUZA)} />
      <Em x={540} y={1440} s={1.12}><Mesa w={780} a={a} vapor={manha} /></Em>
    </>
  );
};

const PLANOS: Plano[] = [
  // 1 · gancho: "A Bíblia manda você nunca falar três frases no casamento." — mesa de jantar, casal de costas, pratos intocados
  {
    de: 0, fundo: "nenhum", cam: leve(1.0, 1.06, 540, 1150),
    hud: (a) => {
      const b = 1 + 0.14 * ir(a, M.nunca - 0.05, M.nunca + 0.12, 0, 1) * ir(a, M.nunca + 0.12, M.nunca + 0.5, 1, 0);
      return (
        <Quadro x={540} y={480} rot={-2} k={1} larg={840} linhas={[
          { t: "3 FRASES", tam: 132 },
          { t: "QUE A BÍBLIA MANDA", tam: 70 },
          { t: "NUNCA FALAR", tam: 124, cor: VERM, k: b },
          { t: "NO CASAMENTO", tam: 92 },
        ]} />
      );
    },
    cena: (a) => (
      <>
        <CenaJantar a={a} junto={0} vira={Math.sin(a * 1.4)} />
        <Veu k={0.22} />
        <PopIn a={a} t={M.frases} x={540} y={1130 + quica(a, 6)} s={1}><Coracao s={2.8} racha /></PopIn>
      </>
    ),
  },
  // 2 · "E a primeira você ouve dentro da sua casa."
  {
    de: M.eH - 0.1, fundo: "ceuTarde", cx: 960, escuro: () => 0.42,
    cam: (a) => [ir(a, M.eH, M.casa + 0.6, 1.0, 1.2, Easing.inOut(Easing.cubic)), 600, 1250],
    hud: (a) => (
      <Quadro x={540} y={450} rot={1.5} k={pk(a, M.eH - 0.05, 0.3)} linhas={[
        { t: "E A 1ª VOCÊ OUVE", tam: 84 },
        { t: "DENTRO DA SUA CASA", tam: 84, cor: VERM, k: pk(a, M.dentro - 0.1, 0.3) },
      ]} />
    ),
    cena: (a) => (
      <>
        <rect x={-400} y={1560} width={1880} height={800} fill="#6f8a5a" />
        <path d="M-400 1560 L1480 1560" stroke={L} strokeWidth={5} />
        <Em x={540} y={1580} s={1.25}><g transform={`rotate(${Math.sin(a * 40) * 0.6 * ir(a, M.ouve, M.ouve + 0.2, 0, 1)})`}><Casinha /></g></Em>
        <Halo x={696} y={1292} r={170} op={0.5} />
        <Balao x={640} y={940} texto={"#@!%"} k={pk(a, M.ouve - 0.05, 0.3)} tam={96} cauda={[40, 250]} cor={VERM} rot={4} />
        <Impacto a={a} de={M.casa} x={696} y={1292} r={150} n={10} />
      </>
    ),
  },
  // 3 · frase 1: "Primeira: 'você nunca faz nada direito.'"
  {
    de: T.P1a - 0.2, fundo: "nenhum", cam: leve(1.12, 1.2, 540, 1250),
    hud: (a) => <Cabec a={a} t={T.P1a - 0.15} n="1" l1="“VOCÊ NUNCA FAZ" l2="NADA DIREITO”" t2={M.nada - 0.1} />,
    cena: (a) => {
      const fal = a > M.voceP - 0.1;
      return (
        <>
          <Comodo janela={{ x: 880, y: 860 }} quadro={[330, 800]} />
          <Veu k={0.16} />
          <Ps id="a1" a={a} x={290} y={1480} s={1.3} {...ELE} expr={fal ? "clama" : "firme"} boca={fal ? fala(a) : undefined} dedoD maoD={[128, -236]} maoE={[-70, -160]} incl={fal ? Math.sin(a * 11) * 0.03 : 0} vira={0.6} />
          <Ps id="b1" a={a + 0.4} x={800} y={1480} s={1.22} {...ELA} expr="triste" incl={0.1 * ir(a, M.voceP, M.direito + 0.3, 0, 1)} vira={-0.25} olho={[-6, 14]} maoE={[-30, -150]} maoD={[30, -150]}
            ss={amassa(a, [M.direito], 0.1)} lagrima={ir(a, M.direito, M.direito + 0.5, 0, 1)} />
          <Impacto a={a} de={M.direito} x={720} y={1080} r={110} />
        </>
      );
    },
  },
  // 4 · "Isso não é correção. É desprezo." — perto dela
  {
    de: T.P1b - 0.12, fundo: "nenhum", cam: (a, de, ate) => [ir(a, de, ate, 1.22, 1.34), 720, 1220],
    hud: (a) => (
      <>
        <Quadro x={540} y={470} rot={-2} k={pk(a, T.P1b, 0.3) * (1 - ir(a, M.eDesp - 0.15, M.eDesp, 0, 1))} pad={28} linhas={[{ t: "CORREÇÃO", tam: 110 }]} />
        {a < M.eDesp && <Xis a={a} de={M.correcao + 0.25} cx={540} cy={470} tam={230} sw={22} />}
        <Quadro x={540} y={480} rot={-5} k={pk(a, M.desprezo - 0.05, 0.3)} fundo={VERM} pad={30} linhas={[{ t: "DESPREZO", tam: 150, cor: COR.papelClaro }]} />
      </>
    ),
    cena: (a) => (
      <>
        <Comodo janela={{ x: 880, y: 860 }} quadro={[330, 800]} />
        <Veu k={0.16 + 0.2 * ir(a, M.eDesp, M.desprezo + 0.3, 0, 1)} />
        <Ps id="a2" a={a} x={290} y={1480} s={1.3} {...ELE} expr="firme" vira={-0.7} {...CRUZA} />
        <Ps id="b2" a={a + 0.4} x={800} y={1480} s={1.22} {...ELA} expr={a > M.desprezo ? "chora" : "triste"} incl={0.1} vira={-0.2} olho={[-4, 14]} maoE={[-30, -150]} maoD={[30, -150]} lagrima={1}
          ss={amassa(a, [M.desprezo], 0.08)} />
      </>
    ),
  },
  // 5 · "Provérbios 12 diz: há palavras que ferem como espada" — a palavra vira espada
  {
    de: T.P1c - 0.12, fundo: "nenhum", cam: leve(1.0, 1.06, 540, 1250),
    hud: (a) => (
      <>
        <Quadro x={540} y={520} rot={-1.5} k={pk(a, T.P1c, 0.3)} larg={820} pad={38} linhas={[
          { t: "PROVÉRBIOS 12 DIZ:", tam: 58, mao: true },
          { t: "“HÁ PALAVRAS", tam: 96, k: pk(a, M.ha - 0.1, 0.3) },
          { t: "QUE FEREM", tam: 124, cor: VERM, k: pk(a, M.ferem - 0.1, 0.3) },
          { t: "COMO ESPADA”", tam: 96, k: pk(a, M.como - 0.1, 0.3) },
        ]} />
        {a > M.doze && <Etiqueta texto="PROVÉRBIOS 12:18" de={q(M.doze + 0.3)} x={590} y={850} tam={60} rot={3} cor={COR.papelClaro} fundo={VERM} />}
      </>
    ),
    cena: (a) => {
      const hit = M.espada + 0.12;
      const k = ir(a, M.como - 0.1, hit, 0, 1, Easing.in(Easing.quad));
      const ex = 470 + 150 * k, ey = 1150 + 70 * k;
      return (
        <>
          <Comodo parede="#cdbfa6" />
          <Veu k={0.45} />
          <Ps id="a3" a={a} x={230} y={1520} s={1.3} {...ELE} expr="clama" boca={fala(a)} dedoD maoD={[120, -230]} maoE={[-70, -160]} vira={0.6} />
          <Ps id="b3" a={a + 0.4} x={840} y={1520} s={1.3} {...ELA} expr={a > hit ? "chora" : "triste"} vira={-0.3} incl={a > hit ? 0.12 : 0.04} olho={[-8, 8]} lagrima={a > hit ? 1 : 0}
            ss={amassa(a, [hit], 0.14)} frente={<g transform="translate(0 -196)"><Coracao s={1.7} racha={a > hit} /></g>} />
          {a > M.ferem - 0.1 && a < hit + 0.5 && <Em x={ex} y={ey} s={(0.7 + 0.4 * k) * Math.min(1, pk(a, M.ferem - 0.1, 0.3))} rot={16} op={1 - ir(a, hit + 0.25, hit + 0.5, 0, 1)}><Espada /></Em>}
          <Impacto a={a} de={hit} x={830} y={1270} r={130} n={10} />
        </>
      );
    },
  },
  // 6 · "mas a língua dos sábios traz cura."
  {
    de: M.mas - 0.1, fundo: "gloria", cx: 960, cam: leve(1.0, 1.06, 540, 1150),
    hud: (a) => (
      <Quadro x={540} y={500} rot={1.5} k={pk(a, M.mas - 0.05, 0.3)} larg={800} pad={38} linhas={[
        { t: "“MAS A LÍNGUA", tam: 84 },
        { t: "DOS SÁBIOS", tam: 84, k: pk(a, M.lingua + 0.2, 0.3) },
        { t: "TRAZ CURA”", tam: 132, cor: VERDE, k: pk(a, M.traz - 0.1, 0.3) },
      ]} />
    ),
    cena: (a) => {
      const cur = a > M.cura;
      return (
        <>
          <Halo x={540} y={1180} r={340 + 20 * Math.sin(a * 2)} op={0.7} />
          <Ps id="a4" a={a} x={230} y={1540} s={1.35} {...ELE} expr="fala" boca={fala(a) * 0.7} maoD={[104, -196]} maoE={[-66, -128]} vira={0.6} />
          <Ps id="b4" a={a + 0.4} x={850} y={1540} s={1.35} {...ELA} expr={cur ? "sorri" : "triste"} vira={-0.5} olho={[-10, 0]} />
          <Em x={540} y={1150 + quica(a, 6)} s={1}><g transform={`scale(${1 + 0.12 * pk(a, M.cura, 0.4)})`}><Coracao s={4.4} racha={!cur} /></g></Em>
          <PopIn a={a} t={M.cura} x={540} y={1140 + quica(a, 6)} s={1.5}><Curativo /></PopIn>
          <Brilhos a={a} pts={cur ? [[330, 980, 18], [760, 1000, 20], [690, 1320, 14], [390, 1300, 14]] : []} />
        </>
      );
    },
  },
  // 7 · "Quem ouve isso todo dia, uma hora pára de tentar." — ela tenta arrumar e desiste
  {
    de: T.P1d - 0.12, fundo: "nenhum", cam: leve(1.12, 1.22, 540, 1250),
    hud: (a) => (
      <>
        {["SEG", "TER", "QUA", "QUI", "SEX"].map((d, i) => {
          const t = T.P1d + 0.1 + i * 0.34;
          return a > t ? <Etiqueta key={d} texto={d} de={q(t)} x={150 + i * 195} y={520 + (i % 2) * 36} tam={62} rot={i % 2 ? 3 : -4} cor={COR.papelClaro} fundo={i === 4 ? VERM : "#2b1d17"} /> : null;
        })}
        <Quadro x={540} y={700} rot={-2} k={pk(a, M.todo - 0.1, 0.3) * (1 - ir(a, M.uma - 0.15, M.uma, 0, 1))} pad={22} linhas={[{ t: "“NADA DIREITO…”", tam: 70, cor: VERM }]} />
      </>
    ),
    cena: (a) => {
      const des = ir(a, M.para - 0.05, M.para + 0.35, 0, 1, Easing.out(Easing.cubic));
      const cai = ir(a, M.para + 0.1, M.tentar + 0.2, 0, 1, Easing.in(Easing.quad));
      const chao = M.tentar + 0.2;
      return (
        <>
          <Comodo janela={{ x: 240, y: 900 }} />
          <Veu k={0.14 + 0.2 * des} />
          <Ps id="b5" a={a} x={480} y={1500} s={1.4} {...ELA} expr={des > 0.3 ? "olhos-fechados" : "triste"} incl={0.14 * des} vira={0.35} olho={[10, 6]}
            maoD={[100 - 34 * des, -214 + 90 * des]} maoE={[-66 + 0 * des, -128]} ss={[1, 1 - 0.05 * des]} lagrima={des} />
          {cai < 1
            ? <Em x={650 + 120 * cai} y={1235 - 20 * (1 - des) + 230 * cai} s={0.9} rot={70 * cai}><Vaso /></Em>
            : <Em x={770} y={1520} s={0.9} rot={96}><Vaso /></Em>}
          <Impacto a={a} de={chao} x={790} y={1500} r={110} />
        </>
      );
    },
  },
  // 8 · "Comenta EU QUERO que eu te mando a Bíblia contada como história, fácil de entender. E olha a segunda."
  {
    de: T.C1 - 0.12, fundo: "ceuClaro", cx: 700, cam: () => [1, 540, 960],
    html: CTA1.html,
    hud: (a) => (
      <>
        {CTA1.hud(a)}
        <Quadro x={540} y={900} rot={2} k={pk(a, M.olha - 0.12, 0.3)} pad={30} linhas={[{ t: "E OLHA", tam: 96 }, { t: "A SEGUNDA…", tam: 116, cor: VERM }]} />
      </>
    ),
    cena: () => null,
  },
  // 9 · frase 2: "Segunda: 'tanto faz.'"
  {
    de: T.P2a - 0.2, fundo: "nenhum", cam: leve(1.12, 1.2, 540, 1250),
    hud: (a) => <Cabec a={a} t={T.P2a - 0.15} n="2" l1="A SEGUNDA:" l2="“TANTO FAZ”" t2={M.tanto - 0.1} tam2={124} />,
    cena: (a) => {
      const tf = a > M.tanto - 0.05;
      return (
        <>
          <Comodo parede="#d7c9ad" janela={{ x: 200, y: 880 }} quadro={[780, 820]} />
          <Veu k={0.14} />
          <Ps id="b6" a={a} x={280} y={1480} s={1.25} {...ELA} expr={a > M.faz + 0.15 ? "triste" : "fala"} boca={a < M.tanto - 0.2 ? 0.5 + 0.3 * Math.sin(a * 16) : undefined} vira={0.6} maoD={[104, -200]} maoE={[-66, -128]} ss={amassa(a, [M.faz + 0.1], 0.08)} />
          <Balao x={330} y={850} texto={"A GENTE PODE\nCONVERSAR?"} k={pk(a, T.P2a - 0.1, 0.3) * (1 - ir(a, M.faz + 0.2, M.faz + 0.4, 0, 0.55))} tam={50} cauda={[-30, 140]} />
          <Ps id="a6" a={a + 0.4} x={810} y={1480} s={1.25} {...ELE} expr="calmo" vira={0.85} maoD={[84, -196]} maoE={[-60, -128]} olho={[20, 6]}
            objD={<g transform="rotate(8) scale(0.6)"><Fone txt={["…"]} /></g>} />
          <Balao x={760} y={900} texto={"TANTO FAZ."} k={pk(a, M.tanto - 0.05, 0.3)} tam={62} cauda={[50, 120]} cor="#6f6a7a" rot={3} />
          {tf && <Impacto a={a} de={M.faz} x={420} y={1150} r={90} />}
        </>
      );
    },
  },
  // 10 · "Silêncio também é resposta."
  {
    de: T.P2b - 0.12, fundo: "nenhum", cam: (a, de, ate) => [ir(a, de, ate, 1.1, 1.2), 540, 1150],
    cena: (a) => (
      <>
        <Comodo parede="#d7c9ad" janela={{ x: 200, y: 880 }} quadro={[780, 820]} />
        <Veu k={0.3} />
        <Ps id="b7" a={a} x={280} y={1480} s={1.25} {...ELA} expr="triste" vira={0.6} olho={[14, 0]} />
        <Ps id="a7" a={a + 0.4} x={810} y={1480} s={1.25} {...ELE} expr="olhos-fechados" vira={0.85} {...CRUZA} />
        <g transform={`translate(545 ${790 + quica(a, 6, 0.8)})`}>
          <Balao x={0} y={0} texto={"      "} k={pk(a, T.P2b, 0.3)} tam={120} cauda={[150, 200]} rot={2} />
          {[0, 1, 2].map((i) => <circle key={i} cx={-90 + i * 90} cy={8} r={22 * pk(a, T.P2b + 0.25 + i * 0.3, 0.3)} fill={i === 2 ? VERM : TINTA} />)}
        </g>
      </>
    ),
  },
  // 11 · "A pessoa dorme do seu lado, mas por dentro já foi embora." — quarto, noite
  {
    de: M.pessoa - 0.1, fundo: "nenhum", cam: leve(1.06, 1.16, 540, 1250),
    cena: (a) => {
      const vai = ir(a, M.masP + 0.2, M.embora + 0.7, 0, 1, Easing.inOut(Easing.cubic));
      return (
        <>
          <Comodo parede="#bfb3c9" piso="#8a6a58" janela={{ x: 540, y: 560, ceu: "#26243a" }} />
          <circle cx={590} cy={500} r={34} fill="#efe6c8" stroke={L} strokeWidth={4} />
          <Em x={540} y={1560} s={1}><CamaFundo /></Em>
          <Ps id="b8" a={a} x={340} y={1560} s={1.2} {...ELA} expr="triste" vira={-0.1} olho={[0, -22]} maoE={[-40, -150]} maoD={[40, -150]} lagrima={ir(a, M.masP, M.embora, 0, 1)} />
          <Ps id="a8" a={a + 0.4} x={740} y={1560} s={1.2} {...ELE} expr="calmo" vira={0.9} olho={[20, 10]} maoD={[84, -200]} maoE={[-40, -150]}
            objD={<g transform="rotate(8) scale(0.6)"><Fone txt={["…"]} /></g>} />
          <Em x={540} y={1560} s={1}><CamaFrente a={a} /></Em>
          <Veu k={0.5} cor="#3d3d78" />
          <Halo x={850} y={1300} r={120} cor="#cfe6ff" op={0.5} />
          <PopIn a={a} t={M.dorme} x={900} y={1000} s={1.5}><Zzz a={a} cor="#cfe6ff" /></PopIn>
          {vai > 0 && vai < 1 && (
            <g opacity={0.5 * Math.sin(vai * Math.PI) + 0.25 * (1 - vai)}>
              <Ps id="a8g" a={a} x={740 + 420 * vai} y={1560 - 150 * vai} s={1.2} {...ELE} tunica="#dfe9f5" faixa="#b9c8dc" expr="calmo" vira={0.9} />
            </g>
          )}
        </>
      );
    },
  },
  // 12 · "Provérbios 15: a resposta branda desvia o furor."
  {
    de: T.P2c - 0.12, fundo: "ceuClaro", cx: 1180, cam: leve(1.0, 1.05, 540, 1100),
    hud: (a) => (
      <>
        <Quadro x={540} y={520} rot={1.5} k={pk(a, T.P2c, 0.3)} larg={820} pad={38} linhas={[
          { t: "PROVÉRBIOS 15:", tam: 58, mao: true },
          { t: "“A RESPOSTA", tam: 92, k: pk(a, M.aResp - 0.1, 0.3) },
          { t: "BRANDA", tam: 140, cor: VERDE, k: pk(a, M.branda - 0.1, 0.3) },
          { t: "DESVIA O FUROR”", tam: 88, k: pk(a, M.desvia - 0.1, 0.3) },
        ]} />
        {a > M.quinze && <Etiqueta texto="PROVÉRBIOS 15:1" de={q(M.quinze + 0.3)} x={590} y={850} tam={60} rot={3} cor={COR.papelClaro} fundo={VERM} />}
      </>
    ),
    cena: (a) => {
      const fogo = 1 - ir(a, M.desvia, M.furor + 0.4, 0, 1, Easing.inOut(Easing.cubic));
      const voa = ir(a, M.branda, M.desvia + 0.3, 0, 1, Easing.inOut(Easing.cubic));
      return (
        <>
          <Ps id="a9" a={a} x={250} y={1540} s={1.35} {...ELE} expr={fogo > 0.4 ? "firme" : "calmo"} vira={0.6} {...(fogo > 0.4 ? CRUZA : {})} />
          {fogo > 0.02 && <Em x={250} y={965} s={2.2 * fogo}><Chama a={a} /></Em>}
          <Ps id="b9" a={a + 0.4} x={830} y={1540} s={1.35} {...ELA} expr={a > M.branda - 0.2 ? "fala" : "calmo"} boca={a > M.branda - 0.2 && a < M.desvia ? 0.4 : undefined} vira={-0.6} maoE={[-104, -196]} maoD={[60, -128]} />
          {a > M.branda && voa < 1 && <Em x={700 - 380 * voa} y={1180 - 120 * Math.sin(voa * Math.PI)} s={1}><Coracao s={2.2} /></Em>}
          <Brilhos a={a} pts={fogo < 0.1 ? [[160, 1040, 16], [350, 1010, 14], [260, 930, 12]] : []} />
        </>
      );
    },
  },
  // 13 · "Casamento não morre só de grito. Morre de indiferença." — sofá, cada um numa ponta
  {
    de: T.P2d - 0.12, fundo: "nenhum", cam: (a) => [ir(a, M.morre2 - 0.1, M.indif + 1.0, 1.24, 1.08, Easing.inOut(Easing.cubic)), 540, 1250],
    cena: (a) => {
      const af = ir(a, M.morre2, M.indif + 1.2, 0, 1, Easing.inOut(Easing.cubic));
      const wS = 620 + 300 * af;
      return (
        <>
          <Comodo parede="#d7c9ad" quadro={[540, 760]} />
          <Em x={540} y={1500} s={1}><SofaFundo w={wS} /></Em>
          <Ps id="a10" a={a} x={540 - wS / 2 + 110} y={1500} s={1.15} {...ELE} expr={af > 0.2 ? "olhos-fechados" : "clama"} boca={af > 0.2 ? undefined : 0.6 + 0.3 * Math.sin(a * 18)} vira={af > 0.2 ? -0.85 : 0.6} {...(af > 0.2 ? CRUZA : { maoD: [100, -230] as Pt, maoE: [-70, -160] as Pt })} />
          <Ps id="b10" a={a + 0.4} x={540 + wS / 2 - 110} y={1500} s={1.15} {...ELA} expr={af > 0.2 ? "triste" : "clama"} boca={af > 0.2 ? undefined : 0.6 + 0.3 * Math.sin(a * 17 + 1)} vira={af > 0.2 ? 0.85 : -0.6} {...(af > 0.2 ? CRUZA : { maoE: [-100, -230] as Pt, maoD: [70, -160] as Pt })} />
          <Em x={540} y={1500} s={1}><SofaFrente w={wS} /></Em>
          <Balao x={540} y={900} texto={"AAAH!"} k={pk(a, T.P2d + 0.15, 0.3) * (1 - ir(a, M.morre2 - 0.15, M.morre2, 0, 1))} tam={110} cauda={[0, 150]} cor={VERM} rot={-3} />
          <Veu k={0.42 * af} cor="#5a5a70" />
          <PopIn a={a} t={M.morre2} x={540} y={1180 + 90 * af} s={1}><Coracao s={2.6} racha cor={af > 0.6 ? "#9a8f96" : "#d8604a"} /></PopIn>
        </>
      );
    },
  },
  // 14 · "Manda pra quem divide a casa com você. Sem explicar nada. Só manda."
  {
    de: T.S1 - 0.12, fundo: "ceuClaro", cx: 1180, cam: leve(1.0, 1.05, 540, 1200),
    hud: (a) => (
      <>
        <Quadro x={540} y={480} rot={-2} k={pk(a, T.S1 - 0.05, 0.3)} linhas={[
          { t: "MANDA PRA QUEM", tam: 92 },
          { t: "DIVIDE A CASA", tam: 118, cor: VERM, k: pk(a, M.divide - 0.1, 0.3) },
          { t: "COM VOCÊ", tam: 100, k: pk(a, M.voceS - 0.25, 0.3) },
        ]} />
        <Seta x0={690} y0={760} x1={930} y1={840} curva={-0.25} k={ir(a, M.voceS, M.voceS + 0.35, 0, 1)} />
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
          <Em x={940} y={1560} s={0.5}><Casinha /></Em>
          <Ov a={a} x={440} y={1530} s={1.9} expr="fala" boca={fala(a)} olho={[18, -16]} maoE={[-60, -90]} maoD={[86, -150]}
            objD={<g transform="rotate(10) scale(0.62)"><Fone txt={["ENVIAR"]} cor={VERM} /></g>} />
          {voo(T.S1 + 0.15, "v1")}{voo(M.soS, "v2")}
          <Impacto a={a} de={T.S1 + 1.3} x={940} y={1380} r={90} />
          <Impacto a={a} de={M.soS + 1.15} x={940} y={1380} r={90} />
          <PopIn a={a} t={T.S1 + 1.3} x={940} y={1150 + quica(a, 8)} s={1}><Coracao s={2} /></PopIn>
        </>
      );
    },
  },
  // 15 · frase 3: "Terceira, a mais perigosa: 'eu me arrependo de ter casado com você.'"
  {
    de: T.P3a - 0.2, fundo: "nenhum", cam: leve(1.1, 1.2, 540, 1250),
    hud: (a) => (
      <>
        <Cabec a={a} t={T.P3a - 0.15} n="3" l1="“ME ARREPENDO DE TER" l2="CASADO COM VOCÊ”" t2={M.casado - 0.1} />
        {a > M.mais - 0.1 && a < M.euP && <Etiqueta texto="A MAIS PERIGOSA" de={q(M.mais - 0.1)} x={560} y={640} tam={70} rot={3} cor={COR.papelClaro} fundo={VERM} />}
      </>
    ),
    cena: (a) => {
      const dito = a > M.euP - 0.05;
      return (
        <>
          <Comodo parede="#cdbfa6" porta={{ x: 800 }} quadro={[260, 820]} />
          <Ps id="b11" a={a} x={270} y={1490} s={1.25} {...ELA} expr={a > M.voce3 ? "chora" : dito ? "espanto" : "triste"} vira={0.5} olho={[14, 0]} maoE={[-30, -160]} maoD={[30, -160]} lagrima={a > M.voce3 ? 1 : 0}
            ss={amassa(a, [M.voce3 + 0.1], 0.12)} />
          <Em x={590} y={1520} s={1}><Mala /></Em>
          <Ps id="a11" a={a + 0.4} x={790} y={1480} s={1.25} {...ELE} expr={dito ? "clama" : "firme"} boca={dito ? fala(a) : undefined} vira={dito ? -0.5 : 0.8} maoE={[-70, -140]} maoD={[60, -128]} />
          <Veu k={0.14 + 0.3 * ir(a, M.euP, M.voce3 + 0.4, 0, 1)} />
          <Impacto a={a} de={M.voce3 + 0.1} x={330} y={1100} r={130} n={10} />
        </>
      );
    },
  },
  // 16 · "Efésios 4 manda não sair da boca nenhuma palavra que destrua"
  {
    de: T.P3b - 0.12, fundo: "ceuTarde", cx: 960, escuro: (a) => 0.2 + 0.25 * ir(a, M.destrua, M.destrua + 0.4, 0, 1), cam: leve(1.0, 1.05, 540, 1150),
    hud: (a) => (
      <>
        <Quadro x={540} y={520} rot={-1.5} k={pk(a, T.P3b, 0.3)} larg={840} pad={38} linhas={[
          { t: "EFÉSIOS 4 MANDA:", tam: 58, mao: true },
          { t: "“NÃO SAIA DA BOCA", tam: 82, k: pk(a, M.naoS - 0.1, 0.3) },
          { t: "NENHUMA PALAVRA", tam: 82, k: pk(a, M.nenhuma - 0.1, 0.3) },
          { t: "QUE DESTRUA”", tam: 124, cor: VERM, k: pk(a, M.destrua - 0.1, 0.3) },
        ]} />
        {a > M.quatro && <Etiqueta texto="EFÉSIOS 4:29" de={q(M.quatro + 0.3)} x={600} y={860} tam={62} rot={3} cor={COR.papelClaro} fundo={VERM} />}
      </>
    ),
    cena: (a) => {
      const hit = M.destrua + 0.1;
      const k = ir(a, M.nenhuma, hit, 0, 1, Easing.in(Easing.quad));
      const trem = a > hit && a < hit + 0.5 ? Math.sin(a * 60) * 8 * (1 - (a - hit) / 0.5) : 0;
      return (
        <>
          <rect x={-400} y={1620} width={1880} height={800} fill="#6f7a52" />
          <path d="M-400 1620 L1480 1620" stroke={L} strokeWidth={5} />
          <Em x={600 + trem} y={1640} s={0.92} rot={2.5 * ir(a, hit, hit + 0.4, 0, 1)}><Casinha luz={a > hit ? 0 : 1} racha={ir(a, hit, hit + 0.45, 0, 1)} /></Em>
          {a > M.nenhuma - 0.2 && a < hit + 0.3 && <Balao x={120 + 330 * k} y={1200 + 60 * k} texto={"#@!%"} k={Math.min(1, pk(a, M.nenhuma - 0.2, 0.3)) * (1 - ir(a, hit + 0.1, hit + 0.3, 0, 1))} tam={78} cauda={[150, 60]} cor={COR.papelClaro} fundo="#2b1d17" rot={-6} />}
          <Impacto a={a} de={hit} x={560} y={1260} r={170} n={12} />
        </>
      );
    },
  },
  // 17 · "só a que edifica."
  {
    de: M.soE - 0.1, fundo: "gloria", cx: 960, cam: leve(1.0, 1.06, 540, 1150),
    hud: (a) => (
      <Quadro x={540} y={520} rot={1.5} k={pk(a, M.soE - 0.05, 0.3)} pad={38} linhas={[
        { t: "“SÓ A QUE", tam: 96 },
        { t: "EDIFICA”", tam: 160, cor: VERDE, k: pk(a, M.edifica - 0.1, 0.3) },
      ]} />
    ),
    cena: (a) => (
      <>
        <Halo x={600} y={1300} r={420 + 20 * Math.sin(a * 2)} op={0.7} />
        <rect x={-400} y={1620} width={1880} height={800} fill="#8fae6e" />
        <path d="M-400 1620 L1480 1620" stroke={L} strokeWidth={5} />
        <Em x={600} y={1640} s={0.92}><Casinha /></Em>
        {[[150, 1594], [262, 1594], [206, 1540]].map(([x, y], i) => <PopIn key={i} a={a} t={M.edifica - 0.1 + i * 0.22} x={x} y={y} s={1.05}><Tijolo /></PopIn>)}
        <PopIn a={a} t={M.edifica + 0.5} x={600} y={900 + quica(a, 8)} s={1}><Coracao s={2.4} /></PopIn>
        <Brilhos a={a} pts={a > M.edifica ? [[300, 1120, 16], [900, 1100, 18], [880, 1420, 14]] : []} />
      </>
    ),
  },
  // 18 · "Tem frase que não dá pra desouvir. Ela fica morando na casa." — a frase ecoa em balões que não somem
  {
    de: T.P3c - 0.12, fundo: "nenhum", cam: leve(1.06, 1.14, 540, 1200),
    cena: (a) => {
      const mora = ir(a, M.ela, M.morando + 0.5, 0, 1, Easing.inOut(Easing.cubic));
      const bal: { t: number; de: Pt; ate: Pt; tam: number; rot: number }[] = [
        { t: T.P3c + 0.1, de: [600, 760], ate: [790, 1180], tam: 44, rot: -4 },
        { t: T.P3c + 0.55, de: [300, 560], ate: [300, 700], tam: 38, rot: 5 },
        { t: T.P3c + 1.0, de: [780, 480], ate: [800, 520], tam: 32, rot: -3 },
        { t: M.desouvir, de: [700, 980], ate: [640, 1330], tam: 30, rot: 6 },
      ];
      return (
        <>
          <Comodo parede="#cdbfa6" janela={{ x: 800, y: 760, ceu: "#8f9cc0" }} />
          <Em x={790} y={1520} s={0.72}><SofaFundo w={560} /><SofaFrente w={560} /></Em>
          <Ps id="b12" a={a} x={330} y={1500} s={1.35} {...ELA} expr="triste" vira={0.2} incl={0.06} olho={[6, 10]} maoE={[-56, -300]} maoD={[56, -300]} lagrima={1} />
          <Veu k={0.32} />
          {bal.map((b, i) => {
            const k = pk(a, b.t, 0.3);
            if (k <= 0.01) return null;
            const x = b.de[0] + (b.ate[0] - b.de[0]) * mora, y = b.de[1] + (b.ate[1] - b.de[1]) * mora + quica(a + i, 10, 0.9) * (1 - mora);
            return <Balao key={i} x={x} y={y} texto={"ME ARREPENDO\nDE TER CASADO…"} k={k} tam={b.tam} cauda={[i % 2 ? 60 : -60, b.tam * 2.4]} cor={COR.papelClaro} fundo="#2b1d17" rot={b.rot} />;
          })}
        </>
      );
    },
  },
  // 19 · "Deus não restaura casamento só com oração bonita no domingo."
  {
    de: T.F1 - 0.15, fundo: "gloria", cx: 960, cam: leve(1.0, 1.06, 540, 1150),
    hud: (a) => (a > M.bonita ? <Etiqueta texto="DOMINGO" de={q(M.bonita + 0.1)} x={540} y={520} tam={110} rot={-3} cor={TINTA} fundo={AMARELO} /> : null),
    cena: (a) => (
      <>
        <Halo x={540} y={1100} r={380 + 20 * Math.sin(a * 2)} op={0.7} />
        <Ps id="a13" a={a} x={320} y={1540} s={1.45} {...ELE} expr="olhos-fechados" maoE={[-12, -196]} maoD={[12, -196]} vira={-0.15} />
        <Ps id="b13" a={a + 0.4} x={760} y={1540} s={1.45} {...ELA} expr="olhos-fechados" maoE={[-12, -196]} maoD={[12, -196]} vira={0.15} />
        <Em x={540} y={820 + quica(a, 6)} s={1}><Coracao s={3} racha /></Em>
        <PopIn a={a} t={M.soF} x={780} y={760} rot={10}><text textAnchor="middle" fontFamily={FONTE.titulo} fontSize={130} fill={VERM} stroke={COR.papelClaro} strokeWidth={10} paintOrder="stroke">SÓ?</text></PopIn>
      </>
    ),
  },
  // 20 · "Restaura quando muda a conversa na segunda." — a mesma mesa do começo, agora de frente
  {
    de: M.restaura - 0.1, fundo: "nenhum", cam: leve(1.0, 1.07, 540, 1150),
    hud: (a) => (a > M.na ? <Etiqueta texto="SEGUNDA" de={q(M.na)} x={540} y={330} tam={104} rot={-3} cor={COR.papelClaro} fundo={VERDE} /> : null),
    cena: (a) => {
      const j = ir(a, M.restaura, M.muda + 0.3, 0.55, 1, Easing.out(Easing.cubic));
      return (
        <>
          <CenaJantar a={a} junto={j} manha />
          <Balao x={290} y={820} texto={"ME PERDOA?"} k={pk(a, M.muda - 0.05, 0.3)} tam={60} cauda={[-40, 120]} />
          <Balao x={810} y={860} texto={"PERDOO."} k={pk(a, M.conversa + 0.15, 0.3)} tam={60} cauda={[40, 110]} cor={VERDE} rot={3} />
          <PopIn a={a} t={M.segunda} x={540} y={1180 + quica(a, 8)} s={1}><Coracao s={2.8} /></PopIn>
          <Brilhos a={a} pts={a > M.segunda ? [[420, 1100, 16], [660, 1080, 18], [540, 1020, 14]] : []} />
        </>
      );
    },
  },
  // 21 · "Comenta EU QUERO que eu te mando a Bíblia contada como história. Começa pelo primeiro casal."
  {
    de: T.F2 - 0.15, fundo: "ceuClaro", cx: 700, cam: () => [1, 540, 960], html: CTA2.html,
    hud: (a) => (
      <>
        {CTA2.hud(a)}
        <PopIn a={a} t={M.casal2} x={850} y={640 + quica(a, 8)} s={1}><Coracao s={1.5} /></PopIn>
        <Brilhos a={a} pts={a > M.casal2 ? [[190, 700, 16], [900, 1020, 18], [170, 1080, 14]] : []} />
      </>
    ),
    cena: () => null,
  },
];

/** câmera vertical: zoom z em torno de (x,y) */
const camCssV = ([z, x, y]: Cam): React.CSSProperties => {
  const cx = Math.min(Math.max(x, 540 / z), 1080 - 540 / z);
  const cy = Math.min(Math.max(y, 960 / z), 1920 - 960 / z);
  return { transform: `translate(540px, 960px) scale(${z}) translate(${-cx}px, ${-cy}px)`, transformOrigin: "0 0" };
};

const Cena: React.FC<{ p: Plano; a: number; ate: number }> = ({ p, a, ate }) => {
  const cam = p.cam ? p.cam(a, p.de, ate) : ([1, 540, 960] as Cam);
  const esc = p.escuro?.(a) ?? 0;
  return (
    <AbsoluteFill style={{ background: COR.papel, overflow: "hidden" }}>
      <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920, ...camCssV(cam) }}>
        {p.fundo !== "nenhum" && <Fundo n={p.fundo ?? "ceuClaro"} cx={p.cx ?? 1180} />}
        <svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
          {esc > 0 && <rect x={-400} y={-400} width={1880} height={2720} fill="#1c1a2a" opacity={esc} />}
          {p.cena(a)}
        </svg>
      </div>
    </AbsoluteFill>
  );
};

export const Curto2: React.FC<{ semAudio?: boolean }> = ({ semAudio }) => {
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
        <Apoio a={a} />
        {i > 0 && flash > 0 && <rect width={1080} height={1920} fill="#fffaf0" opacity={flash} />}
      </svg>
      <Papel />
      {!semAudio && <Audio src={staticFile("curtos/02-tres-frases/mix.wav")} />}
    </AbsoluteFill>
  );
};

/** início de cada plano (para folhas de contato) */
export const INICIOS_CURTO2 = PLANOS.map((p) => p.de);
/** capa vertical: o casal de costas na mesa, título curto e centralizado */
export const CapaCurto2: React.FC = () => {
  const a = 5;
  return (
    <AbsoluteFill style={{ background: COR.papel, overflow: "hidden" }}>
      <svg width={0} height={0} style={{ position: "absolute" }}><TintaDefs ferver={false} /><Defs2 /></svg>
      <svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0 }}>
        <g transform="translate(540 1180) scale(0.86) translate(-540 -1250)">
          <CenaJantar a={a} junto={0} />
          <Em x={540} y={1130} s={1}><Coracao s={2.8} racha /></Em>
        </g>
        <Veu k={0.22} />
        <Quadro x={540} y={560} rot={-2} larg={720} linhas={[
          { t: "3 FRASES", tam: 116 },
          { t: "PRA NUNCA FALAR", tam: 84, cor: VERM },
          { t: "NO CASAMENTO", tam: 76 },
        ]} />
      </svg>
      <Papel />
    </AbsoluteFill>
  );
};
