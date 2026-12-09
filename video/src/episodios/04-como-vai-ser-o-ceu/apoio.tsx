// Texto de apoio na tela (faixa de papel embaixo, centro): a frase-chave da narração, com *destaque* em vermelho.
// Cada frase entra na palavra-âncora e fica até a próxima (no máx. 4,5 s) ou até `ate`.
// Onde o plano já tem etiqueta embaixo, a frase acaba antes (ate) para não encavalar.
import React from "react";
import { COR, FONTE } from "../../estilo/tintaPapel";
import { ir, mola } from "./kit";
import { T, fimBloco, palavra as w } from "./tempos";

type Ap = { t: number; txt: string; ate?: number };
const VIRADAS = [T.I1a, T.I2a, T.I3a, T.I4a, T.I5a, T.F1 - 0.2].map((x) => x - 0.15);

const L: Ap[] = [
  // abertura
  { t: 0.3, txt: "VOCÊ NÃO *VAI* PRO CÉU…" },
  { t: w("H1", "É", 2), txt: "…O CÉU *VEM ATÉ AQUI*" },
  { t: w("H2", "Você"), txt: "O CÉU QUE TE *CONTARAM*:" },
  { t: w("H2", "branco,"), txt: "*ROUPA BRANCA*" },
  { t: w("H2", "nuvem,"), txt: "ROUPA BRANCA + *NUVEM*" },
  { t: w("H2", "harpa…"), txt: "+ *HARPA*… PRA SEMPRE" },
  { t: w("H2", "Esquece."), txt: "*ESQUECE.*", ate: w("H2", "jeito") - 0.1 },
  { t: w("H3", "São"), txt: "*5 COISAS* QUE A BÍBLIA DIZ" },
  { t: w("H3", "quinta,"), txt: "A 5ª: MOISÉS PEDIU… E OUVIU *NÃO*" },
  { t: w("H4", "Porque"), txt: "ELA *NÃO É O SOL*" },
  // 1
  { t: w("I1b", "João"), txt: "*NOVO CÉU* E *NOVA TERRA*" },
  { t: w("I1b", "Paulo"), txt: "A CRIAÇÃO VAI SER *LIBERTADA*" },
  { t: w("I1b", "Não"), txt: "NÃO É *FUGIR* DESTE MUNDO", ate: w("I1b", "refeito.") - 0.1 },
  { t: w("I1c", "construir"), txt: "CONSTRUIR CASA E *MORAR NELA*" },
  { t: w("I1c", "Plantar"), txt: "PLANTAR UVA E *COMER DO FRUTO*" },
  { t: w("I1c", "lobo"), txt: "O LOBO E O CORDEIRO, *JUNTOS*" },
  { t: w("I1d", "Eternidade"), txt: "ETERNIDADE ≠ *FICAR PARADO*" },
  { t: w("I1d", "Éden."), txt: "DO JEITO QUE DEUS PLANEJOU NO *ÉDEN*" },
  // 2
  { t: w("I2b", "Nova"), txt: "A *NOVA JERUSALÉM*" },
  { t: w("I2c", "altura"), txt: "E A *ALTURA* É A MESMA" },
  { t: w("I2d", "rua"), txt: "RUA DE *OURO PURO*" },
  { t: w("I2d", "vidro."), txt: "TÃO LIMPO QUE *PARECE VIDRO*" },
  { t: w("I2e", "matam"), txt: "AQUI SE *MATA* POR OURO…" },
  { t: w("I2e", "chão."), txt: "…LÁ ELE É *CHÃO*" },
  // 3
  { t: w("I3b", "ressuscitou,"), txt: "JESUS *RESSUSCITOU*" },
  { t: w("I3b", "fantasma."), txt: "ACHARAM QUE ERA *FANTASMA*" },
  { t: w("J1", "Olhem"), txt: "“OLHEM AS MINHAS *MÃOS*”" },
  { t: w("J1", "Toquem"), txt: "“*TOQUEM* EM MIM”" },
  { t: w("I3c", "pediu"), txt: "PEDIU *PEIXE ASSADO*…" },
  { t: w("I3c", "comeu,"), txt: "…E *COMEU*" },
  { t: w("I3d", "corpo"), txt: "SEU CORPO *IGUAL AO DELE*" },
  { t: w("I3e", "marcas"), txt: "AS *MARCAS* CONTINUARAM" },
  { t: w("I3e", "reconheceram."), txt: "OS AMIGOS *RECONHECERAM*" },
  { t: w("M1", "comentários:"), txt: "*COMENTA* AQUI EMBAIXO" },
  // 4
  { t: w("I4b", "enxugar"), txt: "DEUS VAI *ENXUGAR* TODA LÁGRIMA" },
  { t: w("I4c", "hospital,"), txt: "NEM HOSPITAL · NEM ENTERRO · NEM *ADEUS*" },
  { t: w("I4d", "noite."), txt: "*SEM NOITE*", ate: w("I4d", "nunca") - 0.1 },
  { t: w("I4e", "Lembra"), txt: "LEMBRA DA *LÂMPADA*?", ate: w("I4e", "lua.") + 0.4 },
  { t: w("I4e", "glória"), txt: "A GLÓRIA DE DEUS *ILUMINA TUDO*" },
  { t: w("I4e", "Cordeiro."), txt: "A LÂMPADA = *O CORDEIRO*" },
  { t: w("I4f", "Não"), txt: "NÃO *ESSA* OVELHINHA…" },
  // 5
  { t: w("I5a", "impossível."), txt: "A QUE PARECE *IMPOSSÍVEL*" },
  { t: w("I5b", "amigo."), txt: "FALAVA COM DEUS *COMO AMIGO*" },
  { t: w("I5b", "pediu"), txt: "UM DIA ELE *PEDIU MAIS*" },
  { t: T.MO1 + 0.1, txt: "“MOSTRA-ME A TUA *GLÓRIA*”" },
  { t: w("D1", "Você"), txt: "“VOCÊ *NÃO PODE* VER O MEU ROSTO”" },
  { t: w("D1", "Ninguém"), txt: "“NINGUÉM ME VÊ E *CONTINUA VIVO*”" },
  { t: w("I5d", "costas"), txt: "SÓ AS *COSTAS* DE DEUS" },
  { t: w("I5e", "Apocalipse"), txt: "APOCALIPSE *22:4*", ate: w("I5f", "rosto") - 0.1 },
  { t: w("I5g", "negado"), txt: "NEGADO PRO *MAIOR PROFETA*…" },
  { t: w("I5g", "dado"), txt: "…*DADO PRA VOCÊ*" },
  { t: w("I5h", "mil"), txt: "*+1.000 ANOS* DEPOIS…" },
  { t: w("I5h", "monte."), txt: "MOISÉS DE NOVO, *NUM MONTE*" },
  { t: w("I5h", "Cara"), txt: "*CARA A CARA*", ate: fimBloco("I5h") + 0.2 },
  // fechamento
  { t: w("F1", "Lembra"), txt: "LEMBRA DA NUVEM E DA *HARPA*?" },
  { t: w("F1", "longe"), txt: "NÃO É DEUS TE LEVANDO *PRA LONGE*", ate: w("F1", "É", 3) - 0.1 },
  { t: w("F2", "perdeu"), txt: "ALGUÉM QUE *PERDEU* UMA PESSOA?" },
  { t: w("F2", "enxugar"), txt: "ELE VAI *ENXUGAR TODA LÁGRIMA*" },
];

