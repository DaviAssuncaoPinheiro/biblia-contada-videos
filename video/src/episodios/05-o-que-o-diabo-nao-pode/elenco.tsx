// Elenco e objetos do ep. 5 ("4 coisas que o diabo não pode fazer com você").
// A Sombra (diabo), a mão grande e o calendário vêm do teste (../05-teste-dinamica/elenco).
import React from "react";
import { COR, FONTE } from "../../estilo/tintaPapel";
import { Pt, PessoaProps } from "../../estilo/personagens";
import { Brilho } from "../04-como-vai-ser-o-ceu/cenas";

const T_ = COR.tinta;

// ---------------------------------------------------------------- presets de pessoas
export const JO: Omit<PessoaProps, "id"> = { tunica: "#c9a46a", manto: { cor: "#6b3f6e", cor2: "#55305a", tipo: "faixa" }, cabelo: "#d8d0c2", barba: "longa", barbaCor: "#e6dfd2", idade: 0.7, cabeloTipo: "lenco", lenco: "#e8dcc0" };
export const PEDRO: Omit<PessoaProps, "id"> = { tunica: "#a9b6a0", manto: { cor: "#5f7466", tipo: "xale" }, cabelo: "#8a8378", barba: "cheia", barbaCor: "#8a8378", cabeloTipo: "curto", idade: 0.3 };
export const JOSUE = (limpo: boolean): Omit<PessoaProps, "id"> => ({ tunica: limpo ? "#fbf8f1" : "#a99673", tunicaSombra: !limpo, cabelo: "#4a3a2c", barba: "cheia", cabeloTipo: "curto", idade: 0.4 });
export const ZACARIAS: Omit<PessoaProps, "id"> = { tunica: "#b7a07e", manto: { cor: "#4f6a7f", tipo: "capa" }, cabelo: "#cfc8bb", barba: "longa", barbaCor: "#ddd6c9", idade: 0.6, cabeloTipo: "lenco", lenco: "#cdbf9f" };
export const PAULO: Omit<PessoaProps, "id"> = { tunica: "#c2a77f", manto: { cor: "#7a5a3c", tipo: "xale" }, cabelo: "#5b4a3c", barba: "cheia", barbaCor: "#5b4a3c", cabeloTipo: "curto", idade: 0.5 };
export const ANJO: Omit<PessoaProps, "id"> = { tunica: "#fffdf6", brilho: 0.9, cabelo: "#e9c46a", barba: "nenhuma", cabeloTipo: "curto" };

/** asas (atrás de uma Pessoa; centro nas costas em (0,-240)) — abre 0..1 */
export const Asas: React.FC<{ abre?: number; cor?: string }> = ({ abre = 1, cor = "#fffaf0" }) => (
  <g stroke={T_} strokeWidth={4.5} strokeLinejoin="round">
    {[-1, 1].map((l) => (
      <g key={l} transform={`scale(${l} 1) rotate(${-10 * (1 - abre)} 30 -230)`}>
        <path d="M30 -240 C120 -340 260 -360 330 -300 C300 -270 280 -240 250 -232 C270 -210 260 -180 230 -170 C240 -150 220 -124 190 -122 C150 -130 80 -170 30 -200 Z" fill={cor} />
        <path d="M70 -236 C140 -270 220 -290 290 -290 M90 -210 C150 -228 200 -222 236 -210 M110 -186 C150 -190 180 -180 200 -160" stroke={T_} strokeWidth={2} fill="none" opacity={0.6} />
      </g>
    ))}
  </g>
);

/** manchas de sujeira por cima da túnica de uma Pessoa (coordenadas da Pessoa) — k 0..1 */
export const Manchas: React.FC<{ k?: number }> = ({ k = 1 }) => {
  const m: [number, number, number][] = [[-40, -200, 20], [30, -150, 26], [-20, -90, 22], [50, -60, 18], [-60, -40, 16], [10, -230, 12], [-50, -140, 14], [36, -210, 10]];
  return (
    <g opacity={k}>
      {m.map(([x, y, r], i) => (
        <path key={i} d={`M${x - r} ${y} q${r * 0.3} ${-r} ${r} ${-r * 0.9} q${r * 0.9} ${r * 0.1} ${r * 0.8} ${r} q${-r * 0.2} ${r * 0.9} ${-r * 0.9} ${r * 0.8} q${-r * 0.8} ${-r * 0.1} ${-r * 0.9} ${-r * 0.9} z`}
          fill={i % 2 ? "#6b5238" : "#7d6446"} stroke={T_} strokeWidth={1.6} opacity={0.85} />
      ))}
      <path d="M-70 -20 l10 -6 M64 -30 l-8 10 M-30 -260 l6 8" stroke="#5a4430" strokeWidth={4} strokeLinecap="round" />
    </g>
  );
};

