// Curto 06 — MÓDULO FINAL: O1 ("Nada de ruim acontece? Não é isso. Você só nunca passa a noite sozinho.")
// · F1 ("Hoje, antes de apagar a luz, ora pela tua casa, nome por nome.") · F2 ("E manda esse vídeo pra tua família orar junto.").
// Faixa: T.O1 − 0,17 até DURACAO (fim do vídeo). Tudo ancorado na fala (w/T/TF). ids SVG com prefixo "fn".
// RITMO CALMO (decupagem, seção RITMO): 6 planos, câmera leve contínua, tremor/hit-stop SÓ no "NÃO É ISSO.", letreiro um por vez.
//   fn1  (continua o "JÁ ESTAVA LÁ" do Eliseu ~0,5 s, que sai suave) CasinhaNoite: entra a chuva leve; a mãe na janela da sala,
//        preocupada; raio ao longe. Letreiro NADA DE RUIM ACONTECE?
//   fn2  "Não é isso." — HIT (hit-stop + tremor + estouro): letreiro NÃO É ISSO.; a barraca do anjo pulsa dourada no quintal.
//   fn3  "Você só nunca passa a noite sozinho." — sala: mãe, pai e filho debaixo do cobertor no sofá; o trovão assusta o filho;
//        pela janela o anjo segura a lona da barraca contra o vento e faz JOINHA; "sozinho" = luz dourada enche a sala. NUNCA SOZINHO
//   fn4  "Hoje, antes de apagar a luz," — close no interruptor (com o desenho do filho: casa + barraca + anjo); o casco da mãe
//        chega e PARA antes de apagar, em "luz". Letreiro HOJE, ANTES DE / APAGAR A LUZ
//   fn5  "ora pela tua casa, nome por nome." — quarto do filho (abajur): a família ajoelhada junto à cama, de mãos dadas, LuzDeus;
//        três pulseirinhas "MÃE" · "PAI" · "FILHO" acendem uma a uma em "nome" · "por" · "nome". Letreiro ORA PELA TUA CASA
//   fn6  "E manda esse vídeo pra tua família orar junto." — CasinhaNoite (espelho do quadro 0): a família acena nas janelas,
//        o aviãozinho sai voando, as luzes apagam uma a uma, só a barraca fica acesa e o anjo acena. Letreiro MANDA PRA TUA FAMÍLIA.
//        A câmera volta pro enquadramento do quadro 0 e segura até DURACAO (o vídeo emenda em loop).
import { React, Easing, T, TF, w, ir, pk, Quadro, tremor, amassa, L, FONTE, COR, DURACAO } from "./comum";
import type { Plano, Pt, Cam } from "./comum";
import { congela, QuadroImpacto } from "../../estilo/dinamica";
import { Massa } from "../../estilo/v2/cenario2";
import { Ovelhinha, Carneiro, MaoCasco, LuzDeus, Cintila, Coracao, AviaoPapel } from "./elenco";
import type { ExprCasal } from "./elenco";
import {
  CasinhaNoite, CASA, Anjo, ANJO_REF, Lanterna, BarracaAnjo, Cordeirinho, FILHO_REF, QuartoFilho, Glow, COR_ANJO, COR_FILHO,
} from "./elenco_casa";
import type { ExprAnjo, ExprFilho } from "./elenco_casa";

// ------------------------------------------------------------------ utilidades
const c01 = (v: number) => Math.min(1, Math.max(0, v));
const mix = (x: number, y: number, t: number) => x + (y - x) * t;
const f1 = (n: number) => n.toFixed(1);
const hs = (i: number, k = 0) => { const v = Math.sin(i * 127.1 + k * 311.7 + 0.5) * 43758.5453; return v - Math.floor(v); };
const suave = Easing.inOut(Easing.cubic);
const sai = Easing.out(Easing.cubic);
const entra = Easing.in(Easing.cubic);
const lin = (x: number) => x;
/** pulso 0→1→0 em volta de t */
const bump = (a: number, t: number, up = 0.08, dn = 0.3) => (a < t - up || a > t + dn ? 0 : a < t ? sai((a - (t - up)) / up) : 1 - suave((a - t) / dn));
/** piscada (4 quadros a cada ~3,6 s, defasada por k) */
const pisca = (a: number, k = 0) => (Math.floor((a + 40) * 30) + k * 41) % 109 < 4;
/** respiração (escala vertical, pivô nos pés) */
const resp = (a: number, k = 0, amp = 0.012) => 1 + amp * Math.sin(a * 2.3 + k);
/** sai de cena (encolhe) entre t e t+d */
const some = (a: number, t: number, d = 0.18) => 1 - suave(c01((a - t) / d));

// ------------------------------------------------------------------ marcas da fala
const O = {
  nada: w("O1", "Nada"), ruim: w("O1", "ruim"), acontece: w("O1", "acontece"), nao: w("O1", "Não"), isso: w("O1", "isso"),
  voce: w("O1", "Você"), so: w("O1", "só"), nunca: w("O1", "nunca"), passa: w("O1", "passa"), noite: w("O1", "noite"), sozinho: w("O1", "sozinho"),
};
const F = {
  hoje: w("F1", "Hoje"), antes: w("F1", "antes"), apagar: w("F1", "apagar"), luz: w("F1", "luz"),
  ora: w("F1", "ora"), tua: w("F1", "tua"), casa: w("F1", "casa"), nome1: w("F1", "nome"), por: w("F1", "por"), nome2: w("F1", "nome", 2),
  manda: w("F2", "manda"), video: w("F2", "vídeo"), familia: w("F2", "família"), orar: w("F2", "orar"), junto: w("F2", "junto"),
};
// inícios dos planos
const D1 = T.O1 - 0.17, D2 = O.nao - 0.06, D3 = O.voce - 0.08, D4 = T.F1 - 0.15, D5 = F.ora - 0.06, D6 = T.F2 - 0.12;
const FIM = DURACAO;
/** o ÚNICO golpe do módulo (hit-stop + tremor + estouro) */
const HIT = O.nao;
const HS = 3; // quadros de hit-stop

// ------------------------------------------------------------------ letreiro (Quadro do Tinta e Papel) com saída suave
type LinhaL = { t: string; tam: number; cor?: string; k?: number };
const Letreiro: React.FC<{ y: number; k: number; linhas: LinhaL[]; rot?: number; larg?: number; fundo?: string; op?: number; dy?: number }> = ({ y, k, linhas, rot = -2, larg, fundo, op = 1, dy = 0 }) => {
  if (k <= 0.001 || op <= 0.001) return null;
  return <g opacity={op} transform={`translate(0 ${f1(dy)})`}><Quadro x={540} y={y} rot={rot} k={k} larg={larg} fundo={fundo} linhas={linhas} /></g>;
};

/** joinha (mão fechada com o polegar pra cima) do anjo — vai como objD, cobre a mão do braço */
const Joinha: React.FC<{ s?: number }> = ({ s = 1 }) => (
  <g transform={`scale(${s})`}>
    <path d="M-15 -6 C-17 -20 -6 -26 4 -24 L16 -22 C24 -20 24 -8 18 -4 C24 0 24 10 16 13 L-6 14 C-16 14 -18 4 -15 -6 Z" fill={COR_ANJO.pele} stroke={L} strokeWidth={4} strokeLinejoin="round" />
    <path d="M-9 -20 C-12 -34 -10 -46 -2 -50 C6 -52 10 -44 8 -34 L6 -22" fill={COR_ANJO.pele} stroke={L} strokeWidth={4} strokeLinejoin="round" strokeLinecap="round" />
    <path d="M2 -12 L16 -12 M2 0 L18 0" stroke={L} strokeWidth={2.6} strokeLinecap="round" opacity={0.6} />
  </g>
);

