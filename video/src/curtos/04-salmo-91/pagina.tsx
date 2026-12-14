// Curto 04 — a PÁGINA DO SALMO 91 e a TIRA cortada ("em todos os teus caminhos"). Objeto-símbolo do vídeo:
// aparece no gancho (garra corta), é aberta no N3, a tira sai no N4, a página volta inteira no F1 e fecha o loop no F2.
// Contrato: PaginaSalmo é desenhada com o CENTRO na origem (0,0), 760 x 1000. A tira fica em TIRA (coordenadas locais).
// O buraco do corte é um buraco DE VERDADE (máscara): o que estiver atrás da página aparece escurecido dentro dele.
import { React, FONTE, VERM, TINTA, L, ir } from "./comum";

export const PAG = { w: 760, h: 1000 } as const;
/** centro e tamanho da tira dentro da página (coordenadas locais da página) */
export const TIRA = { x: 0, y: 170, w: 640, h: 78 } as const;
export const TIRA_TXT = "em todos os teus caminhos.";
/** grifo (marca-texto) em coordenadas locais da tira: começa em x0 e, com marca=1, termina em x1 */
export const GRIFO = { x0: -238, x1: 236 } as const;
/** ponta do grifo (x local da tira) para um valor de `marca` — pra desenhar a caneta/brilho na ponta */
export const grifoX = (marca: number) => GRIFO.x0 + (GRIFO.x1 - GRIFO.x0) * Math.min(1, Math.max(0, marca));
/** valor de `marca` no FIM de cada palavra de TIRA_TXT (em · todos · os · teus · caminhos.) — medido na fonte */
export const GRIFO_FIM = [0.13, 0.345, 0.44, 0.615, 1] as const;
/** grifo palavra por palavra: `ts` = instante de cada uma das 5 palavras; cada palavra é varrida em ~`dur` s, com ease-out */
export const marcaNaFala = (a: number, ts: number[], dur = 0.26) => {
  let m = 0;
  ts.forEach((t, i) => {
    const d = Math.min(dur, (ts[i + 1] ?? t + dur * 1.6) - t);
    const k = Math.min(1, Math.max(0, (a - t) / d));
    if (k > 0) m = (i ? GRIFO_FIM[i - 1] : 0) + (GRIFO_FIM[i] - (i ? GRIFO_FIM[i - 1] : 0)) * (1 - (1 - k) * (1 - k) * (1 - k));
  });
  return m;
};
/** ponto de corte da tesoura (coordenadas locais da página) para um valor de `corte` — onde pôr a origem da Garra */
export const pontoCorte = (corte: number): [number, number] => [TIRA.x - TIRA.w / 2 + TIRA.w * Math.min(1, Math.max(0, corte)), TIRA.y];

const papel = "#fcf5e2", papel2 = "#f3e5c3", papelVerso = "#eddcb6", linhaTxt = "#3a281d", OURO_ = "#edbd4f";
const rnd = (s: number, i: number) => { const r = Math.sin(s * 12.9898 + i * 78.233) * 43758.5453; return r - Math.floor(r) - 0.5; };
const f1 = (n: number) => n.toFixed(1);
/** id único e válido em url(#...) por instância */
const useUid = (p: string) => p + React.useId().replace(/[^a-zA-Z0-9]/g, "");

/** contorno da tira (= contorno do buraco): lados compridos cortados à tesoura (quase retos, leve ondulação);
 *  pontas rasgadas (arrancadas no "tirou") */
const tiraD = (w: number, h: number) => {
  const pts: string[] = [];
  const n = 16, nE = 7;
  const yTop = (i: number) => -h / 2 + Math.sin(i * 0.9) * 1.6 + rnd(3, i) * 2.2;
  const yBot = (i: number) => h / 2 + Math.sin(i * 0.7 + 1) * 1.6 + rnd(7, i) * 2.2;
  for (let i = 0; i <= n; i++) pts.push(`${f1(-w / 2 + (w * i) / n)} ${f1(yTop(i))}`);
  for (let j = 1; j < nE; j++) pts.push(`${f1(w / 2 + (j % 2 ? 7 : -4) + rnd(11, j) * 9)} ${f1(-h / 2 + (h * j) / nE)}`);
  for (let i = n; i >= 0; i--) pts.push(`${f1(-w / 2 + (w * i) / n)} ${f1(yBot(i))}`);
  for (let j = nE - 1; j >= 1; j--) pts.push(`${f1(-w / 2 + (j % 2 ? -7 : 4) + rnd(13, j) * 9)} ${f1(-h / 2 + (h * j) / nE)}`);
  return `M${pts.join(" L")} Z`;
};
const TIRA_D = tiraD(TIRA.w, TIRA.h);

