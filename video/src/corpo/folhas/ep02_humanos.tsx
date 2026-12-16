// Folhas de modelo + testes de movimento dos HUMANOS do ep. 02 (lote A): ELE (marido) e ELA (esposa).
// FolhaEle / FolhaEla: giro com `vira` (+ Glóbi como régua de escala), 10 expressões, paleta, regras, poses do storyboard, miniatura.
// FolhaCasal: os dois lado a lado + Glóbi, guia de alturas (ELE ≈ 405, ELA ≈ 360, GLÓBI ≈ 300) e duplas de atuação.
// MovEle (8 s): garfada com antecipação → NHAC → mastiga → 2ª garfada; pula no sofá (antecipa, gira no ar, amassa) e cochila.
// MovEla (8 s): puxa o cós (esforço, botão treme, olho treme) → botão ESTOURA → rabo balança; agacha, levanta o halter, amassa no topo.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { C, DefsCorpo, Em, FONTE, Massa, Pt, SW, acao, amassa, arco, balanco, c01, ir, lerp, mola, piscar, respira, tremor } from "../base";
import { Cabecalho, FundoFolha, Notas, Paleta, Rotulo, Secao } from "../folha";
import { Globi } from "../personagens/globi";
import { Ele, COR_ELE } from "../personagens/ele";
import { Ela, COR_ELA, BOTAO_ELA } from "../personagens/ela";
import { Celular, ExprH } from "../personagens/humanos";
import { Estrela } from "../fx";

/* ================================================================== OBJETOS DE TESTE (só para as folhas) */

/** prato fundo cheio (arroz, feijão, bife, batata). Origem = base do prato. `resta` 0…1 */
const PratoCheio: React.FC<{ resta?: number; s?: number }> = ({ resta = 1, s = 1 }) => (
  <g transform={`scale(${s})`}>
    {resta > 0.05 && (
      <g transform={`translate(0 -16) scale(${0.4 + 0.6 * resta})`}>
        <Massa d="M-52 0 C-56 -26 -30 -46 -6 -44 C18 -52 48 -34 50 -8 Z" cor="#fffaf0" sombra="#e3d9c4" luz={5} brilho={[-24, -30, 10, 5]} sw={SW * 0.85} />
        <Massa d="M4 -2 C2 -22 30 -30 46 -14 C52 -6 50 0 46 0 Z" cor="#5b2a1e" sombra="#3e1a12" luz={3} brilho={null} sw={SW * 0.8} />
        <Massa d="M-40 -4 C-46 -22 -14 -30 -4 -16 C2 -8 -6 -2 -14 -2 Z" cor="#8a4a2a" sombra="#5e2e18" luz={3} brilho={[-26, -16, 6, 2]} sw={SW * 0.8} />
        {[[-24, -36], [18, -38], [-6, -48]].map(([x, y], i) => <rect key={i} x={x - 6} y={y - 6} width={13} height={13} rx={3} fill={C.amarelo} stroke={C.linha} strokeWidth={2.6} transform={`rotate(${i * 30} ${x} ${y})`} />)}
      </g>
    )}
    <Massa d="M-70 -18 C-70 -24 70 -24 70 -18 C66 -4 40 2 0 2 C-40 2 -66 -4 -70 -18 Z" cor={C.branco} sombra="#d8d2e6" luz={4} brilho={[-40, -16, 16, 2, 0]} sw={SW * 0.9} />
  </g>
);

/** tampo de mesa simples (para as folhas). Origem = chão no meio; tampo em y = −150 */
const MesaTeste: React.FC<{ larg?: number }> = ({ larg = 360 }) => (
  <g>
    <path d={`M${-larg / 2 + 20} -140 L${-larg / 2 + 24} 0 M${larg / 2 - 20} -140 L${larg / 2 - 24} 0`} stroke={C.linha} strokeWidth={20} strokeLinecap="round" />
    <path d={`M${-larg / 2 + 20} -140 L${-larg / 2 + 24} 0 M${larg / 2 - 20} -140 L${larg / 2 - 24} 0`} stroke="#7c4723" strokeWidth={10} strokeLinecap="round" />
    <Massa d={`M${-larg / 2} -160 L${larg / 2} -160 C${larg / 2 + 8} -160 ${larg / 2 + 8} -136 ${larg / 2} -136 L${-larg / 2} -136 C${-larg / 2 - 8} -136 ${-larg / 2 - 8} -160 ${-larg / 2} -160 Z`}
      cor="#f6efe4" sombra="#d8cbb6" luz={6} brilho={null}>
      <path d={`M${-larg / 2} -146 L${larg / 2} -146`} stroke="#ff7a5c" strokeWidth={6} opacity={0.6} />
    </Massa>
  </g>
);

