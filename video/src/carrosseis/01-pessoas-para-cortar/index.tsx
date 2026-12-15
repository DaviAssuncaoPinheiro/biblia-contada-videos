// Carrossel 01 — "4 PESSOAS QUE A BÍBLIA MANDA VOCÊ CORTAR DA SUA VIDA" (Instagram, 4:5, 1080x1350).
// Um quadro por slide (0 = capa … 6 = CTA). Render: node tools/stills.mjs Carrossel01 entrega/carrossel-01-pessoas-para-cortar/s_ 0,1,2,3,4,5,6 1
// Estilo v2 (mascote) — ver .claude/skills/estilo-mascote. Citações conferidas na NVI (bible.com, versão 129).
// Regras do formato: o slide 2 também funciona como capa (Instagram reexibe começando por outro slide);
// texto e personagem dentro de ~990 px no meio (o perfil corta a miniatura em 3:4); capa centralizada, nada encostando na borda.
import React from "react";
import { AbsoluteFill, Img, staticFile, useCurrentFrame } from "remotion";
import { COR, FONTE, TintaDefs } from "../../estilo/tintaPapel";
import { Defs2, Pt } from "../../estilo/v2/base";
import { Nuvem2 } from "../../estilo/v2/cenario2";
import { M, Ovelha2, Ovelha2Props } from "../../estilo/v2/ovelha2";
import { PELE, Pessoa2, Pessoa2Props } from "../../estilo/v2/pessoa2";

export const W = 1080, H = 1350, SLIDES = 7;
const L = M.linha;
const V = COR.verm;
const T = COR.tinta;
/** texto corrido legível (Nunito, OFL). Londrina continua nos títulos. */
const NUN = "Nun";
const NUN_CSS = [600, 800, 900].map((w) => `@font-face{font-family:Nun;font-weight:${w};src:url('${staticFile(`fonts/nunito-latin-${w}-normal.woff2`)}')}`).join("");

/* ───────────────────────── peças ───────────────────────── */

/** papel por cima (versão 1080x1350 do PapelPorCima) */
const Papel: React.FC = () => (
  <g pointerEvents="none">
    <rect width={W} height={H} filter="url(#papel)" style={{ mixBlendMode: "multiply" }} />
    <rect width={W} height={H} filter="url(#fibra)" />
    <rect width={W} height={H} fill="url(#borda)" style={{ mixBlendMode: "multiply" }} />
  </g>
);

const Quadro: React.FC<{ children: React.ReactNode; html?: React.ReactNode }> = ({ children, html }) => (
  <AbsoluteFill style={{ background: COR.papel }}>
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{ position: "absolute" }}>
      <style>{NUN_CSS}</style>
      <TintaDefs ferver={false} /><Defs2 />
      {children}
      <Papel />
    </svg>
    {html}
  </AbsoluteFill>
);

type Seg = [string, string?]; // [texto, cor]
/** linhas de texto com trechos coloridos */
const Txt: React.FC<{ x: number; y: number; linhas: (string | Seg[])[]; tam: number; dy: number; fonte?: string; cor?: string; ancora?: "start" | "middle" | "end"; esp?: number; peso?: number }> = ({
  x, y, linhas, tam, dy, fonte = FONTE.titulo, cor = T, ancora = "start", esp = 0, peso,
}) => (
  <g>
    {linhas.map((l, i) => (
      <text key={i} x={x} y={y + i * dy} fontFamily={fonte} fontWeight={peso} fontSize={tam} fill={cor} textAnchor={ancora} letterSpacing={esp}>
        {typeof l === "string" ? l : l.map(([t, c], j) => <tspan key={j} fill={c ?? cor}>{t}</tspan>)}
      </text>
    ))}
  </g>
);