/** fibrinhas de papel nas pontas rasgadas (coordenadas locais da tira) */
const Fibras: React.FC<{ cor?: string; op?: number }> = ({ cor = "#fffaf0", op = 0.9 }) => (
  <g stroke={cor} strokeWidth={2.2} strokeLinecap="round" opacity={op}>
    {[-1, 1].map((l) => Array.from({ length: 6 }, (_, j) => {
      const y = -TIRA.h / 2 + 8 + j * 12.5, x = l * (TIRA.w / 2 + 3 + rnd(17 + l, j) * 6);
      return <path key={`${l}${j}`} d={`M${f1(x)} ${f1(y)} l${f1(l * (4 + Math.abs(rnd(5, j)) * 8))} ${f1(rnd(9, j) * 6)}`} />;
    }))}
  </g>
);

/** grifo de marca-texto: faixa com ponta chanfrada, bordas levemente irregulares, listras de tinta e reforço onde a caneta pousou */
const Grifo: React.FC<{ marca: number }> = ({ marca }) => {
  if (marca <= 0.005) return null;
  const x0 = GRIFO.x0, x1 = grifoX(marca), hh = 23, ch = 9;
  const n = Math.max(2, Math.ceil((x1 - x0) / 34));
  const top: string[] = [], bot: string[] = [];
  for (let i = 0; i <= n; i++) {
    const x = x0 + ((x1 - x0) * i) / n;
    top.push(`${f1(x + (i === 0 ? ch : i === n ? ch : 0))} ${f1(-hh + 1 + rnd(21, i) * 3)}`);
    bot.push(`${f1(x + (i === 0 ? -ch : i === n ? -ch : 0))} ${f1(hh + 3 + rnd(23, i) * 3)}`);
  }
  const d = `M${top.join(" L")} L${bot.reverse().join(" L")} Z`;
  return (
    <g style={{ mixBlendMode: "multiply" }}>
      <path d={d} fill="#ffe24a" opacity={0.86} />
      {/* reforço onde a caneta pousou (começo) e listras da ponta de feltro */}
      <path d={`M${x0 + ch} ${-hh + 1} L${x0 + ch + 16} ${-hh + 1} L${x0 - ch + 16} ${hh + 3} L${x0 - ch} ${hh + 3} Z`} fill="#f7c928" opacity={0.7} />
      {x1 - x0 > 40 && <path d={`M${x0 + 18} -9 L${x1 - 12} -10 M${x0 + 12} 11 L${x1 - 16} 12`} stroke="#fff3a0" strokeWidth={3} opacity={0.55} strokeLinecap="round" />}
      <path d={`M${f1(x1 + ch)} ${-hh + 1} L${f1(x1 - ch)} ${hh + 3}`} stroke="#f2c21f" strokeWidth={4} opacity={0.75} strokeLinecap="round" />
    </g>
  );
};

/** textura de papel (manchas e fibras) recortada numa forma — usar dentro de um clipPath */
const Textura: React.FC<{ id: string; x: number; y: number; w: number; h: number; op?: number }> = ({ id, x, y, w, h, op = 1 }) => (
  <g opacity={op}>
    <filter id={id} x="0" y="0" width="100%" height="100%">
      <feTurbulence type="fractalNoise" baseFrequency="0.012 0.02" numOctaves={3} seed={23} result="n" />
      <feColorMatrix in="n" type="matrix" values="0 0 0 0 0.62  0 0 0 0 0.45  0 0 0 0 0.25  0 0 0 1.1 -0.52" />
    </filter>
    <rect x={x} y={y} width={w} height={h} filter={`url(#${id})`} />
  </g>
);