const APOIO = L.map((x, i) => {
  const prox = L[i + 1]?.t ?? Infinity;
  const virada = VIRADAS.find((v) => v > x.t) ?? Infinity;
  const ate = Math.min(x.ate ?? Infinity, prox - 0.05, virada, x.t + 4.5);
  return { ...x, ate, emenda: ate >= prox - 0.05 }; // emenda: a próxima entra na hora (sem sumir antes)
});

// "*...*" → trechos destacados
const partes = (s: string) => s.split("*").map((p, i) => ({ p, d: i % 2 === 1 })).filter((x) => x.p);

export const Apoio: React.FC<{ a: number }> = ({ a }) => {
  const i = APOIO.findIndex((x) => a >= x.t - 0.05 && a < x.ate);
  if (i < 0) return null;
  const x = APOIO[i];
  const k = mola(a, x.t - 0.05, { damping: 13, stiffness: 240 });
  const sai = x.emenda ? 1 : ir(a, x.ate - 0.12, x.ate, 1, 0);
  const tam = 62;
  const n = x.txt.replace(/\*/g, "").length;
  const wd = n * tam * 0.5 + tam * 1.1;
  const h = tam * 1.32;
  const rot = i % 2 ? 1.2 : -1.4;
  return (
    <g filter="url(#tinta)" transform={`translate(960 992) rotate(${rot}) scale(${0.65 + 0.35 * k})`} opacity={Math.min(1, k * 2) * sai}>
      <path d={`M${-wd / 2 - 4} ${-h / 2 + 3} L${wd / 2 + 2} ${-h / 2 - 2} L${wd / 2 + 5} ${h / 2 + 1} L${-wd / 2 - 2} ${h / 2 + 4} Z`} fill={COR.papelClaro} stroke={COR.tinta} strokeWidth={5} strokeLinejoin="round" />
      <text x={0} y={tam * 0.36} fontFamily={FONTE.titulo} fontSize={tam} textAnchor="middle" letterSpacing={1}>
        {partes(x.txt).map((p, j) => <tspan key={j} fill={p.d ? COR.verm : COR.tinta}>{p.p}</tspan>)}
      </text>
    </g>
  );
};