/** moscas voando em volta de um ponto */
export const Moscas: React.FC<{ a: number; x: number; y: number; r?: number; n?: number }> = ({ a, x, y, r = 120, n = 4 }) => (
  <g>
    {Array.from({ length: n }, (_, i) => {
      const g = a * (3 + i * 0.7) + i * 2.1;
      const px = x + Math.cos(g) * r * (0.6 + 0.4 * Math.sin(a * 1.3 + i)), py = y + Math.sin(g * 1.3) * r * 0.5;
      const asa = Math.sin(a * 60 + i) > 0 ? 7 : 3;
      return (
        <g key={i} transform={`translate(${px} ${py})`}>
          <ellipse cx={-5} cy={-6} rx={7} ry={asa} fill="#e8eef2" stroke={T_} strokeWidth={1.5} opacity={0.9} />
          <ellipse cx={5} cy={-6} rx={7} ry={asa} fill="#e8eef2" stroke={T_} strokeWidth={1.5} opacity={0.9} />
          <circle r={6} fill={T_} />
        </g>
      );
    })}
  </g>
);

/** túnica pendurada (no varal): topo em (0,0). manchas 0..1; limpa = branca */
export const TunicaPendurada: React.FC<{ manchas?: number; limpa?: boolean }> = ({ manchas = 1, limpa }) => (
  <g strokeLinejoin="round">
    <path d="M-60 0 L-150 50 L-120 110 L-80 92 L-90 330 L90 330 L80 92 L120 110 L150 50 L60 0 Q0 30 -60 0 Z" fill={limpa ? "#fffdf6" : "#a99673"} stroke={T_} strokeWidth={5} />
    <path d="M-40 120 L-44 320 M0 40 L0 324 M40 120 L44 320" stroke={T_} strokeWidth={2} opacity={0.4} fill="none" />
    {!limpa && (
      <g transform="translate(0 340) scale(1.1)"><Manchas k={manchas} /></g>
    )}
    <path d="M-60 0 l-4 -16 M60 0 l4 -16" stroke={T_} strokeWidth={6} strokeLinecap="round" />
  </g>
);

/** túnica solta no ar (para arrancar/vestir): centro em (0,0), altura ~260 */
export const TunicaSolta: React.FC<{ limpa?: boolean }> = ({ limpa }) => (
  <g transform="translate(0 -130)"><TunicaPendurada limpa={limpa} manchas={1} /></g>
);

/** bolha (redoma) de luz em volta de algo: centro em (0,0) */
export const Redoma: React.FC<{ r: number; brilho?: number }> = ({ r, brilho = 1 }) => (
  <g>
    <Brilho cx={0} cy={0} rx={r * 1.25} ry={r * 1.25} cor="#fff1c4" op={0.55 * brilho} />
    <circle r={r} fill="#fff7dc" opacity={0.25} stroke={COR.ouro} strokeWidth={8} />
    <circle r={r} fill="none" stroke={T_} strokeWidth={3} opacity={0.7} />
    <path d={`M${-r * 0.6} ${-r * 0.55} Q${-r * 0.2} ${-r * 0.9} ${r * 0.25} ${-r * 0.82}`} stroke="#fffdf4" strokeWidth={10} fill="none" strokeLinecap="round" opacity={0.85} />
  </g>
);

/** papel de pedido (formulário) */
export const Pedido: React.FC<{ texto?: string; n?: number }> = ({ texto = "PEDIDO", n }) => (
  <g strokeLinejoin="round">
    <path d="M-70 -95 L70 -100 L74 90 L-66 95 Z" fill={COR.papelClaro} stroke={T_} strokeWidth={4} />
    <text x={2} y={-52} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={34} fill={COR.verm}>{texto}</text>
    {n && <text x={2} y={-18} textAnchor="middle" fontFamily={FONTE.mao} fontSize={30} fill={T_}>nº {n}</text>}
    <path d="M-48 10 L48 8 M-48 34 L44 32 M-48 58 L30 56" stroke={T_} strokeWidth={2.4} />
    <path d="M20 74 q10 -14 20 0 q8 10 18 -4" stroke={T_} strokeWidth={2.4} fill="none" />
  </g>
);