// ================================================================== fn1 / fn2 — CasinhaNoite com chuva · NADA DE RUIM ACONTECE? · NÃO É ISSO.
const CHUVA_IN = D1 + 0.45; // a chuva entra depois do "JÁ ESTAVA LÁ" sair
const RAIO1 = O.acontece + 0.32; // raio ao longe (sem tremor)
const J0 = CASA.janelas[0] as { x: number; y: number; w: number; h: number };
const J2 = CASA.janelas[2] as { x: number; y: number; w: number; h: number };

/** a mãe na janela da sala (dentro do vidro), preocupada olhando a chuva */
const maeJanela = (a: number) => {
  const aa = congela(a, [HIT], HS);
  const susto = bump(aa, RAIO1 + 0.04, 0.05, 0.4); // pulinho no raio
  const olhaCeu = ir(aa, D1 + 0.3, CHUVA_IN + 0.3, 0, 1, suave);
  const expr: ExprCasal = aa < RAIO1 ? "triste" : aa < HIT ? "medo" : "triste";
  return (
    <g transform={`translate(${J0.x + 70} ${f1(J0.y + J0.h + 74 - 10 * susto)}) scale(0.62)`} filter="url(#t2)">
      <Ovelhinha id="fnM1" expr={expr} vira={0.35 * olhaCeu} olhar={[3 * olhaCeu, -3 * olhaCeu]} orelha={0.5} incl={4 * olhaCeu}
        maoE={[-18, -150]} maoD={[60, -188]} reacao={susto > 0.3} piscar={pisca(a, 1)} />
    </g>
  );
};
/** barraca + lanterna no quintal (acesa), com pulso dourado no "não é isso" */
const barracaQuintal = (a: number, idp: string, pulso = 0, luz = 1) => (
  <g>
    {pulso > 0.01 && <Glow id={`${idp}gl`} cx={CASA.quintal[0]} cy={CASA.quintal[1] - 120} rx={300 + 80 * pulso} ry={220 + 60 * pulso} cor="#ffd98a" op={0.55 * pulso} />}
    <g transform={`translate(${CASA.quintal[0]} ${CASA.quintal[1]}) scale(${CASA.escalaBarraca})`} filter="url(#t2)">
      <BarracaAnjo monta={1} luz={luz} lanterna={luz} a={a} id={idp} />
    </g>
  </g>
);
const cenaChuva = (a: number) => {
  const aa = congela(a, [HIT], HS);
  const chuva = ir(a, CHUVA_IN, CHUVA_IN + 0.6, 0, 1, sai);
  const raio = Math.max(0.75 * bump(aa, RAIO1, 0.03, 0.28), 0.6 * bump(aa, HIT + 0.02, 0.02, 0.35));
  const pulso = bump(aa, HIT + 0.05, 0.06, 0.8);
  return (
    <CasinhaNoite id="fnC1" a={aa} janelas={[1, 0.15, 0.1]} chuva={chuva} raio={raio} naJanela={[maeJanela(a), undefined, undefined]}
      noQuintal={barracaQuintal(aa, "fnB1", pulso)} />
  );
};
const camChuva: Plano["cam"] = (a, de, ate) => {
  // de onde o Eliseu parou (aberto) até a janela da sala
  const p = ir(a, D1, ate, 0, 1, suave);
  return [mix(1.06, 1.42, p), mix(540, 330, p), mix(980, 1030, p)];
};
const camNao: Plano["cam"] = (a, de, ate) => {
  const [tx, ty] = tremor(a, [HIT], 16, 0.42);
  const z = ir(a, de, ate, 1.12, 1.17, lin) + 0.05 * bump(a, HIT, 0.04, 0.4);
  return [z, 560 - tx / z, 1150 - ty / z];
};
/** "JÁ ESTAVA LÁ" do Eliseu (mesma posição/estilo) segurado mais ~0,45 s e saindo suave (encolhe, sobe e some) */
const JaEstava: React.FC<{ a: number }> = ({ a }) => {
  const t0 = D1 + 0.4;
  if (a > t0 + 0.3) return null;
  const u = c01((a - t0) / 0.3);
  return (
    <g opacity={1 - entra(u)}>
      <Quadro x={540} y={470 - 50 * sai(u)} rot={-2} k={1 - 0.35 * entra(u)} larg={700} linhas={[
        { t: "JÁ ESTAVA", tam: 104 },
        { t: "LÁ", tam: 150, cor: "#d9662a" },
      ]} />
    </g>
  );
};
const hudChuva = (a: number) => {
  const k1 = pk(a, O.ruim - 0.06, 0.32);
  return (
    <g>
      <JaEstava a={a} />
      <Letreiro y={440} k={k1} larg={700} linhas={[
        { t: "NADA DE RUIM", tam: 92 },
        { t: "ACONTECE?", tam: 122, cor: COR.verm, k: pk(a, O.acontece - 0.08, 0.3) },
      ]} />
    </g>
  );
};
const hudNao = (a: number) => {
  const aa = congela(a, [HIT], HS);
  // o letreiro velho sai num piscar; NÃO É ISSO. carimba por cima (amassa + estouro)
  const kVelho = some(a, D2, 0.1);
  const [sx, sy] = amassa(aa, [HIT], 0.2, 0.4);
  const k = pk(aa, HIT - 0.04, 0.26);
  return (
    <g>
      <Letreiro y={440} k={kVelho} larg={700} linhas={[{ t: "NADA DE RUIM", tam: 92 }, { t: "ACONTECE?", tam: 122, cor: COR.verm }]} />
      <QuadroImpacto a={a} t={HIT} x={540} y={450} r={310} />
      {k > 0.001 && (
        <g transform={`translate(540 450) scale(${f1(sx)} ${f1(sy)}) translate(-540 -450)`}>
          <Quadro x={540} y={450} rot={3} k={k} fundo={COR.verm} pad={32} linhas={[{ t: "NÃO É ISSO.", tam: 132, cor: COR.papelClaro }]} />
        </g>
      )}
    </g>
  );
};

// ================================================================== fn3 — sala: a família no sofá, o anjo segura a barraca e faz joinha
const TROVAO = O.voce + 0.04;
const JOINHA = O.passa - 0.04;
const OURO = O.sozinho - 0.05;
const JS = { x: 170, y: 560, w: 740, h: 400 }; // vidro da janela da sala
const ASSENTO = 1340; // origem (pés) dos personagens sentados
const SF = 1.55; // escala da família no sofá
const XP = 300, XF = 540, XM = 780; // pai · filho · mãe
const SFK = 1.85; // escala do filho no sofá (ele é ~62% da mãe)

