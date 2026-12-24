import { Composition, registerRoot } from "remotion";
import { Ficha } from "./ficha";
import { DUR, Luta } from "./luta";
registerRoot(() => <><Composition id="Ficha" component={Ficha} durationInFrames={30} fps={30} width={1080} height={1920} /><Composition id="Luta" component={Luta} durationInFrames={DUR} fps={30} width={1080} height={1920} /></>);
