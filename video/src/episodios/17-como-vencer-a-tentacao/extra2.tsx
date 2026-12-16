// Peças extras da PARTE 2 do ep. 17 (pausa "eu quero", item 2 "CORRE", pedido "corri").
// O CELULAR grande com as telas do app "Bíblia Contada — De Gênesis a Apocalipse" (desenhadas em código, sem gravação),
// balões de comentário, calendário, cartões riscados, mesinha de conversa e linha de chegada.
// Regras: origem indicada em cada peça; o corpo do celular leva o filtro #tinta, a TELA fica nítida (legível, como tela de verdade).
import React from "react";
import { COR, FONTE } from "../../estilo/tintaPapel";
import { Ovelha, Pt } from "../../estilo/personagens";

const T = COR.tinta;
const c01 = (x: number) => Math.min(1, Math.max(0, x));
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;

// =====================================================================================================================
// CELULAR GRANDE
// =====================================================================================================================
export const CEL_W = 400, CEL_H = 820;
/** área da tela (coordenadas de conteúdo 0..SW × 0..SH) */
export const SW = 368, SH = 788;
const APP = { topo: "#7a3528", topo2: "#5e2820", fundo: "#f6edd8", cartao: "#fffaf0", cinza: "#b9ab92", marca: "#f6d55c" };

/** Celular grande: origem = centro; `children` desenhados nas coordenadas da tela (0..368 × 0..788). luz 0..1 = brilho da tela. */
export const CelularGrande: React.FC<{ id: string; children?: React.ReactNode; luz?: number }> = ({ id, children, luz = 1 }) => {
  const x0 = -CEL_W / 2, y0 = -CEL_H / 2;
  return (
    <g>
      <g filter="url(#tinta)" strokeLinejoin="round">
        <rect x={x0 + 14} y={y0 + 18} width={CEL_W} height={CEL_H} rx={60} fill={T} opacity={0.25} />
        <rect x={x0} y={y0} width={CEL_W} height={CEL_H} rx={60} fill="#2f2a2e" stroke={T} strokeWidth={8} />
        <rect x={x0 - 8} y={y0 + 170} width={10} height={70} rx={4} fill="#2f2a2e" stroke={T} strokeWidth={4} />
        <rect x={CEL_W / 2 - 2} y={y0 + 200} width={10} height={110} rx={4} fill="#2f2a2e" stroke={T} strokeWidth={4} />
      </g>
      <clipPath id={`${id}t`}><rect x={x0 + 16} y={y0 + 16} width={SW} height={SH} rx={44} /></clipPath>
      <g clipPath={`url(#${id}t)`}>
        <g transform={`translate(${x0 + 16} ${y0 + 16})`}>
          <rect x={0} y={0} width={SW} height={SH} fill="#15121a" />
          <g opacity={luz}>{children}</g>
        </g>
        <path d={`M${x0 + 16} ${y0 + 140} L${x0 + 180} ${y0 + 16} L${x0 + 250} ${y0 + 16} L${x0 + 16} ${y0 + 230} Z`} fill="#ffffff" opacity={0.07} />
      </g>
      <rect x={-56} y={y0 + 26} width={112} height={26} rx={13} fill="#15121a" />
      <circle cx={34} cy={y0 + 39} r={5} fill="#3a3550" />
    </g>
  );
};

/** barra de status + topo do app */
export const TopoApp: React.FC<{ titulo: string; voltar?: boolean; cor?: string }> = ({ titulo, voltar = true, cor = APP.topo }) => (
  <g>
    <rect x={0} y={0} width={SW} height={112} fill={cor} />
    <text x={34} y={30} fontFamily={FONTE.corrido} fontSize={20} fill={COR.papelClaro}>9:41</text>
    <g transform={`translate(${SW - 70} 14)`} fill="none" stroke={COR.papelClaro} strokeWidth={2.4}>
      <rect x={0} y={0} width={34} height={16} rx={4} /><rect x={4} y={4} width={22} height={8} fill={COR.papelClaro} stroke="none" /><path d="M36 5 l0 6" />
    </g>
    {voltar && <path d="M30 78 l-12 -12 l12 -12" stroke={COR.papelClaro} strokeWidth={5} fill="none" strokeLinecap="round" strokeLinejoin="round" transform="translate(4 0)" />}
    <text x={SW / 2} y={82} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={titulo.length > 14 ? 28 : 34} fill={COR.papelClaro} letterSpacing={1}>{titulo}</text>
  </g>
);

/** livro aberto com raios (ícone da capa); origem = lombada embaixo */
const LivroAberto: React.FC<{ w?: number; cor?: string }> = ({ w = 220, cor = COR.verm }) => (
  <g strokeLinejoin="round" strokeLinecap="round">
    <path d={`M0 0 C${-w * 0.2} -18 ${-w * 0.4} -14 ${-w / 2} -4 L${-w / 2} ${-w * 0.5} C${-w * 0.4} ${-w * 0.56} ${-w * 0.2} ${-w * 0.56} 0 ${-w * 0.48} Z`} fill={COR.papelClaro} stroke={T} strokeWidth={4} />
    <path d={`M0 0 C${w * 0.2} -18 ${w * 0.4} -14 ${w / 2} -4 L${w / 2} ${-w * 0.5} C${w * 0.4} ${-w * 0.56} ${w * 0.2} ${-w * 0.56} 0 ${-w * 0.48} Z`} fill={COR.papelClaro} stroke={T} strokeWidth={4} />
    <path d={`M${-w / 2 - 8} 6 C${-w * 0.3} -4 -10 2 0 10 C10 2 ${w * 0.3} -4 ${w / 2 + 8} 6 L${w / 2 + 8} -2 M${-w / 2 - 8} 6 L${-w / 2 - 8} -2`} fill="none" stroke={cor} strokeWidth={7} />
    {[0.16, 0.26, 0.36].map((y, i) => <g key={i}><path d={`M${-w * 0.42} ${-w * y} l${w * 0.32} -4`} stroke={T} strokeWidth={2.4} opacity={0.5} /><path d={`M${w * 0.1} ${-w * y - 4} l${w * 0.32} 4`} stroke={T} strokeWidth={2.4} opacity={0.5} /></g>)}
  </g>
);