/** o lado de fora visto pela janela: céu de chuva, quintal, a barraca e o anjo segurando a lona */
const LadoDeFora: React.FC<{ a: number; flash: number; ouro: number }> = ({ a, flash, ouro }) => {
  const vento = Math.sin(a * 5.2) * 0.6 + Math.sin(a * 8.3 + 1) * 0.4;
  const solta = ir(a, JOINHA - 0.12, JOINHA + 0.12, 0, 1, sai);
  const xB = 380, yB = 926, sB = 0.56; // barraca
  const xA = 600, yA = 936, sA = 0.62; // anjo
  const exprA: ExprAnjo = a < JOINHA ? "firme" : a < OURO ? "pisca" : "sorri";
  // mão direita: segura a lona (puxando) → joinha
  const maoD: Pt = [mix(-70, ANJO_REF.maos.joinha[1][0], solta), mix(-70, ANJO_REF.maos.joinha[1][1], solta)];
  const popJ = pk(a, JOINHA, 0.3);
  return (
    <g>
      <defs>
        <linearGradient id="fnS3ceu" x1={0} y1={JS.y} x2={0} y2={JS.y + JS.h} gradientUnits="userSpaceOnUse">
          <stop offset={0} stopColor="#2a3157" /><stop offset={0.7} stopColor="#46507e" /><stop offset={1} stopColor="#5b6690" />
        </linearGradient>
      </defs>
      <rect x={JS.x - 20} y={JS.y - 20} width={JS.w + 40} height={JS.h + 40} fill="url(#fnS3ceu)" />
      {/* nuvens de chuva */}
      <g filter="url(#t2)">
        <Massa cs={[[260 + a * 6, 610, 70], [340 + a * 6, 590, 84], [430 + a * 6, 612, 64]]} fill="#6b7396" sw={3} linha="#2c3150" />
        <Massa cs={[[690 - a * 5, 620, 66], [770 - a * 5, 600, 80], [850 - a * 5, 626, 60]]} fill="#7a82a4" sw={3} linha="#2c3150" />
      </g>
      {/* raio ao longe */}
      {flash > 0.05 && <path d="M236 640 L214 700 L232 700 L204 780 L256 690 L236 690 L262 640 Z" fill="#fff6c4" stroke={L} strokeWidth={3} strokeLinejoin="round" opacity={flash} />}
      {/* morros e quintal */}
      <g filter="url(#t2)">
        <path d={`M${JS.x - 20} 860 C300 820 480 850 600 840 C720 826 820 846 ${JS.x + JS.w + 20} 836 L${JS.x + JS.w + 20} 980 L${JS.x - 20} 980 Z`} fill="#3c4a82" stroke="#8a6c58" strokeWidth={2.6} />
        <path d={`M${JS.x - 20} 900 C380 884 700 888 ${JS.x + JS.w + 20} 894 L${JS.x + JS.w + 20} 980 L${JS.x - 20} 980 Z`} fill="#4d6e8e" stroke={L} strokeWidth={4} />
        {/* árvore balançando */}
        <g transform={`rotate(${f1(vento * 3)} 820 900)`}>
          <path d="M812 900 L816 800 L828 800 L832 900 Z" fill="#7a5a48" stroke={L} strokeWidth={3.4} />
          <Massa cs={[[822, 760, 52], [784, 790, 38], [862, 788, 40], [820, 720, 36]]} fill="#4f7a72" sw={3.4} />
        </g>
      </g>
      {/* brilho da barraca e do anjo */}
      <Glow id="fnS3gb" cx={xB} cy={yB - 60} rx={190} ry={120} cor="#ffd98a" op={0.5 + 0.35 * ouro} />
      {/* a barraca, entortando com o vento (o anjo segura) */}
      <g transform={`translate(${xB} ${yB}) skewX(${f1(-6 + vento * 5 * (1 - 0.6 * ouro))}) scale(${sB})`} filter="url(#t2)">
        <BarracaAnjo monta={1} luz={1} lanterna={1} a={a} id="fnB3" poste={false} />
      </g>
      {/* o anjo de pé, inclinado contra o vento, segurando a lona */}
      <g transform={`translate(${xA} ${yA}) scale(${sA})`} filter="url(#t2)">
        <Anjo id="fnA3" a={a} expr={exprA} incl={-6 + vento * 2} vira={-0.25 + 0.25 * solta} brilho={0.3 + 0.7 * ouro}
          maoE={[-108, -92 + vento * 6]} maoD={maoD} objD={popJ > 0.01 ? <Joinha s={1.25 * popJ} /> : undefined} sombra={false} />
      </g>
      {/* corda da lona até a mão esquerda do anjo */}
      <path d={`M${xB + 95} ${yB - 60} Q${f1(xB + 120)} ${f1(yB - 50 + vento * 4)} ${f1(xA - 108 * sA)} ${f1(yA + (-92 + vento * 6) * sA)}`} stroke={L} strokeWidth={3} fill="none" />
      {/* risquinhos do joinha */}
      {popJ > 0.01 && a < JOINHA + 0.7 && (
        <g stroke="#fff6c4" strokeWidth={4} strokeLinecap="round" opacity={1 - c01((a - JOINHA - 0.3) / 0.4)}>
          {[-50, -10, 30].map((g, i) => {
            const r = ((g - 90) * Math.PI) / 180, cx = xA + 96 * sA, cy = yA - 178 * sA;
            return <line key={i} x1={f1(cx + Math.cos(r) * 34)} y1={f1(cy + Math.sin(r) * 34)} x2={f1(cx + Math.cos(r) * 52)} y2={f1(cy + Math.sin(r) * 52)} />;
          })}
        </g>
      )}
      {/* chuva lá fora (diagonal, vento) */}
      <g stroke="#cfe0ff" strokeWidth={3} strokeLinecap="round" opacity={0.55}>
        {Array.from({ length: 46 }, (_, i) => {
          const x0 = JS.x - 60 + hs(i, 5) * (JS.w + 160), ph = (a * 1.8 + hs(i, 6)) % 1, y = JS.y - 40 + ph * (JS.h + 80);
          return <path key={i} d={`M${f1(x0 - ph * 90)} ${f1(y)} l-16 40`} />;
        })}
      </g>
      {/* clarão */}
      {flash > 0.01 && <rect x={JS.x - 20} y={JS.y - 20} width={JS.w + 40} height={JS.h + 40} fill="#eef2ff" opacity={0.55 * flash} />}
      {ouro > 0.01 && <Glow id="fnS3go" cx={JS.x + JS.w / 2} cy={JS.y + JS.h * 0.6} rx={JS.w * 0.7} ry={JS.h * 0.8} cor="#ffe39a" op={0.35 * ouro} />}
    </g>
  );
};

/** cobertor de retalhos sobre os três (no colo) */
const CobertorSofa: React.FC<{ a: number }> = ({ a }) => {
  const top = (x: number) => 1236 + Math.sin(x * 0.02 + 0.6) * 12 + (Math.abs(x - XF) < 90 ? 10 : 0) + Math.sin(a * 1.4 + x * 0.01) * 2;
  const xs = Array.from({ length: 13 }, (_, i) => mix(150, 930, i / 12));
  const d = `M${xs.map((x) => `${f1(x)} ${f1(top(x))}`).join(" L")} C960 1330 966 1480 952 1590 L128 1590 C114 1480 120 1330 150 ${f1(top(150))} Z`;
  const cores = ["#c98a5a", "#7d9c6a", "#e2b65a", "#c97b63", "#8fa3c0", "#e8c39a"];
  return (
    <g filter="url(#t2)">
      <clipPath id="fnS3cb"><path d={d} /></clipPath>
      <path d={d} fill="#e2b65a" />
      <g clipPath="url(#fnS3cb)">
        {Array.from({ length: 10 }, (_, i) => Array.from({ length: 5 }, (_, j) => (
          <rect key={`${i}-${j}`} x={110 + i * 86} y={1210 + j * 84} width={86} height={84} fill={cores[(i * 2 + j * 3) % cores.length]} stroke={L} strokeWidth={1.8} strokeDasharray="7 6" opacity={0.92} />
        )))}
        <rect x={100} y={1200} width={900} height={420} fill="#2a2350" opacity={0.16} />
      </g>
      <path d={d} fill="none" stroke={L} strokeWidth={5} strokeLinejoin="round" />
      <path d="M300 1300 q20 80 -6 180 M560 1320 q-14 90 8 200 M780 1300 q16 80 -4 190" stroke={L} strokeWidth={3} fill="none" opacity={0.3} strokeLinecap="round" />
    </g>
  );
};

