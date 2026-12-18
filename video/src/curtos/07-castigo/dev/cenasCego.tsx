// entrada de TESTE só do módulo cenasCego (não depende dos outros módulos). Composição: Dev07-cenasCego (mudo).
// uso (na pasta video/): ENTRY=src/curtos/07-castigo/dev/cenasCego.tsx node tools/stills.mjs Dev07-cenasCego <prefixo> <quadros> 0.5
import React from "react";
import { Composition, registerRoot } from "remotion";
import { Montagem } from "../montagem";
import { QUADROS_CURTO7 } from "../comum";
import { PLANOS_CEGO } from "../cenasCego";
const Comp: React.FC = () => <Montagem planos={PLANOS_CEGO} semAudio />;
registerRoot(() => <Composition id="Dev07-cenasCego" component={Comp} durationInFrames={QUADROS_CURTO7} fps={30} width={1080} height={1920} />);
