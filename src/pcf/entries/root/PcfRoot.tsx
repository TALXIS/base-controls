import React, { useMemo } from 'react';
import { ITheme } from '@fluentui/react';
import { StateStore } from '@core';
import { getDefinedLabelKeys, Labels } from '@labels';
import { createThemeBuilder, ThemeContext } from '@theme';
import { App } from '@app';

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
    const { context } = props;
    const stateStore = useMemo(() => props.state && new StateStore({ state: props.state }), [props.state]);
    const labels = useMemo(() => getResourceLabels(context.resources), [context.resources]);
    const theme = useMemo(() => createThemeBuilder(context.fluentDesignLanguage && { fluentDesignLanguage: context.fluentDesignLanguage }).getTheme(), [context.fluentDesignLanguage]);
    const applicationTheme = useMemo(() => getApplicationTheme(context.fluentDesignLanguage), [context.fluentDesignLanguage]);

    return <App context={context} stateStore={stateStore} labels={{ labels }} appTheme={applicationTheme} className={props.className}>
        <ThemeContext theme={theme}>{props.children}</ThemeContext>
    </App>;
};

//a resource that lacks a key hands the key back
const getResourceLabels = (resources: ComponentFramework.Resources): Labels => {
    const entries = getDefinedLabelKeys().map(key => [key, resources.getString(key)] as const);
    return Object.fromEntries(entries.filter(([key, value]) => value && value !== key));
};

//a host may hand its application's theme along with the tokens, for surfaces such as menus and dialogs
const getApplicationTheme = (fluentDesignLanguage?: ComponentFramework.FluentDesignState & { applicationTheme?: ITheme }): ITheme =>
    fluentDesignLanguage?.applicationTheme ?? createThemeBuilder().getTheme();
