import { useRuntime } from "@controls/runtime-host";
import type { DatasetControlRuntime } from "../../runtime";
import { DatasetControlContext } from "./context";
import { SurfacesAdapter } from "../surfaces/SurfacesAdapter";
import type { IDatasetControlProps } from "../../DatasetControl";

/** One mount of the control: the parts, drawn on that mount's ready runtime. */
export const DatasetControlMount = (props: IDatasetControlProps) => {
    const runtime = useRuntime<DatasetControlRuntime>();

    return <DatasetControlContext.Provider value={runtime}>
        {props.children}
        <SurfacesAdapter />
    </DatasetControlContext.Provider>;
};