/** TELA 1 · capa do app. k 0..1 = entrada dos elementos; a = tempo (raios giram) */
export const TelaCapa: React.FC<{ a: number; k?: number }> = ({ a, k = 1 }) => {
  const e = (i: number) => c01(k * 4 - i);
  return (
    <g>
      <rect x={0} y={0} width={SW} height={SH} fill={APP.fundo} />
      <rect x={0} y={0} width={SW} height={430} fill="#f2d39a" />
      <circle cx={SW / 2} cy={250} r={170} fill="#fbe7b4" />
      <g transform={`rotate(${a * 8} ${SW / 2} 250)`} opacity={0.5}>
        {Array.from({ length: 16 }, (_, i) => { const g = (i / 16) * Math.PI * 2; return <path key={i} d={`M${SW / 2 + Math.cos(g) * 110} ${250 + Math.sin(g) * 110} L${SW / 2 + Math.cos(g + 0.08) * 230} ${250 + Math.sin(g + 0.08) * 230} L${SW / 2 + Math.cos(g - 0.08) * 230} ${250 + Math.sin(g - 0.08) * 230} Z`} fill="#f6c86a" />; })}
      </g>
      <text x={34} y={30} fontFamily={FONTE.corrido} fontSize={20} fill={T}>9:41</text>
      <g transform={`translate(${SW / 2} ${330}) scale(${0.6 + 0.4 * e(0)})`} opacity={e(0)}><LivroAberto w={230} /></g>
      <g transform={`translate(${SW / 2 + 112} 414) scale(0.36)`} opacity={e(1)}><Ovelha id="ovapp" expr="feliz" olho={[-10, 4]} maoE={[-96, -130]} maoD={[80, -70]} /></g>
      <path d={`M0 430 C${SW * 0.3} 410 ${SW * 0.7} 446 ${SW} 424 L${SW} 440 L0 440 Z`} fill={APP.fundo} />
      <g opacity={e(1)} transform={`translate(0 ${(1 - e(1)) * 20})`}>
        <text x={SW / 2} y={512} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={70} fill={COR.verm} letterSpacing={2}>BÍBLIA</text>
        <text x={SW / 2} y={580} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={62} fill={T} letterSpacing={2}>CONTADA</text>
      </g>
      <text x={SW / 2} y={628} textAnchor="middle" fontFamily={FONTE.mao} fontSize={32} fill={T} opacity={e(2)}>De Gênesis a Apocalipse</text>
      <g opacity={e(3)} transform={`translate(${SW / 2} 692) scale(${0.8 + 0.2 * e(3) + 0.03 * Math.sin(a * 6)})`}>
        <rect x={-120} y={-30} width={240} height={60} rx={30} fill={COR.verm} stroke={T} strokeWidth={3} />
        <text x={-14} y={11} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={30} fill={COR.papelClaro} letterSpacing={2}>COMEÇAR</text>
        <path d="M66 -12 L88 0 L66 12 Z" fill={COR.papelClaro} />
      </g>
      <text x={SW / 2} y={760} textAnchor="middle" fontFamily={FONTE.corrido} fontSize={22} fill="#7a6a58" opacity={e(3)}>66 livros · todos explicados</text>
    </g>
  );
};

/** ilustração "A criação" (céu, sol, mar, morro, árvore, pássaros) — k revela em sequência; caixa 0..w × 0..h */
const IlustraCriacao: React.FC<{ w: number; h: number; k: number; a: number }> = ({ w, h, k, a }) => {
  const e = (i: number) => c01(k * 5 - i);
  return (
    <g strokeLinejoin="round" strokeLinecap="round">
      <rect x={0} y={0} width={w} height={h} fill="#cfe4ec" />
      <rect x={0} y={0} width={w} height={h * 0.5} fill="#f4dca8" opacity={0.6} />
      <g opacity={e(0)} transform={`translate(${w * 0.74} ${h * 0.3}) scale(${0.4 + 0.6 * e(0)}) rotate(${a * 20})`}>
        {Array.from({ length: 10 }, (_, i) => <path key={i} d="M0 -40 L0 -56" transform={`rotate(${i * 36})`} stroke={COR.ouro2} strokeWidth={5} />)}
        <circle r={32} fill={COR.ouro} stroke={T} strokeWidth={3} />
      </g>
      <path d={`M0 ${h * 0.68} C${w * 0.2} ${h * 0.62} ${w * 0.3} ${h * 0.72} ${w * 0.5} ${h * 0.66} C${w * 0.7} ${h * 0.6} ${w * 0.85} ${h * 0.72} ${w} ${h * 0.66} L${w} ${h} L0 ${h} Z`}
        fill="#6f9fb8" stroke={T} strokeWidth={3} opacity={e(1)} transform={`translate(0 ${(1 - e(1)) * 60})`} />
      {[0, 1].map((i) => <path key={i} d={`M${20 + i * 150 + Math.sin(a * 3 + i) * 8} ${h * 0.8 + i * 18} q14 -8 28 0 q14 8 28 0`} stroke="#e8f2f6" strokeWidth={3} fill="none" opacity={e(1)} />)}
      <path d={`M${w * 0.05} ${h * 0.7} C${w * 0.2} ${h * 0.4} ${w * 0.42} ${h * 0.42} ${w * 0.58} ${h * 0.7} Z`} fill={COR.salvia} stroke={T} strokeWidth={3} opacity={e(2)} transform={`translate(0 ${(1 - e(2)) * 40})`} />
      <g opacity={e(3)} transform={`translate(${w * 0.3} ${h * 0.5}) scale(${0.3 + 0.7 * e(3)})`}>
        <path d="M0 0 L0 -40" stroke="#7a4a2a" strokeWidth={7} />
        <circle cx={0} cy={-56} r={24} fill="#7f9064" stroke={T} strokeWidth={3} />
        <circle cx={-14} cy={-44} r={14} fill="#7f9064" stroke={T} strokeWidth={3} />
        <circle cx={10} cy={-64} r={6} fill={COR.verm} />
      </g>
      <g opacity={e(4)} stroke={T} strokeWidth={3} fill="none">
        {[[0.18, 0.22], [0.3, 0.16], [0.42, 0.26]].map(([x, y], i) => <path key={i} d={`M${w * x + Math.sin(a * 4 + i) * 6} ${h * y} q8 -8 14 0 q6 -8 14 0`} />)}
      </g>
      <rect x={0} y={0} width={w} height={h} fill="none" stroke={T} strokeWidth={4} />
    </g>
  );
};

