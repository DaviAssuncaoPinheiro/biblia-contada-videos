// Elenco e objetos do ep. 10 ("4 orações que Deus NÃO ouve"), no traço Tinta e Papel.
import React from "react";
import { COR, FONTE } from "../../estilo/tintaPapel";
import type { PessoaProps } from "../../estilo/personagens";
import { Hach } from "../../estilo/pecas";

const T = COR.tinta;
type Pre = Omit<PessoaProps, "id">;

// ------------------------------------------------------------------ personagens
export const MARIDO: Pre = { tunica: "#4f6f8e", manto: { cor: "#c9b68f", tipo: "faixa" }, cabelo: "#2a1d17", barba: "curta", cabeloTipo: "curto" };
export const ESPOSA: Pre = { tunica: "#b56a7a", manto: { cor: "#ecdcb8", tipo: "xale" }, cabelo: "#3a2618", barba: "nenhuma", cabeloTipo: "lenco", lenco: "#e6cf9e" };
export const DAVI: Pre = { tunica: "#7a3d6a", manto: { cor: "#c0392b", cor2: "#8e2a20", tipo: "capa" }, cabelo: "#8a4a2a", barba: "curta", barbaCor: "#8a4a2a", cabeloTipo: "curto" };
export const SALOMAO: Pre = { tunica: "#3f6f9e", manto: { cor: "#d9b84a", cor2: "#b8942a", tipo: "capa" }, cabelo: "#2a1d17", barba: "curta", cabeloTipo: "curto" };
export const TIAGO: Pre = { tunica: "#b8a07a", manto: { cor: "#6b7f5a", tipo: "xale" }, cabelo: "#5a3a26", barba: "longa", barbaCor: "#5a3a26", idade: 0.35 };
export const SERVO: Pre = { tunica: "#a59a88", tunicaSombra: true, cabelo: "#4a3a2c", barba: "curta", cabeloTipo: "curto" };
export const COLEGA: Pre = { tunica: "#8a9a7a", cabelo: "#1f1a17", barba: "nenhuma", cabeloTipo: "curto" };
export const FARISEU: Pre = { tunica: "#f1ead8", manto: { cor: "#3f6f9e", cor2: "#2f5a86", tipo: "faixa" }, cabelo: "#3a2a20", barba: "longa", barbaCor: "#3a2a20", cabeloTipo: "lenco", lenco: "#f6efe0" };
export const PUBLICANO: Pre = { tunica: "#8a7a6a", tunicaSombra: true, cabelo: "#3a2a20", barba: "curta", cabeloTipo: "curto" };
export const BRIGA = (i: number): Pre => ([
  { tunica: "#c46a3a", cabelo: "#2a1d17", barba: "cheia", cabeloTipo: "curto" },
  { tunica: "#6f8ea6", cabelo: "#5a3a26", barba: "nenhuma", cabeloTipo: "lenco", lenco: "#d8c9a6" },
  { tunica: "#9a7a4a", cabelo: "#1f1a17", barba: "curta", cabeloTipo: "curto" },
] as Pre[])[i % 3];

/** coroa pequena para pôr na cabeça de uma Pessoa (y da cabeça ≈ -350) */
export const CoroaCabeca: React.FC<{ y?: number; s?: number }> = ({ y = -352, s = 0.55 }) => (
  <g transform={`translate(0 ${y}) scale(${s})`} strokeLinejoin="round">
    <path d="M-60 30 L-66 -30 L-34 0 L0 -44 L34 0 L66 -30 L60 30 Z" fill={COR.ouro} stroke={T} strokeWidth={6} />
    <circle cx={0} cy={6} r={9} fill={COR.verm} stroke={T} strokeWidth={3} />
  </g>
);

/** marcas de raiva (perto da cabeça) */
export const Raiva: React.FC<{ a: number; s?: number }> = ({ a, s = 1 }) => {
  const p = 1 + 0.12 * Math.sin(a * 14);
  return (
    <g transform={`scale(${s * p})`} stroke={COR.verm} strokeWidth={8} fill="none" strokeLinecap="round">
      <path d="M-30 -10 Q-12 -12 -10 -30" /><path d="M10 -30 Q12 -12 30 -10" /><path d="M30 10 Q12 12 10 30" /><path d="M-10 30 Q-12 12 -30 10" />
    </g>
  );
};

