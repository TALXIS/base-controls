import { useEffect, useMemo, useRef } from "react";
import { useLatest, useProvideService, getClassNames } from "@core";
import { IRibbonProps as ISharedRibbonProps, IRibbon, Ribbon as SharedRibbon } from "@controls/ribbon";
import { useDatasetControl, useDataProviderEvents } from "../root";
import { useDatasetControlRegion } from "../region";
import type { IDatasetControlRibbonAdapterParameters } from "./DatasetControlRibbon";
import { getRibbonStyles } from "./styles";

/** Props for `DatasetControl.Ribbon`; reach the ribbon through `control.ribbon`. */
export interface IRibbonProps extends Omit<ISharedRibbonProps, 'onSetup' | 'align'>, IDatasetControlRibbonAdapterParameters { }

/** The ribbon, loaded again whenever the selected records change; in an `End` region its commands sit against the right. */
export const Ribbon = (props: IRibbonProps) => {
    const runtime = useDatasetControl();
    const provider = useDataProviderEvents(['onLoading']);
    const styles = useMemo(() => getRibbonStyles(), []);
    const removeRef = useRef<() => void>();
    const region = useDatasetControlRegion();
    const propsRef = useLatest(props);
    useProvideService(runtime.ribbon.services, 'parameters', () => propsRef.current);
    const { enableRefresh, enableSave, enableDiscard, ...ribbonProps } = props;

    useEffect(() => () => removeRef.current?.(), []);

    const onSetup = (ribbon: IRibbon) => {
        removeRef.current = runtime.ribbon.services.provide('ribbon', ribbon);
    };

    return <SharedRibbon.Root {...ribbonProps} disabled={props.disabled || provider.isLoading()} align={region === 'end' ? 'end' : 'start'} className={getClassNames([styles.datasetControlRibbon, props.className])} onSetup={onSetup} />;
};