/** TELA 2 · Gênesis 1 "A criação" com ilustração. k = revela a ilustração */
export const TelaGenesis: React.FC<{ a: number; k?: number }> = ({ a, k = 1 }) => (
  <g>
    <rect x={0} y={0} width={SW} height={SH} fill={APP.fundo} />
    <TopoApp titulo="GÊNESIS 1" />
    <g transform="translate(24 136)"><IlustraCriacao w={SW - 48} h={290} k={k} a={a} /></g>
    <text x={28} y={500} fontFamily={FONTE.titulo} fontSize={52} fill={T}>A criação</text>
    <path d="M28 516 l150 -3" stroke={COR.verm} strokeWidth={5} strokeLinecap="round" />
    <text x={28} y={566} fontFamily={FONTE.mao} fontSize={30} fill={T}>“No princípio, Deus</text>
    <text x={28} y={602} fontFamily={FONTE.mao} fontSize={30} fill={T}>criou os céus e a terra.”</text>
    {[650, 684, 718].map((y, i) => <rect key={i} x={28} y={y} width={[300, 270, 200][i]} height={14} rx={7} fill={APP.cinza} opacity={0.7} />)}
    <rect x={28} y={752} width={SW - 56} height={8} rx={4} fill={APP.cinza} opacity={0.4} />
    <rect x={28} y={752} width={(SW - 56) * 0.08} height={8} rx={4} fill={COR.verm} />
  </g>
);

export const LIVROS_CARROSSEL = [
  { nome: "GÊNESIS", cor: "#7f9064", ic: "criacao", n: 1 },
  { nome: "ÊXODO", cor: "#5f7f98", ic: "mar", n: 2 },
  { nome: "SALMOS", cor: "#c18a33", ic: "lira", n: 19 },
  { nome: "MATEUS", cor: "#a63f2c", ic: "estrela", n: 40 },
  { nome: "APOCALIPSE", cor: "#4e3b63", ic: "coroa", n: 66 },
] as const;

const IconeLivro: React.FC<{ ic: string }> = ({ ic }) => {
  const P = COR.papelClaro;
  if (ic === "criacao") return <g stroke={T} strokeWidth={4} strokeLinejoin="round"><circle cx={24} cy={-24} r={24} fill={COR.ouro} /><path d="M-70 40 C-40 -10 0 -10 30 40 Z" fill={COR.salvia} /><path d="M-10 40 C20 0 50 0 70 40 Z" fill="#9fc0a0" /></g>;
  if (ic === "mar") return <g stroke={T} strokeWidth={4} strokeLinejoin="round"><path d="M-72 46 L-72 -30 C-56 -44 -40 -20 -24 -36 L-18 46 Z" fill="#8fb6cf" /><path d="M72 46 L72 -30 C56 -44 40 -20 24 -36 L18 46 Z" fill="#8fb6cf" /><path d="M-18 46 L18 46 L8 -40 L-8 -40 Z" fill="#e6d3a3" /></g>;
  if (ic === "lira") return <g stroke={T} strokeWidth={5} strokeLinejoin="round" fill="none"><path d="M-40 40 C-70 0 -50 -40 -30 -50 M40 40 C70 0 50 -40 30 -50" stroke={P} strokeWidth={9} /><path d="M-40 40 C-70 0 -50 -40 -30 -50 M40 40 C70 0 50 -40 30 -50" /><path d="M-44 40 L44 40 M-36 -34 L36 -34" />{[-20, 0, 20].map((x) => <path key={x} d={`M${x} -34 L${x} 40`} strokeWidth={2.4} />)}</g>;
  if (ic === "estrela") return <g stroke={T} strokeWidth={4} strokeLinejoin="round"><path d="M0 -56 L12 -20 L50 -20 L20 2 L32 38 L0 16 L-32 38 L-20 2 L-50 -20 L-12 -20 Z" fill={COR.ouro} /><path d="M0 40 L0 58" stroke={P} strokeWidth={6} /></g>;
  return <g stroke={T} strokeWidth={4} strokeLinejoin="round"><path d="M-56 30 L-62 -30 L-30 -4 L0 -46 L30 -4 L62 -30 L56 30 Z" fill={COR.ouro} />{[-30, 0, 30].map((x) => <circle key={x} cx={x} cy={14} r={7} fill={COR.verm} />)}</g>;
};

/** cartão de livro (capa); origem = centro; 260×380 */
const CartaoLivro: React.FC<{ nome: string; cor: string; ic: string; n: number }> = ({ nome, cor, ic, n }) => (
  <g strokeLinejoin="round">
    <rect x={-130} y={-190} width={260} height={380} rx={22} fill={cor} stroke={T} strokeWidth={5} />
    <rect x={-104} y={-160} width={208} height={190} rx={14} fill="#00000022" />
    <g transform="translate(0 -66)"><IconeLivro ic={ic} /></g>
    <text x={0} y={92} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={nome.length > 8 ? 38 : 46} fill={COR.papelClaro} letterSpacing={1}>{nome}</text>
    <text x={0} y={140} textAnchor="middle" fontFamily={FONTE.mao} fontSize={26} fill={COR.papelClaro} opacity={0.9}>livro {n} de 66</text>
  </g>
);