/** livro (Bíblia): aberto 0..1; brilho opcional */
export const Livro: React.FC<{ aberto?: number; brilho?: number; s?: number }> = ({ aberto = 0, brilho = 0, s = 1 }) => (
  <g transform={`scale(${s})`} strokeLinejoin="round">
    {brilho > 0 && <Brilho cx={0} cy={-20} rx={260} ry={220} cor="#fff1c4" op={0.8 * brilho} />}
    {aberto < 0.5 ? (
      <g>
        <path d="M-70 -90 L70 -94 L74 90 L-66 94 Z" fill="#6b2a2a" stroke={T_} strokeWidth={5} />
        <path d="M-58 -90 L-58 94" stroke={T_} strokeWidth={3} />
        <path d="M6 -40 L6 40 M-18 -14 L30 -14" stroke={COR.ouro} strokeWidth={9} strokeLinecap="round" />
        <path d="M74 -86 L80 -80 L82 86 L74 90" fill={COR.papelClaro} stroke={T_} strokeWidth={3} />
      </g>
    ) : (
      <g>
        <path d="M0 -70 C-40 -84 -100 -84 -140 -70 L-140 80 C-100 66 -40 66 0 80 Z" fill={COR.papelClaro} stroke={T_} strokeWidth={5} />
        <path d="M0 -70 C40 -84 100 -84 140 -70 L140 80 C100 66 40 66 0 80 Z" fill={COR.papelClaro} stroke={T_} strokeWidth={5} />
        <path d="M-120 -40 L-24 -44 M-120 -14 L-24 -18 M-120 12 L-30 8 M-120 38 L-40 34 M24 -44 L120 -40 M24 -18 L120 -14 M24 8 L114 12 M24 34 L100 38" stroke={T_} strokeWidth={2.4} opacity={0.6} />
        <path d="M0 -70 L0 80" stroke={T_} strokeWidth={4} />
      </g>
    )}
  </g>
);

/** pergaminho aberto com texto (para versículos ditos) */
export const Pergaminho: React.FC<{ linhas: string[]; mostra?: number; w?: number }> = ({ linhas, mostra = 1, w = 760 }) => {
  const h = 90 + linhas.length * 72;
  return (
    <g strokeLinejoin="round">
      <path d={`M${-w / 2} ${-h / 2} L${w / 2} ${-h / 2 - 6} L${w / 2 + 6} ${h / 2} L${-w / 2 - 4} ${h / 2 + 6} Z`} fill="#f2e3c0" stroke={T_} strokeWidth={5} />
      <ellipse cx={-w / 2} cy={0} rx={22} ry={h / 2 + 16} fill="#e2cfa6" stroke={T_} strokeWidth={5} />
      <ellipse cx={w / 2} cy={0} rx={22} ry={h / 2 + 16} fill="#e2cfa6" stroke={T_} strokeWidth={5} />
      {linhas.map((l, i) => {
        const vis = Math.max(0, Math.min(1, mostra * linhas.length - i));
        return <text key={i} x={0} y={-h / 2 + 90 + i * 72} textAnchor="middle" fontFamily={FONTE.mao} fontSize={58} fill={T_}>{l.slice(0, Math.round(l.length * vis))}</text>;
      })}
    </g>
  );
};

/** rolo de acusação: comprimento desenrolado (px, para baixo a partir do topo) */
export const RoloAcusacao: React.FC<{ comp: number; larg?: number; titulo?: string }> = ({ comp, larg = 220, titulo = "ACUSAÇÕES" }) => {
  const n = Math.max(0, Math.floor((comp - 70) / 34));
  return (
    <g strokeLinejoin="round">
      <path d={`M${-larg / 2} 0 L${larg / 2} 0 L${larg / 2 + 4} ${comp} Q0 ${comp + 18} ${-larg / 2 - 4} ${comp} Z`} fill="#efe0bd" stroke={T_} strokeWidth={4} />
      <text x={0} y={46} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={32} fill={COR.verm}>{titulo}</text>
      {Array.from({ length: n }, (_, i) => (
        <path key={i} d={`M${-larg / 2 + 20} ${80 + i * 34} q${20} -6 ${40} 0 t40 0 t40 0 ${i % 3 ? "t40 0" : ""}`} stroke={T_} strokeWidth={2.4} fill="none" opacity={0.7} />
      ))}
      <ellipse cx={0} cy={comp} rx={larg / 2 + 10} ry={20} fill="#e2cfa6" stroke={T_} strokeWidth={4} />
      <ellipse cx={0} cy={0} rx={larg / 2 + 14} ry={22} fill="#e2cfa6" stroke={T_} strokeWidth={5} />
    </g>
  );
};

