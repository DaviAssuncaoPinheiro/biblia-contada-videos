// Stories 01 — venda do site. Cinco stories independentes (um arquivo cada), no visual mascote (v2).
// 1 dor · 2 o site por dentro (gravação) · 3 mapa, árvore e leitura por sentimento (gravação) · 4 oferta · 5 chamada.
// Zona segura do Instagram: nada importante acima de y=260 nem abaixo de y=1660.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { COR, FONTE, TintaDefs } from "../../estilo/tintaPapel";
import { Defs2 } from "../../estilo/v2/base";
import { Ov } from "../../episodios/14-trombetas-nao-sao-o-fim/comum";
import { ir, mola } from "../../episodios/04-como-vai-ser-o-ceu/kit";
import { Interroga, PopIn, Visto, pk } from "../../episodios/07-juizo-final/fx";
import { Aviao } from "../../episodios/08-o-que-deus-nao-pode/elenco";
import { BibliaAberta, Celular, FPS, Fundo, Papel, QPop, Quadro, Seta, Svg, boca, w } from "./comum";

export { quadros } from "./comum";
const T_ = COR.tinta;
const VERDE = "#4f8a4a";
const AMARELO = "#f6d98a";

const Base: React.FC<{ cx?: number; n?: string; children: React.ReactNode }> = ({ cx, n, children }) => (
  <AbsoluteFill style={{ background: COR.papel, overflow: "hidden" }}>
    <svg width={0} height={0} style={{ position: "absolute" }}><TintaDefs /><Defs2 /></svg>
    <Fundo cx={cx} n={n} />
    {children}
    <Papel />
  </AbsoluteFill>
);
const useA = () => useCurrentFrame() / FPS;
/** sobe e desce de leve (para setas e chamadas) */
const quica = (a: number, amp = 10, f = 1.6) => Math.sin(a * Math.PI * f) * amp;

// ------------------------------------------------------------------ 1 · a dor
export const Story1: React.FC = () => {
  const a = useA(), id = "S1";
  const tTravou = w(id, "travou"), tNome = w(id, "Nome"), tLugar = w(id, "Lugar"), tCap = w(id, "Capítulo");
  const travado = a >= tTravou;
  const olho: [number, number] = a < tTravou ? [0, 26] : a < tNome ? [0, -6] : a < tLugar ? [-18, -22] : a < tCap ? [18, -22] : [-8, -24];
  const treme = travado ? Math.sin(a * 40) * ir(a, tTravou, tTravou + 0.5, 5, 0) : 0;
  return (
    <Base cx={1180}>
      <Svg>
        <Quadro x={540} y={452} rot={-2} k={pk(a, 0.05, 0.4)} larg={800} linhas={[
          { t: "JÁ TENTOU LER A BÍBLIA", tam: 78 },
          { t: "SOZINHO…", tam: 78 },
          { t: "E TRAVOU?", tam: 176, cor: COR.verm, k: pk(a, tTravou, 0.3) },
        ]} />
        <QPop a={a} t={tNome} x={330} y={760} rot={-4} pad={24} fundo={AMARELO} linhas={[{ t: "NOME ESTRANHO", tam: 60 }]} />
        <QPop a={a} t={tLugar} x={590} y={880} rot={2.5} pad={24} fundo={AMARELO} linhas={[{ t: "LUGAR QUE VOCÊ NEM SABE ONDE FICA", tam: 50 }]} />
        <QPop a={a} t={tCap} x={500} y={1000} rot={-2} pad={24} fundo={AMARELO} linhas={[{ t: "CAPÍTULO QUE NÃO FAZ SENTIDO", tam: 52 }]} />
        <g transform={`translate(${treme} 0)`}>
          <Ov a={a} x={540} y={1640} s={1.95} expr={!travado ? "firme" : a < tTravou + 0.6 ? "surpresa" : "triste"} olho={olho} vira={0}
            maoE={[-54, -92]} maoD={[54, -92]} orelha={travado ? 0.5 : 0} reacao={a >= tTravou && a < tTravou + 0.7}
            objFrente={<g transform={`translate(0 -100) rotate(${travado ? -4 : 0})`}><BibliaAberta s={1.05} /></g>} />
        </g>
        <PopIn a={a} t={tTravou + 0.1} x={250} y={1180 + quica(a, 8)} rot={-14}><Interroga s={1.25} /></PopIn>
        <PopIn a={a} t={tTravou + 0.25} x={840} y={1130 + quica(a + 0.3, 8)} rot={12}><Interroga s={1.6} /></PopIn>
        <PopIn a={a} t={tCap + 0.2} x={900} y={1420 + quica(a + 0.6, 8)} rot={18}><Interroga s={1} /></PopIn>
      </Svg>
    </Base>
  );
};

