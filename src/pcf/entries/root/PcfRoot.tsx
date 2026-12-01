import React, { useMemo } from 'react';
import { initializeIcons } from '@fluentui/react';
import { StateProvider, StateStore } from '@core';
import { getDefinedLabelKeys, Labels, LabelsProvider } from '@labels';
import { PcfContextProvider } from '@pcf';
import { AppThemeProvider, createThemeBuilder } from '@theme';

export interface IPcfRootProps {
    context: ComponentFramework.Context<any>;
    /** The dictionary `init` was given; the controls below keep their state in it. */
    state?: ComponentFramework.Dictionary;
    /** Laid over the strings read from the context's resources. */
    labels?: Labels;
    className?: string;
    children?: React.ReactNode;
}

let areIconsInitialized = false;

/** Gives a tree a PCF renders on its own the PCF context, state, theme and strings it was handed. */
export const PcfRoot = (props: IPcfRootProps) => {
    const { context } = props;
    if (!areIconsInitialized) {
        initializeIcons();
        areIconsInitialized = true;
    }
    const stateStore = useMemo(() => props.state && new StateStore({ state: props.state }), [props.state]);
    const resourceLabels = useMemo(() => getResourceLabels(context.resources), [context.resources]);
    const labels = useMemo(() => ({ ...resourceLabels, ...props.labels }), [resourceLabels, props.labels]);
    const theme = useMemo(() => createThemeBuilder(context.fluentDesignLanguage && { fluentDesignLanguage: context.fluentDesignLanguage }).getTheme(), [context.fluentDesignLanguage]);

    return <PcfContextProvider context={context}>
        <StateProvider store={stateStore}>
            <AppThemeProvider theme={theme} className={props.className}>
                <LabelsProvider labels={labels}>{props.children}</LabelsProvider>
            </AppThemeProvider>
        </StateProvider>
    </PcfContextProvider>;
};

//a resource that lacks a key hands the key back
const getResourceLabels = (resources: ComponentFramework.Resources): Labels => {
    const entries = getDefinedLabelKeys().map(key => [key, resources.getString(key)] as const);
    return Object.fromEntries(entries.filter(([key, value]) => value && value !== key));
};