/** sofá de teste (vista de frente). Origem = chão no meio. Assento em y = −96; braço esquerdo com topo em y ≈ −150. */
const SofaTeste: React.FC<{ larg?: number }> = ({ larg = 520 }) => {
  const h = larg / 2;
  return (
    <g>
      <Massa d={`M${-h + 30} -250 C${-h + 30} -280 ${h - 30} -280 ${h - 30} -250 L${h - 30} -110 L${-h + 30} -110 Z`} cor="#7b8fd9" sombra="#5465b0" luz={10} brilho={[-h * 0.5, -250, 60, 8, 0]} corBrilho="#b7c4f4" />
      <Massa d={`M${-h + 20} -116 L${h - 20} -116 C${h - 14} -116 ${h - 12} -90 ${h - 20} -80 L${-h + 20} -80 C${-h + 12} -90 ${-h + 14} -116 ${-h + 20} -116 Z`} cor="#8a9ee6" sombra="#5465b0" luz={6} brilho={null} />
      <Massa d={`M${-h + 10} -80 L${h - 10} -80 L${h - 10} -20 L${-h + 10} -20 Z`} cor="#6476c8" sombra="#46549c" luz={6} brilho={null} />
      {[-1, 1].map((l) => (
        <Massa key={l} d={`M${l * h - 46} -150 C${l * h - 46} -176 ${l * h + 46} -176 ${l * h + 46} -150 L${l * h + 40} -20 L${l * h - 40} -20 Z`} cor="#7b8fd9" sombra="#5465b0" luz={8} brilho={[l * h - 20, -156, 16, 5, 0]} corBrilho="#b7c4f4" />
      ))}
      {[-1, 1].map((l) => <rect key={"p" + l} x={l * (h - 40) - 8} y={-22} width={16} height={22} rx={4} fill="#5b3a22" stroke={C.linha} strokeWidth={4} />)}
    </g>
  );
};

/** controle remoto (na mão) */
const Controle: React.FC = () => (
  <g transform="rotate(-20)">
    <rect x={-10} y={-34} width={20} height={52} rx={7} fill={C.borracha} stroke={C.linha} strokeWidth={3.6} />
    <circle cx={0} cy={-24} r={3.6} fill={C.verm} />
    {[-12, -4, 4].map((y) => <rect key={y} x={-6} y={y} width={12} height={4} rx={2} fill={C.borrachaB} />)}
  </g>
);

/** miniatura do próprio vídeo na tela do celular */
const TelaVideo: React.FC = () => (
  <g>
    <rect x={-20} y={-38} width={40} height={76} fill="#ffe1d6" />
    <rect x={-20} y={-38} width={40} height={20} fill={C.globi} />
    <text x={0} y={-24} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={8} fill="#fff">POR QUE ELE</text>
    <text x={0} y={-16} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={8} fill="#fff">NÃO ENGORDA?</text>
    <circle cx={0} cy={6} r={10} fill="#fff" opacity={0.85} />
    <path d="M-3 0 L6 6 L-3 12 Z" fill={C.globi} />
  </g>
);

/* ================================================================== MODELO DE FOLHA (layout próprio do lote A) */

type CfgFolha = {
  nome: string; papel: string; frase: string; cor: string;
  giro: { vistas: [number, string][]; render: (vira: number, i: number) => React.ReactNode; escala: number; alturas: [number, string][]; globi?: boolean };
  exprs: { lista: [ExprH, string][]; render: (e: ExprH, i: number) => React.ReactNode; recorte: [number, number, number, number]; escala: number };
  paleta: [string, string][]; notas: string[];
  poses: { lista: [React.ReactNode, string, number?][]; escala: number; xs: number[] };
  mini: { render: React.ReactNode; escala: number };
};

const CHAO = 590;
const Busto: React.FC<{ x: number; yb: number; recorte: [number, number, number, number]; escala: number; children: React.ReactNode; id: string }> = ({ x, yb, recorte, escala, children, id }) => {
  const [rx, ry, rw, rh] = recorte;
  return (
    <g>
      <rect x={x - 94} y={yb - rh * escala - 8} width={188} height={rh * escala + 12} rx={18} fill="#fff" stroke={C.linha} strokeWidth={3} opacity={0.92} />
      <g transform={`translate(${x} ${yb}) scale(${escala}) translate(0 ${-(ry + rh)})`}>
        <clipPath id={id}><rect x={rx} y={ry} width={rw} height={rh} rx={20 / escala} /></clipPath>
        <g clipPath={`url(#${id})`}>{children}</g>
      </g>
    </g>
  );
};

