// entrada de TESTE só do módulo cta (não depende dos outros módulos compilarem). Composição: DevCta (mudo).
// uso (na pasta video/): ENTRY=src/curtos/04-salmo-91/dev/cta.tsx node tools/stills.mjs DevCta <prefixo> <quadros> 0.5
import React from "react";
import { Composition, registerRoot } from "remotion";
import { Montagem } from "../montagem";
import { QUADROS_CURTO4 } from "../comum";
import { PLANOS_CTA } from "../cta";
const Comp: React.FC = () => <Montagem planos={PLANOS_CTA} semAudio />;
registerRoot(() => <Composition id="DevCta" component={Comp} durationInFrames={QUADROS_CURTO4} fps={30} width={1080} height={1920} />);