// ------------------------------------------------------------------ oração
/** bilhete de oração (papel dobrado com linhas); variantes: cadeado, cifrão, dourado (oração "bonita") */
export const Bilhete: React.FC<{ s?: number; rot?: number; cadeado?: number; cifrao?: boolean; dourado?: boolean; brilho?: number }> = ({ s = 1, rot = 0, cadeado = 0, cifrao, dourado, brilho = 0 }) => (
  <g transform={`rotate(${rot}) scale(${s})`} strokeLinejoin="round">
    {brilho > 0 && <circle r={110} fill="#fff1c4" opacity={0.6 * brilho} />}
    <path d="M-62 -78 L58 -84 L64 74 L-58 80 Z" fill={dourado ? "#f3d27a" : COR.papelClaro} stroke={T} strokeWidth={5} />
    <path d="M58 -84 L64 -50 L30 -54 Z" fill={dourado ? "#d9b04a" : "#e2d2ae"} stroke={T} strokeWidth={3.5} />
    {dourado && <path d="M-50 -66 L48 -70 L52 62 L-46 66 Z" fill="none" stroke={COR.verm} strokeWidth={3} strokeDasharray="10 6" />}
    {cifrao ? (
      <text x={2} y={34} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={110} fill="#5f8a4e" stroke={T} strokeWidth={3}>$</text>
    ) : (
      <path d="M-40 -40 L36 -43 M-40 -14 L30 -16 M-40 12 L38 10 M-40 38 L18 37" stroke={T} strokeWidth={3} fill="none" strokeLinecap="round" />
    )}
    {cadeado > 0 && <g transform={`translate(0 60) scale(${0.75 * cadeado})`}><Cadeado /></g>}
  </g>
);

/** cadeado (aberto = 0..1) */
export const Cadeado: React.FC<{ aberto?: number; cor?: string }> = ({ aberto = 0, cor = "#c9a24a" }) => (
  <g strokeLinejoin="round">
    <path d={`M-34 -20 L-34 -58 C-34 -100 34 -100 34 -58 L34 ${-20 - aberto * 46}`} fill="none" stroke={T} strokeWidth={22} strokeLinecap="round" transform={`translate(0 ${-aberto * 30})`} />
    <path d={`M-34 -20 L-34 -58 C-34 -100 34 -100 34 -58 L34 ${-20 - aberto * 46}`} fill="none" stroke="#9aa0a6" strokeWidth={11} strokeLinecap="round" transform={`translate(0 ${-aberto * 30})`} />
    <rect x={-56} y={-26} width={112} height={92} rx={14} fill={cor} stroke={T} strokeWidth={6} />
    <circle cx={0} cy={12} r={12} fill={T} />
    <path d="M0 14 L0 42" stroke={T} strokeWidth={10} strokeLinecap="round" />
  </g>
);

/** laje de pedra (o "teto") — largura w, a partir de y=0 para baixo até h */
export const Teto: React.FC<{ w?: number; h?: number; racha?: number }> = ({ w = 2100, h = 190, racha = 0 }) => (
  <g strokeLinejoin="round">
    <clipPath id="tetoC"><rect x={-w / 2} y={0} width={w} height={h} /></clipPath>
    <rect x={-w / 2} y={0} width={w} height={h} fill="#8e8478" />
    <Hach id="tetoH" clip="tetoC" x0={-w / 2} y0={0} x1={w / 2} y1={h} ang={-35} gap={12} op={0.45} seed={4} />
    {Array.from({ length: Math.ceil(w / 260) }, (_, i) => {
      const x = -w / 2 + i * 260 + ((i % 2) * 130);
      return <g key={i}><path d={`M${x} 0 L${x} ${h / 2}`} stroke={T} strokeWidth={4} /><path d={`M${x + 130} ${h / 2} L${x + 130} ${h}`} stroke={T} strokeWidth={4} /></g>;
    })}
    <path d={`M${-w / 2} ${h / 2} L${w / 2} ${h / 2}`} stroke={T} strokeWidth={4} />
    <path d={`M${-w / 2} ${h} L${w / 2} ${h}`} stroke={T} strokeWidth={8} />
    {racha > 0 && <path d="M-40 190 L-10 150 L-36 120 L6 80 L-14 40" fill="none" stroke={T} strokeWidth={6} strokeDasharray={`${300 * racha} 300`} />}
  </g>
);

