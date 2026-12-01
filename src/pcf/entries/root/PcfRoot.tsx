import React, { useMemo } from 'react';
import { initializeIcons, ITheme } from '@fluentui/react';
import { StateProvider, StateStore } from '@core';
import { getDefinedLabelKeys, Labels, LabelsProvider } from '@labels';
import { PcfContextProvider } from '@pcf';
import { AppThemeContext, createThemeBuilder, ThemeProvider } from '@theme';

export interface IPcfRootProps {
    context: ComponentFramework.Context<any>;
    /** The dictionary `init` was given; the controls below keep their state in it. */
    state?: ComponentFramework.Dictionary;
    className?: string;
    children?: React.ReactNode;
}

let areIconsInitialized = false;

/** Gives a tree a PCF renders on its own the PCF context, state, themes and strings it was handed. */
export const PcfRoot = (props: IPcfRootProps) => {
    const { context } = props;
    if (!areIconsInitialized) {
        initializeIcons();
        areIconsInitialized = true;
    }
    const stateStore = useMemo(() => props.state && new StateStore({ state: props.state }), [props.state]);
    const labels = useMemo(() => getResourceLabels(context.resources), [context.resources]);
    const theme = useMemo(() => createThemeBuilder(context.fluentDesignLanguage && { fluentDesignLanguage: context.fluentDesignLanguage }).getTheme(), [context.fluentDesignLanguage]);
    const applicationTheme = useMemo(() => getApplicationTheme(context.fluentDesignLanguage), [context.fluentDesignLanguage]);

    return <PcfContextProvider context={context}>
        <StateProvider store={stateStore}>
            <AppThemeContext.Provider value={applicationTheme}>
                <ThemeProvider theme={theme} className={props.className}>
                    <LabelsProvider labels={labels}>{props.children}</LabelsProvider>
                </ThemeProvider>
            </AppThemeContext.Provider>
        </StateProvider>
    </PcfContextProvider>;
};

//a resource that lacks a key hands the key back
const getResourceLabels = (resources: ComponentFramework.Resources): Labels => {
    const entries = getDefinedLabelKeys().map(key => [key, resources.getString(key)] as const);
    return Object.fromEntries(entries.filter(([key, value]) => value && value !== key));
};

//a host may hand its application's theme along with the tokens, for surfaces such as menus and dialogs
const getApplicationTheme = (fluentDesignLanguage?: ComponentFramework.FluentDesignState & { applicationTheme?: ITheme }): ITheme =>
    fluentDesignLanguage?.applicationTheme ?? createThemeBuilder().getTheme();
