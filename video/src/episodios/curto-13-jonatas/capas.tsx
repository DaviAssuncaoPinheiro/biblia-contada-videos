// Curto 13 — capas (1080x1920; o corte 3:4 do perfil pega y 240 a 1680)
import React from "react";
import { AbsoluteFill } from "remotion";
import { Letreiro, Ov, Palco } from "../curto-12-jaco/palco";
import { Acamp, Corda, Esc, G, Mini } from "./cenas";
import { aHe, jHe } from "./prova";
const Q: React.FC<{ children: React.ReactNode }> = ({ children }) => <AbsoluteFill><svg viewBox="0 0 1080 1920" width={1080} height={1920}>{children}</svg></AbsoluteFill>;
export const CapaA13: React.FC = () => <Q><Palco t={0.5} pal="dia" sol={[0, -470, 330]} raio={0.6} cam={{ x: 0, y: -240, z: 1.12 }}>
  {Array.from({ length: 4 }, (_, l) => <g key={l}>{Array.from({ length: 15 }, (_, i) => <Mini key={i} x={-520 + i * 74 + (l % 2) * 37} y={-150 + l * 48} s={0.5 + l * 0.07} i={i + l * 3} t={0.4} />)}</g>)}
  <G q="ajudante" x={-150} y={70} k={1.36} s={-1} a={0.5} iP="escudo" p={{ ...aHe, cara: "firme" }} /><G q="jonatas" x={130} y={70} k={1.36} a={0.5} iP="espada" p={{ ...jHe, mP: [70, -370], dP: 1, aP: -72 }} /><Ov x={-10} y={150} t={0.5} s={0.95} expr="firme" /></Palco>
  <Letreiro a={1} de={0} ate={9} seco txt="DOIS HOMENS CONTRA" y={372} tam={104} /><Letreiro a={1} de={0} ate={9} seco txt="UM EXÉRCITO?" y={512} tam={150} cor="#ffd84a" /></Q>;
export const CapaB13: React.FC = () => <Q><Palco t={0.5} pal="dia" sol={[-210, -860, 170]} raio={0.5} cam={{ x: 175, y: -735, z: 0.98 }}>{Array.from({ length: 5 }, (_, l) => <g key={l}>{Array.from({ length: 9 }, (_, i) => <Mini key={i} x={330 + i * 66 + (l % 2) * 33} y={-1120 + l * 46} s={0.46 + l * 0.03} i={i + l * 3} t={0.4} />)}</g>)}<Acamp a={0.5} /><Esc q="ajudante" y={-120} ph={1.4} a={0.5} costas /><Esc q="jonatas" y={-450} ph={0.5} a={0.5} cara="firme" /><Corda y={-366} a={0.5} /></Palco>
  <Letreiro a={1} de={0} ate={9} seco txt="QUEM SUBIRIA" y={372} tam={140} /><Letreiro a={1} de={0} ate={9} seco txt="CONTIGO?" y={512} tam={170} cor="#ffd84a" /></Q>;