/** tesoura aberta; pivô em (0,0), lâminas apontando para +x */
const Tesoura: React.FC<{ abre?: number; s?: number; rot?: number; x?: number; y?: number }> = ({ abre = 34, s = 1, rot = 0, x = 0, y = 0 }) => {
  const metade = (l: number) => (
    <g transform={`scale(1 ${l}) rotate(${-abre / 2})`}>
      <path d="M-58 20 L0 0" stroke={L} strokeWidth={22} strokeLinecap="round" />
      <path d="M-58 20 L0 0" stroke={COR.verm} strokeWidth={13} strokeLinecap="round" />
      <ellipse cx={-88} cy={32} rx={34} ry={24} fill="none" stroke={L} strokeWidth={22} />
      <ellipse cx={-88} cy={32} rx={34} ry={24} fill="none" stroke={COR.verm} strokeWidth={13} />
      <path d="M-4 -11 C50 -12 112 -7 150 0 C112 6 50 9 -4 10 Z" fill="#dfe6e8" stroke={L} strokeWidth={4.5} strokeLinejoin="round" />
      <path d="M14 -4 C60 -5 104 -3 132 0" stroke="#fff" strokeWidth={3} fill="none" opacity={0.8} strokeLinecap="round" />
    </g>
  );
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} filter="url(#tintaFixa)">
      {metade(-1)}{metade(1)}
      <circle r={10} fill="#b9c3c7" stroke={L} strokeWidth={4} />
    </g>
  );
};

/** linha pontilhada de "recorte" */
const Corte: React.FC<{ d: string; sw?: number }> = ({ d, sw = 6 }) => (
  <path d={d} stroke={L} strokeWidth={sw} strokeDasharray="24 17" strokeLinecap="round" fill="none" filter="url(#tintaFixa)" />
);

/** balão de fala com rabinho (centro em x,y; rabo aponta para (x+cx, y+cy)) */
const Balao: React.FC<{ x: number; y: number; w: number; h: number; cauda: Pt; linhas: (string | Seg[])[]; tam?: number; cor?: string; fundo?: string; rot?: number; grito?: boolean }> = ({
  x, y, w, h, cauda, linhas, tam = 44, cor = T, fundo = COR.papelClaro, rot = 0, grito,
}) => {
  const [cx, cy] = cauda;
  const bx = Math.max(-w / 2 + 40, Math.min(w / 2 - 40, cx * 0.35));
  const by = cy > 0 ? h / 2 : -h / 2;
  const corpo = grito
    ? (() => {
        const n = 18, pts: string[] = [];
        for (let i = 0; i < n * 2; i++) {
          const a = (i / (n * 2)) * Math.PI * 2, r = i % 2 ? 1 : 1.16;
          pts.push(`${((Math.cos(a) * w) / 2) * r},${((Math.sin(a) * h) / 2) * r}`);
        }
        return <polygon points={pts.join(" ")} fill={fundo} stroke={L} strokeWidth={5} strokeLinejoin="round" />;
      })()
    : <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={h * 0.42} fill={fundo} stroke={L} strokeWidth={5} />;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot})`} filter="url(#tintaFixa)">
      <path d={`M${bx - 26} ${by} L${cx} ${cy} L${bx + 26} ${by}`} fill={fundo} stroke={L} strokeWidth={5} strokeLinejoin="round" />
      {corpo}
      <path d={`M${bx - 22} ${by + (cy > 0 ? -4 : 4)} L${bx + 22} ${by + (cy > 0 ? -4 : 4)}`} stroke={fundo} strokeWidth={9} />
      <Txt x={0} y={tam * 0.34 - ((linhas.length - 1) * tam * 1.05) / 2} linhas={linhas} tam={tam * 0.8} dy={tam * 1.05} fonte={NUN} peso={800} cor={cor} ancora="middle" />
    </g>
  );
};

/** carimbo vermelho com a referência */
const Carimbo: React.FC<{ x: number; y: number; t: string; tam?: number; rot?: number }> = ({ x, y, t, tam = 40, rot = -4 }) => {
  const w = t.length * tam * 0.56 + tam * 1.1, h = tam * 1.55;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot})`} filter="url(#tintaFixa)" opacity={0.93}>
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={6} fill={COR.papelClaro} stroke={V} strokeWidth={5} />
      <rect x={-w / 2 + 8} y={-h / 2 + 8} width={w - 16} height={h - 16} rx={4} fill="none" stroke={V} strokeWidth={2.5} />
      <text x={0} y={tam * 0.36} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={tam} fill={V} letterSpacing={2}>{t}</text>
    </g>
  );
};