/** cancela listrada (baixa: 0 = em pé, 1 = fechada na horizontal); o poste fica em (0,0), o braço vai para a direita */
export const Cancela: React.FC<{ baixa?: number; comp?: number }> = ({ baixa = 1, comp = 700 }) => (
  <g strokeLinejoin="round">
    <rect x={-26} y={-20} width={52} height={260} fill="#7a5a3c" stroke={T} strokeWidth={6} />
    <g transform={`rotate(${-90 * (1 - baixa)})`}>
      <rect x={0} y={-24} width={comp} height={48} rx={10} fill="#fbf8f1" stroke={T} strokeWidth={6} />
      {Array.from({ length: Math.floor(comp / 110) }, (_, i) => <path key={i} d={`M${30 + i * 110} -24 L${70 + i * 110} -24 L${40 + i * 110} 24 L${0 + i * 110 + 10} 24 Z`} fill={COR.verm} />)}
      <rect x={0} y={-24} width={comp} height={48} rx={10} fill="none" stroke={T} strokeWidth={6} />
    </g>
    <circle r={30} fill="#c9a24a" stroke={T} strokeWidth={6} />
  </g>
);

// ------------------------------------------------------------------ casa / baú
/** fachada de casa à noite com janela acesa e duas silhuetas (k = briga 0..1 deixa a luz avermelhada) */
export const CasaNoite: React.FC<{ a: number; briga?: number; paz?: number }> = ({ a, briga = 0, paz = 0 }) => {
  const luz = briga > 0.5 ? "#f2a27a" : "#f6d98a";
  const sep = 40 + 30 * briga - 26 * paz;
  return (
    <g strokeLinejoin="round">
      <path d="M-420 0 L-420 -420 L0 -640 L420 -420 L420 0 Z" fill="#b89a74" stroke={T} strokeWidth={7} />
      <path d="M-470 -400 L0 -680 L470 -400" fill="none" stroke={T} strokeWidth={16} strokeLinecap="round" />
      <path d="M-470 -400 L0 -680 L470 -400" fill="none" stroke="#8a4a2a" strokeWidth={8} strokeLinecap="round" />
      <rect x={-300} y={-360} width={330} height={250} fill={luz} stroke={T} strokeWidth={7} />
      <circle cx={-135} cy={-235} r={170} fill={luz} opacity={0.25 + 0.1 * Math.sin(a * 3)} />
      {/* silhuetas */}
      <g fill="#3a2e30">
        <circle cx={-135 - sep} cy={-250} r={30} /><path d={`M${-135 - sep - 44} -110 C${-135 - sep - 40} -200 ${-135 - sep + 40} -200 ${-135 - sep + 44} -110 Z`} />
        <circle cx={-135 + sep} cy={-244} r={27} /><path d={`M${-135 + sep - 40} -110 C${-135 + sep - 36} -196 ${-135 + sep + 36} -196 ${-135 + sep + 40} -110 Z`} />
        {briga > 0.5 && <path d={`M${-135 - sep + 26} -220 L${-135 - sep + 70} -236`} stroke="#3a2e30" strokeWidth={14} strokeLinecap="round" />}
      </g>
      <path d="M-300 -235 L30 -235 M-135 -360 L-135 -110" stroke={T} strokeWidth={7} />
      <rect x={-300} y={-360} width={330} height={250} fill="none" stroke={T} strokeWidth={7} />
      <rect x={130} y={-300} width={180} height={300} rx={8} fill="#7a4c2c" stroke={T} strokeWidth={7} />
      <circle cx={280} cy={-150} r={10} fill={COR.ouro} stroke={T} strokeWidth={3} />
    </g>
  );
};

