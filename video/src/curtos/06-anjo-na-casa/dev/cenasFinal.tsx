// entrada de TESTE só do módulo cenasFinal (não depende dos outros módulos). Composição: Dev06-cenasFinal (mudo).
// uso (na pasta video/): ENTRY=src/curtos/06-anjo-na-casa/dev/cenasFinal.tsx node tools/stills.mjs Dev06-cenasFinal <prefixo> <quadros> 0.5
import React from "react";
import { Composition, registerRoot } from "remotion";
import { Montagem } from "../montagem";
import { QUADROS_CURTO6 } from "../comum";
import { PLANOS_FINAL } from "../cenasFinal";
const Comp: React.FC = () => <Montagem planos={PLANOS_FINAL} semAudio />;
registerRoot(() => <Composition id="Dev06-cenasFinal" component={Comp} durationInFrames={QUADROS_CURTO6} fps={30} width={1080} height={1920} />);
