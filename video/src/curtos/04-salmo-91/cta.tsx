// Curto 04 — CTA: C1 (37,98 → 48,23). "Comenta EU QUERO que eu te mando o site: a Bíblia inteira contada em histórias,
// com quiz, devocional e trilhas toda semana. A primeira parte é de graça."
// Fundo: a página do Salmo com o buraco (continuação do N4), escurecida e desfocada. Botão vermelho no centro → sobe pro topo quando
// o celular (gravação real do site) entra pela esquerda; cartão com a lista do lado direito; ovelha apresenta; selo "1ª PARTE GRÁTIS".
import { React, Easing, COR, FONTE, Brilhos, Celular, Quadro, ir, pk, Ov, M, T, VERM, TINTA, AMARELO, VERDE, L, OURO, quica } from "./comum";
import type { Plano, Pt } from "./comum";
import { PaginaSalmo } from "./pagina";
import { Lamparina2 } from "../../estilo/v2/ovelha2";

const PASTA = "curtos/04-salmo-91";
const T0 = T.C1 - 0.15; // início do trecho
const T1 = T.N5 - 0.2; // fim do trecho (o N5 entra aqui)
const SAI = T1 - 0.42; // tudo começa a sair (e já saiu em T1 - 0,1)
const VEM = M.mando - 0.12; // celular sobe, botão vai pro topo, ovelha vai pro canto
const lim = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const suave = Easing.inOut(Easing.cubic);
const volta = Easing.out(Easing.back(1.4));
/** 1 → 0 na saída (some antes do N5) */
const fora = (a: number) => 1 - Easing.in(Easing.cubic)(lim((a - SAI) / 0.3));
const gesto = (a: number, t: number, d = 0.32) => Easing.bezier(0.34, 1.56, 0.64, 1)(lim((a - t) / d));
const mix = (p: Pt, q: Pt, k: number): Pt => [p[0] + (q[0] - p[0]) * k, p[1] + (q[1] - p[1]) * k];
/** pulinho (0..1..0) que começa em t */
const pulinho = (a: number, t: number, d = 0.4) => Math.max(0, Math.sin(lim((a - t) / d) * Math.PI));

// ------------------------------------------------------------------ gravações do site (390x844 @2x, 30 fps) — troca na palavra
const CLIPES = [
  { arq: "K1", de: M.site + 0.1, ini: 0, vel: 0.78 }, // Gênesis "A criação" passando os quadros (Bíblia inteira contada em histórias)
  { arq: "K2", de: M.quiz - 0.05, ini: 0.3, vel: 1.3 }, // quiz: toca na certa, "Isso mesmo."
  { arq: "K3", de: M.devocional + 0.15, ini: 0.2, vel: 1 }, // trilhas de 7 dias (devocional), "2 primeiros dias grátis"
  { arq: "K4", de: M.semana - 0.05, ini: 0.1, vel: 1.4 }, // Clube: toda semana chega uma aula nova
  { arq: "K1", de: M.primeira - 0.05, ini: 0, vel: 1 }, // de volta a Gênesis = a parte grátis
].map((c) => ({ ...c, pasta: PASTA }));
const CEL = { x: 92, y: 520, larg: 440 }; // canto de cima da tela do celular (antes da rotação)

