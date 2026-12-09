// Composição genérica de um episódio: um único ThreeCanvas 1920x1080 (mundo + câmera por planos + luz por tempo),
// pós-processo do estilo (tinta → desfoque de lente → bloom → tone map → grade), flashes, banner e legendas.
// Para um episódio novo basta outro EpDef (mundo, planos, luz, tempos, áudio).
import React, { useMemo } from "react";
import * as THREE from "three";
import { AbsoluteFill, Audio, staticFile, useCurrentFrame, useVideoConfig, interpolate } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { useThree } from "@react-three/fiber";
import { BlendFunction, BloomEffect, ToneMappingEffect, ToneMappingMode } from "postprocessing";
import { Post } from "./Post";
import { InkPass } from "./ink";
import { LensBlur } from "./lensblur";
import { GradeEffect } from "./grade";
import { Ceu } from "./ceu";
import { Luz, aplicaLuz, dirSol, untone } from "./luz";
import { Key, run, kickAt, applyKick, V3, Shot } from "./camera";
import { Legenda, PalavraT, Destaque } from "./Legenda";
import { Letreiros, LetreiroT } from "./Letreiro";
import { Titulo, TituloT, Velocidade, Barras, impactoFiltro } from "./Overlay";

export type MundoEp = {
  root: THREE.Object3D;
  elenco: { flush: (cam: THREE.PerspectiveCamera, blob: [number, number, number], h: number) => void };
  update: (t: number, cam: THREE.PerspectiveCamera, sunDir: THREE.Vector3, lightCanvas: number) => void;
};
export type PlanoEp = { t: number; glide?: number; foco?: V3; cinf?: number; nome: string; s: (f: number, f0: number) => Shot };
export type EpDef = {
  criaMundo: () => MundoEp;
  planos: PlanoEp[];
  luzEm: (t: number) => Luz;
  /** 0..1: a luz principal nasce de `fogoPos` (fogo do céu) em vez do sol */
  fogoLuz?: (t: number) => number;
  fogoPos?: V3 | ((t: number) => V3);
  /** direção FIXA no mundo rumo à luz principal (janela, lua); null = sol relativo à câmera (padrão) */
  solFixo?: (t: number) => V3 | null;
  /** letreiros na tela (referências, vozes, carimbos) */
  letreiros?: LetreiroT[];
  /** trechos sem legenda (quando um letreiro já mostra a fala) */
  semLegenda?: [number, number][];
  nuvensEm?: (t: number) => number;
  flashes?: [number, number, number][];
  kicks?: [number, number][];
  relampago?: number;
  banner?: [number, number, string];
  audio?: string;              // caminho em public/
  palavras?: PalavraT[];
  destaques?: Destaque[];
  /** título fixo no topo */
  titulo?: TituloT;
  /** linhas de velocidade [t0, t1, k] */
  velocidade?: [number, number, number][];
  /** quadros de impacto (imagem invertida) [t0, duração] */
  impactos?: [number, number][];
  /** barras de cinema [t0, t1] */
  barras?: [number, number][];
};

const rad = (d: number) => (d * Math.PI) / 180;