/**
 * A tira de papel cortada, centrada na origem. `marca` 0..1 = grifo amarelo passando; `brilho` 0..1 = luz dourada (no F1).
 * `vira` -1..1 = gira em torno do eixo X (efeito de papel virando no ar). `verso` = mostra as costas (papel liso; a tinta só
 * aparece borrada e espelhada, ilegível): esconde o que foi cortado até o N3.
 */
export const Tira: React.FC<{ marca?: number; brilho?: number; vira?: number; s?: number; verso?: boolean }> = ({ marca = 1, brilho = 0, vira = 0, s = 1, verso = false }) => {
  const id = useUid("tira");
  const sy = 1 - Math.abs(vira) * 0.85;
  return (
    <g transform={`scale(${s} ${s * sy})`}>
      {brilho > 0.01 && <ellipse rx={TIRA.w * 0.58} ry={TIRA.h * 0.9} fill="#ffe9a8" opacity={0.5 * brilho} filter="url(#bri2)" />}
      <path d={TIRA_D} fill="rgba(43,29,23,0.22)" transform="translate(9 12)" />
      <clipPath id={`${id}c`}><path d={TIRA_D} /></clipPath>
      <path d={TIRA_D} fill={verso ? papelVerso : papel} />
      <g clipPath={`url(#${id}c)`}>
        <Textura id={`${id}t`} x={-TIRA.w / 2 - 20} y={-TIRA.h / 2 - 10} w={TIRA.w + 40} h={TIRA.h + 20} op={verso ? 0.9 : 0.55} />
        {/* dobra de luz: o papel encurva um pouco */}
        <path d={`M${-TIRA.w / 2} ${-TIRA.h / 2} L${TIRA.w / 2} ${-TIRA.h / 2} L${TIRA.w / 2} ${-TIRA.h / 2 + 14} L${-TIRA.w / 2} ${-TIRA.h / 2 + 14} Z`} fill="#fff" opacity={0.35} />
        <path d={`M${-TIRA.w / 2} ${TIRA.h / 2 - 12} L${TIRA.w / 2} ${TIRA.h / 2 - 12} L${TIRA.w / 2} ${TIRA.h / 2} L${-TIRA.w / 2} ${TIRA.h / 2} Z`} fill="#c9a874" opacity={0.25} />
        {verso && (
          <g opacity={0.12}>
            <filter id={`${id}b`}><feGaussianBlur stdDeviation={4} /></filter>
            <g filter={`url(#${id}b)`} fill={linhaTxt}>
              {[[-223, 47], [-166, 92], [-64, 34], [-20, 73], [63, 160]].map(([x, wd], i) => <rect key={i} x={-x - wd} y={-12} width={wd} height={i === 4 || i === 1 ? 28 : 22} rx={8} />)}
            </g>
          </g>
        )}
        {!verso && <Grifo marca={marca} />}
        {!verso && <text x={0} y={16} textAnchor="middle" fontFamily={FONTE.mao} fontSize={48} fill={linhaTxt}>{TIRA_TXT}</text>}
        {brilho > 0.01 && <path d={TIRA_D} fill="#fff4c4" opacity={0.35 * brilho} />}
      </g>
      <Fibras op={0.95} />
      <path d={TIRA_D} fill="none" stroke={L} strokeWidth={4} strokeLinejoin="round" />
      {brilho > 0.01 && <path d={TIRA_D} fill="none" stroke={OURO_} strokeWidth={5} opacity={brilho} strokeLinejoin="round" />}
    </g>
  );
};

type Linha = { t: string; y: number; tam?: number; cor?: string; n?: string; rec?: boolean };
// poesia: primeira linha do versículo na margem; continuação recuada (a linha da tira fica centrada, como as recuadas)
const X_MARG = -PAG.w / 2 + 92, X_REC = -223;
const V1: Linha[] = [
  { t: "Aquele que habita no esconderijo", y: -250, n: "1" },
  { t: "do Altíssimo descansa à sombra", y: -192, rec: true },
  { t: "do Onipotente.", y: -134, rec: true },
];
const V11: Linha[] = [
  { t: "Ele manda os seus anjos cuidarem", y: 54, n: "11" },
  { t: "de você, para te guardarem", y: 112, rec: true },
  // linha 3 = TIRA (y=170)
];
const V12: Linha[] = [
  { t: "Eles te seguram nas mãos, pra você", y: 270, n: "12" },
  { t: "não bater o pé numa pedra.", y: 328, rec: true },
];