// ------------------------------------------------------------------ 2 · o site por dentro
const CEL = { x: 345, y: 566, larg: 486 }; // barra de 42 + tela de 486 x 1052 (y até 1660)
export const Story2: React.FC = () => {
  const a = useA(), id = "S2";
  const tBib = w(id, "A"), tLivro = w(id, "livro"), tPartes = w(id, "em"), tLing = w(id, "Com");
  const kCel = mola(a, 0.1, { damping: 16, stiffness: 120 });
  return (
    <Base cx={700}>
      <Svg>
        <QPop a={a} t={0.05} ate={tBib} x={540} y={370} rot={-2} linhas={[{ t: "ENTÃO EU FIZ", tam: 96 }, { t: "ISSO AQUI", tam: 130, cor: COR.verm }]} />
        <QPop a={a} t={tBib} x={540} y={370} rot={-2} larg={760} linhas={[{ t: "A BÍBLIA INTEIRA", tam: 104 }, { t: "EXPLICADA", tam: 150, cor: COR.verm }]} />
      </Svg>
      <Celular a={a} {...CEL} k={kCel} rot={ir(a, 0.1, 0.8, 5, 1.2)} clipes={[{ arq: "A", de: tBib - 0.3, vel: 1.22 }]} />
      <Svg>
        <QPop a={a} t={tLivro} ate={tPartes} x={600} y={1580} rot={-3} pad={26} fundo={AMARELO} linhas={[{ t: "LIVRO POR LIVRO", tam: 72 }]} />
        <QPop a={a} t={tPartes} ate={tLing} x={600} y={1580} rot={2} pad={26} fundo={AMARELO} linhas={[{ t: "EM PARTES CURTAS", tam: 70 }]} />
        <QPop a={a} t={tLing} x={600} y={1560} rot={-2} pad={26} fundo={AMARELO} linhas={[{ t: "A MESMA LINGUAGEM", tam: 56 }, { t: "SIMPLES DOS VÍDEOS", tam: 56 }]} />
        <Ov a={a} x={170} y={1650} s={1.3} expr="fala" boca={boca(id, a)} olho={[20, -10]} maoD={[92, -150 + quica(a, 5, 2.2)]} maoE={[-64, -64]} />
      </Svg>
    </Base>
  );
};

// ------------------------------------------------------------------ 3 · mapa, árvore, leitura por sentimento
export const Story3: React.FC = () => {
  const a = useA(), id = "S3";
  const tArv = w(id, "Árvore") - 0.12, tLeit = w(id, "E") - 0.1, tAns = w(id, "ansioso"), tTri = w(id, "triste"), tMedo = w(id, "medo");
  return (
    <Base cx={1500}>
      <Svg>
        <QPop a={a} t={0.02} ate={tArv} x={540} y={380} rot={-2} linhas={[{ t: "TEM", tam: 90 }, { t: "MAPA", tam: 190, cor: COR.verm }]} />
        <QPop a={a} t={tArv} ate={tLeit} x={540} y={380} rot={2} linhas={[{ t: "ÁRVORE", tam: 150, cor: COR.verm }, { t: "DA FAMÍLIA", tam: 110 }]} />
        <QPop a={a} t={tLeit} x={540} y={380} rot={-2} larg={800} linhas={[{ t: "LEITURA PRA QUANDO", tam: 84 }, { t: "VOCÊ TÁ…", tam: 120, cor: COR.verm }]} />
      </Svg>
      <Celular a={a} {...CEL} rot={1.2} clipes={[
        { arq: "B1", de: 0, ini: 0.45, vel: 2.1 },
        { arq: "B2", de: tArv, ini: 0.3, vel: 2.4 },
        { arq: "B3", de: tLeit, ini: 0.15, vel: 1.12 },
      ]} />
      <Svg>
        <QPop a={a} t={tAns} x={215} y={1100} rot={-5} pad={24} fundo={AMARELO} linhas={[{ t: "ANSIOSO", tam: 74 }]} />
        <QPop a={a} t={tTri} x={905} y={1250} rot={4} pad={24} fundo="#cfe0ee" linhas={[{ t: "TRISTE", tam: 74 }]} />
        <QPop a={a} t={tMedo} x={880} y={1440} rot={-3} pad={24} fundo="#e7d3ee" linhas={[{ t: "COM MEDO", tam: 74 }]} />
        <Ov a={a} x={170} y={1650} s={1.3} expr={a >= tLeit ? "doce" : "fala"} boca={boca(id, a)} olho={[20, -10]} maoD={[92, -150 + quica(a, 5, 2.2)]} maoE={[-64, -64]} />
      </Svg>
    </Base>
  );
};