/** TELA 3 · livros passando (carrossel). pos = índice contínuo em LIVROS_CARROSSEL */
export const TelaLivros: React.FC<{ pos: number }> = ({ pos }) => (
  <g>
    <rect x={0} y={0} width={SW} height={SH} fill={APP.fundo} />
    <TopoApp titulo="66 LIVROS" voltar={false} />
    <text x={SW / 2} y={170} textAnchor="middle" fontFamily={FONTE.mao} fontSize={30} fill={T}>escolha um livro</text>
    {LIVROS_CARROSSEL.map((l, i) => {
      const d = i - pos;
      if (Math.abs(d) > 1.6) return null;
      const s = 1 - Math.min(1, Math.abs(d)) * 0.18;
      return <g key={l.nome} transform={`translate(${SW / 2 + d * 290} 420) scale(${s}) rotate(${d * 6})`} opacity={1 - Math.min(1, Math.abs(d)) * 0.35}><CartaoLivro {...l} /></g>;
    })}
    {LIVROS_CARROSSEL.map((_, i) => <circle key={i} cx={SW / 2 - 60 + i * 30} cy={660} r={Math.abs(i - pos) < 0.5 ? 10 : 6} fill={Math.abs(i - pos) < 0.5 ? COR.verm : APP.cinza} />)}
    <text x={SW / 2} y={730} textAnchor="middle" fontFamily={FONTE.corrido} fontSize={24} fill="#7a6a58">Gênesis → Apocalipse</text>
  </g>
);

/** TELA 4 · página explicada (Ap 21:4) com marca-texto. mk, mk2 0..1 = marca-texto passando */
export const TelaPagina: React.FC<{ mk?: number; mk2?: number }> = ({ mk = 1, mk2 = 1 }) => (
  <g>
    <rect x={0} y={0} width={SW} height={SH} fill={APP.fundo} />
    <TopoApp titulo="APOCALIPSE 21" cor="#4e3b63" />
    <rect x={20} y={132} width={SW - 40} height={250} rx={16} fill={APP.cartao} stroke={T} strokeWidth={3} />
    <rect x={40} y={226} width={290 * c01(mk)} height={40} rx={6} fill={APP.marca} opacity={0.85} />
    <rect x={40} y={270} width={150 * c01(mk * 2 - 1)} height={40} rx={6} fill={APP.marca} opacity={0.85} />
    <text x={44} y={208} fontFamily={FONTE.mao} fontSize={34} fill={T}>“Deus enxugará</text>
    <text x={44} y={256} fontFamily={FONTE.mao} fontSize={34} fill={T}>dos olhos deles toda</text>
    <text x={44} y={302} fontFamily={FONTE.mao} fontSize={34} fill={T}>lágrima.”</text>
    <text x={SW - 44} y={358} textAnchor="end" fontFamily={FONTE.titulo} fontSize={26} fill={COR.verm}>AP 21:4</text>
    <text x={28} y={436} fontFamily={FONTE.titulo} fontSize={34} fill={COR.verm}>O QUE QUER DIZER?</text>
    <rect x={26} y={512} width={232 * c01(mk2)} height={34} rx={6} fill={APP.marca} opacity={0.85} />
    {["No céu não vai ter mais", "choro nem dor. Deus mesmo", "vai consolar você."].map((l, i) => <text key={i} x={30} y={490 + i * 40} fontFamily={FONTE.corrido} fontSize={29} fill={T}>{l}</text>)}
    {[620, 652, 684].map((y, i) => <rect key={i} x={30} y={y} width={[290, 250, 180][i]} height={13} rx={6} fill={APP.cinza} opacity={0.65} />)}
    <g transform="translate(300 772) scale(0.3)"><Ovelha id="ovpag" expr="fala" boca={0.4} olho={[-12, -4]} maoE={[-110, -150]} /></g>
  </g>
);

const INDICE = ["Gênesis", "Êxodo", "Levítico", "Números", "Deuteron.", "Josué", "Juízes", "Rute", "1 Samuel", "2 Samuel", "1 Reis", "2 Reis", "1 Crônicas", "2 Crônicas", "Esdras", "Neemias", "Ester", "Jó", "Salmos", "Provérbios", "Eclesiastes", "Cânticos", "Isaías", "Jeremias", "Lamentações", "Ezequiel", "Daniel", "Oseias", "Joel", "Amós"];
/** TELA 5 · "livro por livro": índice com vistos aparecendo. k 0..1 = quantos já têm visto; rola = px */
export const TelaIndice: React.FC<{ k?: number; rola?: number }> = ({ k = 1, rola = 0 }) => (
  <g>
    <rect x={0} y={0} width={SW} height={SH} fill={APP.fundo} />
    <g transform={`translate(0 ${-rola})`}>
      {INDICE.map((nome, i) => {
        const col = i % 2, lin = Math.floor(i / 2);
        const x = 22 + col * 166, y = 132 + lin * 74;
        const vk = c01(k * INDICE.length - i);
        return (
          <g key={nome} transform={`translate(${x} ${y})`}>
            <rect x={0} y={0} width={156} height={62} rx={12} fill={vk > 0.5 ? "#e7efd9" : APP.cartao} stroke={T} strokeWidth={2.6} />
            <text x={12} y={40} fontFamily={FONTE.corrido} fontSize={nome.length > 10 ? 22 : 26} fill={T}>{nome}</text>
            {vk > 0 && <g transform={`translate(134 31) scale(${vk})`}><circle r={14} fill="#5f8a4e" /><path d="M-7 0 L-2 6 L8 -6" stroke="#fff" strokeWidth={4} fill="none" strokeLinecap="round" strokeLinejoin="round" /></g>}
          </g>
        );
      })}
    </g>
    <TopoApp titulo="LIVRO POR LIVRO" voltar={false} />
  </g>
);

