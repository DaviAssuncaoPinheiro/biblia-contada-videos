import React, { useMemo } from "react";
import * as THREE from "three";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { useThree } from "@react-three/fiber";
import { Post } from "../engine/Post";
import { BlendFunction, BloomEffect, ToneMappingEffect, ToneMappingMode } from "postprocessing";
import { InkPass } from "../engine/ink";
import { LensBlur } from "../engine/lensblur";
import { GradeEffect, GRADES } from "../engine/grade";
import { twoTone } from "../engine/shade";

const Inner: React.FC = () => {
  const f = useCurrentFrame();
  const { camera, scene } = useThree();
  const root = useMemo(() => {
    const g = new THREE.Group();
    const sun = new THREE.DirectionalLight("#fff", 3); sun.position.set(10, 20, 5); sun.castShadow = true;
    sun.shadow.mapSize.set(2048, 2048); Object.assign(sun.shadow.camera, { left: -30, right: 30, top: 30, bottom: -30 });
    g.add(sun, sun.target, new THREE.HemisphereLight("#bcd", "#a87", 0.5));
    const ground = new THREE.Mesh(new THREE.PlaneGeometry(200, 200), twoTone(new THREE.MeshLambertMaterial({ color: "#c9a26a" })));
    ground.rotation.x = -Math.PI / 2; ground.receiveShadow = true; g.add(ground);
    for (let i = 0; i < 40; i++) {
      const r = new THREE.Mesh(new THREE.DodecahedronGeometry(0.6 + (i % 5) * 0.4, 0), twoTone(new THREE.MeshLambertMaterial({ color: "#8a6a4a" })));
      r.position.set(Math.sin(i * 7.1) * 20, 0.3, -Math.abs(Math.cos(i * 3.3)) * 40); r.castShadow = r.receiveShadow = true; g.add(r);
    }
    scene.background = new THREE.Color("#7fb0e6");
    return g;
  }, [scene]);
  const fx = useMemo(() => ({
    ink: new InkPass(scene, camera as THREE.PerspectiveCamera),
    lens: new LensBlur({ maxCoC: 24, nearScale: 1.2 }),
    bloom: new BloomEffect({ blendFunction: BlendFunction.ADD, intensity: 0.5, luminanceThreshold: 1.0, mipmapBlur: true, levels: 6, radius: 0.6 }),
    tone: new ToneMappingEffect({ mode: ToneMappingMode.NEUTRAL }),
    grade: new GradeEffect(GRADES.day, 1),
  }), [camera, scene]);
  const stages = useMemo(() => [fx.ink, fx.lens.pre, fx.lens.main, [fx.bloom, fx.tone, fx.grade]], [fx]);
  camera.position.set(Math.sin(f / 30) * 3, 3, 12); camera.lookAt(0, 1, -5);
  fx.lens.focus = 12; fx.lens.cInf = 12;
  return (<>
    <primitive object={root} dispose={null} />
    <Post stages={stages} />
  </>);
};
export const Perf: React.FC = () => (
  <AbsoluteFill>
    <ThreeCanvas width={1920} height={1080} shadows gl={{ antialias: false, stencil: false }} camera={{ fov: 40, near: 0.2, far: 1500 }}>
      <Inner />
    </ThreeCanvas>
  </AbsoluteFill>
);