/** silhueta da folha: cantos arredondados e uma orelha dobrada no canto de baixo à direita */
const ORELHA = 54;
const folhaD = (() => {
  const { w, h } = PAG, r = 16, x0 = -w / 2, y0 = -h / 2, x1 = w / 2, y1 = h / 2;
  return `M${x0 + r} ${y0} L${x1 - r} ${y0} Q${x1} ${y0} ${x1} ${y0 + r} L${x1} ${y1 - ORELHA} L${x1 - ORELHA} ${y1} L${x0 + r} ${y1} Q${x0} ${y1} ${x0} ${y1 - r} L${x0} ${y0 + r} Q${x0} ${y0} ${x0 + r} ${y0} Z`;
})();

/** enfeite pequeno (losango com folhinhas) entre os trechos */
const Enfeite: React.FC<{ y: number; op: number }> = ({ y, op }) => (
  <g transform={`translate(0 ${y})`} opacity={op} fill="none" stroke={VERM} strokeWidth={3} strokeLinecap="round">
    <path d="M-120 0 L-34 0 M34 0 L120 0" opacity={0.55} />
    <path d="M0 -11 L11 0 L0 11 L-11 0 Z" fill={VERM} />
    <path d="M-18 0 Q-26 -10 -34 -4 M18 0 Q26 -10 34 -4 M-18 0 Q-26 10 -34 4 M18 0 Q26 10 34 4" />
  </g>
);

/**
 * A página do Salmo 91 (centro na origem).
 * corte 0..1: 0 = inteira; 0..1 = a tesoura avançando da esquerda pra direita na linha da tira; 1 = tira fora (buraco).
 * semTira: não desenha a tira no lugar (use quando a tira estiver voando solta; combine com corte=1).
 * marca 0..1: grifo amarelo na tira. foco: "1" | "11" | null — escurece o resto e deixa o versículo em foco.
 * volta 0..1 (F1): o buraco some e a tira se encaixa com brilho.
 */