/** mancha de aguada atrás dos personagens */
const Mancha: React.FC<{ cor: string; cx?: number; cy?: number; rx?: number; ry?: number; op?: number }> = ({ cor, cx = 540, cy = 650, rx = 470, ry = 270, op = 0.55 }) => (
  <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill={cor} opacity={op} filter="url(#ag2)" />
);
const Chao: React.FC<{ y?: number; cor?: string }> = ({ y = 872, cor = "#bccb8e" }) => (
  <g>
    <ellipse cx={540} cy={y + 6} rx={480} ry={40} fill={cor} opacity={0.75} filter="url(#ag2)" />
  </g>
);

/** seta de "arrasta" na borda direita */
const Arrasta: React.FC<{ y?: number }> = ({ y = 650 }) => (
  <g filter="url(#tintaFixa)" opacity={0.75}>
    <path d={`M1034 ${y - 30} L1058 ${y} L1034 ${y + 30} M1010 ${y - 30} L1034 ${y} L1010 ${y + 30}`} stroke={T} strokeWidth={7} fill="none" strokeLinecap="round" strokeLinejoin="round" />
  </g>
);

/** cabeçalho dos itens: rótulo da série + progresso (o slide se explica sozinho se for a 1ª exibição) */
const Cabecalho: React.FC<{ n: number }> = ({ n }) => (
  <g>
    <text x={70} y={92} fontFamily={FONTE.titulo} fontSize={36} fill={T} letterSpacing={1}>
      4 PESSOAS QUE A BÍBLIA <tspan fill={V}>MANDA CORTAR</tspan>
    </text>
    <g filter="url(#tintaFixa)">
      {[0, 1, 2, 3].map((i) => (
        <circle key={i} cx={874 + i * 44} cy={80} r={14} fill={i < n ? V : "none"} stroke={i < n ? V : T} strokeWidth={4} />
      ))}
    </g>
    <path d="M70 118 L1010 114" stroke={T} strokeWidth={3} opacity={0.35} strokeLinecap="round" filter="url(#tintaFixa)" />
  </g>
);

/** selo do número + título do tipo */
const TituloItem: React.FC<{ n: number; linhas: string[]; tam: number }> = ({ n, linhas, tam }) => {
  const y0 = linhas.length === 1 ? 262 : 226;
  return (
    <g>
      <g filter="url(#tintaFixa)" transform="translate(140 238) rotate(-5)">
        <circle r={76} fill={T} />
        <circle r={64} fill="none" stroke={COR.papelClaro} strokeWidth={3} strokeDasharray="3 9" strokeLinecap="round" />
        <text y={40} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={116} fill={COR.papelClaro}>{n}</text>
      </g>
      <g filter="url(#tintaFixa)">
        <Txt x={250} y={y0 + tam * 0.06} linhas={linhas} tam={tam} dy={tam * 0.98} esp={1} />
      </g>
    </g>
  );
};

