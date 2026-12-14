import React, { useMemo } from 'react';
import { createIsolatedComponent, IIsolatedComponentProps } from '@controls/isolated-frame';
import type { IPcfReactEntryProps } from './PcfReactEntry';
import { IPcfAppProps, PcfApp } from './PcfApp';
import { getPcfReactEntryStyles } from './styles';

interface IPcfFrameErrorProps {
    errorComponents?: IPcfAppProps['errorComponents'];
}

export type PcfFrameHost<TProps extends IPcfReactEntryProps<any, any> = IPcfReactEntryProps> = React.ComponentType<TProps & IPcfFrameErrorProps & IIsolatedComponentProps>;

/**
 * Declares the iframe a PCF renders its content in, under `PcfApp`; call it at module level.
 *
 * @param key Unique within the bundle.
 */
export const createPcfFrame = <TProps extends IPcfReactEntryProps<any, any> = IPcfReactEntryProps>(key: string, Content: React.ComponentType<TProps>): PcfFrameHost<TProps> =>
    createIsolatedComponent<TProps & IPcfFrameErrorProps>(key, props => <PcfFrame {...props} content={Content} />, {
        //the Dataverse calls inside the frame read the form's Xrm
        prepareWindow: frameWindow => Object.assign(frameWindow, { Xrm: (window as Window & { Xrm?: unknown }).Xrm }),
    });

const PcfFrame = <TProps extends IPcfReactEntryProps<any, any>,>(props: TProps & IPcfFrameErrorProps & { content: React.ComponentType<TProps> }) => {
    const { content: Content, errorComponents, ...contentProps } = props;
    const styles = useMemo(() => getPcfReactEntryStyles(), []);
    return <PcfApp context={props.context} state={props.state} className={styles.frameRoot} errorComponents={errorComponents}>
        <Content {...contentProps as unknown as TProps} />
    </PcfApp>;
};
