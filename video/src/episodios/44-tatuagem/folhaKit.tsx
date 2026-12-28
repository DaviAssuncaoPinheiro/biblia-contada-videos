// Folha de conferência do kit (não vai para o vídeo).
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { TintaDefs } from "../../estilo/tintaPapel";
import { Defs2 } from "../../estilo/v2/base";
import { V } from "./comum";
import * as K from "./kit44";
const { G, Ps, Ov } = K;
export const FolhaKit44: React.FC = () => { const f = useCurrentFrame(), a = 1; const C: (() => React.ReactNode)[] = [
  () => <><K.FundoRaios a={a} cx={960} cy={540} /><K.OvTatu id="o" a={a} x={420} y={1240} s={3.2} expr="ri" maoE={[-58, -92]} maoD={[58, -92]} /><G x={1100} y={250}><K.TatuNome nome="JOÃO" /></G><G x={1500} y={260}><K.Dragao44 a={a} /></G><G x={1200} y={760} s={0.9}><K.Braco44><K.TatuNome nome="JOÃO" /></K.Braco44></G></>,
  () => <G x={960} y={-300} s={0.5}><g transform="translate(0 700)"><K.Pagina44 m={{ 18: 1, 27: 0.5, 28: 1 }} /></g></G>,
  () => <><K.Barbearia44 a={a} /><g filter="url(#t2)"><G x={960} y={1040} s={2.4}><K.CadeiraB44 /></G><K.Tio id="t" a={a} x={960} y={1020} s={2.4} expr="firme" maoE={[-40, -150]} maoD={[40, -150]} frente={<><K.Capa44 /><K.Espuma44 /></>} /><Ps id="b" a={a} x={1450} y={1060} s={2.2} {...K.BARBEIRO44} expr="sorri" maoE={[-116, -250]} objE={<K.Tesoura ab={0.6} s={0.5} rot={-80} />} /></g><G x={330} y={560} s={0.9}><K.Grupo44 a={9} id="g" msgs={[{ t: 0, de: "TIO", txt: ["LEVÍTICO 19:28 👆", "*É PECADO!!!*"] }, { t: 1, meu: true, txt: ["bom dia tio"] }]} /></G></>,
  () => <><K.Estudio44 a={a} /><Ps id="ta" a={a} x={700} y={1040} s={2} {...K.TATUADOR44} expr="sorri" /><G x={1050} y={700} s={1.6}><K.Maquina44 /></G><G x={1500} y={760} s={0.9}><K.Pe44 /></G></>,
  () => <><K.Deserto37 a={a} /><G x={600} y={980} s={1.2}><K.Baal44 teia={1} /></G><Ps id="c" a={a} x={1300} y={1000} s={2} {...K.CAIM44} expr="triste" frente={<K.Sinal44 a={a} />} /><G x={1300} y={1000}><K.Domo44 a={a} r={420} /></G></>,
  () => <><K.FundoRaios a={a} cx={960} cy={540} /><G x={500} y={560} s={0.75}><K.MaoGrande44 a={a} abre={0} /></G><G x={1400} y={600} s={0.75}><K.MaoGrande44 a={a} abre={1} /></G></>,
  () => <><K.Campo27 id="x" /><G x={400} y={120}><K.Rolo44 k={1} itens={["MENTI", "GRITEI", "FUGI", "SUMI", "VOLTEI"]} /></G><K.Rafa id="r" a={a} x={1200} y={1100} s={2.6} expr="triste" maoD={[80, -150]} frente={<K.Ante44 c={[66, -196]} m={[80, -150]} />} /><Ov id="z" a={a} x={1700} y={1040} s={1} /></>,
]; return <AbsoluteFill style={{ background: "#dfeef0" }}><svg width={0} height={0} style={{ position: "absolute" }}><TintaDefs /><Defs2 /></svg><V>{C[f]?.()}</V></AbsoluteFill>; };