/** cartão do versículo + carimbo + "sinal" — retorna a altura usada */
const Versiculo: React.FC<{ linhas: (string | Seg[])[]; ref_: string; sinal: string[]; y?: number }> = ({ linhas, ref_, sinal, y = 906 }) => {
  const dy = 54, h = 46 + linhas.length * dy;
  const ys = y + h + 76;
  return (
    <g>
      <g filter="url(#tintaFixa)">
        <path d={`M66 ${y} L1014 ${y - 8} L1018 ${y + h} L62 ${y + h + 6} Z`} transform="translate(9 10)" fill={T} opacity={0.22} />
        <path d={`M66 ${y} L1014 ${y - 8} L1018 ${y + h} L62 ${y + h + 6} Z`} fill={COR.papelClaro} stroke={T} strokeWidth={5} strokeLinejoin="round" />
      </g>
      <Txt x={100} y={y + 62} linhas={linhas} tam={40} dy={dy} fonte={NUN} peso={600} />
      <Carimbo x={880} y={y + h + 4} t={ref_} tam={38} />
      <Txt x={72} y={ys} linhas={[[["SINAL: ", V], [sinal[0]]]]} tam={40} dy={52} fonte={NUN} peso={800} />
      {sinal.slice(1).map((s, i) => <Txt key={i} x={72} y={ys + 52 * (i + 1)} linhas={[s]} tam={40} dy={52} fonte={NUN} peso={800} />)}
    </g>
  );
};

const Ov: React.FC<{ x: number; y?: number; s?: number; p: Ovelha2Props }> = ({ x, y = 872, s = 1.3, p }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} filter="url(#t2)"><Ovelha2 {...p} /></g>
);
const Ps: React.FC<{ x: number; y?: number; s?: number; p: Pessoa2Props; children?: React.ReactNode }> = ({ x, y = 872, s = 1.1, p, children }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} filter="url(#t2)"><Pessoa2 {...p} />{children}</g>
);

/** linha de corte vertical entre "você" e a pessoa, com a tesoura no meio */
const CorteMeio: React.FC<{ x?: number; y1?: number; y2?: number; ty?: number }> = ({ x = 540, y1 = 430, y2 = 880, ty = 560 }) => (
  <g>
    <Corte d={`M${x} ${y1} L${x + 4} ${y2}`} />
    <Tesoura x={x + 2} y={ty} s={0.62} rot={90} abre={30} />
  </g>
);

/* ───────────────────────── slides ───────────────────────── */

const Capa: React.FC = () => (
  <Quadro>
    <Mancha cor="#f3d58e" cy={1000} rx={330} ry={260} op={0.6} />
    <g filter="url(#tintaFixa)">
      <Txt x={540} y={238} linhas={["4 PESSOAS"]} tam={168} dy={150} ancora="middle" esp={2} />
      <Txt x={540} y={330} linhas={["QUE A BÍBLIA MANDA VOCÊ"]} tam={64} dy={64} ancora="middle" esp={1} />
      <g transform="translate(540 470) rotate(-3)">
        <path d="M-300 -86 L306 -96 L316 70 L-310 80 Z" fill={V} stroke={L} strokeWidth={6} strokeLinejoin="round" />
        <text y={52} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={164} fill={COR.papelClaro} letterSpacing={4}>CORTAR</text>
      </g>
      <Txt x={540} y={630} linhas={["da sua vida"]} tam={64} dy={64} fonte={NUN} peso={800} ancora="middle" />
    </g>
    <Corte d="M300 1238 C420 1232 660 1244 780 1236" sw={5} />
    <Ov x={540} y={1232} s={1.42} p={{ id: "c", expr: "firme", maoD: [104, -150], maoE: [-70, -62], objD: <g transform="rotate(-62) translate(46 0)"><Tesoura s={0.62} abre={38} /></g> }} />
    <g transform="translate(540 730) rotate(2)" filter="url(#tintaFixa)">
      <rect x={-262} y={-40} width={524} height={80} rx={6} fill={COR.papelClaro} stroke={T} strokeWidth={4.5} />
      <text y={16} textAnchor="middle" fontFamily={NUN} fontWeight={800} fontSize={42} fill={T}>a <tspan fill={V}>4ª</tspan> está na sua igreja</text>
    </g>
    <Txt x={540} y={1308} linhas={[[["arrasta ", T], ["→", V]]]} tam={34} dy={34} fonte={NUN} peso={800} ancora="middle" />
  </Quadro>
);

