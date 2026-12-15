// Foto de perfil do canal: Glóbi acenando, 1080x1080 (seguro para recorte em círculo).
import React from "react";
import { AbsoluteFill } from "remotion";
import { DefsCorpo, Em } from "../base";
import { Globi } from "../personagens/globi";

export const PerfilGlobi: React.FC = () => (
  <AbsoluteFill>
    <svg width={1080} height={1080} viewBox="0 0 1080 1080">
      <DefsCorpo />
      <defs>
        <radialGradient id="pf" cx="50%" cy="44%" r="62%">
          <stop offset="0" stopColor="#fff3b8" />
          <stop offset="0.55" stopColor="#ffd84a" />
          <stop offset="1" stopColor="#ffb21e" />
        </radialGradient>
      </defs>
      <rect width={1080} height={1080} fill="url(#pf)" />
      <g opacity={0.22}>
        {Array.from({ length: 16 }, (_, i) => {
          const a0 = (i / 16) * Math.PI * 2, a1 = a0 + Math.PI / 16;
          return <path key={i} d={`M540 470 L${540 + 1100 * Math.cos(a0)} ${470 + 1100 * Math.sin(a0)} L${540 + 1100 * Math.cos(a1)} ${470 + 1100 * Math.sin(a1)}Z`} fill="#fff" />;
        })}
      </g>
      <Em x={540} y={1035} s={2.55}>
        <Globi expr="ri" vira={0.12} maoE={[-138, -135]} maoD={[118, -292]} fechaD={0} lenco={-8} sombra={false} />
      </Em>
    </svg>
  </AbsoluteFill>
);
