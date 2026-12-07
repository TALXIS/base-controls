import React from 'react';
import { initializeIcons, ITheme } from '@fluentui/react';
import { IStateStore, StateProvider } from '@core';
import { ILabelsProviderSource, LabelsProvider } from '@labels';
import { IPcfContextProviderProps, PcfContextProvider } from '@pcf';
import { AppThemeProvider } from '@theme';

export interface IAppProps {
    /** Filled in with stand-ins for whatever it lacks; a sample context when left out. */
    context?: ComponentFramework.Context<any>;
    /** Used for the sample context when there is no Xrm. */
    userSettings?: IPcfContextProviderProps['userSettings'];
    /** A fresh in-memory store when left out. */
    stateStore?: IStateStore;
    /** The strings, as labels to merge or a service shared with the host. */
    labels?: ILabelsProviderSource;
    /** The application's theme, which dialogs, menus and other surfaces are drawn in. */
    appTheme?: ITheme;
    /** Put on the box painted in the application's theme. */
    className?: string;
    children?: React.ReactNode;
}

const NO_LABELS: ILabelsProviderSource = { labels: {} };
let areIconsInitialized = false;

/** Gives a tree the PCF context, state store, theme and strings every control needs. */
export const App = (props: IAppProps) => {
    if (!areIconsInitialized) {
        initializeIcons();
        areIconsInitialized = true;
    }
    return <PcfContextProvider context={props.context} userSettings={props.userSettings}>
        <StateProvider store={props.stateStore}>
            <AppThemeProvider theme={props.appTheme} className={props.className}>
                <LabelsProvider {...props.labels ?? NO_LABELS}>{props.children}</LabelsProvider>
            </AppThemeProvider>
        </StateProvider>
    </PcfContextProvider>;
};