/** coleira + corrente da Sombra: do pescoço (0,0 local) até p (pontos em coordenadas locais) */
export const Corrente: React.FC<{ de: Pt; ate: Pt; folga?: number }> = ({ de, ate, folga = 0 }) => {
  const mx = (de[0] + ate[0]) / 2, my = (de[1] + ate[1]) / 2 + folga;
  const d = `M${de[0]} ${de[1]} Q${mx} ${my} ${ate[0]} ${ate[1]}`;
  return (
    <g fill="none" strokeLinecap="round">
      <path d={d} stroke={T_} strokeWidth={16} />
      <path d={d} stroke="#9aa0a6" strokeWidth={9} strokeDasharray="14 8" />
    </g>
  );
};
/** coleira desenhada no "pescoço" da Sombra (coordenadas da Sombra) */
export const Coleira: React.FC = () => (
  <g strokeLinejoin="round">
    <path d="M-100 -116 Q0 -86 100 -116 L102 -92 Q0 -60 -102 -92 Z" fill={COR.verm} stroke={T_} strokeWidth={5} />
    <circle cx={0} cy={-74} r={14} fill="none" stroke={T_} strokeWidth={9} />
    <circle cx={0} cy={-74} r={14} fill="none" stroke="#9aa0a6" strokeWidth={4} />
    {[-70, -35, 35, 70].map((x) => <circle key={x} cx={x} cy={-96 + Math.abs(x) * 0.12} r={5} fill="#d8d8d0" stroke={T_} strokeWidth={2} />)}
  </g>
);

/** peneira de madeira (vista de frente, levemente de cima): centro em (0,0) */
export const Peneira: React.FC<{ graos?: number; fase?: number; children?: React.ReactNode }> = ({ graos = 22, fase = 0, children }) => (
  <g strokeLinejoin="round">
    <ellipse cx={0} cy={0} rx={300} ry={90} fill="#d9c08f" stroke={T_} strokeWidth={6} />
    <ellipse cx={0} cy={-6} rx={268} ry={70} fill="#c7aa76" stroke={T_} strokeWidth={3} />
    <path d={Array.from({ length: 12 }, (_, i) => `M${-250 + i * 44} -50 L${-250 + i * 44} 50`).join(" ") + " " + Array.from({ length: 4 }, (_, i) => `M-260 ${-36 + i * 24} L260 ${-36 + i * 24}`).join(" ")} stroke={T_} strokeWidth={1.4} opacity={0.4} />
    {children}
    {Array.from({ length: graos }, (_, i) => {
      const x = -230 + ((i * 97) % 460), y = -30 + ((i * 53) % 50) - Math.abs(Math.sin(fase + i)) * 40;
      return <ellipse key={i} cx={x} cy={y} rx={9} ry={5} transform={`rotate(${(i * 40) % 180} ${x} ${y})`} fill={COR.ouro} stroke={T_} strokeWidth={2} />;
    })}
    <path d="M-300 0 Q-300 70 0 92 Q300 70 300 0 L300 40 Q300 110 0 132 Q-300 110 -300 40 Z" fill="#b9935e" stroke={T_} strokeWidth={6} />
  </g>
);

/** pedra e pão */
export const Pedra: React.FC<{ s?: number }> = ({ s = 1 }) => (
  <g transform={`scale(${s})`} strokeLinejoin="round">
    <path d="M-50 20 C-60 -20 -20 -44 10 -40 C46 -36 60 -8 52 20 C30 34 -30 34 -50 20 Z" fill="#a39a8c" stroke={T_} strokeWidth={5} />
    <path d="M-30 -10 q12 -10 26 -6 M10 4 q14 -4 22 6" stroke={T_} strokeWidth={2.4} fill="none" opacity={0.6} />
  </g>
);
export const Pao: React.FC<{ s?: number }> = ({ s = 1 }) => (
  <g transform={`scale(${s})`} strokeLinejoin="round">
    <path d="M-60 20 C-66 -24 -30 -46 0 -46 C30 -46 66 -24 60 20 C30 32 -30 32 -60 20 Z" fill="#d79a52" stroke={T_} strokeWidth={5} />
    <path d="M-30 -24 q8 14 4 28 M0 -30 q8 14 4 30 M30 -24 q8 14 4 26" stroke={T_} strokeWidth={3} fill="none" />
  </g>
);