export const PaginaSalmo: React.FC<{ corte?: number; semTira?: boolean; marca?: number; foco?: "1" | "11" | null; volta?: number; brilho?: number }> = ({
  corte = 0, semTira = false, marca = 0, foco = null, volta = 0, brilho = 0,
}) => {
  const id = useUid("pg");
  const { w, h } = PAG;
  const tx = TIRA.x, ty = TIRA.y;
  const cortando = corte > 0.001 && corte < 1;
  const buraco = (corte >= 1 || semTira) && volta < 1;
  const cortaX = pontoCorte(corte)[0] - tx;
  const opF = (dim: boolean) => (dim ? 0.24 : 1);
  const linhas = (ls: Linha[], dim: boolean) => ls.map((l, i) => (
    <g key={i} opacity={opF(dim)}>
      {l.n && <text x={-w / 2 + 44} y={l.y} fontFamily={FONTE.titulo} fontSize={28} fill={VERM}>{l.n}</text>}
      <text x={l.rec ? X_REC : X_MARG} y={l.y} fontFamily={FONTE.mao} fontSize={l.tam ?? 46} fill={l.cor ?? linhaTxt}>{l.t}</text>
    </g>
  ));
  // buraco: inteiro (corte=1/semTira) ou só a parte já cortada (durante o corte, a fresta aparece embaixo da parte solta)
  const furo = buraco ? 1 : 0;
  return (
    <g>
      {brilho > 0.01 && <rect x={-w / 2 - 70} y={-h / 2 - 70} width={w + 140} height={h + 140} rx={70} fill="#ffe9a8" opacity={0.75 * brilho} filter="url(#nev2)" />}
      <defs>
        <radialGradient id={`${id}g`} cx="45%" cy="40%" r="75%">
          <stop offset="0%" stopColor="#fffaf0" />
          <stop offset="62%" stopColor={papel} />
          <stop offset="100%" stopColor={papel2} />
        </radialGradient>
        <clipPath id={`${id}c`}><path d={folhaD} /></clipPath>
        <mask id={`${id}m`} maskUnits="userSpaceOnUse" x={-w} y={-h} width={w * 2} height={h * 2}>
          <rect x={-w} y={-h} width={w * 2} height={h * 2} fill="#fff" />
          {furo > 0 && <path d={TIRA_D} transform={`translate(${tx} ${ty})`} fill="#000" />}
        </mask>
        <mask id={`${id}s`} maskUnits="userSpaceOnUse" x={-w} y={-h} width={w * 2} height={h * 2}>
          <rect x={-w} y={-h} width={w * 2} height={h * 2} fill="#fff" />
          {furo > 0 && <path d={TIRA_D} transform={`translate(${tx + 11} ${ty + 18})`} fill="#000" />}
        </mask>
        <clipPath id={`${id}h`}><path d={TIRA_D} transform={`translate(${tx} ${ty})`} /></clipPath>
        {/* frestas do corte: do começo da tira até a tesoura (as pontas só rasgam no "tirou") */}
        <clipPath id={`${id}k`}><rect x={-TIRA.w / 2 + 5} y={-60} width={Math.max(0, cortaX + TIRA.w / 2 - 5)} height={120} /></clipPath>
      </defs>
      {/* sombras: uma macia e uma dura (deslocada); o buraco também passa luz na sombra */}
      <g mask={furo > 0 ? `url(#${id}s)` : undefined}>
        <path d={folhaD} fill="rgba(43,29,23,0.25)" transform="translate(6 22)" filter="url(#bri2)" />
        <path d={folhaD} fill="rgba(43,29,23,0.22)" transform="translate(13 17)" />
      </g>
      <g mask={furo > 0 ? `url(#${id}m)` : undefined}>
        {/* folha */}
        <path d={folhaD} fill={`url(#${id}g)`} />
        <g clipPath={`url(#${id}c)`}>
          <Textura id={`${id}t`} x={-w / 2} y={-h / 2} w={w} h={h} op={0.6} />
          {/* borda amarelada de papel antigo */}
          <path d={folhaD} fill="none" stroke="#d8bf8a" strokeWidth={26} opacity={0.35} filter="url(#bri2)" />
        </g>
        <path d={folhaD} fill="none" stroke={L} strokeWidth={6} strokeLinejoin="round" />
        {/* orelha dobrada */}
        <path d={`M${w / 2} ${h / 2 - ORELHA} L${w / 2 - ORELHA} ${h / 2} L${w / 2 - ORELHA + 4} ${h / 2 - ORELHA + 4} Z`} fill="rgba(43,29,23,0.18)" transform="translate(5 6)" />
        <path d={`M${w / 2} ${h / 2 - ORELHA} L${w / 2 - ORELHA} ${h / 2} L${w / 2 - ORELHA + 4} ${h / 2 - ORELHA + 4} Z`} fill={papelVerso} stroke={L} strokeWidth={4} strokeLinejoin="round" />
        {/* fio vermelho duplo de Bíblia */}
        <rect x={-w / 2 + 26} y={-h / 2 + 26} width={w - 52} height={h - 52} rx={8} fill="none" stroke={VERM} strokeWidth={2.6} opacity={0.45} />
        <rect x={-w / 2 + 34} y={-h / 2 + 34} width={w - 68} height={h - 68} rx={5} fill="none" stroke={VERM} strokeWidth={1.4} opacity={0.35} />
        {/* cabeçalho */}
        <text x={-w / 2 + 56} y={-h / 2 + 106} fontFamily={FONTE.titulo} fontSize={64} fill={TINTA} letterSpacing={3}>SALMO</text>
        <g transform={`translate(${-w / 2 + 318} ${-h / 2 + 84})`}>
          <circle r={50} fill="rgba(43,29,23,0.2)" transform="translate(4 6)" />
          <circle r={50} fill={VERM} stroke={L} strokeWidth={5} />
          <circle r={41} fill="none" stroke="#f6d9a8" strokeWidth={2.4} opacity={0.6} />
          <text y={21} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={58} fill="#fbf3df">91</text>
        </g>
        <text x={w / 2 - 58} y={-h / 2 + 82} textAnchor="end" fontFamily={FONTE.titulo} fontSize={28} fill={VERM} opacity={0.55} letterSpacing={4}>SALMOS</text>
        <path d={`M${-w / 2 + 52} ${-h / 2 + 150} L${w / 2 - 52} ${-h / 2 + 150}`} stroke={L} strokeWidth={3} opacity={0.3} />
        {/* focos: luz quente atrás do versículo em foco */}
        {foco && <rect x={-w / 2 + 40} y={foco === "1" ? -300 : 4} width={w - 80} height={foco === "1" ? 196 : 206} rx={24} fill="#fff1c2" opacity={0.75} filter="url(#bri2)" />}
        {linhas(V1, foco === "11")}
        <Enfeite y={-56} op={foco ? 0.3 : 0.75} />
        {linhas(V11, foco === "1")}
        {/* linha da tira (inteira, ou o lado ainda preso durante o corte) */}
        {!semTira && corte < 1 && (
          <g transform={`translate(${tx} ${ty})`} opacity={opF(foco === "1")}>
            <g>
              <Grifo marca={marca} />
              <text x={0} y={16} textAnchor="middle" fontFamily={FONTE.mao} fontSize={48} fill={linhaTxt}>{TIRA_TXT}</text>
              {cortando && (
                // "corte aqui": tracejado na frente da tesoura
                <path d={`M${cortaX} ${-TIRA.h / 2} L${TIRA.w / 2} ${-TIRA.h / 2} M${cortaX} ${TIRA.h / 2} L${TIRA.w / 2} ${TIRA.h / 2}`} stroke={L} strokeWidth={3} strokeDasharray="12 10" opacity={0.45} />
              )}
            </g>
          </g>
        )}
        {linhas(V12, foco === "1")}
        <Enfeite y={410} op={foco ? 0.3 : 0.6} />
      </g>
      {/* durante o corte: as duas frestas já cortadas (bordas da tira até a tesoura), com uma sombrinha de abertura */}
      {cortando && !semTira && (
        <g transform={`translate(${tx} ${ty})`}>
          <g clipPath={`url(#${id}k)`} fill="none" strokeLinejoin="round">
            <path d={TIRA_D} stroke="#120a10" strokeWidth={4} opacity={0.35} transform="translate(0 4)" />
            <path d={TIRA_D} stroke="#fffaf0" strokeWidth={2.4} opacity={0.9} transform="translate(0 -3)" />
            <path d={TIRA_D} stroke={L} strokeWidth={4.4} />
          </g>
        </g>
      )}
      {/* buraco onde estava a tira: o fundo aparece escurecido, sombra interna em cima, borda de papel cortado */}
      {buraco && (
        <g opacity={1 - volta}>
          <g clipPath={`url(#${id}h)`}>
            <rect x={tx - TIRA.w / 2 - 20} y={ty - 60} width={TIRA.w + 40} height={120} fill="#1d1219" opacity={0.62} />
            <path d={TIRA_D} transform={`translate(${tx} ${ty + 10})`} fill="none" stroke="#120a10" strokeWidth={22} opacity={0.55} filter="url(#bri2)" />
            <path d={TIRA_D} transform={`translate(${tx} ${ty - 3})`} fill="none" stroke="#120a10" strokeWidth={8} opacity={0.6} />
          </g>
          <path d={TIRA_D} transform={`translate(${tx} ${ty + 2})`} fill="none" stroke="#fffaf0" strokeWidth={3} opacity={0.9} />
          <g transform={`translate(${tx} ${ty})`}>
            <Fibras cor="#fffaf0" op={0.8} />
          </g>
          <path d={TIRA_D} transform={`translate(${tx} ${ty})`} fill="none" stroke={L} strokeWidth={4} strokeLinejoin="round" />
        </g>
      )}
      {/* volta (F1): a tira cai no lugar e a costura brilha em ouro */}
      {volta > 0.01 && !semTira && (
        <g transform={`translate(${tx} ${ty + ir(volta, 0, 1, -40, 0)})`} opacity={Math.min(1, volta * 1.6)}>
          <Tira marca={1} brilho={Math.max(brilho, 0.6 * volta)} />
        </g>
      )}
    </g>
  );
};