const FolhaModelo: React.FC<{ cfg: CfgFolha }> = ({ cfg }) => {
  const { giro, exprs, poses } = cfg;
  const a = useCurrentFrame() / 30;
  const nV = giro.vistas.length + (giro.globi ? 1 : 0);
  const larg = 920;
  return (
    <FundoFolha>
      <Cabecalho nome={cfg.nome} papel={cfg.papel} frase={cfg.frase} cor={cfg.cor} folha="ep. 02 · folha de modelo" />
      <Secao x={44} y={170} texto="giro (turnaround) + régua" />
      <g>
        <path d={`M40 ${CHAO} L1010 ${CHAO}`} stroke={C.linha} strokeWidth={3} />
        {giro.alturas.map(([h, t], i) => (
          <g key={i}>
            <path d={`M40 ${CHAO - h * giro.escala} L${40 + larg - 30} ${CHAO - h * giro.escala}`} stroke={C.linhaLonge} strokeWidth={2} strokeDasharray="10 10" opacity={0.55} />
            <text x={1010} y={CHAO - h * giro.escala - 6} textAnchor="end" fontFamily={FONTE.legenda} fontWeight={800} fontSize={15} fill={C.linhaLonge}>{t}</text>
          </g>
        ))}
      </g>
      {giro.vistas.map(([v, t], i) => {
        const x = 40 + ((larg - 40) / nV) * (i + 0.5);
        return (
          <g key={i}>
            <Em x={x} y={CHAO} s={giro.escala}>{giro.render(v, i)}</Em>
            <Rotulo x={x} y={CHAO + 38} texto={t} tam={27} />
          </g>
        );
      })}
      {giro.globi && (
        <g>
          <Em x={40 + ((larg - 40) / nV) * (nV - 0.5)} y={CHAO} s={giro.escala}><Globi expr="surpresa" vira={-0.3} olhar={[-0.8, -0.4]} pisca={piscar(a, 9)} maoE={[-118, -150]} maoD={[118, -110]} /></Em>
          <Rotulo x={40 + ((larg - 40) / nV) * (nV - 0.5)} y={CHAO + 38} texto="Glóbi (escala)" tam={27} />
        </g>
      )}
      <Secao x={1070} y={170} texto="paleta" />
      <Paleta x={1070} y={218} cores={cfg.paleta} col={3} />
      <Notas x={1060} y={388} w={600} titulo="regras do personagem" linhas={cfg.notas} />
      <Em x={1778} y={560} s={cfg.mini.escala}>{cfg.mini.render}</Em>
      <text x={1778} y={592} textAnchor="middle" fontFamily={FONTE.legenda} fontWeight={800} fontSize={16} fill={C.linhaLonge}>100 px · ainda lê</text>
      <path d="M1700 460 L1856 460 M1700 560 L1856 560" stroke={C.linhaLonge} strokeWidth={2} strokeDasharray="6 6" opacity={0.6} />
      <Secao x={44} y={672} texto="expressões" />
      {exprs.lista.map(([e], i) => (
        <Busto key={i} id={`bu${cfg.nome.length}_${i}`} x={40 + 196 * (i % 5) + 98} yb={866 + Math.floor(i / 5) * 182} recorte={exprs.recorte} escala={exprs.escala}>{exprs.render(e, i)}</Busto>
      ))}
      {exprs.lista.map(([, t], i) => <Rotulo key={i} x={40 + 196 * (i % 5) + 98} y={866 + Math.floor(i / 5) * 182 + 30} texto={t} tam={26} />)}
      <Secao x={1060} y={690} texto="poses de ação (storyboard)" />
      {poses.lista.map(([el, t, esc], i) => (
        <g key={i}>
          <Em x={poses.xs[i]} y={1012} s={esc ?? poses.escala}>{el}</Em>
          <Rotulo x={poses.xs[i]} y={1058} texto={t} tam={25} />
        </g>
      ))}
    </FundoFolha>
  );
};

/* ================================================================== ELE */

