// entrada de TESTE só do módulo cenasFinal. Composição: Dev09-cenasFinal (mudo).
// uso (na pasta video/): ENTRY=src/curtos/09-portas/dev/cenasFinal.tsx node tools/stills.mjs Dev09-cenasFinal <prefixo> <quadros> 0.5
import React from "react";
import { Composition, registerRoot } from "remotion";
import { Montagem } from "../montagem";
import { QUADROS_CURTO9 } from "../comum";
import { PLANOS_FINAL } from "../cenasFinal";
const Comp: React.FC = () => <Montagem planos={PLANOS_FINAL} semAudio />;
registerRoot(() => <Composition id="Dev09-cenasFinal" component={Comp} durationInFrames={QUADROS_CURTO9} fps={30} width={1080} height={1920} />);
