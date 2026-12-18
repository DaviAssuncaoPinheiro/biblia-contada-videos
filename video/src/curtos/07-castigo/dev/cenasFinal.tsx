// entrada de TESTE só do módulo cenasFinal (não depende dos outros módulos). Composição: Dev07-cenasFinal (mudo).
// uso (na pasta video/): ENTRY=src/curtos/07-castigo/dev/cenasFinal.tsx node tools/stills.mjs Dev07-cenasFinal <prefixo> <quadros> 0.5
import React from "react";
import { Composition, registerRoot } from "remotion";
import { Montagem } from "../montagem";
import { QUADROS_CURTO7 } from "../comum";
import { PLANOS_FINAL } from "../cenasFinal";
const Comp: React.FC = () => <Montagem planos={PLANOS_FINAL} semAudio />;
registerRoot(() => <Composition id="Dev07-cenasFinal" component={Comp} durationInFrames={QUADROS_CURTO7} fps={30} width={1080} height={1920} />);