// ------------------------------------------------------------------ ícones desenhados (emoji não sai no Chromium headless)
const sw = { stroke: L, strokeWidth: 4, strokeLinejoin: "round", strokeLinecap: "round" } as const;
const IcLivro: React.FC = () => (
  <g {...sw}>
    <path d="M-34 -22 Q-17 -30 0 -20 Q17 -30 34 -22 L34 24 Q17 16 0 26 Q-17 16 -34 24 Z" fill="#fffaf0" />
    <path d="M0 -20 L0 26" />
    <path d="M-26 -10 Q-14 -14 -6 -8 M-26 0 Q-14 -4 -6 2 M26 -10 Q14 -14 6 -8 M26 0 Q14 -4 6 2" strokeWidth={2.6} opacity={0.5} fill="none" />
    <path d="M14 22 L14 40 L20 34 L26 40 L26 19" fill={VERM} strokeWidth={3} />
  </g>
);
const IcCheck: React.FC<{ k?: number }> = ({ k = 1 }) => (
  <g {...sw}>
    <circle r={30} fill="#d6ecd0" />
    <path d="M-15 1 L-4 13 L17 -12" stroke={VERDE} strokeWidth={8} fill="none" strokeDasharray={50} strokeDashoffset={50 * (1 - k)} />
  </g>
);
const IcLampada: React.FC<{ a: number }> = ({ a }) => (
  <g transform="translate(0 22) scale(0.62)">
    <ellipse cx={0} cy={-62} rx={30 + 4 * Math.sin(a * 9)} ry={34} fill="#ffe9a8" opacity={0.6} />
    <Lamparina2 />
  </g>
);
const IcCalendario: React.FC = () => (
  <g {...sw}>
    <rect x={-30} y={-26} width={60} height={56} rx={9} fill="#fffaf0" />
    <path d={`M-30 -26 L30 -26 L30 -6 L-30 -6 Z`} fill={VERM} />
    <path d="M-16 -34 L-16 -18 M16 -34 L16 -18" strokeWidth={5} />
    <text x={0} y={25} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={32} fill={TINTA} stroke="none">7</text>
  </g>
);
const IcBalao: React.FC = () => (
  <g {...sw} strokeWidth={5}>
    <path d="M-46 -30 Q-46 -46 -30 -46 L30 -46 Q46 -46 46 -30 L46 8 Q46 24 30 24 L-6 24 L-26 44 L-22 24 L-30 24 Q-46 24 -46 8 Z" fill="#fffaf0" />
    <circle cx={-20} cy={-11} r={6} fill={TINTA} stroke="none" />
    <circle cx={0} cy={-11} r={6} fill={TINTA} stroke="none" />
    <circle cx={20} cy={-11} r={6} fill={TINTA} stroke="none" />
  </g>
);