/** sala à noite: parede, janela grande com cortinas, sofá, abajur de pé (luz quente) */
const SalaNoite: React.FC<{ a: number; flash: number; ouro: number; familia: React.ReactNode; bracos: React.ReactNode }> = ({ a, flash, ouro, familia, bracos }) => {
  const P = JS;
  return (
    <g>
      <defs>
        <pattern id="fnS3pp" width={70} height={70} patternUnits="userSpaceOnUse">
          <rect width={70} height={70} fill="#6d6488" /><rect width={24} height={70} fill="#746b90" />
          <circle cx={47} cy={35} r={3} fill="#857ba0" />
        </pattern>
        <linearGradient id="fnS3pi" x1={0} y1={1460} x2={0} y2={2000} gradientUnits="userSpaceOnUse"><stop offset={0} stopColor="#7a5a48" /><stop offset={1} stopColor="#5f4436" /></linearGradient>
      </defs>
      {/* parede + lambri */}
      <rect x={-220} y={-220} width={1520} height={1700} fill="url(#fnS3pp)" />
      <g filter="url(#t2)">
        <rect x={-220} y={1200} width={1520} height={280} fill="#5f6f72" />
        <path d={Array.from({ length: 28 }, (_, i) => `M${-200 + i * 56} 1214 L${-200 + i * 56} 1470`).join(" ")} stroke={L} strokeWidth={2.4} opacity={0.3} />
        <path d="M-220 1200 L1300 1200" stroke={L} strokeWidth={12} strokeLinecap="round" />
        <path d="M-220 1200 L1300 1200" stroke="#c9bfa4" strokeWidth={6} />
        {/* chão */}
        <rect x={-220} y={1470} width={1520} height={700} fill="url(#fnS3pi)" />
        <path d="M-220 1470 L1300 1470" stroke={L} strokeWidth={4} />
        <path d="M-220 1560 L1300 1560 M-220 1680 L1300 1680 M-220 1820 L1300 1820" stroke={L} strokeWidth={2.4} opacity={0.3} />
      </g>
      {/* janela: lado de fora recortado no vidro */}
      <clipPath id="fnS3jv"><rect x={P.x} y={P.y} width={P.w} height={P.h} rx={10} /></clipPath>
      <g clipPath="url(#fnS3jv)"><LadoDeFora a={a} flash={flash} ouro={ouro} /></g>
      {/* gotas escorrendo no vidro + reflexo */}
      <g clipPath="url(#fnS3jv)">
        {Array.from({ length: 14 }, (_, i) => {
          const x = P.x + 30 + hs(i, 11) * (P.w - 60), ph = (a * (0.25 + hs(i, 12) * 0.3) + hs(i, 13)) % 1, y = P.y + ph * P.h;
          return <g key={i}><path d={`M${f1(x)} ${f1(y - 40)} L${f1(x)} ${f1(y)}`} stroke="#dfe9ff" strokeWidth={2} opacity={0.35} /><circle cx={f1(x)} cy={f1(y)} r={4.5} fill="#e8f0ff" opacity={0.6} stroke="#2c3150" strokeWidth={1.4} /></g>;
        })}
        <path d={`M${P.x + 80} ${P.y + P.h} L${P.x + 240} ${P.y} L${P.x + 290} ${P.y} L${P.x + 130} ${P.y + P.h} Z`} fill="#ffffff" opacity={0.06} />
      </g>
      {/* moldura, cruzeta fina no alto, peitoril */}
      <g filter="url(#t2)">
        <rect x={P.x} y={P.y} width={P.w} height={P.h} rx={10} fill="none" stroke="#efe4cc" strokeWidth={24} />
        <rect x={P.x - 12} y={P.y - 12} width={P.w + 24} height={P.h + 24} rx={14} fill="none" stroke={L} strokeWidth={4} />
        <rect x={P.x + 12} y={P.y + 12} width={P.w - 24} height={P.h - 24} rx={6} fill="none" stroke={L} strokeWidth={3} />
        <path d={`M${P.x + 12} ${P.y + 120} L${P.x + P.w - 12} ${P.y + 120}`} stroke="#efe4cc" strokeWidth={10} />
        <path d={`M${P.x + 12} ${P.y + 115} L${P.x + P.w - 12} ${P.y + 115} M${P.x + 12} ${P.y + 125} L${P.x + P.w - 12} ${P.y + 125}`} stroke={L} strokeWidth={2.4} opacity={0.7} />
        <path d={`M${P.x - 40} ${P.y + P.h + 10} L${P.x + P.w + 40} ${P.y + P.h + 10} L${P.x + P.w + 30} ${P.y + P.h + 40} L${P.x - 30} ${P.y + P.h + 40} Z`} fill="#efe4cc" stroke={L} strokeWidth={4} strokeLinejoin="round" />
        {/* cortinas presas */}
        {[-1, 1].map((l) => {
          const x0 = l < 0 ? P.x - 70 : P.x + P.w + 70, xi = l < 0 ? P.x + 40 : P.x + P.w - 40;
          const bal = Math.sin(a * 1.3 + l) * 4;
          return (
            <g key={l}>
              <path d={`M${x0} ${P.y - 60} L${xi} ${P.y - 60} C${xi + l * 20} ${P.y + 120} ${f1(xi - l * 30 + bal)} ${P.y + 200} ${f1(x0 + l * 18 + bal)} ${P.y + 250} C${f1(x0 + l * 30 + bal)} ${P.y + 360} ${x0} ${P.y + 480} ${x0 - l * 10} ${P.y + 600} L${x0 - l * 80} ${P.y + 600} L${x0 - l * 80} ${P.y - 60} Z`} fill="#c97b63" stroke={L} strokeWidth={4} strokeLinejoin="round" />
              <path d={`M${x0 - l * 30} ${P.y - 40} L${x0 - l * 34} ${P.y + 580} M${x0 - l * 56} ${P.y - 40} L${x0 - l * 58} ${P.y + 580}`} stroke={L} strokeWidth={2.4} opacity={0.3} />
              <path d={`M${f1(x0 + l * 18 + bal - 14)} ${P.y + 250} l28 0`} stroke="#e2b65a" strokeWidth={9} strokeLinecap="round" />
            </g>
          );
        })}
        <path d={`M${P.x - 160} ${P.y - 62} L${P.x + P.w + 160} ${P.y - 62}`} stroke={L} strokeWidth={10} strokeLinecap="round" />
        <path d={`M${P.x - 160} ${P.y - 62} L${P.x + P.w + 160} ${P.y - 62}`} stroke="#b07a4e" strokeWidth={5} strokeLinecap="round" />
      </g>
      {/* luz quente do abajur de pé + a luz dourada que entra pela janela */}
      <Glow id="fnS3ab" cx={990} cy={1060} rx={420} ry={520} cor="#ffcf7a" op={0.28} />
      {flash > 0.01 && <rect x={-220} y={-220} width={1520} height={2400} fill="#dfe6ff" opacity={0.16 * flash} />}
      {ouro > 0.01 && <Glow id="fnS3gs" cx={540} cy={900} rx={760} ry={820} cor="#ffe39a" op={0.42 * ouro} miolo={0.3} />}
      {/* abajur de pé (direita) */}
      <g filter="url(#t2)">
        <path d="M986 1470 L986 1010" stroke={L} strokeWidth={11} strokeLinecap="round" />
        <path d="M986 1470 L986 1010" stroke="#b07a4e" strokeWidth={5} strokeLinecap="round" />
        <path d="M940 1476 Q986 1450 1032 1476 Z" fill="#8f5c38" stroke={L} strokeWidth={4} />
        <path d="M920 1010 L1052 1010 L1026 900 L946 900 Z" fill="#f6d98a" stroke={L} strokeWidth={4} strokeLinejoin="round" />
        <path d="M934 990 L1040 990" stroke="#e2b65a" strokeWidth={5} />
      </g>
      {/* SOFÁ (encosto, braços) */}
      <g filter="url(#t2)">
        <ellipse cx={540} cy={1600} rx={520} ry={34} fill="#1d1830" opacity={0.25} />
        <path d="M120 1300 L120 1060 Q120 1000 180 1000 L900 1000 Q960 1000 960 1060 L960 1300 Z" fill="#6f8f8c" stroke={L} strokeWidth={4} />
        {[[150, 400], [410, 670], [680, 930]].map(([x0, x1]) => (
          <path key={x0} d={`M${x0} 1290 L${x0} 1060 Q${x0} 1030 ${x0 + 28} 1030 L${x1 - 28} 1030 Q${x1} 1030 ${x1} 1060 L${x1} 1290 Z`} fill="#85a5a2" stroke={L} strokeWidth={3} />
        ))}
      </g>
      {familia}
      <g filter="url(#t2)">
        {/* assento e frente do sofá */}
        <path d="M96 1290 L984 1290 Q1000 1340 984 1390 L96 1390 Q80 1340 96 1290 Z" fill="#85a5a2" stroke={L} strokeWidth={4} />
        <rect x={86} y={1388} width={908} height={150} fill="#6f8f8c" stroke={L} strokeWidth={4} />
        <path d="M130 1570 L136 1610 L162 1610 L166 1570 Z M914 1570 L918 1610 L944 1610 L950 1570 Z" fill="#8f5c38" stroke={L} strokeWidth={3} />
        {/* braços do sofá */}
        {[-1, 1].map((l) => {
          const x = l < 0 ? 40 : 1040;
          return <path key={l} d={`M${x - 70} 1570 L${x - 70} 1210 C${x - 70} 1150 ${x + 70} 1150 ${x + 70} 1210 L${x + 70} 1570 Z`} fill="#7d9c9a" stroke={L} strokeWidth={4} />;
        })}
      </g>
      <CobertorSofa a={a} />
      {bracos}
    </g>
  );
};

