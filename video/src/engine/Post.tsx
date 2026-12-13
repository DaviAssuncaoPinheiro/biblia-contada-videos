// Composer próprio (postprocessing puro): montado de forma síncrona e renderizado em useFrame(prioridade 1),
// assim o primeiro advance() do <ThreeCanvas> do Remotion já desenha a imagem pós-processada.
import React, { useLayoutEffect, useMemo } from "react";
import * as THREE from "three";
import { useFrame, useThree } from "@react-three/fiber";
import { EffectComposer, EffectPass, RenderPass, Effect, Pass } from "postprocessing";

/** stages: cada item é um Pass, um Effect (vira um EffectPass próprio) ou uma lista de Effects (um EffectPass juntos) */
export type Stage = Pass | Effect | Effect[];
export const Post: React.FC<{ stages: Stage[]; multisampling?: number }> = ({ stages, multisampling = 4 }) => {
  const { gl, scene, camera, size } = useThree();
  const composer = useMemo(() => {
    const c = new EffectComposer(gl, { frameBufferType: THREE.HalfFloatType, multisampling });
    c.addPass(new RenderPass(scene, camera));
    for (const s of stages) {
      if (s instanceof Pass) c.addPass(s);
      else c.addPass(new EffectPass(camera, ...(Array.isArray(s) ? s : [s])));
    }
    return c;
  }, [gl, scene, camera, stages, multisampling]);
  useLayoutEffect(() => { composer.setSize(size.width, size.height); }, [composer, size]);
  useFrame((_, dt) => { composer.render(dt); }, 1);
  return null;
};