// ------------------------------------------------------------------ cartão com a lista (aparece palavra por palavra)
const CX = 576, CW = 466, CY = 520; // canto de cima-esquerdo e largura do cartão
type Item = { t: number; fim: number; y: number; h: number };
const ITENS: Item[] = [
  { t: M.biblia - 0.05, fim: M.quiz - 0.05, y: 92, h: 178 },
  { t: M.quiz - 0.05, fim: M.devocional - 0.05, y: 282, h: 96 },
  { t: M.devocional - 0.05, fim: M.trilhas - 0.05, y: 386, h: 96 },
  { t: M.trilhas - 0.05, fim: M.semana - 0.05, y: 490, h: 96 },
];
const ALT = 720; // altura do cartão
/** texto que pipoca (escala a partir da linha de base, à esquerda) */
const Pop: React.FC<{ a: number; t: number; x: number; y: number; children: React.ReactNode }> = ({ a, t, x, y, children }) => {
  const k = pk(a, t, 0.3);
  return k <= 0.001 ? null : <g transform={`translate(${x} ${y}) scale(${k})`}>{children}</g>;
};
const Cartao: React.FC<{ a: number; k: number }> = ({ a, k }) => {
  if (k <= 0.001) return null;
  const linha = (i: number, ic: React.ReactNode, txt: React.ReactNode) => {
    const it = ITENS[i];
    const kk = pk(a, it.t, 0.3);
    if (kk <= 0.001) return null;
    const ativo = a >= it.t && a < it.fim ? lim((a - it.t) / 0.15) * lim((it.fim - a) / 0.15) : 0;
    const dx = (1 - lim((a - it.t) / 0.25)) * 60;
    return (
      <g key={i} opacity={lim(kk * 1.5)}>
        {ativo > 0.01 && <rect x={14} y={it.y + 4} width={CW - 28} height={it.h - 8} rx={14} fill={AMARELO} opacity={0.9 * ativo} />}
        <g transform={`translate(${dx} 0)`}>
          <g transform={`translate(62 ${it.y + (i === 0 ? 62 : it.h / 2)}) scale(${kk * (1 + 0.12 * ativo)})`}>{ic}</g>
          {txt}
        </g>
      </g>
    );
  };
  const kSem = pk(a, M.semana - 0.08, 0.32);
  const pulsoSem = 1 + 0.035 * Math.sin(Math.max(0, a - M.semana) * 8) * (a > M.semana + 0.3 ? 1 : 0);
  return (
    <g transform={`translate(${CX + CW / 2} ${CY + ALT / 2 + quica(a, 5, 0.7)}) rotate(${2 + Math.sin(a * 1.3) * 0.4}) scale(${k}) translate(${-CW / 2} ${-ALT / 2})`}>
      <g filter="url(#tintaFixa)">
        <rect x={10} y={14} width={CW} height={ALT} rx={26} fill={TINTA} opacity={0.25} />
        <rect x={0} y={0} width={CW} height={ALT} rx={26} fill={COR.papelClaro} stroke={TINTA} strokeWidth={7} />
        {/* cabeçalho */}
        <path d={`M0 26 Q0 0 26 0 L${CW - 26} 0 Q${CW} 0 ${CW} 26 L${CW} 80 L0 80 Z`} fill={TINTA} />
        <text x={CW / 2} y={60} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={48} fill={COR.papelClaro} letterSpacing={3}>NO SITE TEM:</text>
      </g>
      {linha(0, <IcLivro />, (
        <g>
          <Pop a={a} t={M.historias - 0.06} x={112} y={ITENS[0].y + 80}><text fontFamily={FONTE.titulo} fontSize={60} fill={TINTA} letterSpacing={1}>HISTÓRIAS</text></Pop>
          <Pop a={a} t={M.biblia - 0.05} x={112} y={ITENS[0].y + 128}><text fontFamily={FONTE.titulo} fontSize={42} fill={VERM} letterSpacing={1}>DE GÊNESIS A</text></Pop>
          <Pop a={a} t={M.inteira - 0.05} x={112} y={ITENS[0].y + 170}><text fontFamily={FONTE.titulo} fontSize={42} fill={VERM} letterSpacing={1}>APOCALIPSE</text></Pop>
        </g>
      ))}
      {linha(1, <IcCheck k={lim((a - ITENS[1].t - 0.15) / 0.25)} />, <text x={112} y={ITENS[1].y + 68} fontFamily={FONTE.titulo} fontSize={60} fill={TINTA} letterSpacing={1}>QUIZ</text>)}
      {linha(2, <IcLampada a={a} />, <text x={112} y={ITENS[2].y + 68} fontFamily={FONTE.titulo} fontSize={60} fill={TINTA} letterSpacing={1}>DEVOCIONAL</text>)}
      {linha(3, <IcCalendario />, <text x={112} y={ITENS[3].y + 68} fontFamily={FONTE.titulo} fontSize={60} fill={TINTA} letterSpacing={1}>TRILHAS</text>)}
      {/* faixa "TODA SEMANA" (destaque) */}
      {kSem > 0.001 && (
        <g transform={`translate(${CW / 2} ${600 + 52}) rotate(-3) scale(${kSem * pulsoSem})`} filter="url(#tintaFixa)">
          <path d="M-232 -50 L224 -56 L232 50 L-226 56 Z" fill={TINTA} opacity={0.25} transform="translate(8 10)" />
          <path d="M-232 -50 L224 -56 L232 50 L-226 56 Z" fill={VERM} stroke={TINTA} strokeWidth={7} strokeLinejoin="round" />
          <text x={0} y={22} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={66} fill={COR.papelClaro} letterSpacing={2}>TODA SEMANA</text>
        </g>
      )}
    </g>
  );
};