const cenaSala = (a: number) => {
  const flash = bump(a, TROVAO, 0.03, 0.35);
  const ouro = ir(a, OURO, OURO + 0.5, 0, 1, sai);
  const susto = a > TROVAO - 0.02 && a < O.nunca + 0.25;
  const pulo = Math.max(0, Math.sin(c01((a - TROVAO) / 0.32) * Math.PI)) * (a > TROVAO ? 1 : 0);
  const aconchega = ir(a, TROVAO + 0.25, O.nunca + 0.2, 0, 1, sai); // filho encosta na mãe
  const olhaJanela = ir(a, JOINHA - 0.35, JOINHA - 0.05, 0, 1, suave) * (1 - ir(a, OURO + 0.2, OURO + 0.6, 0, 0.6));
  const exprF: ExprFilho = a < TROVAO ? "sono" : susto ? "medo" : a < OURO ? "surpresa" : "ri";
  const exprP: ExprCasal = a < TROVAO + 0.05 ? "feliz" : a < JOINHA ? "surpresa" : a < OURO ? "feliz" : "doce";
  const exprM: ExprCasal = a < TROVAO + 0.05 ? "doce" : a < JOINHA ? "surpresa" : a < OURO ? "feliz" : "doce";
  // posições: filho no meio, encosta na mãe depois do susto
  const xF = XF + 22 * aconchega, yF = ASSENTO - 46 - 34 * pulo;
  const maeAbraca: Pt = [(xF + 20 - XM) / SF, -70];
  const paiAbraca: Pt = [(xF - 46 - XP) / (SF * 1.05), -66];
  const kAbr = ir(a, TROVAO + 0.15, TROVAO + 0.45, 0, 1, sai);
  const mM: Pt = [mix(-40, maeAbraca[0], kAbr), mix(-70, maeAbraca[1], kAbr)];
  const mP: Pt = [mix(40, paiAbraca[0], kAbr), mix(-70, paiAbraca[1], kAbr)];
  const olhar: Pt = [0, -4 * olhaJanela];
  const pai = (camada: "corpo" | "bracos") => (
    <g transform={`translate(${XP} ${ASSENTO}) scale(${SF} ${f1(SF * resp(a, 1))})`} filter="url(#t2)">
      <Carneiro id={`fnP3${camada[0]}`} pose="sentado" expr={exprP} camada={camada} vira={0.22 - 0.1 * olhaJanela} incl={-3 * olhaJanela} olhar={olhar}
        maoE={[-44, -70]} maoD={mP} piscar={pisca(a, 2)} reacao={a > TROVAO && a < TROVAO + 0.35} />
    </g>
  );
  const mae = (camada: "corpo" | "bracos") => (
    <g transform={`translate(${XM} ${ASSENTO}) scale(${SF} ${f1(SF * resp(a, 2))})`} filter="url(#t2)">
      <Ovelhinha id={`fnM3${camada[0]}`} pose="sentado" expr={exprM} camada={camada} vira={-0.22 + 0.1 * olhaJanela} incl={3 * olhaJanela + 4 * aconchega} olhar={olhar}
        maoE={mM} maoD={[44, -70]} piscar={pisca(a, 3)} />
    </g>
  );
  const filho = (camada: "corpo" | "bracos") => (
    <g transform={`translate(${f1(xF)} ${f1(yF)}) scale(${SFK})`} filter="url(#t2)">
      <Cordeirinho id={`fnF3${camada[0]}`} pose="sentado" expr={exprF} camada={camada} incl={8 * aconchega} olhar={[0, -3 * olhaJanela]}
        maoE={susto ? [-30, -112] : [-34, -54]} maoD={susto ? [30, -112] : [34, -54]} reacao={susto && a < TROVAO + 0.5} orelha={susto ? 0.8 : 0} piscar={pisca(a, 4)} />
    </g>
  );
  return (
    <SalaNoite a={a} flash={flash} ouro={ouro}
      familia={<g>{pai("corpo")}{mae("corpo")}{filho("corpo")}</g>}
      bracos={
        <g>
          {pai("bracos")}{mae("bracos")}{filho("bracos")}
          {/* cintilas e coraçãozinho quando a luz chega */}
          {ouro > 0.01 && [[300, 880, 0], [760, 860, 1.2], [540, 800, 2.3], [180, 1080, 3.1], [900, 1090, 4.4]].map(([x, y, ph], i) => {
            const tw = Math.abs(Math.sin(a * 2.4 + ph));
            return <g key={i} transform={`translate(${x} ${f1(y - 30 * Math.sin(a + ph))}) rotate(${f1(a * 40 + ph * 20)})`} opacity={ouro * (0.35 + 0.65 * tw)}><Cintila r={12 + 10 * tw} cor="#fff3c4" /></g>;
          })}
          {a > OURO + 0.15 && <g transform={`translate(${f1(xF)} ${f1(1010 - 60 * sai(c01((a - OURO - 0.15) / 0.8)))}) scale(${f1(0.4 * pk(a, OURO + 0.15, 0.35))})`} filter="url(#t2)"><Coracao /></g>}
        </g>
      }
    />
  );
};
const camSala: Plano["cam"] = (a, de, ate) => {
  const p = ir(a, de, ate, 0, 1, lin);
  return [mix(1.04, 1.12, p) + 0.015 * bump(a, TROVAO, 0.04, 0.3), 540, mix(1010, 940, p)];
};
const hudSala = (a: number) => (
  <Letreiro y={410} k={pk(a, O.nunca - 0.08, 0.32)} larg={640} linhas={[
    { t: "NUNCA", tam: 96 },
    { t: "SOZINHO", tam: 128, cor: "#d9662a", k: pk(a, O.sozinho - 0.08, 0.3) },
  ]} />
);