const COMENT = [
  { nome: "ana.luz", txt: "EU QUERO!!", cor: "#d6a13e" },
  { nome: "pr.marcos", txt: "EU QUERO", cor: "#6f8ea6" },
  { nome: "bia_fe", txt: "eu quero, amei demais", cor: "#b4452f" },
  { nome: "joao.p", txt: "EU QUERO", cor: "#7f9064" },
  { nome: "lu.silva", txt: "quero tbm!", cor: "#4e3b63" },
];
const Coraczinho: React.FC<{ cheio?: boolean; s?: number }> = ({ cheio, s = 1 }) => (
  <path transform={`scale(${s})`} d="M0 8 C-14 -2 -14 -14 -7 -14 C-3 -14 0 -10 0 -8 C0 -10 3 -14 7 -14 C14 -14 14 -2 0 8 Z" fill={cheio ? COR.verm : "none"} stroke={cheio ? COR.verm2 : "#7a6a58"} strokeWidth={2.4} strokeLinejoin="round" />
);
const LinhaComent: React.FC<{ nome: string; txt: string; cor: string; voce?: boolean; pulso?: number }> = ({ nome, txt, cor, voce, pulso = 0 }) => (
  <g>
    {voce && <rect x={-10} y={-34} width={SW - 20} height={74} rx={12} fill="#f9e3b0" />}
    <circle cx={30} cy={2} r={22} fill={cor} stroke={T} strokeWidth={2.4} />
    <text x={30} y={11} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={22} fill={COR.papelClaro}>{nome[0].toUpperCase()}</text>
    <text x={64} y={-8} fontFamily={FONTE.corrido} fontSize={20} fill="#7a6a58">{nome}</text>
    <text x={64} y={22} fontFamily={voce || txt.startsWith("EU") ? FONTE.titulo : FONTE.corrido} fontSize={voce || txt.startsWith("EU") ? 26 : 25} fill={voce ? COR.verm : T}>{txt}</text>
    <g transform={`translate(${SW - 50} 4)`}><Coraczinho cheio={voce} s={1 + pulso * 0.5} /></g>
  </g>
);

/** TELA 6 · comentários. txt = o que "você" está digitando; enviado ≥ 0: segundos desde o envio (aparece no topo da lista);
 *  link 0..1: notificação do link chegando; a = tempo (cursor pisca) */
export const TelaComentarios: React.FC<{ a: number; txt: string; enviado?: number; link?: number; titulo?: string; meu?: string }> = ({ a, txt, enviado = -1, link = 0, titulo = "Comentários", meu = "EU QUERO" }) => {
  const env = enviado >= 0;
  const kEnv = env ? c01(enviado / 0.3) : 0;
  const cursor = Math.floor(a * 2.5) % 2 === 0;
  return (
    <g>
      <rect x={0} y={0} width={SW} height={SH} fill={APP.fundo} />
      <TopoApp titulo={titulo} voltar={false} />
      {/* post */}
      <g transform="translate(20 130)">
        <rect x={0} y={0} width={SW - 40} height={92} rx={14} fill={APP.cartao} stroke={T} strokeWidth={2.6} />
        <rect x={12} y={12} width={68} height={68} rx={10} fill="#f2d39a" stroke={T} strokeWidth={2.4} />
        <g transform="translate(46 64)"><LivroAberto w={50} /></g>
        <text x={94} y={40} fontFamily={FONTE.titulo} fontSize={24} fill={T}>biblia.contada</text>
        <text x={94} y={70} fontFamily={FONTE.corrido} fontSize={21} fill="#5a4a3a">Comenta: EU QUERO</text>
      </g>
      <g transform={`translate(20 ${290 + kEnv * 86})`}>
        {COMENT.map((c, i) => <g key={c.nome} transform={`translate(0 ${i * 86})`}><LinhaComent {...c} /></g>)}
      </g>
      {env && <g transform={`translate(20 290) scale(${0.7 + 0.3 * kEnv})`} opacity={kEnv}><LinhaComent nome="você" txt={meu} cor="#c98a5a" voce pulso={Math.max(0, Math.sin(enviado * 9)) * Math.exp(-enviado * 1.5)} /></g>}
      {/* campo de digitar */}
      <rect x={0} y={SH - 100} width={SW} height={100} fill={APP.cartao} />
      <path d={`M0 ${SH - 100} L${SW} ${SH - 100}`} stroke={T} strokeWidth={2} opacity={0.4} />
      <rect x={18} y={SH - 82} width={SW - 104} height={60} rx={30} fill="#fff" stroke={T} strokeWidth={2.6} />
      {txt ? (
        <text x={40} y={SH - 41} fontFamily={FONTE.titulo} fontSize={30} fill={T}>{txt}{cursor ? "|" : ""}</text>
      ) : (
        <text x={40} y={SH - 43} fontFamily={FONTE.corrido} fontSize={24} fill="#a09078">Adicione um comentário…</text>
      )}
      <g transform={`translate(${SW - 50} ${SH - 52})`}>
        <circle r={28} fill={txt ? COR.verm : APP.cinza} stroke={T} strokeWidth={2.6} />
        <path d="M-12 -2 L14 -12 L4 14 L0 2 Z" fill={COR.papelClaro} stroke={T} strokeWidth={2} strokeLinejoin="round" />
      </g>
      {/* notificação do link */}
      {link > 0 && (
        <g transform={`translate(14 ${lerp(-130, 40, c01(link))})`}>
          <rect x={0} y={0} width={SW - 28} height={104} rx={20} fill="#fffaf0" stroke={T} strokeWidth={3} />
          <rect x={14} y={16} width={72} height={72} rx={16} fill={APP.topo} />
          <g transform="translate(50 52)" stroke={COR.papelClaro} strokeWidth={6} fill="none" strokeLinecap="round">
            <path d="M-4 8 L-12 16 C-20 24 -30 14 -22 6 L-12 -4 C-6 -10 2 -8 4 -2" />
            <path d="M4 -8 L12 -16 C20 -24 30 -14 22 -6 L12 4 C6 10 -2 8 -4 2" />
          </g>
          <text x={100} y={44} fontFamily={FONTE.titulo} fontSize={24} fill={T}>BÍBLIA CONTADA</text>
          <text x={100} y={78} fontFamily={FONTE.corrido} fontSize={23} fill={COR.verm}>te mandou o link!</text>
        </g>
      )}
    </g>
  );
};

