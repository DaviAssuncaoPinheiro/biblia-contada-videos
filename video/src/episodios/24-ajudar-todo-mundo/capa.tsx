// Capas do ep. 24 (quadrinho): 16:9 e vertical. Na vertical, tudo cabe entre y 290 e 1630 (recorte 4:5 do grid), com margem dos lados.
import React from "react";
import { AbsoluteFill } from "remotion";
import { FONTES_CSS } from "../../estilo/tintaPapel";
import { Defs2 } from "../../estilo/v2/base";
import { Carteira, Cor, CR, DefsHq, IRMAO, K, L, MAE, O, P, Papel, Pt, Quadro, R } from "./kit";

const Suor: React.FC<{ x: number; y: number; r: number; s?: number }> = ({ x, y, r, s = 1.6 }) => <path d="M0 -26 Q20 6 0 18 Q-20 6 0 -26 Z" transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} fill="#bfe2ee" stroke={L} strokeWidth={5} strokeLinejoin="round" />;
const Faixa: React.FC<{ p: Pt[]; children: React.ReactNode }> = ({ p, children }) => { const d = "M" + p.map((q) => q.join(" ")).join(" L") + " Z"; return <g><path d={d} fill={K} transform="translate(10 12)" /><path d={d} fill={CR} stroke={K} strokeWidth={10} strokeLinejoin="round" />{children}</g>; };
const Vertical: React.FC = () => (
  <g><Papel />
    <g transform="rotate(-2 540 480)"><Faixa p={[[110, 318], [976, 304], [966, 634], [118, 642]]}><g fontFamily="Lon" textAnchor="middle" fill={K}><text x={540} y={452} fontSize={124}>VOCÊ TEM QUE</text><text x={540} y={600} fontSize={132}>AJUDAR</text></g></Faixa>
      <g transform="translate(540 706) rotate(1)"><path d="M-380 -72 L388 -78 L378 76 L-372 82 Z" fill={K} transform="translate(9 11)" /><path d="M-380 -72 L388 -78 L378 76 L-372 82 Z" fill={R} stroke={K} strokeWidth={10} strokeLinejoin="round" /><text y={46} fontFamily="Lon" fontSize={132} fill={CR} textAnchor="middle">TODO MUNDO?</text></g></g>
    <Quadro id="v1" p={[[100, 826], [530, 818], [500, 1200], [100, 1200]]}><g transform="translate(-60 300)"><Cor t="azul" raio={[360, 720]} /></g><P x={300} y={1535} s={1.75} id="v1p" {...IRMAO} expr="triste" maoD={[96, -190]} maoE={[-46, -170]} vira={0.4} incl={-5} /></Quadro>
    <Quadro id="v2" p={[[566, 818], [980, 826], [980, 1200], [536, 1200]]}><g transform="translate(0 300)"><Cor t="verm" raio={[770, 720]} /></g><P x={780} y={1540} s={1.72} esp id="v2p" {...MAE} expr="fala" maoD={[88, -226]} maoE={[-60, -140]} dedoD vira={0.4} incl={3} /></Quadro>
    <Quadro id="v3" p={[[100, 1236], [980, 1236], [980, 1616], [100, 1616]]}><g transform="translate(0 540)"><Cor t="amar" raio={[540, 860]} /></g></Quadro>
    <clipPath id="vov"><path d="M0 0 H1080 V1612 H0 Z" /></clipPath><g clipPath="url(#vov)"><O x={540} y={1722} s={1.78} id="v3o" expr="medo" maoD={[56, -92]} maoE={[-56, -92]} vira={0} objPeito={<Carteira k={1} />} /></g><path d="M100 1616 H980" stroke={K} strokeWidth={10} />
    <Suor x={360} y={1360} r={-20} /><Suor x={722} y={1352} r={18} />
  </g>
);
const Horizontal: React.FC = () => (
  <g><Papel />
    <Quadro id="h1c" p={[[150, 440], [640, 416], [580, 940], [150, 940]]}><Cor t="azul" raio={[380, 720]} /><P x={372} y={1240} s={2.0} id="h1p" {...IRMAO} expr="triste" maoD={[100, -186]} maoE={[-46, -176]} vira={0.5} incl={-5} /></Quadro>
    <Quadro id="h2c" p={[[684, 414], [1276, 394], [1220, 940], [626, 940]]}><Cor t="amar" raio={[950, 640]} /></Quadro>
    <Quadro id="h3c" p={[[1320, 392], [1770, 376], [1770, 940], [1264, 940]]}><Cor t="verm" raio={[1560, 720]} /><P x={1560} y={1245} s={2.0} esp id="h3p" {...MAE} expr="fala" maoD={[88, -226]} maoE={[-60, -140]} dedoD vira={0.5} incl={3} /></Quadro>
    <clipPath id="hov"><path d="M0 0 H1920 V936 H0 Z" /></clipPath><g clipPath="url(#hov)"><O x={945} y={1082} s={2.28} id="h2o" expr="medo" maoD={[56, -92]} maoE={[-56, -92]} vira={0} reacao objPeito={<Carteira k={1} />} /></g><path d="M626 940 H1220" stroke={K} strokeWidth={10} />
    <Suor x={716} y={620} r={-18} s={1.7} /><Suor x={1184} y={610} r={18} s={1.7} />
    <g transform="rotate(-2.2 960 250)"><Faixa p={[[170, 130], [1756, 116], [1766, 336], [160, 346]]}><text x={960} y={286} textAnchor="middle" fontFamily="Lon" fontSize={150} fill={K} textLength={1480} lengthAdjust="spacingAndGlyphs">VOCÊ TEM QUE AJUDAR <tspan fill={R}>TODO MUNDO?</tspan></text></Faixa></g>
  </g>
);
export const Capa24: React.FC<{ vertical: boolean }> = ({ vertical }) => { const w = vertical ? 1080 : 1920, h = vertical ? 1920 : 1080; return <AbsoluteFill style={{ background: "#fbf3df" }}><svg viewBox={`0 0 ${w} ${h}`} width={w} height={h}><defs><style>{FONTES_CSS}</style></defs><Defs2 /><DefsHq />{vertical ? <Vertical /> : <Horizontal />}</svg></AbsoluteFill>; };
