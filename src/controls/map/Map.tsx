import { getClassNames, useLatest } from "@core";
import type { ILoadingBoundaryComponents } from "@ui/loading-boundary";
import { useDataProvider } from "@controls/dataset-control/adapters/root";
import { IRuntimeHostComponents, IRuntimeMountErrorComponents, RuntimeHost } from "@controls/runtime-host";
import { IMapProps } from "./interfaces";
import { MapRuntime } from "./runtime/MapRuntime";
import { MapMount } from "./adapters/root";
import { IContainerComponents } from "./ui/container";
import { MapUi } from "./ui";

/** Replacements for the map's slots; the adapter has slots of its own. */
export interface IMapComponents {
    /** The map's box, which the runtime is drawn in. */
    container?: Partial<IContainerComponents>;
    /** What shows until the map is loaded. */
    loading?: Partial<ILoadingBoundaryComponents>;
    /** How a failed load looks. */
    errorMessage?: Partial<IRuntimeMountErrorComponents>;
}

/** Shows the records of the DatasetControl around it as pins, drawn by its library module. */
export const MapRoot = (props: IMapProps) => {
    const provider = useDataProvider();
    const propsRef = useLatest(props);
    const createRuntime = () => new MapRuntime({ provider, getProps: () => propsRef.current });

    const { container, loading, errorMessage } = props.components ?? {};
    const runtimeContainer: IRuntimeHostComponents['container'] = {
        onRender: containerProps => <MapUi.Container height={props.height} className={getClassNames([containerProps.className, props.className])} components={container}>
            {containerProps.children}
        </MapUi.Container>,
    };

    return <RuntimeHost.Root<MapRuntime> createRuntime={createRuntime} onSetup={map => propsRef.current.onSetup?.(map)} onReady={map => propsRef.current.onReady?.(map)} components={{ container: runtimeContainer, placeholder: loading, mountError: errorMessage }}>
        <MapMount {...props} />
    </RuntimeHost.Root>;
};