// =====================================================================================================================
// BALÕES, CORAÇÕES, SETA
// =====================================================================================================================
/** bolha de comentário pequena (avatar + texto à mão); origem = centro */
export const BolhaPedido: React.FC<{ txt: string; cor: string; k?: number; rot?: number }> = ({ txt, cor, k = 1, rot = 0 }) => {
  if (k <= 0.01) return null;
  const w = txt.length * 19 + 110;
  return (
    <g transform={`rotate(${rot}) scale(${0.5 + 0.5 * k})`} opacity={c01(k * 2)} strokeLinejoin="round">
      <path d={`M${-w / 2} -38 L${w / 2} -42 L${w / 2 + 4} 36 L${-w / 2 + 70} 38 L${-w / 2 + 40} 64 L${-w / 2 + 46} 38 L${-w / 2 - 4} 40 Z`} fill={COR.papelClaro} stroke={T} strokeWidth={5} />
      <circle cx={-w / 2 + 38} cy={0} r={22} fill={cor} stroke={T} strokeWidth={3.5} />
      <path d={`M${-w / 2 + 28} -4 a3 3 0 1 1 0.1 0 M${-w / 2 + 46} -4 a3 3 0 1 1 0.1 0 M${-w / 2 + 28} 8 q10 8 20 0`} stroke={T} strokeWidth={3} fill="none" strokeLinecap="round" />
      <text x={-w / 2 + 72} y={12} fontFamily={FONTE.mao} fontSize={36} fill={T}>{txt}</text>
    </g>
  );
};

/** balão de comentário grande que DIGITA o texto letra por letra (com cursor). origem = centro; n = letras visíveis */
export const BalaoDigita: React.FC<{ txt: string; n: number; tam?: number; a: number; enviado?: boolean }> = ({ txt, n, tam = 110, a, enviado }) => {
  const ww = txt.length * tam * 0.55 + 150;
  const vis = txt.slice(0, Math.max(0, Math.min(txt.length, Math.floor(n))));
  const cursor = !enviado && Math.floor(a * 3) % 2 === 0;
  return (
    <g strokeLinejoin="round">
      <path d={`M${-ww / 2} ${-tam * 0.95} L${ww / 2} ${-tam * 1.0} L${ww / 2 + 8} ${tam * 0.7} L-40 ${tam * 0.74} L-120 ${tam * 1.3} L-100 ${tam * 0.76} L${-ww / 2 - 6} ${tam * 0.78} Z`} fill={COR.papelClaro} stroke={T} strokeWidth={9} />
      <text x={-ww / 2 + 50} y={tam * 0.32} fontFamily={FONTE.titulo} fontSize={tam} fill={COR.verm} letterSpacing={4}>{vis}<tspan fill={T}>{cursor ? "|" : " "}</tspan></text>
      {enviado && <g transform={`translate(${ww / 2 - 30} ${tam * 0.62})`}><circle r={30} fill="#5f8a4e" stroke={T} strokeWidth={5} /><path d="M-14 0 L-4 11 L15 -11" stroke="#fff" strokeWidth={7} fill="none" strokeLinecap="round" strokeLinejoin="round" /></g>}
    </g>
  );
};

/** corações subindo a partir de (x,y) desde t0 */
export const Coracoes: React.FC<{ a: number; t0: number; x: number; y: number; n?: number; alt?: number; s?: number }> = ({ a, t0, x, y, n = 7, alt = 380, s = 1 }) => (
  <g>
    {Array.from({ length: n }, (_, i) => {
      const t = t0 + i * 0.14;
      const p = (a - t) / 1.5;
      if (p <= 0 || p >= 1) return null;
      const dx = Math.sin(i * 2.3) * 120 * s + Math.sin((a - t) * 5 + i) * 18;
      const sc = s * (0.5 + 0.5 * Math.min(1, p * 4)) * (0.7 + (i % 3) * 0.2);
      return (
        <g key={i} transform={`translate(${x + dx} ${y - alt * p}) scale(${sc}) rotate(${Math.sin(i + a * 3) * 14})`} opacity={1 - p * p}>
          <path d="M0 30 C-60 -10 -60 -60 -28 -60 C-12 -60 0 -46 0 -36 C0 -46 12 -60 28 -60 C60 -60 60 -10 0 30 Z" fill={COR.verm} stroke={T} strokeWidth={6} strokeLinejoin="round" />
          <path d="M-30 -40 q6 -8 14 -6" stroke="#f2a08a" strokeWidth={6} fill="none" strokeLinecap="round" />
        </g>
      );
    })}
  </g>
);

/** seta desenhada à mão que se desenha de p0 a p1 (curva com `curva` px); k 0..1 */
export const SetaMao: React.FC<{ p0: Pt; p1: Pt; k: number; curva?: number; cor?: string; sw?: number }> = ({ p0, p1, k, curva = 80, cor = COR.verm, sw = 12 }) => {
  if (k <= 0) return null;
  const mx = (p0[0] + p1[0]) / 2, my = (p0[1] + p1[1]) / 2;
  const dx = p1[0] - p0[0], dy = p1[1] - p0[1], L = Math.hypot(dx, dy) || 1;
  const c: Pt = [mx - (dy / L) * curva, my + (dx / L) * curva];
  const comp = L * 1.25;
  const ang = Math.atan2(p1[1] - c[1], p1[0] - c[0]);
  const cab = (g: number) => `${p1[0] - Math.cos(ang + g) * 44} ${p1[1] - Math.sin(ang + g) * 44}`;
  return (
    <g fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path d={`M${p0[0]} ${p0[1]} Q${c[0]} ${c[1]} ${p1[0]} ${p1[1]}`} stroke={cor} strokeWidth={sw} strokeDasharray={comp} strokeDashoffset={comp * (1 - c01(k / 0.8))} />
      {k > 0.8 && <path d={`M${cab(0.5)} L${p1[0]} ${p1[1]} L${cab(-0.5)}`} stroke={cor} strokeWidth={sw} opacity={c01((k - 0.8) * 5)} />}
    </g>
  );
};

// =====================================================================================================================
// CENÁRIO / OBJETOS
// =====================================================================================================================
/** barra de player de vídeo (pausado): progresso 0..1; origem = canto esq. da barra */
export const BarraPlayer: React.FC<{ w: number; p: number; tempo: string }> = ({ w, p, tempo }) => (
  <g strokeLinejoin="round">
    <rect x={-30} y={-46} width={w + 60} height={92} rx={22} fill="#1d1820" opacity={0.72} />
    <rect x={0} y={-6} width={w} height={12} rx={6} fill="#7a7080" />
    <rect x={0} y={-6} width={w * p} height={12} rx={6} fill={COR.verm} />
    <circle cx={w * p} cy={0} r={16} fill={COR.papelClaro} stroke={T} strokeWidth={3} />
    <text x={0} y={36} fontFamily={FONTE.corrido} fontSize={26} fill={COR.papelClaro}>{tempo}</text>
  </g>
);