/** moeda / coroa */
export const Moeda: React.FC<{ s?: number }> = ({ s = 1 }) => (
  <g transform={`scale(${s})`}><ellipse rx={26} ry={26} fill={COR.ouro} stroke={T_} strokeWidth={4} /><ellipse rx={16} ry={16} fill="none" stroke={T_} strokeWidth={2} opacity={0.6} /></g>
);
export const Coroa: React.FC<{ s?: number }> = ({ s = 1 }) => (
  <g transform={`scale(${s})`} strokeLinejoin="round">
    <path d="M-60 30 L-66 -30 L-34 0 L0 -44 L34 0 L66 -30 L60 30 Z" fill={COR.ouro} stroke={T_} strokeWidth={5} />
    <circle cx={0} cy={6} r={9} fill={COR.verm} stroke={T_} strokeWidth={2.5} />
    <circle cx={-34} cy={12} r={6} fill="#4f7397" stroke={T_} strokeWidth={2} /><circle cx={34} cy={12} r={6} fill="#4f7397" stroke={T_} strokeWidth={2} />
  </g>
);

/** carimbo de borracha (a ferramenta): base em (0,0), cabo para cima */
export const Carimbador: React.FC<{ texto?: string }> = ({ texto = "CULPADO" }) => (
  <g strokeLinejoin="round">
    <path d="M-16 -90 L16 -90 L20 -30 L-20 -30 Z" fill="#7a4c2c" stroke={T_} strokeWidth={4} />
    <ellipse cx={0} cy={-100} rx={30} ry={18} fill="#8b5a35" stroke={T_} strokeWidth={4} />
    <path d="M-110 -30 L110 -30 L110 -6 L-110 -6 Z" fill="#6b4630" stroke={T_} strokeWidth={4} />
    <path d="M-104 -6 L104 -6 L104 10 L-104 10 Z" fill={COR.verm} stroke={T_} strokeWidth={3} />
    <text x={0} y={-12} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={22} fill={COR.papelClaro}>{texto}</text>
  </g>
);

/** martelo de juiz: cabeça em (0,0), cabo para baixo-direita; rot gira em torno do punho */
export const MarteloJuiz: React.FC<{ rot?: number }> = ({ rot = 0 }) => (
  <g transform={`rotate(${rot} 120 120)`} strokeLinejoin="round">
    <path d="M10 10 L130 130" stroke={T_} strokeWidth={22} strokeLinecap="round" />
    <path d="M10 10 L130 130" stroke="#8b5a35" strokeWidth={12} strokeLinecap="round" />
    <g transform="rotate(45)">
      <rect x={-70} y={-34} width={140} height={68} rx={12} fill="#6b4226" stroke={T_} strokeWidth={6} />
      <rect x={-80} y={-40} width={22} height={80} rx={6} fill={COR.ouro} stroke={T_} strokeWidth={4} />
      <rect x={58} y={-40} width={22} height={80} rx={6} fill={COR.ouro} stroke={T_} strokeWidth={4} />
    </g>
  </g>
);

/** prego */
export const Prego: React.FC = () => (
  <g strokeLinejoin="round">
    <path d="M-6 0 L6 0 L2 90 L-2 90 Z" fill="#8f9399" stroke={T_} strokeWidth={3} />
    <ellipse cx={0} cy={0} rx={22} ry={8} fill="#a3a7ad" stroke={T_} strokeWidth={4} />
  </g>
);

/** celular com tela */
export const Celular: React.FC<{ children?: React.ReactNode }> = ({ children }) => (
  <g strokeLinejoin="round">
    <rect x={-58} y={-110} width={116} height={220} rx={18} fill="#2f2a2e" stroke={T_} strokeWidth={5} />
    <rect x={-48} y={-92} width={96} height={180} rx={8} fill="#f6edd8" />
    {children}
  </g>
);
/** aviãozinho de papel (aponta para +x) */
export const Aviaozinho: React.FC = () => (
  <g strokeLinejoin="round">
    <path d="M60 0 L-50 -40 L-20 0 Z" fill={COR.papelClaro} stroke={T_} strokeWidth={4} />
    <path d="M60 0 L-50 34 L-20 0 Z" fill="#e2d6bd" stroke={T_} strokeWidth={4} />
    <path d="M-20 0 L-30 22" stroke={T_} strokeWidth={3} />
  </g>
);