/** 1 — o fofoqueiro */
const Item1: React.FC = () => (
  <Quadro>
    <Cabecalho n={1} />
    <TituloItem n={1} linhas={["O FOFOQUEIRO"]} tam={108} />
    <Mancha cor="#a9cfd8" />
    <Chao />
    <CorteMeio ty={640} />
    <Ov x={290} p={{ id: "a", expr: "surpresa", vira: 0.55, reacao: true, maoE: [-60, -64], maoD: [56, -150] }} />
    <Ps x={790} p={{ id: "f", expr: "fala", vira: -0.7, tunica: "#8fb0a6", faixa: M.faixa, pele: PELE.morena, cabeloTipo: "curto", cabelo: "#4a2f1e", barba: "curta", maoE: [-56, -276], maoD: [62, -130] }} />
    <Balao x={600} y={420} w={500} h={104} cauda={[110, 74]} linhas={["Não conta pra ninguém, mas…"]} tam={42} rot={-2} />
    <Versiculo
      linhas={["“O caluniador não guarda segredo;", [["por isso, "], ["evite quem fala demais", V], [".”"]]]}
      ref_="PV 20:19"
      sinal={["se fala dos outros pra você,", "fala de você pros outros."]}
    />
    <Arrasta />
  </Quadro>
);

/** 2 — o esquentado */
const Item2: React.FC = () => (
  <Quadro>
    <Cabecalho n={2} />
    <TituloItem n={2} linhas={["O ESQUENTADO"]} tam={108} />
    <Mancha cor="#f0b49a" />
    <Chao />
    <CorteMeio ty={640} />
    <Ov x={290} p={{ id: "a", expr: "medo", orelha: 1, reacao: true, vira: 0.4, maoE: [-44, -150], maoD: [44, -150] }} />
    <Ps x={790} p={{ id: "e", expr: "clama", vira: -0.4, tunica: "#c96a52", faixa: "#6b4329", pele: PELE.clara, cabeloTipo: "curto", cabelo: "#3a2418", barba: "cheia", maoE: [-112, -300], maoD: [112, -300] }}>
      <g opacity={0.95}>
        <Nuvem2 x={-74} y={-416} s={0.34} cor="#eee9e0" /><Nuvem2 x={8} y={-446} s={0.42} cor="#eee9e0" espelha /><Nuvem2 x={80} y={-412} s={0.32} cor="#eee9e0" />
      </g>
      <path d="M-36 -318 L-10 -306 M32 -318 L6 -306" stroke={L} strokeWidth={9} strokeLinecap="round" />
      <g stroke={COR.verm} strokeWidth={6} strokeLinecap="round" fill="none" transform="translate(66 -352)">
        <path d="M-12 -4 q8 -2 10 -10 M4 -14 q2 8 10 10 M12 6 q-8 2 -10 10 M-4 16 q-2 -8 -10 -10" />
      </g>
    </Ps>
    <Balao x={580} y={418} w={420} h={108} cauda={[150, 78]} linhas={[[["JÁ FALEI MIL VEZES!", V]]]} tam={48} rot={-3} grito />
    <Versiculo
      linhas={[
        [["“"], ["Não se associe", V], [" com quem vive de mau"]],
        "humor nem ande em companhia de quem",
        "facilmente se ira; do contrário, você",
        [["acabará "], ["imitando essa conduta", V], ["…”"]],
      ]}
      ref_="PV 22:24-25"
      sinal={["você pisa em ovos perto dele", "e já começou a explodir igual."]}
      y={880}
    />
    <Arrasta />
  </Quadro>
);

/** placa "SÓ DESSA VEZ" apontando para fora do slide */
const Placa: React.FC = () => (
  <g filter="url(#tintaFixa)">
    <path d="M962 880 L966 548" stroke={L} strokeWidth={22} strokeLinecap="round" />
    <path d="M962 880 L966 548" stroke="#9a6a42" strokeWidth={13} strokeLinecap="round" />
    <path d="M836 560 L1040 552 L1080 594 L1042 636 L838 640 Z" fill="#c9965c" stroke={L} strokeWidth={5} strokeLinejoin="round" />
    <path d="M856 578 L1020 572 M858 620 L1010 616" stroke={L} strokeWidth={2} opacity={0.3} />
    <text x={944} y={610} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={36} fill={COR.papelClaro} transform="rotate(-1.5 944 600)">SÓ DESSA VEZ</text>
  </g>
);

