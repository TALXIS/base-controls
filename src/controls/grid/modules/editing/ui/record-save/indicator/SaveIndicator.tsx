import { useTheme } from "@theme";
import { useMemo, useRef, useState } from "react";
import { IRecordSaveUiErrorCalloutProps, RecordSaveUiErrorCallout } from "../error-callout";
import { IRecordSaveUiIndicatorComponents, RecordSaveUiIndicatorComponents } from "./components";
import { getRecordSaveUiIndicatorStyles } from "./styles";

export type IRecordSaveUiIndicatorState = 'saving' | 'succeeded' | 'failed';

export interface IRecordSaveUiIndicatorProps {
    state: IRecordSaveUiIndicatorState;
    /** What the callout says when the save failed. */
    errorCallout?: Omit<IRecordSaveUiErrorCalloutProps, 'anchor' | 'onDismiss'>;
    components?: Partial<IRecordSaveUiIndicatorComponents>;
}

/** What a row says about its last save. */
export const RecordSaveUiIndicator = (props: IRecordSaveUiIndicatorProps) => {
    const { state, errorCallout } = props;
    const rootRef = useRef<HTMLDivElement>(null);
    const theme = useTheme();
    const styles = useMemo(() => getRecordSaveUiIndicatorStyles(theme), [theme]);
    const components = { ...RecordSaveUiIndicatorComponents, ...props.components };
    const [isErrorCalloutVisible, setIsErrorCalloutVisible] = useState<boolean>(false);

    return components.onRender({
        rootRef: rootRef,
        className: styles.root,
        children: <>
            {components.onRenderStatus({ className: styles.status, state: state, onToggleErrors: () => setIsErrorCalloutVisible(state === 'failed' && !isErrorCalloutVisible) })}
            {isErrorCalloutVisible && state === 'failed' && errorCallout && <RecordSaveUiErrorCallout
                {...errorCallout}
                anchor={rootRef}
                onDismiss={() => setIsErrorCalloutVisible(false)} />}
        </>,
    });
};
