import { useEffect, useMemo, useState } from "react";
import { ErrorBoundary } from "@core";
import { ErrorState } from "@ui";
import { IIsolatedFrameParameters, IsolatedFrame } from "../../runtime/IsolatedFrame";
import { IsolatedFrameUi } from "../../ui";

export interface IHostProps {
    parameters: IIsolatedFrameParameters;
    contentProps: object;
    className?: string;
    title?: string;
    height?: string;
}

interface IIsolatedFrameViewProps extends IHostProps {
    onLoadFailed: (error: unknown) => void;
}

/** Draws the iframe an `IsolatedFrame` runs in, and shows in its place why it failed to load. */
export const Host = (props: IHostProps) => {
    const [loadError, setLoadError] = useState<unknown>();
    const [attempt, setAttempt] = useState(0);

    const onRetry = () => {
        setLoadError(undefined);
        setAttempt(attempt => attempt + 1);
    };

    return <ErrorBoundary error={loadError} onRetry={onRetry} fallback={error => <ErrorState.Root {...error} />}>
        <IsolatedFrameView key={attempt} {...props} onLoadFailed={setLoadError} />
    </ErrorBoundary>;
};

//remounted on every retry, so each attempt starts with a fresh iframe
const IsolatedFrameView = (props: IIsolatedFrameViewProps) => {
    const frame = useMemo(() => new IsolatedFrame({ ...props.parameters, height: props.height }), []);

    useEffect(() => frame.render(props.contentProps));
    useEffect(() => () => frame.destroy(), []);

    const onLoad = async (iframe: HTMLIFrameElement) => {
        try {
            await frame.load(iframe);
        }
        catch (error) {
            props.onLoadFailed(error);
        }
    };

    return <IsolatedFrameUi.Frame onLoad={onLoad} title={props.title} className={props.className} height={props.height} />;
};