// ------------------------------------------------------------------ selo carimbado "1ª PARTE GRÁTIS" (cai com impacto no "primeira", GRÁTIS no "graça")
const Selo: React.FC<{ a: number; x: number; y: number }> = ({ a, x, y }) => {
  const t = M.primeira - 0.08;
  if (a < t) return null;
  const u = lim((a - t) / 0.16);
  const s = 2.3 - 1.3 * Easing.in(Easing.quad)(u); // desce sobre a tela e bate
  const tr = a > t + 0.16 && a < t + 0.5 ? Math.sin((a - t) * 90) * 7 * (1 - (a - t - 0.16) / 0.34) : 0;
  const kG = pk(a, M.graca - 0.1, 0.28);
  const pul = 1 + 0.03 * Math.sin(Math.max(0, a - M.graca) * 9) * (a > M.graca + 0.3 ? 1 : 0);
  return (
    <g transform={`translate(${x + tr} ${y}) rotate(-9) scale(${s * pul})`} opacity={lim(u * 3)}>
      <g filter="url(#tintaFixa)">
        <rect x={-232} y={-128} width={464} height={256} rx={22} fill={TINTA} opacity={0.22} transform="translate(9 12)" />
        <rect x={-232} y={-128} width={464} height={256} rx={22} fill="#fff6e6" stroke={VERM} strokeWidth={12} />
        <rect x={-210} y={-106} width={420} height={212} rx={14} fill="none" stroke={VERM} strokeWidth={4} strokeDasharray="14 10" />
        <g transform={`translate(0 ${-24 + 44 * (1 - lim((a - M.graca + 0.12) / 0.18))}) scale(${1 + 0.25 * (1 - lim((a - M.graca + 0.12) / 0.18))})`}><text x={0} y={0} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={74} fill={VERM} letterSpacing={3}>1ª PARTE</text></g>
        <g transform={`translate(0 64) scale(${kG})`}>
          <text x={0} y={30} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={124} fill={VERDE} letterSpacing={3}>GRÁTIS</text>
        </g>
      </g>
      {/* respingos do carimbo */}
      {u >= 1 && a < t + 0.6 && [[-270, -110], [262, -90], [-250, 120], [280, 110], [0, -170], [10, 170]].map(([px, py], i) => {
        const v = lim((a - t - 0.16) / 0.4);
        return <circle key={i} cx={px * (1 + 0.25 * v)} cy={py * (1 + 0.25 * v)} r={9 * (1 - v)} fill={VERM} />;
      })}
    </g>
  );
};

// ------------------------------------------------------------------ a ovelhinha apresenta: entra, aponta o botão no "EU", vai pro canto, aponta a lista, pula no "graça"
const OvCTA: React.FC<{ a: number }> = ({ a }) => {
  const ent = gesto(a, T.C1 - 0.02, 0.5);
  const vai = suave(lim((a - VEM) / 0.5));
  const sai = 1 - fora(a);
  const x = 1260 - 430 * ent + 70 * vai + 420 * sai;
  const y = 1590 + 70 * vai;
  const s = 1.45 - 0.42 * vai;
  const resp = Math.sin(a * 3.1) * 0.014;
  const kEu = gesto(a, M.eu - 0.12) * (1 - vai);
  const kLista = gesto(a, M.biblia - 0.1) * (1 - gesto(a, M.primeira - 0.1));
  const kGra = gesto(a, M.graca - 0.12);
  let mE: Pt = [-70, -62], mD: Pt = [70, -62];
  mE = mix(mE, [-168, -210], kEu); mD = mix(mD, [62, -72], kEu); // aponta o botão (em cima, à esquerda)
  mE = mix(mE, [-150, -190], kLista); mD = mix(mD, [64, -66], kLista); // aponta o cartão
  mE = mix(mE, [-120, -250], kGra); mD = mix(mD, [120, -250], kGra); // braços pro alto
  // pulinho em cada palavra da lista, pulão no "graça"
  const pulo = 60 * pulinho(a, M.graca - 0.05, 0.42) + 30 * pulinho(a, M.graca + 0.42, 0.36)
    + 16 * [M.historias, M.quiz, M.devocional, M.trilhas, M.semana].reduce((s2, t) => s2 + pulinho(a, t - 0.05, 0.3), 0);
  const amass: Pt = pulo > 1 ? [0.96, 1.05] : [1, 1];
  const expr = a > M.graca - 0.12 ? "ri" : a > M.primeira - 0.1 ? "surpresa" : a > M.biblia - 0.1 ? "feliz" : a > M.eu - 0.12 ? "fala" : "doce";
  const olho: Pt = a > M.graca - 0.12 ? [0, -10] : a > M.biblia - 0.1 ? [-30, -24] : a > M.eu - 0.12 ? [-30, -30] : [-26, -10];
  const passo = (ent > 0.05 && ent < 0.95) || (vai > 0.05 && vai < 0.95) ? Math.sin(a * 22) : 0;
  return (
    <g>
      <Ov a={a} x={x} y={y} s={s} ss={[(1 + resp) * amass[0], (1 - resp) * amass[1]]} id="ovcta4" expr={expr as never} olho={olho} maoE={mE} maoD={mD} pulo={pulo} passo={passo}
        incl={(kEu + kLista * 0.6) * (1 - kGra) * -6} boca={expr === "fala" ? 0.5 + 0.5 * Math.sin(a * 18) : undefined} />
      {a > M.graca - 0.05 && a < SAI && <Brilhos a={a} pts={[[x - 160, y - 330, 16], [x + 120, y - 360, 18], [x - 20, y - 420, 13], [x + 170, y - 230, 12]]} />}
    </g>
  );
};

