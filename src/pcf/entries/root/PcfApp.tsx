import React, { useMemo } from 'react';
import { ITheme } from '@fluentui/react';
import { StateProvider, StateStore } from '@core';
import { getDefinedLabelKeys, Labels, LabelsProvider } from '@labels';
import { PcfHostContextProvider } from '@pcf';
import { AppThemeProvider, createThemeBuilder, ThemeContext } from '@theme';
import { initializeAppIcons } from '@app';

export interface IPcfRootProps {
    context: ComponentFramework.Context<any>;
    /** The dictionary `init` was given; the controls below keep their state in it. */
    state?: ComponentFramework.Dictionary;
    /** Put on the box painted in the application's theme. */
    className?: string;
    children?: React.ReactNode;
}

/** Gives a tree a PCF renders on its own the PCF context, state, themes and strings it was handed. */
export const PcfRoot = (props: IPcfRootProps) => {
    initializeAppIcons();
    const { context } = props;
    const stateStore = useMemo(() => props.state && new StateStore({ state: props.state }), [props.state]);
    const labels = useMemo(() => getResourceLabels(context.resources), [context.resources]);
    const theme = useMemo(() => createThemeBuilder(context.fluentDesignLanguage && { fluentDesignLanguage: context.fluentDesignLanguage }).getTheme(), [context.fluentDesignLanguage]);
    const applicationTheme = useMemo(() => getApplicationTheme(context.fluentDesignLanguage), [context.fluentDesignLanguage]);

    return <PcfHostContextProvider context={context}>
        <StateProvider store={stateStore}>
            <AppThemeProvider theme={applicationTheme} className={props.className}>
                <LabelsProvider labels={labels}>
                    <ThemeContext theme={theme}>{props.children}</ThemeContext>
                </LabelsProvider>
            </AppThemeProvider>
        </StateProvider>
    </PcfHostContextProvider>;
};

//a resource that lacks a key hands the key back
const getResourceLabels = (resources: ComponentFramework.Resources): Labels => {
    const entries = getDefinedLabelKeys().map(key => [key, resources.getString(key)] as const);
    return Object.fromEntries(entries.filter(([key, value]) => value && value !== key));
};

//a host may hand its application's theme along with the tokens, for surfaces such as menus and dialogs
const getApplicationTheme = (fluentDesignLanguage?: ComponentFramework.FluentDesignState & { applicationTheme?: ITheme }): ITheme =>
    fluentDesignLanguage?.applicationTheme ?? createThemeBuilder().getTheme();
