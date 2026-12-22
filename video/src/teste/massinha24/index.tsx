// Ep. 24 — "Você tem que ajudar todo mundo?" · 1920x1080, 30 fps, MASSINHA 3D. Poses a 12 por segundo; câmera lisa a 30.
import React from "react";
import { ThreeCanvas } from "@remotion/three";
import { AbsoluteFill, Audio, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import * as THREE from "three";
import { tremor } from "../../estilo/dinamica";
import { FONTES_CSS } from "../../estilo/tintaPapel";
import { PLANOS } from "./cenas";
import { Cam, carregaTelas, Chao, DefsMassa } from "./massa";
import { DURACAO } from "../../episodios/24-ajudar-todo-mundo/tempos";

export const QUADROS_EP24 = Math.ceil(DURACAO * 30);
carregaTelas();
export const Ep24: React.FC<{ mudo?: boolean }> = ({ mudo }) => {
  const { width, height } = useVideoConfig(), f = useCurrentFrame(), t = f / 30;
  let i = 0; while (i < PLANOS.length - 1 && t >= PLANOS[i + 1].de) i++;
  const p = PLANOS[i], fim = i < PLANOS.length - 1 ? PLANOS[i + 1].de : DURACAO, a = Math.max(p.de, Math.floor(f / 2.5) / 12);
  const c = p.cam(t, Math.min(1, (t - p.de) / (fim - p.de))), [tx, ty] = tremor(t, p.tremor ?? [], 14, 0.35);
  return (
    <AbsoluteFill style={{ background: p.set.ceu }}>
      <AbsoluteFill style={{ transform: `translate(${tx}px, ${ty}px)` }}>
        <ThreeCanvas width={width} height={height} shadows={{ type: THREE.PCFShadowMap }} gl={{ antialias: true, toneMapping: THREE.NoToneMapping }} camera={{ fov: 30, position: c.p, near: 0.1, far: 80 }}>
          <Cam {...c} />
          <hemisphereLight args={["#eaf6ff", "#e2b27c", 1.35]} />
          <directionalLight position={[-5, 8.5, 7]} intensity={2.5} color="#fff0d2" castShadow shadow-mapSize-width={2048} shadow-mapSize-height={2048} shadow-camera-left={-9} shadow-camera-right={9} shadow-camera-top={9} shadow-camera-bottom={-6} shadow-radius={7} shadow-normalBias={0.03} />
          <directionalLight position={[6, 4, -5]} intensity={1.1} color="#ffd9b0" />
          <Chao s={p.set} />
          <group key={i}>{p.cena(a)}</group>
        </ThreeCanvas>
        <svg viewBox="0 0 1920 1080" width={width} height={height} style={{ position: "absolute", left: 0, top: 0 }}><defs><style>{FONTES_CSS}</style><DefsMassa a={a} /></defs>{p.hud(a)}</svg>
      </AbsoluteFill>
      {!mudo && <Audio src={staticFile("episodios/24-ajudar-todo-mundo/mix.wav")} />}
    </AbsoluteFill>
  );
};