const nomeE = (e: ExprH) => e;
export const FolhaEle: React.FC = () => {
  const a = useCurrentFrame() / 30;
  const cfg: CfgFolha = {
    nome: "ELE", papel: "O MARIDO · come o dobro e não engorda (e ainda se gaba)", cor: COR_ELE.camisa,
    frase: "“Ué… é só comer igual a mim!”",
    giro: {
      vistas: [[-0.75, "3/4 esq."], [0, "frente"], [0.4, "leve dir."], [0.8, "3/4 dir."]],
      render: (v, i) => <Ele vira={v} expr="feliz" pisca={piscar(a, i + 2)} a={a} />,
      escala: 0.66, alturas: [[410, "410 · topete"], [288, "olhos"], [194, "ombro"], [110, "barra"], [60, "bermuda"]], globi: true,
    },
    exprs: {
      lista: [["feliz", "feliz (padrão)"], ["ri", "rindo"], ["maroto", "exibido"], ["fala", "“é só comer…”"], ["surpresa", "hã?"], ["semgraca", "sem graça"], ["piscadinha", "piscadinha"], ["sono", "soneca"], ["medo", "flagrado"], ["feliz", "mastigando"]].map(([e, t]) => [nomeE(e as ExprH), t] as [ExprH, string]),
      render: (e, i) => (
        <Ele expr={e} sombra={false} a={0.2} boca={e === "fala" ? 0.55 : 0} mastiga={i === 9 ? 1 : 0} pisca={i === 9 ? 1 : 0}
          suor={e === "semgraca" ? 0.7 : e === "medo" ? 1 : 0} vergonha={e === "semgraca" ? 0.8 : 0} zzz={e === "sono"}
          maoD={e === "piscadinha" ? [118, -262] : e === "fala" ? [110, -232] : undefined} dedoD={e === "piscadinha" || e === "fala"} />
      ),
      recorte: [-138, -428, 276, 244], escala: 0.6,
    },
    paleta: [["pele", C.pele], ["barba (sombra)", COR_ELE.barba], ["cabelo", COR_ELE.cabelo], ["camiseta", COR_ELE.camisa], ["cam. sombra", COR_ELE.camisaS], ["bermuda", COR_ELE.bermuda], ["chinelo sola", COR_ELE.sola], ["chinelo tira", COR_ELE.tira], ["linha", C.linha]],
    notas: ["cabeça = pão de forma (mais larga no queixo)", "topete em onda SEMPRE enrolando pra direita", "barba por fazer = sombra + pontinhos", "~10% maior e mais largo que ELA", "come: bochecha estufa e alterna o lado"],
    poses: {
      lista: [
        [<g><Ele pose="sentado" garfo={1} a={0.3} expr="feliz" boca={0.85} maoD={[72, -202]} garfoAng={-60} maoE={[-118, -170]} fechaE={0.8} />
          <Em x={0} y={0}><MesaTeste larg={330} /></Em><Em x={-80} y={-158}><PratoCheio resta={0.4} s={0.85} /></Em><Em x={76} y={-158}><PratoCheio s={0.85} /></Em></g>, "2 pratos, garfada"],
        [<g><SofaTeste larg={460} /><Em x={20} y={-96}><Ele pose="deitado" expr="sono" zzz a={0.6} objD={<Controle />} janela={<g><circle r={30} fill="#ff8a2a" opacity={0.8} /></g>} /></Em></g>, "deitado no sofá + raio-X", 0.42],
        [<Ele expr="semgraca" suor={1} vergonha={0.9} a={0.5} vira={-0.2} olhar={[0.4, 0.6]} maoD={[70, -136]} maoE={[-86, -108]} fechaD={0.8} objD={<g transform="translate(-14 -34) rotate(-14)"><Celular tela={<TelaVideo />} /></g>} />, "lê o celular… sem graça"],
        [<Ele expr="maroto" forte={1} a={0.5} vira={0.15} />, "exibido (muque)"],
      ], escala: 0.5, xs: [1150, 1395, 1620, 1810],
    },
    mini: { render: <Ele expr="feliz" />, escala: 100 / 410 },
  };
  return <FolhaModelo cfg={cfg} />;
};

/* ================================================================== ELA */

export const FolhaEla: React.FC = () => {
  const a = useCurrentFrame() / 30;
  const cfg: CfgFolha = {
    nome: "ELA", papel: "A ESPOSA · esperta, indignada, a heroína do episódio", cor: COR_ELA.blusaS,
    frase: "“Por que ELE come o dobro e quem engorda sou EU?”",
    giro: {
      vistas: [[-0.75, "3/4 esq."], [0, "frente"], [0.4, "leve dir."], [0.8, "3/4 dir."]],
      render: (v, i) => <Ela vira={v} expr="neutro" pisca={piscar(a, i + 5)} a={a + i * 0.4} />,
      escala: 0.72, alturas: [[372, "372 · rabo"], [346, "346 · cabelo"], [252, "olhos"], [172, "ombro"], [108, "botão"]], globi: true,
    },
    exprs: {
      lista: [["neutro", "neutra (padrão)"], ["fulminante", "fulminante"], ["maroto", "sarcástica"], ["esforco", "fazendo força"], ["surpresa", "o botão!"], ["medo", "a balança…"], ["triste", "condenada?"], ["determinado", "treino!"], ["ri", "vitória"], ["neutro", "olho tremendo"]],
      render: (e, i) => (
        <Ela expr={e} sombra={false} a={0.37 + i * 0.13} olhoTreme={i === 9 ? 1 : 0} suor={e === "esforco" ? 1 : 0} faixa={e === "determinado"}
          boca={0} maoE={e === "medo" ? [-26, -182] : undefined} maoD={e === "medo" ? [26, -176] : undefined} />
      ),
      recorte: [-128, -384, 256, 224], escala: 0.66,
    },
    paleta: [["pele", C.pele], ["cabelo", COR_ELA.cabelo], ["cab. sombra", COR_ELA.cabeloS], ["blusa coral", COR_ELA.blusa], ["blusa sombra", COR_ELA.blusaS], ["jeans", COR_ELA.jeans], ["botão / brinco", COR_ELA.ouro], ["menta (xuxinha)", COR_ELA.menta], ["linha", C.linha]],
    notas: ["rabo de cavalo ALTO, xuxinha menta, sempre balança", "franjinha em 5 pontas + 2 mechinhas soltas", "2 cílios no canto de fora de cada olho", "BOTÃO do jeans sempre visível (ele estoura!)", "indignada = olho fulminante, não grita"],
    poses: {
      lista: [
        [<Ela expr="esforco" aperta={1} suor={1} a={0.4} rabo={-8} incl={-4} />, "puxa o cós"],
        [<Ela expr="fulminante" bracosCruzados a={0.8} vira={-0.25} olhar={[-0.6, 0]} rabo={6} />, "braços cruzados"],
        [<Ela expr="determinado" halter={1} faixa suor={0.5} a={1.1} rabo={-14} raboPonta={-10} />, "levanta o halter"],
        [<g><Em x={0} y={0} s={0.62}><SofaTeste larg={420} /></Em><Em x={0} y={-96 * 0.62 + 54}><Ela pose="sentado" cadeira={false} sombra={false} almofada expr="triste" olhar={[0.3, 0.7]} a={0.2} /></Em></g>, "triste c/ almofada"],
      ], escala: 0.58, xs: [1140, 1365, 1595, 1805],
    },
    mini: { render: <Ela expr="neutro" />, escala: 100 / 372 },
  };
  return <FolhaModelo cfg={cfg} />;
};