/** baú de madeira com tampa (abre 0..1) e brilho escuro dentro */
export const Bau: React.FC<{ abre?: number; cadeado?: number; s?: number }> = ({ abre = 0, cadeado = 1, s = 1 }) => (
  <g transform={`scale(${s})`} strokeLinejoin="round">
    <rect x={-160} y={-120} width={320} height={160} fill="#8a5a34" stroke={T} strokeWidth={7} />
    <path d="M-160 -60 L160 -60" stroke={T} strokeWidth={5} />
    {[-110, 110].map((x) => <rect key={x} x={x - 14} y={-120} width={28} height={160} fill="#c9a24a" stroke={T} strokeWidth={4} />)}
    {abre > 0 && <ellipse cx={0} cy={-122} rx={150} ry={30 * abre} fill="#2e2630" />}
    <g transform={`translate(0 -120) rotate(${-70 * abre} -160 0)`}>
      <path d="M-160 0 L-160 -50 C-120 -100 120 -100 160 -50 L160 0 Z" fill="#9a6a3e" stroke={T} strokeWidth={7} />
      {[-110, 110].map((x) => <path key={x} d={`M${x - 14} 0 L${x - 14} -66 L${x + 14} -72 L${x + 14} 0 Z`} fill="#c9a24a" stroke={T} strokeWidth={4} />)}
    </g>
    {cadeado > 0 && abre < 0.1 && <g transform={`translate(0 -96) scale(${0.62 * cadeado})`}><Cadeado /></g>}
  </g>
);

/** coração grande com racha (0..1), mancha escura dentro (0..1) e brilho */
export const CoracaoGrande: React.FC<{ racha?: number; mancha?: number; brilho?: number; cor?: string }> = ({ racha = 0, mancha = 0, brilho = 0, cor = COR.verm }) => (
  <g strokeLinejoin="round">
    {brilho > 0 && <circle cx={0} cy={-40} r={330} fill="#fff1c4" opacity={0.7 * brilho} />}
    <path d="M0 200 C-260 40 -300 -150 -150 -200 C-70 -226 -10 -170 0 -130 C10 -170 70 -226 150 -200 C300 -150 260 40 0 200 Z" fill={cor} stroke={T} strokeWidth={9} />
    <path d="M-170 -150 C-210 -120 -220 -60 -190 -20" stroke="#f4b6a8" strokeWidth={14} fill="none" strokeLinecap="round" opacity={0.7} />
    {mancha > 0 && (
      <g opacity={mancha}>
        <path d="M-40 -10 C-90 -20 -100 50 -50 70 C-20 110 60 90 60 40 C100 10 60 -50 10 -40 C-10 -60 -30 -40 -40 -10 Z" fill="#2e2630" stroke={T} strokeWidth={5} />
      </g>
    )}
    {racha > 0 && <path d="M0 -130 L-30 -70 L20 -20 L-24 40 L14 100 L0 200" fill="none" stroke={T} strokeWidth={10} strokeLinecap="round" strokeDasharray={`${420 * racha} 420`} />}
  </g>
);

// ------------------------------------------------------------------ caixa eletrônico
export const CaixaEletronico: React.FC<{ tela?: string; tela2?: string; erro?: number; aperta?: number }> = ({ tela = "", tela2 = "", erro = 0, aperta = -1 }) => (
  <g strokeLinejoin="round">
    <rect x={-250} y={-520} width={500} height={720} rx={26} fill="#5f7a86" stroke={T} strokeWidth={8} />
    <rect x={-230} y={-500} width={460} height={70} rx={10} fill="#3f5a66" stroke={T} strokeWidth={5} />
    <text x={0} y={-450} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={42} fill="#f6edd8">CAIXA 24H</text>
    <rect x={-190} y={-400} width={380} height={250} rx={12} fill={erro > 0.5 ? "#e9b2a6" : "#cfe3c8"} stroke={T} strokeWidth={7} />
    <text x={0} y={-320} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={44} fill={T}>{tela}</text>
    <text x={0} y={-250} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={erro > 0.5 ? 70 : 52} fill={erro > 0.5 ? COR.verm : T}>{tela2}</text>
    {Array.from({ length: 9 }, (_, i) => {
      const x = -90 + (i % 3) * 90, y = -100 + Math.floor(i / 3) * 70;
      const ap = aperta === i;
      return <rect key={i} x={x - 32} y={y - 24 + (ap ? 6 : 0)} width={64} height={48} rx={10} fill={ap ? "#c9a24a" : "#e9dcc0"} stroke={T} strokeWidth={4} />;
    })}
    <rect x={-160} y={130} width={320} height={34} rx={8} fill="#2e2630" stroke={T} strokeWidth={5} />
  </g>
);