const Mundo3D: React.FC<{ ep: EpDef }> = ({ ep }) => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const t = frame / fps;
  const { camera, scene } = useThree();
  const cam = camera as THREE.PerspectiveCamera;

  const W = useMemo(() => {
    const mundo = ep.criaMundo();
    const ceu = new Ceu();
    const g = new THREE.Group();
    g.add(ceu.mesh, ceu.nuvens, mundo.root);
    scene.fog = new THREE.Fog(new THREE.Color(), 40, 500);
    const keys: Key[] = ep.planos.map((p, i) => {
      const f0 = Math.round(p.t * fps);
      return { f: i === 0 ? 0 : f0, dur: p.glide, cut: !p.glide, s: (f: number) => p.s(f, f0) };
    });
    return { mundo, ceu, g, keys };
  }, [ep, scene, fps]);

  const fx = useMemo(() => ({
    ink: new InkPass(scene, cam),
    lens: new LensBlur({ maxCoC: 24, nearScale: 1.2 }),
    bloom: new BloomEffect({ blendFunction: BlendFunction.ADD, intensity: 0.65, luminanceThreshold: 1.0, luminanceSmoothing: 0.25, mipmapBlur: true, levels: 7, radius: 0.7 }),
    tone: new ToneMappingEffect({ mode: ToneMappingMode.NEUTRAL }),
    grade: new GradeEffect(ep.luzEm(0).grade, 1),
  }), [scene, cam, ep]);
  const stages = useMemo(() => [fx.ink, fx.lens.pre, fx.lens.main, [fx.bloom, fx.tone, fx.grade]], [fx]);

  // ---- câmera do plano ----
  let c = run(W.keys, frame);
  c = applyKick(c, kickAt(ep.kicks ?? [], t, fps), height);
  cam.position.set(...c.pos); cam.up.set(0, 1, 0); cam.lookAt(...c.look);
  cam.rotateZ(rad(c.roll)); cam.fov = c.fov; cam.near = 0.1; cam.far = 2000; cam.aspect = width / height; cam.updateProjectionMatrix();
  cam.updateMatrixWorld();

  // ---- plano atual (foco) ----
  let pi = 0;
  for (let i = 0; i < ep.planos.length; i++) if (t >= ep.planos[i].t) pi = i;
  const pl = ep.planos[pi];
  const foco = new THREE.Vector3(...(pl.foco ?? c.look));
  fx.lens.focus = Math.max(0.5, foco.distanceTo(cam.position));
  fx.lens.cInf = pl.cinf ?? 12;

  // ---- luz ----
  const L = ep.luzEm(t);
  aplicaLuz(L);
  const look = new THREE.Vector3(...c.look), pos = new THREE.Vector3(...c.pos);
  const sun = dirSol(L, pos, look);
  const sf = ep.solFixo ? ep.solFixo(t) : null;
  if (sf) sun.set(...sf).normalize();
  const fk = ep.fogoLuz ? ep.fogoLuz(t) : 0;
  if (fk > 0 && ep.fogoPos) {
    // luz do fogo: direção do altar (acima dele) para o centro do quadro
    const tgt = look.clone(); tgt.y = 0;
    const fp = typeof ep.fogoPos === "function" ? ep.fogoPos(t) : ep.fogoPos;
    const fd = new THREE.Vector3(...fp).add(new THREE.Vector3(0, 4, 0)).sub(tgt);
    if (fd.lengthSq() < 4) fd.set(0, 1, 0.3);
    fd.normalize(); if (fd.y < 0.25) { fd.y = 0.25; fd.normalize(); }
    sun.lerp(fd, fk).normalize();
  }
  const fl = (ep.flashes ?? []).reduce((a, [t0, k, d]) => a + (t >= t0 && t < t0 + d ? k * (1 - (t - t0) / d) ** 2 : 0), 0);
  const relamp = ep.relampago !== undefined && t >= ep.relampago && t < ep.relampago + 0.35 ? (1 - (t - ep.relampago) / 0.35) : 0;
  W.ceu.aplica(L, sun, pos, t, ep.nuvensEm ? ep.nuvensEm(t) : 0, relamp * 1.5);
  const fog = scene.fog as THREE.Fog;
  untone(L.nevoa, fog.color); fog.near = L.nevoaPerto; fog.far = L.nevoaLonge;
  fx.grade.set(L.grade);
  // lado da luz no desenho dos cartões: sol à direita ou à esquerda da tela
  const right = new THREE.Vector3(1, 0, 0).applyQuaternion(cam.quaternion);
  const lightCanvas = sun.dot(right) >= 0 ? -60 : -120;

  W.mundo.update(t, cam, sun, Math.round((lightCanvas * Math.PI) / 180 * 1000) / 1000);
  W.mundo.elenco.flush(cam, L.blob, height);
  fx.bloom.intensity = 0.65 + 1.2 * fl;

  return (<>
    <primitive object={W.g} dispose={null} />
    <Post stages={stages} />
  </>);
};

const Banner: React.FC<{ b: [number, number, string]; t: number }> = ({ b, t }) => {
  const [a, z, txt] = b;
  if (t < a || t > z) return null;
  const k = interpolate(t, [a, a + 0.35, z - 0.3, z], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const s = interpolate(t, [a, a + 0.35], [0.7, 1], { extrapolateRight: "clamp" });
  return (
    <AbsoluteFill style={{ alignItems: "center", justifyContent: "flex-start", paddingTop: 150 }}>
      <div style={{
        transform: `scale(${s}) rotate(-2deg)`, opacity: k, background: "#F1E6CF", border: "7px solid #241726", borderRadius: 18,
        padding: "18px 64px", fontFamily: "Montserrat", fontWeight: 800, fontSize: 92, color: "#5E3A24", letterSpacing: 6,
        boxShadow: "0 14px 0 #241726, 0 24px 40px rgba(0,0,0,.35)",
      }}>{txt}</div>
    </AbsoluteFill>
  );
};

export const Episodio: React.FC<{ ep: EpDef }> = ({ ep }) => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const t = frame / fps;
  const fl = (ep.flashes ?? []).reduce((a, [t0, k, d]) => a + (t >= t0 && t < t0 + d ? k * (1 - (t - t0) / d) ** 2 : 0), 0);
  const inv = ep.impactos ? impactoFiltro(ep.impactos, t) : false;
  return (
    <AbsoluteFill style={{ backgroundColor: "#000" }}>
      <AbsoluteFill style={inv ? { filter: "invert(1) grayscale(1) contrast(2.2)" } : undefined}>
      <ThreeCanvas width={width} height={height} shadows gl={{ antialias: false, stencil: false, preserveDrawingBuffer: true }} camera={{ fov: 40, near: 0.1, far: 2000 }}>
        <Mundo3D ep={ep} />
      </ThreeCanvas>
      </AbsoluteFill>
      {ep.velocidade && <Velocidade v={ep.velocidade} t={t} />}
      {ep.barras && <Barras b={ep.barras} t={t} />}
      {fl > 0 && <AbsoluteFill style={{ backgroundColor: "#FFF6E0", opacity: Math.min(1, fl) }} />}
      {ep.banner && <Banner b={ep.banner} t={t} />}
      {ep.letreiros && <Letreiros l={ep.letreiros} t={t} />}
      {ep.palavras && !(ep.semLegenda ?? []).some(([a, b]) => t >= a && t < b) && <Legenda palavras={ep.palavras} destaques={ep.destaques ?? []} />}
      {ep.titulo && <Titulo tt={ep.titulo} t={t} />}
      {ep.audio && <Audio src={staticFile(ep.audio)} />}
    </AbsoluteFill>
  );
};