/** calendário de parede (papiro) com o dia; origem = centro; vira 0..1 = folha anterior voando */
export const Calendario: React.FC<{ dia: string; antes?: string; vira?: number; destaque?: boolean }> = ({ dia, antes, vira = 1, destaque }) => (
  <g strokeLinejoin="round">
    <path d="M-120 -150 L120 -156 L126 150 L-124 156 Z" fill="#f2e3c0" stroke={T} strokeWidth={6} />
    <rect x={-136} y={-176} width={272} height={40} rx={18} fill="#c98a5a" stroke={T} strokeWidth={5} />
    <circle cx={0} cy={-196} r={10} fill={T} />
    <text x={0} y={-80} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={58} fill={T} letterSpacing={3}>DIA</text>
    <text x={0} y={90} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={170} fill={destaque ? COR.verm : T}>{dia}</text>
    {antes && vira < 1 && (
      <g transform={`translate(${vira * 260} ${-140 + vira * 380}) rotate(${vira * 70})`} opacity={1 - vira}>
        <path d="M-120 10 L120 4 L126 300 L-124 306 Z" fill="#efe0bb" stroke={T} strokeWidth={6} />
        <text x={0} y={190} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={150} fill={T}>{antes}</text>
      </g>
    )}
  </g>
);

/** cartão "NÃO É …" (papel pregado) com desenho dentro; origem = centro; 520×460 */
export const CartaoNao: React.FC<{ titulo: string; children: React.ReactNode; rot?: number }> = ({ titulo, children, rot = 0 }) => (
  <g transform={`rotate(${rot})`} strokeLinejoin="round">
    <path d="M-250 -224 L254 -230 L262 228 L-256 236 Z" fill={T} opacity={0.25} transform="translate(12 14)" />
    <path d="M-250 -224 L254 -230 L262 228 L-256 236 Z" fill={COR.papelClaro} stroke={T} strokeWidth={6} />
    <circle cx={0} cy={-206} r={12} fill={COR.verm} stroke={T} strokeWidth={4} />
    {children}
    <text x={0} y={196} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={72} fill={T} letterSpacing={3}>{titulo}</text>
  </g>
);

/** aperto de mão (casco da ovelha × mão de sombra, os dedos escuros por cima) — origem = centro; chacoalha com a */
export const ApertoMao: React.FC<{ a: number }> = ({ a }) => {
  const s = Math.sin(a * 10) * 10;
  return (
    <g strokeLinejoin="round" strokeLinecap="round">
      <path d="M-50 -110 q50 -20 100 0 M-50 130 q50 20 100 0" stroke={T} strokeWidth={6} fill="none" opacity={0.6} />
      <g transform={`translate(0 ${s})`}>
        <path d="M-270 150 L-60 14" stroke={T} strokeWidth={76} /><path d="M-270 150 L-60 14" stroke={COR.la} strokeWidth={62} />
        {[-210, -150].map((x) => <path key={x} d={`M${x} ${110 + (x + 210) * -0.64} a10 9 0 1 1 12 6`} stroke={T} strokeWidth={3} fill="none" />)}
        <path d="M270 150 L64 6" stroke={T} strokeWidth={70} /><path d="M270 150 L64 6" stroke="#3b3040" strokeWidth={56} />
        <ellipse cx={-42} cy={6} rx={54} ry={44} fill={COR.casco} stroke={T} strokeWidth={6} />
        <ellipse cx={34} cy={10} rx={50} ry={42} fill="#3b3040" stroke={T} strokeWidth={6} />
        {[0, 1, 2].map((i) => {
          const d = `M${20 - i * 22} ${-22 + i * 4} q-30 -6 -36 26`;
          return <g key={i}><path d={d} stroke={T} strokeWidth={24} fill="none" /><path d={d} stroke="#4a3d52" strokeWidth={12} fill="none" /></g>;
        })}
      </g>
    </g>
  );
};

/** mesa de conversa com toalha longa (esconde as pernas de quem senta atrás) + xícaras e bule. origem = chão no centro; tampo em y=−210 */
export const MesaConversa: React.FC<{ w?: number; a?: number; xicaraCai?: number }> = ({ w = 620, a = 0, xicaraCai = 0 }) => {
  const xc = c01(xicaraCai);
  return (
    <g strokeLinejoin="round" strokeLinecap="round">
      <path d={`M${-w / 2} -210 L${w / 2} -214 L${w / 2 + 26} -6 C${w / 4} 6 ${-w / 4} -10 ${-w / 2 - 24} 0 Z`} fill="#f4ecdc" stroke={T} strokeWidth={6} />
      <path d={`M${-w / 2 - 12} -40 C${-w / 4} -52 ${w / 4} -28 ${w / 2 + 16} -46`} stroke={COR.verm} strokeWidth={5} fill="none" strokeDasharray="12 8" />
      {[-0.3, 0, 0.3].map((f, i) => <path key={i} d={`M${w * f} -200 q${6 - i * 4} 90 ${-4 + i * 4} 188`} stroke={T} strokeWidth={2.4} fill="none" opacity={0.4} />)}
      {Array.from({ length: Math.floor(w / 40) }, (_, i) => <rect key={i} x={-w / 2 + 6 + i * 40} y={i % 2 ? -34 : -30} width={20} height={20} fill={COR.verm} opacity={0.75} />)}
      {Array.from({ length: Math.floor(w / 40) }, (_, i) => <rect key={`t${i}`} x={-w / 2 + 6 + i * 40} y={-200} width={20} height={16} fill={COR.verm} opacity={0.75} />)}
      {/* bule */}
      <g transform="translate(0 -214)">
        <path d="M-50 0 C-60 -70 60 -70 50 0 Z" fill="#8fadc0" stroke={T} strokeWidth={5} />
        <path d="M50 -24 C80 -30 86 -50 96 -60" stroke={T} strokeWidth={11} fill="none" /><path d="M50 -24 C80 -30 86 -50 96 -60" stroke="#8fadc0" strokeWidth={5} fill="none" />
        <path d="M-50 -14 C-80 -14 -80 -44 -48 -40" stroke={T} strokeWidth={8} fill="none" />
        <circle cx={0} cy={-58} r={10} fill="#6f8ea6" stroke={T} strokeWidth={4} />
        {[0, 1].map((i) => <path key={i} d={`M${96 + i * 10} ${-74 - ((a * 40 + i * 20) % 40)} q8 -10 0 -20`} stroke={T} strokeWidth={3} fill="none" opacity={0.35} />)}
      </g>
      {/* xícaras */}
      <g transform={`translate(${-w * 0.3 + xc * 40} ${-214 - Math.sin(xc * Math.PI) * 60}) rotate(${xc * 160})`}>
        <path d="M-28 0 L28 0 L24 -40 L-24 -40 Z" fill="#fbf8f1" stroke={T} strokeWidth={5} />
        <path d="M24 -32 C44 -32 44 -10 22 -10" stroke={T} strokeWidth={5} fill="none" />
      </g>
      <g transform={`translate(${w * 0.3} -214)`}>
        <path d="M-28 0 L28 0 L24 -40 L-24 -40 Z" fill="#fbf8f1" stroke={T} strokeWidth={5} />
        <path d="M-24 -32 C-44 -32 -44 -10 -22 -10" stroke={T} strokeWidth={5} fill="none" />
      </g>
    </g>
  );
};