// ================================================================== fn4 — interruptor: o casco da mãe para antes de apagar
const SW_C: Pt = [440, 1010]; // centro do espelho do interruptor
const PARA = F.luz; // o casco para
const RECUA = F.ora - 0.2; // o casco volta (vai orar)
/** desenho do filho preso na parede: casa, barraca e anjo de giz de cera */
const Desenho: React.FC<{ a: number }> = ({ a }) => (
  <g>
    <rect x={-160} y={-140} width={320} height={280} fill={L} opacity={0.2} transform="translate(6 9)" />
    <rect x={-160} y={-140} width={320} height={280} fill="#fbf6ea" stroke={L} strokeWidth={4} />
    {/* fitas */}
    <rect x={-40} y={-156} width={80} height={28} fill="#f2e3b8" opacity={0.85} stroke={L} strokeWidth={2} transform="rotate(-6)" />
    <g fill="none" strokeLinecap="round" strokeLinejoin="round">
      {/* céu: lua e estrelinhas */}
      <path d="M110 -100 a26 26 0 1 0 22 36 a20 20 0 1 1 -22 -36 Z" fill="#f6d98a" stroke="#d9a640" strokeWidth={4} />
      {[[-120, -100], [-40, -110], [40, -90]].map(([x, y], i) => <path key={i} d={`M${x} ${y - 9} L${x} ${y + 9} M${x - 9} ${y} L${x + 9} ${y}`} stroke="#e2b65a" strokeWidth={4} />)}
      {/* casa */}
      <path d="M-130 90 L-130 10 L-30 10 L-30 90 Z" stroke="#c97b63" strokeWidth={6} />
      <path d="M-142 14 L-80 -46 L-18 14" stroke="#b4452f" strokeWidth={7} />
      <rect x={-96} y={40} width={30} height={50} stroke="#8f5c38" strokeWidth={5} />
      <rect x={-124} y={24} width={22} height={20} stroke="#e2b65a" strokeWidth={5} />
      {/* barraca */}
      <path d="M40 90 L84 10 L128 90 Z" stroke="#e2b65a" strokeWidth={7} />
      <path d="M84 10 L84 -10 L104 -4 L84 2" stroke="#c97b63" strokeWidth={4} />
      {/* anjo palito com auréola */}
      <circle cx={-2} cy={22} r={14} stroke="#8f5c38" strokeWidth={4} />
      <ellipse cx={-2} cy={2} rx={16} ry={5} stroke="#e2b65a" strokeWidth={4} />
      <path d="M-2 36 L-2 70 M-2 70 L-14 92 M-2 70 L10 92 M-2 46 L-22 36 M-2 46 L20 30" stroke="#8f5c38" strokeWidth={4} />
      <path d="M-18 44 C-40 30 -44 60 -22 64 M14 44 C36 30 40 60 18 64" stroke="#8fa3c0" strokeWidth={4} />
      {/* chão */}
      <path d="M-150 96 C-60 90 60 100 150 94" stroke="#7d9c6a" strokeWidth={6} />
    </g>
    <text x={60} y={128} textAnchor="middle" fontFamily={FONTE.mao} fontSize={34} fill="#b4452f" transform={`rotate(${f1(-3 + 0 * a)})`}>minha casa</text>
  </g>
);
const cenaInterruptor = (a: number) => {
  // casco: entra de baixo à direita, chega perto, para em "luz" (sem tocar), recua em RECUA
  const pChega = ir(a, D4, F.apagar, 0, 1, sai);
  const pCreep = ir(a, F.apagar, PARA, 0, 1, suave);
  const pVolta = ir(a, RECUA, RECUA + 0.45, 0, 1, entra);
  const ox = mix(mix(1000, 590, pChega), 550, pCreep) + 160 * pVolta;
  const oy = mix(mix(1900, 1130, pChega), 1080, pCreep) + 460 * pVolta;
  const treme = a > PARA && a < RECUA ? Math.sin(a * 40) * 1.6 * (1 - c01((a - PARA) / 0.5)) : 0;
  const kTchan = a > PARA - 0.02 && a < PARA + 0.5 ? 1 - c01((a - PARA - 0.2) / 0.3) : 0;
  return (
    <g>
      <defs>
        <pattern id="fnI4pp" width={120} height={120} patternUnits="userSpaceOnUse">
          <rect width={120} height={120} fill="#6a6994" />
          <path d="M30 22 l4 10 l10 2 l-8 6 l2 10 l-8 -6 l-8 6 l2 -10 l-8 -6 l10 -2 Z" fill="#e9c97a" opacity={0.55} />
          <circle cx={90} cy={86} r={4} fill="#e9c97a" opacity={0.5} />
        </pattern>
      </defs>
      <rect x={-220} y={-220} width={1520} height={2400} fill="url(#fnI4pp)" />
      {/* luz quente do abajur (fora, embaixo à direita) */}
      <Glow id="fnI4gl" cx={760} cy={1500} rx={900} ry={900} cor="#ffcf7a" op={0.42} miolo={0.3} />
      <g filter="url(#t2)">
        {/* batente da porta (esquerda) */}
        <rect x={-220} y={-220} width={300} height={2400} fill="#4a4870" />
        <rect x={60} y={-220} width={64} height={2400} fill="#e9dcc0" stroke={L} strokeWidth={4} />
        <path d="M76 -220 L76 2180" stroke={L} strokeWidth={2.4} opacity={0.4} />
        {/* rodapé */}
        <rect x={120} y={1720} width={1200} height={50} fill="#e9dcc0" stroke={L} strokeWidth={4} />
        <rect x={120} y={1770} width={1200} height={400} fill="#8f6a52" stroke={L} strokeWidth={4} />
        {/* espelho do interruptor */}
        <g transform={`translate(${SW_C[0]} ${SW_C[1]})`}>
          <rect x={-94} y={-140} width={188} height={280} rx={26} fill={L} opacity={0.22} transform="translate(8 10)" />
          <rect x={-94} y={-140} width={188} height={280} rx={26} fill="#f4ecd9" stroke={L} strokeWidth={5} />
          <rect x={-40} y={-78} width={80} height={156} rx={14} fill="#e6dcc4" stroke={L} strokeWidth={4} />
          {/* tecla (ligada: parte de cima afundada) */}
          <path d="M-32 -70 L32 -70 L32 0 L-32 0 Z" fill="#d6cbb0" stroke={L} strokeWidth={3} />
          <path d="M-32 0 L32 0 L32 70 L-32 70 Z" fill="#fbf5e6" stroke={L} strokeWidth={3} />
          <circle cx={0} cy={-56} r={5} fill="#7fb36a" stroke={L} strokeWidth={2} />
          {[-112, 112].map((y) => <g key={y}><circle cx={0} cy={y} r={8} fill="#d6cbb0" stroke={L} strokeWidth={2.6} /><path d={`M-5 ${y} L5 ${y}`} stroke={L} strokeWidth={2} /></g>)}
        </g>
        {/* desenho do filho */}
        <g transform="translate(790 740) rotate(4)"><Desenho a={a} /></g>
      </g>
      {/* o casco da mãe */}
      <g transform={`translate(${f1(ox + treme)} ${f1(oy)}) scale(0.82)`} filter="url(#t2)">
        <MaoCasco quem="ela" rot={-38} aberta={0.1} braco={1100} />
      </g>
      {/* "tchan" da parada */}
      {kTchan > 0.01 && (
        <g stroke={L} strokeWidth={6} strokeLinecap="round" opacity={kTchan}>
          {[-40, -10, 20].map((g, i) => {
            const r = ((g - 90) * Math.PI) / 180, cx = 500, cy = 1030, d0 = 70 + 14 * c01((a - PARA) / 0.25);
            return <line key={i} x1={f1(cx + Math.cos(r) * d0)} y1={f1(cy + Math.sin(r) * d0)} x2={f1(cx + Math.cos(r) * (d0 + 42))} y2={f1(cy + Math.sin(r) * (d0 + 42))} />;
          })}
        </g>
      )}
    </g>
  );
};
const camInterruptor: Plano["cam"] = (a, de, ate) => [ir(a, de, ate, 1.0, 1.08, lin), ir(a, de, ate, 560, 520, lin), ir(a, de, ate, 1000, 1030, lin)];
const hudInterruptor = (a: number) => (
  <Letreiro y={420} k={pk(a, F.hoje - 0.06, 0.32)} larg={700} linhas={[
    { t: "HOJE, ANTES DE", tam: 80 },
    { t: "APAGAR A LUZ", tam: 112, cor: COR.verm, k: pk(a, F.apagar - 0.08, 0.3) },
  ]} />
);

