// entrada de TESTE só do módulo cta (não depende dos outros módulos). Composição: Dev07-cta (mudo).
// uso (na pasta video/): ENTRY=src/curtos/07-castigo/dev/cta.tsx node tools/stills.mjs Dev07-cta <prefixo> <quadros> 0.5
import React from "react";
import { Composition, registerRoot } from "remotion";
import { Montagem } from "../montagem";
import { QUADROS_CURTO7 } from "../comum";
import { PLANOS_CTA } from "../cta";
const Comp: React.FC = () => <Montagem planos={PLANOS_CTA} semAudio />;
registerRoot(() => <Composition id="Dev07-cta" component={Comp} durationInFrames={QUADROS_CURTO7} fps={30} width={1080} height={1920} />);