// ------------------------------------------------------------------ Pai Nosso
const LINHAS_PN = ["PAI NOSSO, QUE ESTÁS NOS CÉUS…", "…O PÃO NOSSO DE CADA DIA…", "PERDOA AS NOSSAS DÍVIDAS,", "ASSIM COMO NÓS PERDOAMOS", "AOS NOSSOS DEVEDORES…"];
/** rolo aberto com o Pai Nosso; mostra = nº de linhas visíveis (aceita fração), destaque = sublinhado de "ASSIM COMO" (0..1) */
export const RoloPaiNosso: React.FC<{ mostra?: number; destaque?: number; w?: number; brilhoLinha?: number }> = ({ mostra = 5, destaque = 0, w = 1240, brilhoLinha = -1 }) => {
  const h = 150 + LINHAS_PN.length * 92;
  return (
    <g strokeLinejoin="round">
      <path d={`M${-w / 2} ${-h / 2} L${w / 2} ${-h / 2 - 8} L${w / 2 + 8} ${h / 2} L${-w / 2 - 6} ${h / 2 + 6} Z`} fill="#f2e3c0" stroke={T} strokeWidth={7} />
      {[-1, 1].map((l) => <rect key={l} x={l * (w / 2 + 12) - 24} y={-h / 2 - 40} width={48} height={h + 80} rx={20} fill="#8a5a34" stroke={T} strokeWidth={6} />)}
      <text x={0} y={-h / 2 + 76} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={64} fill={COR.verm}>PAI NOSSO</text>
      <text x={0} y={-h / 2 + 108} textAnchor="middle" fontFamily={FONTE.mao} fontSize={30} fill={T} opacity={0.7}>Mateus 6:9-13</text>
      {LINHAS_PN.map((l, i) => {
        const vis = Math.max(0, Math.min(1, mostra - i));
        if (vis <= 0) return null;
        const y = -h / 2 + 190 + i * 88;
        const assim = i === 3;
        return (
          <g key={i} opacity={vis}>
            {brilhoLinha === i && <rect x={-w / 2 + 50} y={y - 58} width={w - 100} height={78} rx={14} fill="#fff1c4" opacity={0.9} />}
            <text x={0} y={y} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={58} fill={T}>{l}</text>
            {assim && destaque > 0 && (
              <g>
                <rect x={-340} y={y - 56} width={330 * 1.05} height={72} rx={10} fill={COR.verm} opacity={0.18 * destaque} />
                <path d={`M-340 ${y + 16} L${-340 + 340 * destaque} ${y + 12}`} stroke={COR.verm} strokeWidth={12} strokeLinecap="round" />
              </g>
            )}
          </g>
        );
      })}
    </g>
  );
};

// ------------------------------------------------------------------ mãos
/** punho fechado (segurando a mágoa) */
export const Punho: React.FC<{ pele?: string; magoa?: boolean }> = ({ pele = COR.pele, magoa = true }) => (
  <g strokeLinejoin="round" stroke={T} strokeWidth={6}>
    {magoa && <path d="M-40 -96 C-60 -120 -20 -150 6 -136 C40 -150 64 -110 44 -90 Z" fill="#2e2630" />}
    <path d="M-110 -60 C-120 -110 -70 -130 -30 -116 L70 -112 C110 -110 120 -70 110 -40 L100 60 C96 110 -90 110 -96 60 Z" fill={pele} />
    {[-70, -24, 22, 66].map((x) => <path key={x} d={`M${x - 20} -114 C${x - 24} -70 ${x + 24} -70 ${x + 22} -112`} fill="none" strokeWidth={4} />)}
    <path d="M-110 -40 C-60 -50 -30 -20 -10 10 C10 30 -20 50 -60 40" fill={pele} />
    <path d="M-90 100 L-80 180 L80 180 L90 100" fill={pele} />
  </g>
);

/** leque de pensamentos (bolha com objeto) */
export const BolhaPensa: React.FC<{ k?: number; children: React.ReactNode; r?: number }> = ({ k = 1, children, r = 110 }) => (
  <g transform={`scale(${k})`} strokeLinejoin="round">
    <circle r={r} fill="#fbf8f1" stroke={T} strokeWidth={6} />
    {children}
  </g>
);
