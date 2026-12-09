import { useTheme } from "@theme";
import { useCallback, useEffect, useMemo } from "react";
import { AgGridReact } from "ag-grid-react";
import { IRecord } from "@talxis/client-libraries";

import { useDatasetControl } from "@controls/dataset-control/adapters/root";
import { RuntimeHost, useProvidePart, useRuntime } from "@controls/runtime-host";
import { BaseControls, usePcfContext } from "@pcf";
import { getClassNames, useControlStateStore, useLatest } from "@core";
import { useLabelsService } from "@labels";
import { defineBaseControl } from "@fields";
import { IGridProps } from "./interfaces";
import { GridRuntime } from "./runtime/grid";
import { getGridHeight } from "./runtime/settings";
import { getGridRootStyles, getGridStyles } from "./styles";
import { GridComponentsContext, GridServicesContext } from "./context";
import { IGridComponents } from "./components";
import { SurfacesAdapter } from "./adapters/surfaces";
import { ValueRenderer } from "./adapters/value-renderer";

//NestedControlRenderer finds the grid's own controls by name
defineBaseControl(BaseControls.GridValueRenderer, ValueRenderer);

const GRID_CLASS = 'talxis__baseControl__Grid';


const NO_COMPONENTS: IGridComponents = {};
/** Reads the PCF context off `PcfContextProvider` and the provider off the `DatasetControl` around it. */
export const GridRoot = (props: IGridProps) => {
    const pcfContext = usePcfContext();
    const datasetControl = useDatasetControl();
    const theme = useTheme();
    const state = useControlStateStore(props.stateKey);
    const labelsServiceRef = useLatest(useLabelsService());
    const propsRef = useLatest(props);
    const height = getGridHeight(props.height ?? undefined, datasetControl);
    const styles = useMemo(() => getGridRootStyles(height), [height]);

    const createRuntime = () => new GridRuntime({
        getProps: () => propsRef.current,
        pcfContext,
        theme,
        state,
        datasetControl,
        getLabelsService: () => labelsServiceRef.current,
    });

    return <RuntimeHost<GridRuntime> createRuntime={createRuntime} onSetup={grid => propsRef.current.onSetup?.(grid)} onReady={grid => propsRef.current.onReady?.(grid)} className={styles.runtime}>
        <GridMount {...props} />
    </RuntimeHost>;
};

/** One mount of the grid: AG Grid, drawn once the modules have loaded. */
const GridMount = (props: IGridProps) => {
    const runtime = useRuntime<GridRuntime>();
    //provided before AG Grid reads its initial options below, so the control's modules add to them
    useProvidePart(useDatasetControl(), 'grid', () => runtime);
    const settings = runtime.services.get('settings');
    const rowHeight = settings.getDefaultRowHeight();
    const maxVisibleRows = settings.getMaxVisibleRows();
    const height = settings.getHeight();
    const styles = useMemo(() => getGridStyles(runtime.services.get('gridTheme').getStyles(), height, rowHeight, maxVisibleRows), [height, rowHeight, maxVisibleRows]);

    const components = props.components ?? NO_COMPONENTS;

    //parts listening ahead of AG Grid need this element once it is mounted
    const onGridRootRef = useCallback((gridRoot: HTMLDivElement | null) => {
        if (gridRoot) {
            runtime.services.provide('gridRoot', gridRoot);
        }
    }, [runtime]);

    //`domLayout` follows whether the grid has a height
    useEffect(() => runtime.refreshAgGridOptions(), [height]);

    //the locator holds everything a component needs
    return <GridServicesContext.Provider value={runtime.services}>
        <GridComponentsContext.Provider value={components}>
            <div ref={onGridRootRef} className={getClassNames([GRID_CLASS, props.className, styles.gridRoot])}>
                <AgGridReact<IRecord> theme={runtime.services.get('gridTheme').getAgTheme()} {...runtime.getAgGridProps()} />
                <SurfacesAdapter />
            </div>
        </GridComponentsContext.Provider>
    </GridServicesContext.Provider>;
};