// ------------------------------------------------------------------ 4 · a oferta
const Linha: React.FC<{ a: number; t: number; x: number; y: number; txt: string; tam?: number }> = ({ a, t, x, y, txt, tam = 62 }) => {
  const k = pk(a, t, 0.3);
  if (k <= 0.001) return null;
  return (
    <g transform={`translate(${x} ${y}) scale(${k})`}>
      <g transform="translate(0 -18)"><Visto s={0.62} cor={VERDE} /></g>
      <text x={62} y={0} fontFamily={FONTE.titulo} fontSize={tam} fill={T_} letterSpacing={1.5}>{txt}</text>
    </g>
  );
};
export const Story4: React.FC = () => {
  const a = useA(), id = "S4";
  const tGratis = w(id, "grátis"), tSem = w(id, "sem"), tOs = w(id, "Os"), tVinte = w(id, "vinte"), tUma = w(id, "uma"), tPix = w(id, "no");
  const tMens = w(id, "Sem", 2), tNao = w(id, "não");
  const tLink = tSem + 0.9;
  const kFolha = pk(a, 0.02, 0.4);
  const kPreco = pk(a, tVinte, 0.3);
  return (
    <Base cx={1180}>
      <Svg>
        <g transform={`translate(540 770) scale(${kFolha}) translate(-540 -770)`}>
          <g filter="url(#tintaFixa)">
            <path d="M92 296 L984 280 L996 1262 L80 1276 Z" fill={T_} opacity={0.22} transform="translate(10 14)" />
            <path d="M92 296 L984 280 L996 1262 L80 1276 Z" fill={COR.papelClaro} stroke={T_} strokeWidth={8} strokeLinejoin="round" />
          </g>
          <text x={134} y={448} fontFamily={FONTE.titulo} fontSize={138} fill={T_} letterSpacing={2}>GÊNESIS</text>
          <PopIn a={a} t={tGratis} x={798} y={400} rot={-9} s={0.9} dur={0.25}>
            <g filter="url(#tintaFixa)">
              <rect x={-170} y={-70} width={340} height={140} rx={16} fill="#eaf3df" stroke={VERDE} strokeWidth={10} />
              <text x={0} y={36} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={104} fill={VERDE} letterSpacing={3}>GRÁTIS</text>
            </g>
          </PopIn>
          <PopIn a={a} t={tSem} x={136} y={530}>
            <text x={0} y={0} fontFamily={FONTE.mao} fontSize={72} fill={T_}>sem cadastro, é só abrir</text>
          </PopIn>
          {a >= tOs - 0.1 && <path d="M130 584 L950 574" stroke={T_} strokeWidth={5} strokeDasharray="4 18" strokeLinecap="round" opacity={0.6} />}
          <PopIn a={a} t={tOs} x={540} y={672}>
            <text x={0} y={0} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={84} fill={T_} letterSpacing={2}>OS OUTROS 65 LIVROS</text>
          </PopIn>
          {kPreco > 0.001 && (
            <g transform={`translate(540 846) rotate(-3) scale(${kPreco})`} filter="url(#tintaFixa)">
              <text x={-250} y={20} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={130} fill={COR.verm}>R$</text>
              <text x={70} y={86} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={300} fill={COR.verm} stroke={T_} strokeWidth={5} paintOrder="stroke" letterSpacing={4}>27</text>
            </g>
          )}
          <QPop a={a} t={tUma} x={352} y={1034} rot={-3} pad={22} fundo={AMARELO} linhas={[{ t: "UMA VEZ SÓ", tam: 66 }]} />
          <QPop a={a} t={tPix} x={770} y={1034} rot={3} pad={22} fundo="#cfe9e2" linhas={[{ t: "NO PIX", tam: 66 }]} />
          <Linha a={a} t={tMens} x={170} y={1158} txt="SEM MENSALIDADE" />
          <Linha a={a} t={tNao} x={170} y={1236} txt="NÃO PRECISA BAIXAR NADA" />
        </g>
        <QPop a={a} t={tLink} x={400} y={1352} rot={-2} pad={22} fundo={COR.verm} linhas={[{ t: "LEIA GÊNESIS GRÁTIS", tam: 56, cor: "#fff7ea" }]} />
        <g transform={`translate(0 ${quica(a, 9)})`}><Seta x0={400} y0={1408} x1={400} y1={1480} curva={0} k={ir(a, tLink + 0.2, tLink + 0.5, 0, 1)} /></g>
        <Ov a={a} x={900} y={1660} s={1.25} esp expr="fala" boca={boca(id, a)} olho={[16, 4]} maoD={[96, -128 + quica(a, 5, 2.2)]} maoE={[-64, -64]} />
      </Svg>
    </Base>
  );
};

