import { useTheme } from "@theme";
import { useMemo, useRef, useState } from "react";
import { IErrorCalloutProps, ErrorCallout } from "../error-callout";
import { ISaveIndicatorComponents, SaveIndicatorComponents } from "./components";
import { getSaveIndicatorStyles } from "./styles";
import { IndicatorBox } from "./box";
import { IndicatorStatus } from "./status";

export type ISaveIndicatorState = 'saving' | 'succeeded' | 'failed';

export interface ISaveIndicatorProps {
    state: ISaveIndicatorState;
    /** What the callout says when the save failed. */
    errorCallout?: Omit<IErrorCalloutProps, 'anchor' | 'onDismiss'>;
    components?: Partial<ISaveIndicatorComponents>;
}

const SaveIndicatorRoot = (props: ISaveIndicatorProps) => {
    const { state, errorCallout } = props;
    const rootRef = useRef<HTMLDivElement>(null);
    const theme = useTheme();
    const styles = useMemo(() => getSaveIndicatorStyles(theme), [theme]);
    const components = { ...SaveIndicatorComponents, ...props.components };
    const [isErrorCalloutVisible, setIsErrorCalloutVisible] = useState<boolean>(false);

    return components.onRender({
        rootRef: rootRef,
        className: styles.root,
        children: <>
            {components.onRenderStatus({ className: styles.status, state: state, onToggleErrors: () => setIsErrorCalloutVisible(state === 'failed' && !isErrorCalloutVisible) })}
            {isErrorCalloutVisible && state === 'failed' && errorCallout && <ErrorCallout
                {...errorCallout}
                anchor={rootRef}
                onDismiss={() => setIsErrorCalloutVisible(false)} />}
        </>,
    });
};

/** What a row says about its last save. */
export const SaveIndicator = Object.assign(SaveIndicatorRoot, {
    /** The box the error callout points at. */
    Box: IndicatorBox,
    /** The spinner, or the icon button that opens the errors. */
    Status: IndicatorStatus,
});
