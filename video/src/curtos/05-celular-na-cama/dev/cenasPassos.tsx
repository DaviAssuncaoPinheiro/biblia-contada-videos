// entrada de TESTE só do módulo cenasPassos (não depende dos outros módulos). Composição: DevCenasPassos (mudo).
// uso (na pasta video/): ENTRY=src/curtos/05-celular-na-cama/dev/cenasPassos.tsx node tools/stills.mjs DevCenasPassos <prefixo> <quadros> 0.5
import React from "react";
import { Composition, registerRoot } from "remotion";
import { Montagem } from "../montagem";
import { QUADROS_CURTO5 } from "../comum";
import { PLANOS_PASSOS } from "../cenasPassos";
const Comp: React.FC = () => <Montagem planos={PLANOS_PASSOS} semAudio />;
registerRoot(() => <Composition id="DevCenasPassos" component={Comp} durationInFrames={QUADROS_CURTO5} fps={30} width={1080} height={1920} />);