/** megafone */
export const Megafone: React.FC = () => (
  <g strokeLinejoin="round">
    <path d="M-60 -24 L40 -70 L40 70 L-60 24 Z" fill="#d9c7a2" stroke={T_} strokeWidth={5} />
    <rect x={-90} y={-26} width={34} height={52} rx={6} fill="#8b5a35" stroke={T_} strokeWidth={5} />
    <path d="M60 -50 q20 50 0 100 M80 -70 q30 70 0 140" stroke={T_} strokeWidth={5} fill="none" strokeLinecap="round" />
  </g>
);

/** nuvem escura (de tristeza) sobre alguém */
export const NuvemTriste: React.FC<{ a: number; k?: number }> = ({ a, k = 1 }) => (
  <g opacity={k}>
    <path d="M-120 0 a50 50 0 0 1 40 -70 a60 60 0 0 1 100 -20 a50 50 0 0 1 90 40 a40 40 0 0 1 -10 50 Z" fill="#6b6878" stroke={T_} strokeWidth={5} strokeLinejoin="round" />
    {[-70, -10, 50].map((x, i) => {
      const t = (a * 1.6 + i * 0.33) % 1;
      return <path key={x} d={`M${x} ${20 + t * 90} l-4 16`} stroke="#8fadc0" strokeWidth={5} strokeLinecap="round" opacity={1 - t} />;
    })}
  </g>
);

/** rebanho simples (carneirinhos de perfil) */
export const Carneiro: React.FC<{ s?: number; esp?: boolean }> = ({ s = 1, esp }) => (
  <g transform={`scale(${esp ? -s : s} ${s})`} strokeLinejoin="round" stroke={T_}>
    <path d="M-10 0 L-10 -24 M30 0 L30 -24" strokeWidth={7} strokeLinecap="round" />
    <path d="M-40 -40 a20 20 0 0 1 20 -30 a24 24 0 0 1 40 -6 a20 20 0 0 1 34 14 a18 18 0 0 1 -6 32 a22 22 0 0 1 -40 6 a22 22 0 0 1 -48 -16 Z" fill={COR.la} strokeWidth={4} />
    <ellipse cx={60} cy={-50} rx={16} ry={20} fill="#3b3330" strokeWidth={3} />
    <circle cx={64} cy={-54} r={3} fill="#fff" stroke="none" />
  </g>
);
export const Tenda: React.FC<{ s?: number }> = ({ s = 1 }) => (
  <g transform={`scale(${s})`} strokeLinejoin="round" stroke={T_}>
    <path d="M-200 0 L-130 -170 L130 -170 L200 0 Z" fill="#c9b08a" strokeWidth={5} />
    <path d="M-130 -170 L-100 -200 L100 -200 L130 -170" fill="#b2966e" strokeWidth={5} />
    <path d="M-46 0 L-34 -130 L34 -130 L46 0 Z" fill="#2f2620" strokeWidth={4} />
    <path d="M-170 -80 L170 -80" strokeWidth={2} opacity={0.5} />
  </g>
);

/** silhueta de Miguel (anjo com espada) — para o teaser final */
export const Miguel: React.FC<{ cor?: string }> = ({ cor = "#f6edd8" }) => (
  <g fill={cor} stroke={T_} strokeWidth={4} strokeLinejoin="round">
    <g transform="translate(0 0)"><Asas cor={cor} /></g>
    <path d="M-50 -246 C-70 -200 -82 -120 -88 -40 C-90 -18 -82 -6 -70 -4 C-40 2 40 2 70 -4 C82 -6 90 -18 88 -40 C82 -120 70 -200 50 -246 C30 -258 -30 -258 -50 -246 Z" />
    <ellipse cx={0} cy={-318} rx={40} ry={45} />
    <path d="M40 -230 L130 -330" strokeWidth={30} stroke={T_} strokeLinecap="round" /><path d="M40 -230 L130 -330" strokeWidth={20} stroke={cor} strokeLinecap="round" />
    <path d="M120 -330 L250 -560 L270 -548 L146 -316 Z" fill="#e8eef2" />
    <path d="M96 -350 L170 -306" strokeWidth={16} stroke={T_} strokeLinecap="round" /><path d="M96 -350 L170 -306" strokeWidth={8} stroke={COR.ouro} strokeLinecap="round" />
  </g>
);
