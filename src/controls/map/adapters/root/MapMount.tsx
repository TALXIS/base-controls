import { useRuntime } from "@controls/runtime-host";
import type { IMapProps } from "../../interfaces";
import type { MapRuntime } from "../../runtime/MapRuntime";
import { MapContext } from "./context";

export const MapMount = (props: IMapProps) => {
    const runtime = useRuntime<MapRuntime>();
    return <MapContext.Provider value={runtime}>{props.children}</MapContext.Provider>;
};