// ------------------------------------------------------------------ 5 · a chamada
export const Story5: React.FC = () => {
  const a = useA(), id = "S5";
  const tOu = w(id, "Ou"), tResp = w(id, "responde"), tEu = w(id, "eu"), tQue = w(id, "Que"), tMando = w(id, "mando");
  const kBalao = pk(a, tEu, 0.3);
  const voo = ir(a, tMando, tMando + 1.1, 0, 1);
  return (
    <Base cx={700}>
      <Svg>
        <Quadro x={540} y={400} rot={-2} k={pk(a, 0.05, 0.4)} larg={780} linhas={[{ t: "TOCA NO LINK", tam: 150, cor: COR.verm }, { t: "E COMEÇA POR GÊNESIS", tam: 78 }]} />
        {a < tOu + 0.4 && <g transform={`translate(0 ${quica(a, 10)})`} opacity={ir(a, tOu, tOu + 0.4, 1, 0.9)}><Seta x0={540} y0={560} x1={540} y1={650} curva={0} k={ir(a, 0.5, 0.8, 0, 1)} /></g>}
        {a >= tOu + 0.4 && <g transform={`translate(0 ${quica(a, 10)})`}><Seta x0={540} y0={560} x1={540} y1={650} curva={0} /></g>}

        <QPop a={a} t={tResp} x={600} y={872} rot={-2} pad={22} fundo={AMARELO} linhas={[{ t: "OU RESPONDE ESSE STORY COM:", tam: 50 }]} />
        {kBalao > 0.001 && (
          <g transform={`translate(690 1078) rotate(-3) scale(${kBalao})`} filter="url(#tintaFixa)">
            <path d="M-322 -104 Q-324 -128 -298 -130 L300 -138 Q326 -138 328 -112 L332 94 Q332 120 306 122 L-140 130 L-262 222 L-222 132 L-300 134 Q-324 134 -326 110 Z" fill={T_} opacity={0.22} transform="translate(10 14)" />
            <path d="M-322 -104 Q-324 -128 -298 -130 L300 -138 Q326 -138 328 -112 L332 94 Q332 120 306 122 L-140 130 L-262 222 L-222 132 L-300 134 Q-324 134 -326 110 Z" fill="#fffaf0" stroke={T_} strokeWidth={8} strokeLinejoin="round" />
            <text x={4} y={52} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={152} fill={COR.verm} letterSpacing={4}>EU QUERO</text>
          </g>
        )}
        <QPop a={a} t={tQue} x={690} y={1390} rot={2} pad={22} fundo="#cfe0ee" linhas={[{ t: "EU TE MANDO NO DIRECT", tam: 52 }]} />
        {voo > 0 && voo < 1 && (
          <g transform={`translate(${360 + voo * 840} ${1292 - voo * 70 - Math.sin(voo * Math.PI) * 36}) rotate(${-6 - voo * 8})`} filter="url(#tintaFixa)"><Aviao s={0.7} /></g>
        )}
        <QPop a={a} t={tResp + 0.5} x={700} y={1530} rot={-2} pad={20} fundo={COR.verm} linhas={[{ t: "RESPONDE AQUI", tam: 48, cor: "#fff7ea" }]} />
        <g transform={`translate(0 ${quica(a, 9)})`}><Seta x0={700} y0={1580} x1={700} y1={1660} curva={0} k={ir(a, tResp + 0.7, tResp + 1.0, 0, 1)} /></g>
        <Ov a={a} x={210} y={1620} s={1.6} expr={a >= tEu && a < tEu + 1 ? "ri" : "fala"} boca={boca(id, a)} olho={a < tOu ? [6, -24] : [20, -8]}
          maoD={a < tOu ? [84, -200 + quica(a, 5, 2.2)] : [96, -150]} maoE={[-64, -64]} pulo={a >= tEu ? Math.abs(Math.sin((a - tEu) * 9)) * ir(a, tEu, tEu + 0.7, 26, 0) : 0} />
      </Svg>
    </Base>
  );
};