/** 3 — o que te puxa pro erro */
const Item3: React.FC = () => (
  <Quadro>
    <Cabecalho n={3} />
    <TituloItem n={3} linhas={["O QUE TE PUXA", "PRO ERRO"]} tam={92} />
    <Mancha cor="#c7b9da" />
    <Chao />
    <Placa />
    <CorteMeio x={500} ty={640} />
    <Ov x={260} p={{ id: "a", expr: "firme", vira: 0.4, cajado: true, maoD: [78, -96], maoE: [-66, -62] }} />
    <Ps x={720} p={{ id: "p", expr: "sorri", vira: -0.5, tunica: "#e6c06a", faixa: "#8a5631", pele: PELE.media, cabeloTipo: "curto", cabelo: "#5a3923", barba: "nenhuma", maoE: [-110, -236], maoD: [104, -170], dedoD: true }} />
    <Balao x={560} y={414} w={440} h={104} cauda={[110, 80]} linhas={["Vem! Ninguém vai saber."]} tam={44} rot={-2} />
    <Versiculo
      linhas={[
        "“Meu filho, se pecadores tentarem",
        [["seduzi-lo, "], ["não ceda!", V], [" (…) "], ["Afaste os pés", V]],
        [["do caminho", V], [" que eles seguem.”"]],
      ]}
      ref_="PV 1:10,15"
      sinal={["só lembra de você pra te chamar", "de volta pro que você largou."]}
    />
  </Quadro>
);

/** máscara de "santo" segurada num palito (coordenadas da Pessoa2, cabeça em (0,-300)) */
const Mascara: React.FC = () => (
  <g>
    <path d="M60 -186 L30 -248" stroke={L} strokeWidth={13} strokeLinecap="round" />
    <path d="M60 -186 L30 -248" stroke="#9a6a42" strokeWidth={6} strokeLinecap="round" />
    <ellipse cx={0} cy={-298} rx={66} ry={74} fill="#fdf6e6" stroke={L} strokeWidth={4.5} />
    <path d="M-36 -310 q12 -12 24 0 M12 -310 q12 -12 24 0" stroke={L} strokeWidth={4.5} fill="none" strokeLinecap="round" />
    <circle cx={-40} cy={-282} r={11} fill={M.rosa} opacity={0.8} /><circle cx={40} cy={-282} r={11} fill={M.rosa} opacity={0.8} />
    <path d="M-28 -270 q28 30 56 0 Z" fill={M.boca} stroke={L} strokeWidth={4} strokeLinejoin="round" />
    <path d="M0 -372 L0 -394" stroke={L} strokeWidth={3} />
    <ellipse cx={0} cy={-402} rx={52} ry={13} fill="none" stroke={L} strokeWidth={11} />
    <ellipse cx={0} cy={-402} rx={52} ry={13} fill="none" stroke="#e3b150" strokeWidth={6} />
  </g>
);
const Livro: React.FC = () => (
  <g transform="rotate(-8)">
    <rect x={-34} y={-44} width={68} height={86} rx={6} fill="#8f3427" stroke={L} strokeWidth={4.5} />
    <path d="M-26 -40 L-26 38" stroke="#f3e6c8" strokeWidth={4} />
    <path d="M4 -24 L4 14 M-10 -10 L18 -10" stroke="#e3b150" strokeWidth={6} strokeLinecap="round" />
  </g>
);