/* ================================================================== CASAL */

export const FolhaCasal: React.FC = () => {
  const a = useCurrentFrame() / 30;
  const chao = 880, S = 1.42;
  const lin: [number, string][] = [[410, "ELE 410"], [372, "ELA 372 (c/ rabo)"], [346, "ELA 346"], [300, "GLÓBI 300"]];
  return (
    <FundoFolha>
      <Cabecalho nome="O CASAL" papel="ELE x ELA · escala relativa com o Glóbi" frase="ELE ≈ 10% maior e mais largo (tema “tamanho”)" cor={C.globi} folha="ep. 02 · folha de elenco" />
      <Secao x={44} y={170} texto="lado a lado (escala 1,42)" />
      <path d={`M40 ${chao} L1180 ${chao}`} stroke={C.linha} strokeWidth={3} />
      {lin.map(([h, t], i) => (
        <g key={i}>
          <path d={`M40 ${chao - h * S} L1180 ${chao - h * S}`} stroke={C.linhaLonge} strokeWidth={2} strokeDasharray="10 10" opacity={0.55} />
          <text x={1180} y={chao - h * S - 6} textAnchor="end" fontFamily={FONTE.legenda} fontWeight={800} fontSize={17} fill={C.linhaLonge}>{t}</text>
        </g>
      ))}
      <Em x={300} y={chao} s={S}><Ele expr="maroto" vira={0.25} olhar={[0.6, 0]} pisca={piscar(a, 3)} a={a} maoD={[120, -250]} dedoD /></Em>
      <Em x={700} y={chao} s={S}><Ela expr="fulminante" vira={-0.3} olhar={[-0.8, 0]} pisca={piscar(a, 5)} a={a} bracosCruzados /></Em>
      <Em x={1030} y={chao} s={S}><Globi expr="surpresa" vira={-0.3} olhar={[-0.8, -0.2]} pisca={piscar(a, 7)} maoE={[-118, -160]} maoD={[96, -100]} /></Em>
      {/* largura */}
      {[[300, 86, "±86"], [700, 62, "±62"]].map(([x, w, t]) => (
        <g key={t as string}>
          <path d={`M${(x as number) - (w as number) * S} ${chao + 30} L${(x as number) + (w as number) * S} ${chao + 30}`} stroke={C.globi} strokeWidth={4} />
          <path d={`M${(x as number) - (w as number) * S} ${chao + 20} l0 20 M${(x as number) + (w as number) * S} ${chao + 20} l0 20`} stroke={C.globi} strokeWidth={4} />
          <text x={x as number} y={chao + 64} textAnchor="middle" fontFamily={FONTE.legenda} fontWeight={800} fontSize={20} fill={C.globi}>tronco {t as string}</text>
        </g>
      ))}
      <Secao x={1240} y={170} texto="duplas de atuação" />
      {/* cena 1: a mesa */}
      <g>
        <rect x={1240} y={200} width={640} height={400} rx={22} fill="#fff" stroke={C.linha} strokeWidth={3} opacity={0.92} />
        <Em x={1440} y={560} s={0.62}><Ele pose="sentado" garfo={0.6} mastiga={1} a={a} expr="feliz" pisca={1} maoD={[100, -170]} garfoAng={-8} maoE={[-112, -172]} fechaE={0.8} /></Em>
        <Em x={1730} y={560} s={0.62}><Ela expr="esforco" aperta={1} suor={1} a={a} rabo={-6} /></Em>
        <Em x={1530} y={560} s={0.62}><MesaTeste larg={420} /></Em>
        <Em x={1395} y={462} s={0.55}><PratoCheio resta={0.5} /></Em><Em x={1485} y={462} s={0.55}><PratoCheio /></Em>
        <Rotulo x={1560} y={590} texto="gancho: 2 pratos x o botão" tam={26} />
      </g>
      {/* cena 7: o envio */}
      <g>
        <rect x={1240} y={630} width={640} height={420} rx={22} fill="#fff" stroke={C.linha} strokeWidth={3} opacity={0.92} />
        <Em x={1430} y={1000} s={0.62}><Ele expr="semgraca" suor={1} vergonha={1} a={a} olhar={[0.5, 0.6]} maoD={[70, -136]} maoE={[-86, -108]} fechaD={0.8} objD={<g transform="translate(-14 -34) rotate(-14)"><Celular tela={<TelaVideo />} /></g>} /></Em>
        <Em x={1730} y={1000} s={0.62}><Ela expr="maroto" bracosCruzados a={a} vira={-0.3} olhar={[-0.8, 0]} rabo={8} botao={1} /></Em>
        <Rotulo x={1560} y={1036} texto="final: ele sem graça, ela satisfeita" tam={26} />
      </g>
      <Notas x={40} y={976} w={1150} titulo="contraste de silhueta" linhas={["ELE: cabeça quadradona + topete, barriga, bermuda e chinelo · ELA: oval + rabo alto, cintura, jeans e tênis"]} />
    </FundoFolha>
  );
};

