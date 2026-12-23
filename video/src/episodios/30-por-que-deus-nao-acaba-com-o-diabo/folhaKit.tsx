// Folha de conferência do kit do ep. 30 (não vai para o vídeo).
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { TintaDefs } from "../../estilo/tintaPapel";
import { Defs2 } from "../../estilo/v2/base";
import { Ov, Ps, V } from "./comum";
import { Calendario30, CasaEstrada30, Cracha30, Diabo26, DONO30, EMP1, EMP2, FILHO30, GENERAL30, GERA1, GERA2, JUDAS30, MAE30, MaoDeus30, PAULO30, Placar30, PortaRetrato30, Prata30, RuaRoma30, Trigal30, TrigalFrente30 } from "./kit30";
export const FolhaKit30: React.FC = () => { const f = useCurrentFrame(); return <AbsoluteFill style={{ background: "#dfeef0" }}><svg width={0} height={0} style={{ position: "absolute" }}><TintaDefs ferver /><Defs2 /></svg>
  {f === 0 ? <V><g filter="url(#t2)">{[GERA1, GERA2, DONO30, EMP1, EMP2, JUDAS30, PAULO30, GENERAL30, MAE30, FILHO30].map((m, i) => <Ps key={i} id={`m${i}`} a={1} x={100 + i * 160} y={400} s={0.95} {...m} />)}<g transform="translate(200 780)"><Calendario30 riscados={9.5} s={0.9} /></g><g transform="translate(680 660)"><Placar30 nd="3" s={0.8} /></g><g transform="translate(1160 640)"><Cracha30 s={0.7} /></g><g transform="translate(1160 900)"><Cracha30 nome="ANA" s={0.7} /></g><g transform="translate(1440 800)"><PortaRetrato30 id="pr" /></g><g transform="translate(1780 560)"><MaoDeus30 s={0.62} /></g>{(["ri", "medo", "susto", "sonso"] as const).map((e, i) => <Diabo26 key={e} x={480 + i * 150} y={1050} s={0.5} expr={e} />)}<g transform="translate(1690 980)"><Prata30 /></g></g></V>
    : <V><g transform="scale(0.5)"><Trigal30 id="t" a={1} joio={1} /><g filter="url(#t2)"><Ps id="d" a={1} x={700} y={1180} s={2} {...DONO30} /><Ov id="o" a={1} x={1200} y={1180} s={2} /><TrigalFrente30 a={1} joio={1} /></g></g><g transform="translate(960 0) scale(0.5)"><CasaEstrada30 id="u" a={1} /><g filter="url(#t2)"><Ps id="mm" a={1} x={420} y={930} s={1.7} {...MAE30} /><Ps id="ff" a={1} x={1430} y={620} s={0.3} {...FILHO30} /></g></g><g transform="translate(0 540) scale(0.5)"><rect width={1920} height={1080} fill="#fff" /><RuaRoma30 id="j" a={1} /></g></V>}
</AbsoluteFill>; };
