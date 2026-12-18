// entrada de TESTE só do módulo cenasCruz (não depende dos outros módulos). Composição: Dev08-cenasCruz (mudo).
// uso (na pasta video/): ENTRY=src/curtos/08-oracao-rapida/dev/cenasCruz.tsx node tools/stills.mjs Dev08-cenasCruz <prefixo> <quadros> 0.5
import React from "react";
import { Composition, registerRoot } from "remotion";
import { Montagem } from "../montagem";
import { QUADROS_CURTO8 } from "../comum";
import { PLANOS_CRUZ } from "../cenasCruz";
const Comp: React.FC = () => <Montagem planos={PLANOS_CRUZ} semAudio />;
registerRoot(() => <Composition id="Dev08-cenasCruz" component={Comp} durationInFrames={QUADROS_CURTO8} fps={30} width={1080} height={1920} />);
