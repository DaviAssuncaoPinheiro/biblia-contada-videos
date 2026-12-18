// entrada de TESTE só do módulo cta (não depende dos outros módulos). Composição: Dev08-cta (mudo).
// uso (na pasta video/): ENTRY=src/curtos/08-oracao-rapida/dev/cta.tsx node tools/stills.mjs Dev08-cta <prefixo> <quadros> 0.5
import React from "react";
import { Composition, registerRoot } from "remotion";
import { Montagem } from "../montagem";
import { QUADROS_CURTO8 } from "../comum";
import { PLANOS_CTA } from "../cta";
const Comp: React.FC = () => <Montagem planos={PLANOS_CTA} semAudio />;
registerRoot(() => <Composition id="Dev08-cta" component={Comp} durationInFrames={QUADROS_CURTO8} fps={30} width={1080} height={1920} />);