/** 4 — o crente de fachada */
const Item4: React.FC = () => (
  <Quadro>
    <Cabecalho n={4} />
    <TituloItem n={4} linhas={["O CRENTE", "DE FACHADA"]} tam={92} />
    <Mancha cor="#f2d58f" />
    <Chao />
    <CorteMeio ty={640} />
    <Ov x={290} p={{ id: "a", expr: "firme", vira: 0.5, olhar: [6, 0], maoE: [-66, -62], maoD: [70, -62] }} />
    <Ps x={790} p={{ id: "c", expr: "firme", tunica: "#fffaf0", faixa: "#8a5631", pele: PELE.clara, manto: { tipo: "xale", cor: "#6f8ea6", cor2: "#5f7d95" }, cabeca: "turbante", cabecaCor: "#f3e6c8", barba: "curta", cabelo: "#3a2418", maoE: [-64, -150], maoD: [60, -184], objE: <Livro /> }}>
      <Mascara />
    </Ps>
    <Balao x={590} y={406} w={420} h={100} cauda={[118, 82]} linhas={["Glória! Aleluia! Amém!"]} tam={44} rot={-2} />
    <Versiculo
      linhas={["“Embora tenham aparência de piedade,", "negam o seu poder.", [["Afaste-se destes também", V], [".”"]]]}
      ref_="2TM 3:5"
      sinal={["fala bonito no culto e vive", "o contrário a semana inteira."]}
    />
    <Arrasta />
  </Quadro>
);

/** 5 — antes de cortar (equilíbrio bíblico: conversar, avisar, afastar sem ódio) */
const Passo: React.FC<{ n: number; y: number; titulo: string; cit: string; ref_: string }> = ({ n, y, titulo, cit, ref_ }) => (
  <g>
    <g filter="url(#tintaFixa)" transform={`translate(124 ${y}) rotate(-4)`}>
      <circle r={50} fill={V} stroke={L} strokeWidth={5} />
      <text y={27} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={76} fill={COR.papelClaro}>{n}</text>
    </g>
    <g filter="url(#tintaFixa)"><Txt x={206} y={y - 4} linhas={[titulo]} tam={58} dy={58} esp={1} /></g>
    <Txt x={208} y={y + 52} linhas={[cit]} tam={34} dy={40} fonte={NUN} peso={600} />
    <Carimbo x={918} y={y - 40} t={ref_} tam={30} rot={4} />
  </g>
);
const Antes: React.FC = () => (
  <Quadro>
    <Mancha cor="#f6e3b0" cy={1130} rx={500} ry={210} op={0.6} />
    <g filter="url(#tintaFixa)">
      <Txt x={540} y={150} linhas={[[["ANTES DE ", T], ["CORTAR", V], [",", T]]]} tam={110} dy={100} ancora="middle" esp={2} />
      <Txt x={540} y={232} linhas={["faça na ordem que a Bíblia ensina:"]} tam={44} dy={44} fonte={NUN} peso={800} ancora="middle" />
    </g>
    <Passo n={1} y={370} titulo="FALE A SÓS PRIMEIRO" cit="“vá e, a sós com ele, mostre-lhe o erro.”" ref_="MT 18:15" />
    <Passo n={2} y={560} titulo="AVISE DE NOVO" cit="“após adverti-lo pela segunda vez, rejeite-o.”" ref_="TT 3:10" />
    <Passo n={3} y={750} titulo="NÃO MUDOU? SAIA EM PAZ" cit="“naquilo que depender de vocês, vivam em paz…”" ref_="RM 12:18" />
    <path d="M80 870 L1000 864" stroke={T} strokeWidth={3} opacity={0.35} strokeLinecap="round" filter="url(#tintaFixa)" />
    <Ov x={220} y={1262} s={1.02} p={{ id: "a", expr: "reza", maoE: [-10, -100], maoD: [10, -100], incl: 5 }} />
    <g filter="url(#tintaFixa)">
      <Txt x={400} y={964} linhas={["Você corta a", "convivência,", [["não o ", T], ["amor.", V]]]} tam={66} dy={70} esp={1} />
    </g>
    <Txt x={402} y={1196} linhas={["“orem por aqueles que", "perseguem vocês”"]} tam={38} dy={48} fonte={NUN} peso={800} />
    <Carimbo x={880} y={1290} t="MT 5:44" tam={30} rot={-3} />
    <Arrasta y={1000} />
  </Quadro>
);