// ================================================================== fn5 — a família ajoelhada junto à cama, de mãos dadas · nome por nome
const YP = 1570; // pés (joelhos) da família
const SA = 2.0, SFi = 2.25; // escala dos adultos / do filho
const XM5 = 300, XP5 = 560, XF5 = 812; // mãe · pai · filho (ordem das pulseirinhas)
const NOMES = [
  { t: "MÃE", x: XM5, y: 1010, de: F.nome1, cor: "#ec8a6f" },
  { t: "PAI", x: XP5, y: 960, de: F.por, cor: "#2f6b78" },
  { t: "FILHO", x: XF5, y: 1110, de: F.nome2, cor: "#5b9bd3" },
];
/** pulseirinha de nome: etiqueta de papel com furinho, argola dourada e cordão até a cabeça */
const Pulseira: React.FC<{ a: number; t: string; x: number; y: number; de: number; cor: string; cabeca: number }> = ({ a, t, x, y, de, cor, cabeca }) => {
  const k = pk(a, de - 0.04, 0.34);
  if (k <= 0.001) return null;
  const tam = 64, wd = t.length * tam * 0.56 + 92, h = tam * 1.32;
  const brilho = bump(a, de + 0.06, 0.08, 0.6);
  const bal = Math.sin(a * 2.2 + x) * 2;
  return (
    <g>
      {/* cordão dourado até a cabeça */}
      <path d={`M${x} ${y + h / 2} C${x - 10} ${y + h / 2 + 40} ${x + 10} ${cabeca - 50} ${x} ${cabeca}`} stroke="#e2b65a" strokeWidth={4} fill="none" strokeDasharray="10 8" opacity={k} />
      <Glow id={`fnN5g${t}`} cx={x} cy={y} rx={wd * 0.9} ry={h * 1.3} cor="#ffe39a" op={0.25 + 0.55 * brilho} />
      <g transform={`translate(${x} ${y}) rotate(${f1(-3 + bal)}) scale(${f1(k * (1 + 0.08 * brilho))})`} filter="url(#tintaFixa)">
        <path d={`M${-wd / 2} ${-h / 2 + 10} Q${-wd / 2} ${-h / 2} ${-wd / 2 + 12} ${-h / 2} L${wd / 2 - 12} ${-h / 2} Q${wd / 2} ${-h / 2} ${wd / 2} ${-h / 2 + 12} L${wd / 2} ${h / 2 - 12} Q${wd / 2} ${h / 2} ${wd / 2 - 12} ${h / 2} L${-wd / 2 + 12} ${h / 2} Q${-wd / 2} ${h / 2} ${-wd / 2} ${h / 2 - 10} Z`} fill={COR.tinta} opacity={0.25} transform="translate(6 8)" />
        <path d={`M${-wd / 2} ${-h / 2 + 10} Q${-wd / 2} ${-h / 2} ${-wd / 2 + 12} ${-h / 2} L${wd / 2 - 12} ${-h / 2} Q${wd / 2} ${-h / 2} ${wd / 2} ${-h / 2 + 12} L${wd / 2} ${h / 2 - 12} Q${wd / 2} ${h / 2} ${wd / 2 - 12} ${h / 2} L${-wd / 2 + 12} ${h / 2} Q${-wd / 2} ${h / 2} ${-wd / 2} ${h / 2 - 10} Z`} fill={cor} stroke={COR.tinta} strokeWidth={5} />
        {/* faixa de papel com o nome */}
        <rect x={-wd / 2 + 52} y={-h / 2 + 9} width={wd - 66} height={h - 18} rx={8} fill={COR.papelClaro} stroke={COR.tinta} strokeWidth={3} />
        <text x={(52 - 14) / 2} y={tam * 0.36} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={tam} fill={COR.tinta} letterSpacing={2}>{t}</text>
        {/* furinho com argola */}
        <circle cx={-wd / 2 + 26} cy={0} r={11} fill={COR.papelClaro} stroke={COR.tinta} strokeWidth={3} />
        <circle cx={-wd / 2 + 26} cy={0} r={17} fill="none" stroke="#e2b65a" strokeWidth={5} />
      </g>
      {brilho > 0.05 && [0, 1, 2, 3].map((i) => {
        const an = (i / 4) * Math.PI * 2 + 0.6, r = wd * 0.55 + 30 * brilho;
        return <g key={i} transform={`translate(${f1(x + Math.cos(an) * r)} ${f1(y + Math.sin(an) * r * 0.55)})`} opacity={brilho}><Cintila r={12 + 8 * brilho} cor="#fff3c4" /></g>;
      })}
    </g>
  );
};
const cenaOram = (a: number) => {
  const aperta = bump(a, F.casa, 0.08, 0.4);
  const sussurro = (k: number) => (a > F.ora && a < F.nome2 + 0.6 ? 0.1 + 0.16 * Math.abs(Math.sin(a * 9 + k)) : 0);
  // mãos dadas: mãe→pai e pai→filho (encontros em tela)
  const mp: Pt = [430, YP - 80 + aperta * 6], pf: Pt = [696, YP - 92 + aperta * 6];
  const mae = (
    <g transform={`translate(${XM5} ${YP}) scale(${SA} ${f1(SA * resp(a, 1))})`} filter="url(#t2)">
      <Ovelhinha id="fnM5" pose="ajoelhado" expr="reza" vira={0.1} incl={-2} maoE={[-8, -96]} maoD={[(mp[0] - XM5) / SA, (mp[1] - YP) / SA]} boca={sussurro(0)} />
    </g>
  );
  const pai = (
    <g transform={`translate(${XP5} ${YP}) scale(${SA} ${f1(SA * resp(a, 2))})`} filter="url(#t2)">
      <Carneiro id="fnP5" pose="ajoelhado" expr="reza" vira={0} incl={1} maoE={[(mp[0] - XP5) / (SA * 1.05), (mp[1] - YP) / (SA * 1.05)]} maoD={[(pf[0] - XP5) / (SA * 1.05), (pf[1] - YP) / (SA * 1.05)]} boca={sussurro(1.3)} />
    </g>
  );
  const filho = (
    <g transform={`translate(${XF5} ${YP}) scale(${SFi} ${f1(SFi * resp(a, 3))})`} filter="url(#t2)">
      <Cordeirinho id="fnF5" pose="ajoelhado" expr="reza" vira={-0.15} incl={3} maoE={[(pf[0] - XF5) / SFi, (pf[1] - YP) / SFi]} maoD={[FILHO_REF.maos.reza[1][0], FILHO_REF.maos.reza[1][1] + FILHO_REF.ajoelhadoDesce]} boca={sussurro(2.1)} />
    </g>
  );
  const kLuz = ir(a, D5, F.casa, 0.3, 1, sai);
  const cabecas = [YP - (192 - 42) * SA - 70 * SA, YP - (192 - 42) * SA * 1.05 - 75 * SA, YP - (108 - 22) * SFi - 62 * SFi];
  return (
    <QuartoFilho id="fnQ5" a={a} luz="abajur" porta={0.12} filho={false}
      naFrente={
        <g>
          {/* luz de Deus suave sobre a família */}
          <g transform="translate(560 900)"><LuzDeus a={a} k={0.85 * kLuz} r={230} /></g>
          <Glow id="fnQ5gl" cx={560} cy={1260} rx={520} ry={420} cor="#ffe39a" op={0.3 * kLuz} />
          {mae}{pai}{filho}
          {/* cintilas subindo */}
          {[[230, 1150, 0], [900, 1180, 1.5], [420, 980, 2.7], [700, 1000, 4.1]].map(([x, y, ph], i) => (
            <g key={i} transform={`translate(${x} ${f1(y - ((a * 30 + ph * 40) % 120))})`} opacity={(0.3 + 0.5 * Math.abs(Math.sin(a * 2 + ph))) * kLuz}><Cintila r={12} cor="#fff3c4" /></g>
          ))}
          {NOMES.map((n, i) => <Pulseira key={n.t} a={a} t={n.t} x={n.x} y={n.y} de={n.de} cor={n.cor} cabeca={cabecas[i]} />)}
        </g>
      } />
  );
};
const camOram: Plano["cam"] = (a, de, ate) => [ir(a, de, ate, 1.1, 1.16, lin), 560, ir(a, de, ate, 1120, 1080, lin)];
const hudOram = (a: number) => (
  <Letreiro y={420} k={pk(a, F.ora - 0.06, 0.32)} larg={640} linhas={[
    { t: "ORA PELA", tam: 84 },
    { t: "TUA CASA", tam: 120, cor: COR.verm, k: pk(a, F.tua - 0.08, 0.3) },
  ]} />
);