// ------------------------------------------------------------------ botão "COMENTA EU QUERO" (centro → topo)
const Botao: React.FC<{ a: number }> = ({ a }) => {
  const k = pk(a, M.comenta - 0.08, 0.34);
  if (k <= 0.001) return null;
  const vai = suave(lim((a - VEM) / 0.45));
  const sai = 1 - fora(a);
  const x = 540, y = 820 - 450 * vai;
  const esc = 1.12 - 0.5 * vai;
  const pulso = 1 + (0.045 - 0.02 * vai) * Math.sin(Math.max(0, a - M.eu) * 7.5);
  const bate = 1 + 0.14 * pulinho(a, M.quero - 0.05, 0.22);
  return (
    <g transform={`translate(${x} ${y}) rotate(${-3 + vai}) scale(${esc * pulso * bate * (1 - sai)})`}>
      {/* antes do "EU" o botão só tem COMENTA (grande); no "EU" ele cresce e o EU QUERO estoura */}
      <Quadro x={0} y={0} rot={0} k={k} fundo={VERM} pad={30} linhas={a < M.eu - 0.06 ? [
        { t: "COMENTA", tam: 120, cor: COR.papelClaro },
      ] : [
        { t: "COMENTA", tam: 76, cor: COR.papelClaro },
        { t: "EU QUERO", tam: 146, cor: COR.papelClaro, k: pk(a, M.eu - 0.06, 0.3) },
      ]} />
      {/* balãozinho de comentário pendurado no botão */}
      <g transform={`translate(-330 -120) rotate(-10) scale(${pk(a, M.eu - 0.06, 0.34) * (1 + 0.08 * Math.sin(a * 6))})`}><IcBalao /></g>
    </g>
  );
};

// ------------------------------------------------------------------ plano
export const PLANOS_CTA: Plano[] = [
  {
    de: T0, fundo: "nenhum", flash: false,
    // fundo: a página com o buraco (como o N4 deixou), escurecendo e desfocando; câmera recua devagar
    cam: (a) => [ir(a, T0, T1, 1.04, 0.98), 540, 960],
    cena: (a) => {
      const d = ir(a, T0, T0 + 0.4, 0, 1, suave) * ir(a, SAI, T1, 1, 0.4);
      return (
        <g>
          <defs>
            <filter id="ctaBlur" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation={9 * d} /></filter>
          </defs>
          <g filter={d > 0.02 ? "url(#ctaBlur)" : undefined} transform={`translate(540 ${960 + 40 * d}) rotate(${-2 * d}) scale(${1.15 + 0.1 * d})`}>
            <PaginaSalmo corte={1} semTira />
          </g>
          <rect x={-400} y={-400} width={1880} height={2720} fill="#2b1d17" opacity={0.58 * d} />
          {/* raios quentes atrás do conteúdo */}
          <g opacity={0.22 * d} transform={`translate(540 960) rotate(${a * 6})`}>
            {Array.from({ length: 14 }).map((_, i) => (
              <path key={i} d="M0 0 L-70 -1300 L70 -1300 Z" fill={OURO} transform={`rotate(${(i * 360) / 14})`} />
            ))}
          </g>
        </g>
      );
    },
    html: (a) => {
      const kc = ir(a, VEM, VEM + 0.5, 0, 1, volta) * fora(a);
      if (kc <= 0.001) return null;
      const rot = -4 + 1.2 * Math.sin(a * 1.1) + 3 * pulinho(a, M.quiz - 0.05, 0.3) - 3 * pulinho(a, M.semana - 0.05, 0.3) + 2 * pulinho(a, M.primeira - 0.05, 0.3);
      return <Celular a={a} x={CEL.x} y={CEL.y + quica(a, 6, 0.6)} larg={CEL.larg} k={kc} rot={rot} clipes={CLIPES} />;
    },
    hud: (a) => {
      const kCart = pk(a, M.biblia - 0.2, 0.36) * fora(a);
      return (
        <>
          <Cartao a={a} k={kCart} />
          <g transform={`translate(330 1250) scale(${fora(a)}) translate(-330 -1250)`}><Selo a={a} x={330} y={1250} /></g>
          <Botao a={a} />
          <OvCTA a={a} />
        </>
      );
    },
  },
];