/** banquinho (para a ovelha sentar atrás da mesa) — origem = chão */
export const Banquinho: React.FC = () => (
  <g strokeLinejoin="round">
    <path d="M-60 -120 L60 -120 L56 -100 L-56 -100 Z" fill="#8a5530" stroke={T} strokeWidth={5} />
    <path d="M-44 -100 L-54 0 M44 -100 L54 0" stroke={T} strokeWidth={12} strokeLinecap="round" />
  </g>
);

/** linha de chegada: dois postes, faixa "CHEGADA" e a fita (rompe em `rompe` 0..1). origem = chão no meio; vão = w */
export const Chegada: React.FC<{ w?: number; rompe?: number; bal?: number }> = ({ w = 460, rompe = 0, bal = 0 }) => {
  const r = c01(rompe);
  const fy = -200;
  return (
    <g strokeLinejoin="round" strokeLinecap="round">
      {[-1, 1].map((l) => <g key={l}><path d={`M${(l * w) / 2} 0 L${(l * w) / 2} -560`} stroke={T} strokeWidth={22} /><path d={`M${(l * w) / 2} 0 L${(l * w) / 2} -560`} stroke="#c9a46a" strokeWidth={12} /></g>)}
      <path d={`M${-w / 2 - 20} -560 L${w / 2 + 20} -566 L${w / 2 + 16} -462 L${-w / 2 - 16} -456 Z`} fill={COR.papelClaro} stroke={T} strokeWidth={6} />
      {Array.from({ length: 12 }, (_, i) => <rect key={i} x={-w / 2 - 14 + i * ((w + 28) / 12)} y={-562} width={(w + 28) / 24} height={14} fill={T} />)}
      <text x={0} y={-484} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={64} fill={COR.verm} letterSpacing={4}>CHEGADA</text>
      {r === 0 ? (
        <path d={`M${-w / 2} ${fy} Q0 ${fy + 10} ${w / 2} ${fy}`} stroke={COR.verm} strokeWidth={12} fill="none" />
      ) : (
        <g>
          <path d={`M${-w / 2} ${fy} Q${-w / 4} ${fy + 40 + r * 80} ${-w * 0.06 - r * 60} ${fy + 60 + r * 200 + bal}`} stroke={COR.verm} strokeWidth={12} fill="none" />
          <path d={`M${w / 2} ${fy} Q${w / 4} ${fy + 40 + r * 80} ${w * 0.06 + r * 60} ${fy + 60 + r * 200 - bal}`} stroke={COR.verm} strokeWidth={12} fill="none" />
        </g>
      )}
    </g>
  );
};

/** medalha no peito (fita + disco "1") — origem = topo da fita */
export const Medalha: React.FC<{ rot?: number }> = ({ rot = 0 }) => (
  <g transform={`rotate(${rot})`} strokeLinejoin="round">
    <path d="M-34 -70 L-8 20 L8 20 L34 -70 L18 -70 L0 -6 L-18 -70 Z" fill={COR.verm} stroke={T} strokeWidth={4} />
    <circle cx={0} cy={50} r={36} fill={COR.ouro} stroke={T} strokeWidth={5} />
    <circle cx={0} cy={50} r={25} fill="none" stroke={COR.ouro2} strokeWidth={3} />
    <text x={0} y={66} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={44} fill={T}>1</text>
  </g>
);

/** confete caindo desde t0 numa área */
export const Confete: React.FC<{ a: number; t0: number; x: number; y: number; w?: number; n?: number }> = ({ a, t0, x, y, w = 900, n = 26 }) => {
  if (a < t0) return null;
  const cores = [COR.verm, COR.ouro, COR.azul, COR.salvia, "#c98a5a"];
  return (
    <g>
      {Array.from({ length: n }, (_, i) => {
        const tt = a - t0 - (i % 5) * 0.05;
        if (tt < 0) return null;
        const px = x + ((i * 137) % w) - w / 2 + Math.sin(tt * 4 + i) * 30;
        const py = y - 120 + tt * (220 + (i % 4) * 60) - Math.max(0, 1 - tt * 3) * 160 * ((i % 3) + 1) * 0.5;
        return <rect key={i} x={px} y={py} width={18} height={10} fill={cores[i % 5]} stroke={T} strokeWidth={2} transform={`rotate(${tt * 300 + i * 40} ${px + 9} ${py + 5})`} opacity={c01(3 - tt)} />;
      })}
    </g>
  );
};
