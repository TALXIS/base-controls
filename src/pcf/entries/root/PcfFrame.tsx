import React, { useMemo } from 'react';
import { createIsolatedComponent, IIsolatedComponentProps } from '@controls/isolated-frame';
import { useLabels } from '@labels';
import { NotificationMessageBar } from '@ui';
import { PCF_FRAME_LABELS } from './labels';
import { PcfRoot } from './PcfRoot';
import { getPcfFrameStyles } from './styles';

/** What `PcfEntry` hands every frame. */
export interface IPcfFrameProps {
    context: ComponentFramework.Context<any>;
    /** The PCF's `Height` input. */
    height?: string;
    /** Where the controls keep their state, such as the open view, for the next mount. */
    state?: ComponentFramework.Dictionary;
    /** Shows a message instead of the content while the form's record is not saved yet. */
    isUnsavedRecord?: boolean;
}

export type PcfFrameHost<TProps extends IPcfFrameProps = IPcfFrameProps> = React.ComponentType<TProps & IIsolatedComponentProps>;

/**
 * Declares the iframe a PCF renders its content in, under `PcfRoot`; call it at module level.
 *
 * @param key Unique within the bundle.
 * @param Content Drawn once the form's record is saved.
 */
export const createPcfFrame = <TProps extends IPcfFrameProps = IPcfFrameProps>(key: string, Content: React.ComponentType<TProps>): PcfFrameHost<TProps> =>
    createIsolatedComponent<TProps>(key, props => <PcfFrame {...props} content={Content} />, {
        //the Dataverse calls inside the frame read the form's Xrm
        prepareWindow: frameWindow => Object.assign(frameWindow, { Xrm: (window as Window & { Xrm?: unknown }).Xrm }),
    });

const PcfFrame = <TProps extends IPcfFrameProps,>(props: TProps & { content: React.ComponentType<TProps> }) => {
    const { content: Content, ...contentProps } = props;
    const styles = useMemo(() => getPcfFrameStyles(), []);
    return <PcfRoot context={props.context} state={props.state} className={styles.frameRoot}>
        {props.isUnsavedRecord ? <PcfUnsavedRecord /> : <Content {...contentProps as unknown as TProps} />}
    </PcfRoot>;
};

/** Tells the user to save the form's record before its related data can show. */
export const PcfUnsavedRecord = () => {
    const labels = useLabels(PCF_FRAME_LABELS);
    return <NotificationMessageBar.Root messages={[{ level: 'INFO', text: labels.get('pcfFrame.unsavedRecord') }]} />;
};