// ================================================================== fn6 — CasinhaNoite (espelho do quadro 0): a família acena, as luzes apagam, o anjo acena
const APAGA = [F.video + 0.1, F.orar - 0.05, F.junto + 0.55]; // sótão · sala (pai) · quarto (mãe e filho)
const ANJO_ACENA = F.junto + 0.75;
const janelasF2 = (a: number): [number, number, number] => [
  1 - ir(a, APAGA[1], APAGA[1] + 0.12, 0, 1), 1 - ir(a, APAGA[0], APAGA[0] + 0.12, 0, 1), 1 - ir(a, APAGA[2], APAGA[2] + 0.12, 0, 1),
];
/** quem está na janela acena; um pouco antes da luz apagar, abaixa e sai (vai dormir) */
const naJanelaF2 = (a: number) => {
  const sai0 = ir(a, APAGA[1] - 0.3, APAGA[1] + 0.05, 0, 1, entra);
  const sai2 = ir(a, APAGA[2] - 0.3, APAGA[2] + 0.05, 0, 1, entra);
  const acena = (k: number) => Math.sin(a * 11 + k) * 18;
  const pai = (
    <g transform={`translate(${J0.x + 72} ${f1(J0.y + J0.h + 78 + 150 * sai0)}) scale(0.6)`} filter="url(#t2)">
      <Carneiro id="fnP6" expr="feliz" maoE={[-60, -70]} maoD={[96 + acena(0) * 0.3, -230 + acena(0)]} piscar={pisca(a, 1)} />
    </g>
  );
  const fam = (
    <g transform={`translate(0 ${f1(150 * sai2)})`}>
      <g transform={`translate(${J2.x + 48} ${J2.y + J2.h + 72}) scale(0.58)`} filter="url(#t2)">
        <Ovelhinha id="fnM6" expr="feliz" maoE={[-96 - acena(1) * 0.3, -226 + acena(1)]} maoD={[60, -70]} piscar={pisca(a, 2)} />
      </g>
      <g transform={`translate(${J2.x + 104} ${J2.y + J2.h + 26}) scale(0.62)`} filter="url(#t2)">
        <Cordeirinho id="fnF6" expr="ri" maoD={[FILHO_REF.maos.acena[1][0] + acena(2) * 0.2, FILHO_REF.maos.acena[1][1] + acena(2) * 0.5]} />
      </g>
    </g>
  );
  return [sai0 < 1 ? pai : undefined, undefined, sai2 < 1 ? fam : undefined] as [React.ReactNode, React.ReactNode, React.ReactNode];
};
const anjoPortaF2 = (a: number) => {
  const k = ir(a, ANJO_ACENA - 0.15, ANJO_ACENA + 0.15, 0, 1, sai);
  const ac = Math.sin((a - ANJO_ACENA) * 10) * 16 * k;
  const sd = ANJO_REF.sentadoDesce;
  const lant: Pt = [ANJO_REF.maos.lanterna[1][0], ANJO_REF.maos.lanterna[1][1] + sd];
  const acena: Pt = [ANJO_REF.maos.acena[1][0] + ac * 0.3, ANJO_REF.maos.acena[1][1] + sd + ac];
  return (
    <g transform={`translate(${CASA.anjoPorta[0]} ${CASA.anjoPorta[1]}) scale(${CASA.escalaAnjo})`} filter="url(#t2)">
      <Anjo id="fnA6" pose="sentado" a={a} expr={a < ANJO_ACENA - 0.1 ? "atento" : "sorri"} vira={-0.1}
        maoE={k > 0.5 ? [-66, -96 + sd] : undefined}
        maoD={k < 0.5 ? lant : acena} objD={k < 0.5 ? <Lanterna a={a} brilho={220} id="fnL6" /> : undefined} />
    </g>
  );
};
const cenaFim = (a: number) => {
  const j = janelasF2(a);
  return (
    <CasinhaNoite id="fnC6" a={a} janelas={j} fumaca={1} naJanela={naJanelaF2(a)}
      noQuintal={<>{barracaQuintal(a, "fnB6", 0.25 + 0.2 * ir(a, APAGA[2], APAGA[2] + 0.6, 0, 1))}{anjoPortaF2(a)}</>} />
  );
};
const camFim: Plano["cam"] = (a, de) => {
  const p = ir(a, de, F.junto + 0.4, 0, 1, suave);
  return [mix(1.16, 1.0, p) + ir(a, F.junto + 0.4, FIM, 0, 0.012, lin), mix(470, 540, p), mix(1040, 960, p)];
};
/** aviãozinho: sai da janela do quarto e voa pra fora (canto de cima, direita) */
const AviaoFim: React.FC<{ a: number }> = ({ a }) => {
  const t0 = F.manda - 0.05, t1 = F.familia + 0.45;
  if (a < t0 || a > t1) return null;
  const u = c01((a - t0) / (t1 - t0));
  const pos = (v: number): Pt => {
    const e = Easing.in(Easing.quad)(v);
    return [mix(700, 1420, e) - 60 * Math.sin(v * Math.PI), mix(1060, 300, e) - 220 * Math.sin(v * Math.PI)];
  };
  const [x, y] = pos(u), [x2, y2] = pos(c01(u + 0.02));
  const ang = (Math.atan2(y2 - y, x2 - x) * 180) / Math.PI + 18;
  return <g transform={`translate(${f1(x)} ${f1(y)}) rotate(${f1(ang)}) scale(${f1(0.9 * pk(a, t0, 0.25))})`} filter="url(#t2)"><AviaoPapel rastro a={a} /></g>;
};
const hudFim = (a: number) => (
  <g>
    <AviaoFim a={a} />
    <Letreiro y={420} k={pk(a, F.manda - 0.08, 0.32)} rot={-2 + Math.sin(a * 1.3) * 0.4} larg={680} linhas={[
      { t: "MANDA PRA", tam: 84 },
      { t: "TUA FAMÍLIA", tam: 118, cor: COR.verm, k: pk(a, F.familia - 0.08, 0.3) },
    ]} />
  </g>
);

// ================================================================== planos
void TF; void (null as unknown as Cam); void COR_FILHO; void FIM;
export const PLANOS_FINAL: Plano[] = [
  // 1 · "Nada de ruim acontece?" — (JÁ ESTAVA LÁ sai) casinha com chuva leve, raio ao longe, a mãe preocupada na janela
  { de: D1, fundo: "nenhum", cam: camChuva, cena: cenaChuva, hud: hudChuva },
  // 2 · "Não é isso." — o golpe do módulo: hit-stop, tremor, estouro; a barraca pulsa dourada
  { de: D2, flash: false, fundo: "nenhum", cam: camNao, cena: cenaChuva, hud: hudNao },
  // 3 · "Você só nunca passa a noite sozinho." — sofá, trovão, o anjo segura a barraca e faz joinha; luz dourada
  { de: D3, fundo: "nenhum", cam: camSala, cena: cenaSala, hud: hudSala },
  // 4 · "Hoje, antes de apagar a luz," — o casco para antes de apagar
  { de: D4, fundo: "nenhum", cam: camInterruptor, cena: cenaInterruptor, hud: hudInterruptor },
  // 5 · "ora pela tua casa, nome por nome." — ajoelhados de mãos dadas; MÃE · PAI · FILHO
  { de: D5, fundo: "nenhum", cam: camOram, cena: cenaOram, hud: hudOram },
  // 6 · "E manda esse vídeo pra tua família orar junto." — espelho do quadro 0; luzes apagam; só a barraca; o anjo acena
  { de: D6, fundo: "nenhum", cam: camFim, cena: cenaFim, hud: hudFim },
];
