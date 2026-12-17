import React, { useMemo } from 'react';
import { createIsolatedComponent, IIsolatedComponentProps } from '@controls/isolated-frame';
import { ThemeProvider } from '@theme';
import type { IPcfReactEntryProps } from './PcfReactEntry';
import { IPcfAppProps, PcfApp } from './PcfApp';
import { getPcfReactEntryStyles } from './styles';

interface IHostWindow extends Window {
    /** Set by the Portal. */
    TALXIS?: { Portal?: unknown };
}

interface IPcfFrameComponentsProps {
    components?: IPcfAppProps['components'];
}

/** An iframe made by `createPcfFrame`, rendered by the host page. */
export type PcfFrameHost<TProps extends IPcfReactEntryProps<any, any> = IPcfReactEntryProps> = React.ComponentType<TProps & IPcfFrameComponentsProps & IIsolatedComponentProps>;

/**
 * Declares the iframe a PCF renders its content in, under `PcfApp`; call it at module level.
 *
 * @param key Unique within the bundle.
 */
export const createPcfFrame = <TProps extends IPcfReactEntryProps<any, any> = IPcfReactEntryProps>(key: string, Content: React.ComponentType<TProps>): PcfFrameHost<TProps> =>
    createIsolatedComponent<TProps & IPcfFrameComponentsProps>(key, props => <PcfFrame {...props} content={Content} />, {
        prepareWindow: frameWindow => {
            //the Dataverse calls inside the frame read the form's Xrm
            Object.assign(frameWindow, { Xrm: window.Xrm });
            const portal = (window as IHostWindow).TALXIS?.Portal;
            if (portal) {
                //how the client library knows it is in the Portal
                Object.assign(frameWindow, { TALXIS: { Portal: portal } });
            }
        },
    });

const PcfFrame = <TProps extends IPcfReactEntryProps<any, any>,>(props: TProps & IPcfFrameComponentsProps & { content: React.ComponentType<TProps> }) => {
    const { content: Content, components, ...contentProps } = props;
    const styles = useMemo(() => getPcfReactEntryStyles(), []);
    return <PcfApp context={props.context} state={props.state} components={components}>
        <ThemeProvider className={styles.frameRoot}>
            <Content {...contentProps as unknown as TProps} />
        </ThemeProvider>
    </PcfApp>;
};
