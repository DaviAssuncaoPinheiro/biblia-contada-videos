// Folha de peças (só conferência)
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import * as P from "./pecas43";
import { FIG, Tipo } from "./ovelha43";
import * as G from "./cenarios";
export const Folha43: React.FC = () => { const f = useCurrentFrame(), a = 1 + f; return <AbsoluteFill style={{ background: "#bfe6f5" }}><svg viewBox="0 0 1920 1080" width={1920} height={1080}>
  {f === 0 && (Object.keys(FIG) as Tipo[]).map((t, i) => <P.O key={t} id={`f${i}`} tipo={t} a={a} x={130 + (i % 9) * 205} y={480 + Math.floor(i / 9) * 500} s={1.15} expr={(["feliz", "ri", "fala", "triste", "brava", "medo", "firme", "surpresa"] as const)[i % 8]} />)}
  {f === 1 && <><P.Mao x={620} y={620} s={1}><P.Saco c="reclama" x={-260} y={10} s={0.9} r={-4} /><P.Saco c="desculpa" x={-30} y={10} s={0.9} /><P.Saco c="domingo" x={-150} y={-190} s={0.9} r={3} /></P.Mao><P.MaoPare x={1650} y={520} s={0.9} /></>}
  {f === 2 && <><P.Lixo a={a} x={200} y={420} txt="DEUS" /><P.Pao x={420} y={200} /><P.Pao x={420} y={330} mord /><P.Peixe x={640} y={150} /><P.Coxa x={640} y={330} /><P.Cesto x={880} y={330} /><P.Folhinha x={1130} y={220} topo="NOV" t="30" /><P.Jarro x={1360} y={330} /><P.Balde x={1560} y={330} t="CONTAS" /><P.Coracao x={1780} y={220} /><P.Massa x={260} y={960} k={0.2} a={a} s={0.8} /><P.Poco x={700} y={960} parte="tras" /><P.Poco x={700} y={960} parte="frente" /><P.Biblia x={1200} y={760} s={0.6} titulo="NÚMEROS 11" marca={1} /><P.Alianca x={1560} y={560} /><P.Medalha x={1720} y={600} t="BOM" /><P.Aureola x={1560} y={760} /><P.Aviao x={1740} y={840} /><P.Bateria x={1560} y={960} k={0.7} a={a} /></>}
  {f === 3 && <><P.Jesus id="j1" a={a} x={300} s={1.7} expr="sorri" /><P.JesusSenta id="j2" a={a} x={800} s={1.7} expr="triste" suor={0.4} /><P.O id="z" x={1200} a={a} s={1.8} sentada expr="ri" /><P.O id="z2" x={1600} a={a} s={1.8} cheia={1} expr="medo" barba={0} /><P.O id="z3" x={1800} a={a} s={1} barba={1} lagrima={0.4} expr="triste" /></>}
  {f === 4 && <G.Mar a={a} ab={1} />}{f === 5 && <G.Deserto a={a} />}{f === 6 && <G.Egito a={a} />}{f === 7 && <G.Igreja a={a} />}{f === 8 && <G.Mercado a={a} />}{f === 9 && <G.Samaria a={a} />}
</svg></AbsoluteFill>; };
