import React, { useMemo } from 'react';
import { ITheme } from '@fluentui/react';
import { ErrorBoundary, StateProvider, StateStore } from '@core';
import { getDefinedLabelKeys, Labels, LabelsProvider } from '@labels';
import { PcfHostContextProvider } from '@pcf';
import { AppThemeContext, createThemeBuilder, ThemeContext } from '@theme';
import { initializeAppIcons } from '@app';
import { ErrorMessageBar, IErrorMessageBarComponents } from '@ui';

export interface IPcfAppProps {
    context: ComponentFramework.Context<any>;
    /** The dictionary `init` was given; the controls below keep their state in it. */
    state?: ComponentFramework.Dictionary;
    /** `error` is handed to the `ErrorMessageBar` that draws what `children` throw. */
    components?: { error?: Partial<IErrorMessageBarComponents> };
    children?: React.ReactNode;
}

/** The root every PCF renders in, which draws no element of its own. */
export const PcfApp = (props: IPcfAppProps) => {
    initializeAppIcons();
    const { context } = props;
    const stateStore = useMemo(() => props.state && new StateStore({ state: props.state }), [props.state]);
    const labels = useMemo(() => getResourceLabels(context.resources), [context.resources]);
    const theme = useMemo(() => createThemeBuilder(context.fluentDesignLanguage && { fluentDesignLanguage: context.fluentDesignLanguage }).getTheme(), [context.fluentDesignLanguage]);
    const applicationTheme = useMemo(() => getApplicationTheme(context.fluentDesignLanguage), [context.fluentDesignLanguage]);

    return <PcfHostContextProvider context={context}>
        <StateProvider store={stateStore}>
            <AppThemeContext.Provider value={applicationTheme}>
                <LabelsProvider labels={labels}>
                    <ThemeContext theme={theme}>
                        <ErrorBoundary fallback={error => <ErrorMessageBar.Root {...error} components={props.components?.error} />}>
                            {props.children}
                        </ErrorBoundary>
                    </ThemeContext>
                </LabelsProvider>
            </AppThemeContext.Provider>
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