/* ================================================================== TESTES DE MOVIMENTO */

const PalcoMov: React.FC<{ titulo: string; cor: string; fase: string; tempo: number; children: React.ReactNode; tr?: Pt }> = ({ titulo, cor, fase, tempo, children, tr = [0, 0] }) => (
  <AbsoluteFill style={{ background: "#fff1f3" }}>
    <svg width={1920} height={1080}>
      <DefsCorpo />
      <g transform={`translate(${tr[0]} ${tr[1]})`}>
        <ellipse cx={960} cy={936} rx={820} ry={46} fill="#f6c9d1" />
        {children}
      </g>
      <text x={60} y={90} fontFamily={FONTE.titulo} fontSize={64} fill={cor} stroke={C.linha} strokeWidth={8} paintOrder="stroke">{titulo}</text>
      <text x={60} y={150} fontFamily={FONTE.mao} fontSize={40} fill={C.linha}>{fase}</text>
      <text x={1860} y={90} textAnchor="end" fontFamily={FONTE.legenda} fontWeight={800} fontSize={26} fill={C.linhaLonge}>{tempo.toFixed(2)} s</text>
    </svg>
  </AbsoluteFill>
);

/** MOV ELE (8 s). 0–4,2 s: sentado à mesa, 2 garfadas (antecipa, NHAC, mastiga). 4,2–8 s: pula no sofá e cochila. */
export const MovEle: React.FC = () => {
  const a = useCurrentFrame() / 30;
  if (a < 4.2) {
    const garfadas = [0.9, 2.7];
    const descanso: Pt = [100, -168], naBoca: Pt = [72, -202];
    const leva = (t0: number) => {
      if (a < t0 - 0.5 || a > t0 + 0.8) return 0;
      if (a < t0) return acao(a, t0 - 0.14, 0, 1, { prep: 0.32, dur: 0.14, recuo: 0.18, sobra: 0.06, assenta: 0.15 });
      return 1 - ir(a, t0 + 0.2, t0 + 0.8, 0, 1);
    };
    const k = Math.max(...garfadas.map(leva));
    const maoD: Pt = [lerp(descanso[0], naBoca[0], k), lerp(descanso[1], naBoca[1], k)];
    const comeu = garfadas.filter((g) => a >= g + 0.05).length;
    const comida = a < garfadas[0] + 0.05 ? 1 : a < garfadas[1] - 0.6 ? c01((a - garfadas[0] - 0.9) / 0.3) : a < garfadas[1] + 0.05 ? 1 : c01((a - garfadas[1] - 0.9) / 0.3);
    const masti = Math.max(...garfadas.map((g) => (a > g && a < g + 1.6 ? Math.min(1, (a - g) / 0.12, (g + 1.6 - a) / 0.25) : 0)));
    const abre = Math.max(...garfadas.map((g) => (a > g - 0.3 && a < g ? 0.95 : 0)));
    const sq = amassa(a, garfadas, 0.06, 0.3);
    const fase = a < garfadas[0] - 0.45 ? "olha o prato, feliz" : a < garfadas[0] ? "antecipa: recua o garfo e abre a boca" : a < garfadas[0] + 1.6 ? "NHAC! mastiga (bochecha alterna)" : a < garfadas[1] ? "2ª garfada" : "mastiga · raspa o prato";
    return (
      <PalcoMov titulo="ELE · teste de movimento" cor={COR_ELE.camisa} fase={fase} tempo={a}>
        <Em x={860} y={936} s={1.7}>
          <g transform={`scale(${sq[0]} ${sq[1] * respira(a, 1, 0.012)})`}>
            <Ele pose="sentado" garfo={comida} garfoAng={lerp(-10, -60, k)} mastiga={masti} a={a} expr={abre > 0 ? "surpresa" : "feliz"} boca={abre}
              pisca={masti > 0.3 ? 1 : piscar(a, 4)} olhar={k > 0.2 ? [0.4, 0.5] : [0.3, 0.8]} maoD={maoD} maoE={[-112, -172]} fechaE={0.8} incl={-3 * k} />
          </g>
          <MesaTeste larg={420} />
          <Em x={-100} y={-158}><PratoCheio resta={1 - comeu * 0.4} s={0.9} /></Em>
          <Em x={96} y={-158}><PratoCheio s={0.9} /></Em>
        </Em>
      </PalcoMov>
    );
  }
  // 4,2–8: deitar e cochilar
  const t = a - 4.2;
  const T_PULO = 0.85, T_POUSO = 1.35;
  const SX = 1120, SY = 936;
  let el: React.ReactNode, fase = "";
  let tr: Pt = [0, 0];
  if (t < T_PULO) {
    const ag = ir(t, 0.25, T_PULO, 0, 1);
    el = <Em x={560} y={SY} s={1.25}><Ele expr={t < 0.25 ? "feliz" : "maroto"} pisca={piscar(a, 6)} a={a} s={[1 + 0.1 * ag, 1 - 0.14 * ag]} maoE={[-96, -120 + 20 * ag]} maoD={[96, -120 + 20 * ag]} olhar={[0.9, 0.2]} vira={0.3} /></Em>;
    fase = t < 0.25 ? "olha o sofá" : "antecipação: agacha";
  } else if (t < T_POUSO) {
    const [x, y, ang] = arco(t, T_PULO, T_POUSO, [560, SY], [SX, SY - 96 * 1.25], 170);
    const rot = ir(t, T_PULO, T_POUSO, 0, -90);
    el = <Em x={x} y={y} s={1.25} rot={rot}><Ele expr="ri" a={a} s={[0.92, 1.12]} maoE={[-120, -280]} maoD={[120, -280]} passo={0.6} sombra={false} /></Em>;
    fase = "PULO: gira no ar";
    void ang;
  } else {
    const sq = amassa(t, [T_POUSO], 0.22, 0.45);
    const dorme = t > 2.3;
    tr = tremor(t, [T_POUSO], 8, 0.3);
    el = <Em x={SX} y={SY - 96 * 1.25} s={1.25}><g transform={`scale(${sq[0]} ${sq[1]})`}><Ele pose="deitado" expr={dorme ? "sono" : "feliz"} zzz={t > 2.6} a={a} pisca={dorme ? 1 : piscar(a, 2)} objD={<Controle />}
      maoD={[24 + Math.sin(a * 2) * 2, -150 - (dorme ? 6 * Math.sin(a * 1.6) : 0)]} /></g></Em>;
    fase = t < T_POUSO + 0.45 ? "POF! amassa no estofado" : dorme ? "cochila: Zzz + bolha no nariz" : "se ajeita, satisfeito";
  }
  // almofada pula com o impacto (arco pra cima e volta) e balança
  const voo = t > T_POUSO && t < T_POUSO + 0.6 ? Math.sin(((t - T_POUSO) / 0.6) * Math.PI) * 110 : 0;
  const almofada = t > T_POUSO ? balanco(t, [T_POUSO], 26, 2.2, 3) : 0;
  return (
    <PalcoMov titulo="ELE · deitar e cochilar" cor={COR_ELE.camisa} fase={fase} tempo={a} tr={tr}>
      <Em x={SX} y={SY} s={1.25}><SofaTeste larg={600} /></Em>
      <g transform={`translate(${SX + 300} ${SY - 210 - voo}) rotate(${almofada})`}>
        <Massa d="M-40 -30 C-20 -40 20 -40 40 -30 C46 -10 46 10 40 30 C20 38 -20 38 -40 30 C-46 10 -46 -10 -40 -30 Z" cor="#f2b544" sombra="#c98a1e" luz={6} brilho={[-18, -18, 10, 5, -20]} corBrilho="#fff1c4" />
      </g>
      {el}
    </PalcoMov>
  );
};

