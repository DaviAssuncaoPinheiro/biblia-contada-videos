// Base das capas (ep. 28 em diante): vertical 1080x1920 (capa do Reel, conteúdo no miolo do recorte do grid) e horizontal 1920x1080. Raios + chão + conteúdo + papel.
import React from "react";
import { AbsoluteFill } from "remotion";
import { COR, TintaDefs } from "../tintaPapel";
import { Defs2 } from "./base";
import { F } from "../../episodios/14-trombetas-nao-sao-o-fim/comum";
export const CapaBase: React.FC<{ vertical?: boolean; ceu?: string; raio?: string; chao?: string; children: React.ReactNode }> = ({ vertical, ceu = "#f8dd96", raio = "#fbeab8", chao, children }) => { const W = vertical ? 1080 : 1920, H = vertical ? 1920 : 1080, cy = vertical ? 1050 : 580, yc = vertical ? 1480 : 860; return (
  <AbsoluteFill style={{ background: COR.papel, overflow: "hidden" }}>
    <svg width={0} height={0} style={{ position: "absolute" }}><TintaDefs ferver={false} /><Defs2 /></svg>
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{ position: "absolute", left: 0, top: 0 }}><rect width={W} height={H} fill={ceu} />
      {Array.from({ length: 12 }, (_, i) => <path key={i} transform={`translate(${W / 2} ${cy}) rotate(${i * 30})`} d="M0 0 L2200 -290 L2200 290 Z" fill={raio} />)}<ellipse cx={W / 2} cy={cy} rx={W * 0.42} ry={H * 0.34} fill="#fff8d8" opacity={0.8} filter="url(#bri2)" />
      {chao && <path d={`M-20 ${yc} Q${W / 2} ${yc - 60} ${W + 20} ${yc} L${W + 20} ${H + 20} L-20 ${H + 20} Z`} fill={chao} stroke="#3b2416" strokeWidth={6} />}{children}</svg>
    <F n="papelTopo" style={{ mixBlendMode: "multiply", ...(vertical ? { width: 1080, height: 1920 } : {}) }} />
  </AbsoluteFill>); };