/** celular com print real do app (biblia-contada.vercel.app, tela 390 pt de largura) */
const Celular: React.FC<{ src: string; cx: number; top: number; w: number; rot: number; z?: number }> = ({ src, cx, top, w, rot, z = 1 }) => {
  const b = 12, h = w * (1992 / 1170) + b * 2;
  return (
    <div style={{ position: "absolute", left: cx - w / 2 - b, top, width: w + b * 2, height: h, transform: `rotate(${rot}deg)`, zIndex: z,
      background: "#1f1b1a", borderRadius: 46, border: `5px solid ${L}`, boxShadow: "12px 14px 0 rgba(43,29,23,0.22)", padding: b, boxSizing: "border-box" }}>
      <Img src={staticFile(`carrosseis/01/${src}.png`)} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "top", borderRadius: 34, display: "block" }} />
    </div>
  );
};
const Rot: React.FC<{ x: number; y: number; t: string; rot?: number }> = ({ x, y, t, rot = 0 }) => {
  const w = t.length * 15 + 36;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot})`} filter="url(#tintaFixa)">
      <rect x={-w / 2} y={-25} width={w} height={50} rx={6} fill={COR.papelClaro} stroke={T} strokeWidth={4} />
      <text y={10} textAnchor="middle" fontFamily={NUN} fontWeight={900} fontSize={26} fill={T}>{t}</text>
    </g>
  );
};

/** 6 — CTA com prints do app */
const Cta: React.FC = () => (
  <Quadro
    html={
      <>
        <Celular src="conv_criacao_1" cx={208} top={560} w={250} rot={-7} />
        <Celular src="home_sentimentos" cx={872} top={560} w={250} rot={7} />
        <Celular src="conv_jose_0" cx={540} top={500} w={300} rot={0} z={2} />
      </>
    }
  >
    <Mancha cor="#f3d58e" cy={800} rx={500} ry={330} op={0.5} />
    <Txt x={540} y={112} linhas={["Quer a Bíblia inteira explicada assim?"]} tam={42} dy={42} fonte={NUN} peso={900} ancora="middle" />
    <g filter="url(#tintaFixa)">
      <Txt x={540} y={232} linhas={["COMENTA"]} tam={104} dy={100} ancora="middle" esp={3} />
      <g transform="translate(540 336) rotate(-3)">
        <path d="M-290 -70 L294 -78 L300 62 L-296 70 Z" fill={V} stroke={L} strokeWidth={6} strokeLinejoin="round" />
        <text y={44} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={128} fill={COR.papelClaro} letterSpacing={3}>EU QUERO</text>
      </g>
    </g>
    <Txt x={540} y={462} linhas={["que eu te mando o link"]} tam={40} dy={40} fonte={NUN} peso={800} ancora="middle" />
    <Ov x={128} y={470} s={0.6} p={{ id: "a", expr: "feliz", maoD: [96, -156] }} />
    <Rot x={200} y={1090} t="Os personagens falam" rot={-4} />
    <Rot x={540} y={1142} t="A história em cenas" rot={1} />
    <Rot x={880} y={1090} t="Pro seu momento" rot={4} />
    <Txt x={540} y={1232} linhas={[[["Manda pra alguém que ", T], ["precisa ler isso", V]]]} tam={40} dy={40} fonte={NUN} peso={900} ancora="middle" />
    <Txt x={540} y={1284} linhas={["e salva pra reler quando precisar."]} tam={32} dy={32} fonte={NUN} peso={800} ancora="middle" cor="#5b4636" />
  </Quadro>
);

const LISTA = [Capa, Item1, Item2, Item3, Item4, Antes, Cta];

export const Carrossel01: React.FC = () => {
  const f = useCurrentFrame();
  const S = LISTA[Math.min(LISTA.length - 1, f)];
  return <S />;
};