/** MOV ELA (8 s). 0–3,4 s: puxa o cós (força, olho treme) → o botão ESTOURA (2,5 s) → rabo balança.
 *  3,4–8 s: faixa na testa, agacha (antecipação), levanta o halter (4,5 s), amassa no topo, segura e desce. */
export const MovEla: React.FC = () => {
  const a = useCurrentFrame() / 30;
  const POP = 2.5;
  if (a < 3.4) {
    const ap = a < POP ? ir(a, 0.2, 0.7, 0, 1) : 1 - ir(a, POP + 0.25, POP + 0.7, 0, 1);
    const puxa = a < POP ? 0.5 + 0.5 * Math.sin(a * 9) : 0;
    const sq = a < POP ? ([1 + 0.03 * puxa, 1 - 0.03 * puxa] as Pt) : amassa(a, [POP], 0.12, 0.35);
    const rabo = balanco(a, [POP], 22, 2.4, 3.2) + (a < POP ? -6 * puxa : 0);
    const raboP = balanco(a, [POP + 0.09], 26, 2.4, 3.2);
    const tr = tremor(a, [POP], 14, 0.35);
    // o botão voando (o real é do lote D): arco até fora do quadro
    const S = 1.9, X = 900, Y = 936;
    const [bxx, byy] = arco(a, POP, POP + 0.6, [X + BOTAO_ELA[0] * S, Y + BOTAO_ELA[1] * S], [X + 560, Y - 640], 160);
    return (
      <PalcoMov titulo="ELA · puxa o cós… o BOTÃO!" cor={COR_ELA.blusaS} fase={a < 0.7 ? "segura o cós" : a < POP ? "puxa (esforço, suor, olho treme)" : a < POP + 0.5 ? "POC! botão estoura (rabo balança)" : "olha incrédula"} tempo={a} tr={tr}>
        <Em x={X} y={Y} s={S}>
          <Ela expr={a < 0.7 ? "neutro" : a < POP ? "esforco" : "surpresa"} aperta={ap} botao={a >= POP ? 1 : 0} suor={a < POP ? ir(a, 0.8, 2, 0, 1) : 1} olhoTreme={a > 1.5 && a < POP ? 1 : 0}
            a={a} rabo={rabo} raboPonta={raboP} s={sq} pisca={a < 0.7 ? piscar(a, 3) : 0} olhar={a >= POP ? [0.2, 0.9] : [0, 0]} incl={a < POP ? -2 * puxa : 0} />
        </Em>
        {a >= POP && a < POP + 0.6 && (
          <g transform={`translate(${bxx} ${byy}) rotate(${(a - POP) * 1400}) scale(${1 + (a - POP) * 3})`}>
            <circle r={9 * S} fill={COR_ELA.ouro} stroke={C.linha} strokeWidth={5} />
            <circle r={5 * S} fill="none" stroke={COR_ELA.ouroS} strokeWidth={3} />
          </g>
        )}
        <Estrela a={a} t={POP} x={X} y={Y + BOTAO_ELA[1] * S} r={90} />
      </PalcoMov>
    );
  }
  const t = a - 3.4;
  const T_SOBE = 1.1, T_TOPO = 1.4, T_DESCE = 3.3;
  const ag = t < T_SOBE ? ir(t, 0.4, T_SOBE, 0, 1) : t < T_TOPO ? 1 - ir(t, T_SOBE, T_TOPO, 0, 1, (x) => x * x) : 0;
  const hl = t < T_SOBE ? lerp(0, -0.04, ag) : t < T_TOPO ? ir(t, T_SOBE, T_TOPO, 0, 1, (x) => 1 - Math.pow(1 - x, 2)) : t < T_DESCE ? 1 : 1 - ir(t, T_DESCE, T_DESCE + 0.8, 0, 1);
  const sq = t < T_SOBE ? ([1 + 0.05 * ag, 1 - 0.06 * ag] as Pt) : t < T_TOPO ? ([0.94, 1.08] as Pt) : amassa(t, [T_TOPO], 0.12, 0.45);
  const rabo = balanco(t, [T_TOPO], -24, 2.2, 3) + balanco(t, [T_DESCE + 0.8], 14, 2.2, 3);
  const raboP = balanco(t, [T_TOPO + 0.1], -30, 2.2, 3) + balanco(t, [T_DESCE + 0.9], 16, 2.2, 3);
  const fase = t < 0.4 ? "faixa na testa, prepara" : t < T_SOBE ? "antecipação: agacha" : t < T_TOPO ? "SOBE!" : t < T_DESCE ? "amassa no topo e segura (rabo com overlap)" : "desce com controle";
  return (
    <PalcoMov titulo="ELA · treino de força" cor={COR_ELA.blusaS} fase={fase} tempo={a}>
      <Em x={960} y={936} s={1.75}>
        <Ela expr={t < 0.4 ? "determinado" : t < T_TOPO ? "esforco" : t < T_DESCE ? "ri" : "determinado"} halter={Math.max(0, hl)} agacha={ag} faixa suor={0.6} a={a}
          rabo={rabo} raboPonta={raboP} s={sq} pisca={piscar(a, 8)} />
      </Em>
      {t > T_TOPO && t < T_TOPO + 0.4 && <Estrela a={t} t={T_TOPO} x={960} y={936 - 400 * 1.75} r={70} />}
      {t > T_TOPO && t < T_DESCE && <text x={1240} y={300} fontFamily={FONTE.titulo} fontSize={70 * c01(mola(t, T_TOPO))} fill={C.amarelo} stroke={C.linha} strokeWidth={8} paintOrder="stroke" transform="rotate(10 1240 300)">UFA!</text>}
    </PalcoMov>
  );
};

