// entrada de TESTE só do módulo cenasRaposas (não depende dos outros módulos). Composição: DevCenasRaposas (mudo).
// uso (na pasta video/): ENTRY=src/curtos/05-celular-na-cama/dev/cenasRaposas.tsx node tools/stills.mjs DevCenasRaposas <prefixo> <quadros> 0.5
import React from "react";
import { Composition, registerRoot } from "remotion";
import { Montagem } from "../montagem";
import { QUADROS_CURTO5 } from "../comum";
import { PLANOS_RAPOSAS } from "../cenasRaposas";
const Comp: React.FC = () => <Montagem planos={PLANOS_RAPOSAS} semAudio />;
registerRoot(() => <Composition id="DevCenasRaposas" component={Comp} durationInFrames={QUADROS_CURTO5} fps={30} width={1080} height={1920} />);
