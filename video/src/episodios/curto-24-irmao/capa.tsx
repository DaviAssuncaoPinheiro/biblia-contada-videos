// Capa do curto 24: o churrasco visto por cima do muro, centralizada pra caber na grade 3:4 do perfil (y 240 a 1680).
// Uso: ENTRY=src/episodios/curto-24-irmao/capa.tsx node tools/quadros.mjs Capa24 out/capa24_ 0 1
import { AbsoluteFill, Composition, registerRoot } from "remotion";
import { TintaDefs } from "../../estilo/tintaPapel";
import { Defs2 } from "../../estilo/v2/base";
import { Papel } from "../../stories/01-site/comum";
import { Placa } from "../curto-18-preferido/pecas";
import { React, COR, VERM } from "./comum";
import { CenaChurras } from "./cenas1";
import { Tr } from "./pecas24";
const Capa24: React.FC = () => <AbsoluteFill style={{ background: COR.papel }}><svg width={0} height={0} style={{ position: "absolute" }}><TintaDefs /><Defs2 /></svg>
  <svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0 }}><g transform="translate(0 -170)"><Tr><CenaChurras a={0.72} id="cp" /></Tr></g><g filter="url(#t2)"><Placa a={1} de={-1} ja x={540} y={480} linhas={[{ t: "ELE TORROU A HERANÇA", tam: 82 }, { t: "E GANHOU FESTA?!", tam: 118, cor: VERM }]} /></g></svg><Papel /></AbsoluteFill>;
registerRoot(() => <Composition id="Capa24" component={Capa24} durationInFrames={1} fps={30} width={1080} height={1920} />);
