import { ComponentProps, useMemo } from "react";
import { WrapCompactProvider } from "@ui";
import { DatasetControl } from "@controls/dataset-control";
import { css } from "@fluentui/react";
import { ISelectorFrameComponents, SelectorFrameComponents } from "./components";
import { getSelectorFrameStyles } from "./styles";

/** The slots that fit a dataset control's parts into the frame. */
export interface ISelectorFrameParts {
    header: NonNullable<ComponentProps<typeof DatasetControl.Ui.Header>['components']>;
    quickFind: NonNullable<ComponentProps<typeof DatasetControl.Ui.QuickFind>['components']>;
}

export interface ISelectorFrameProps {
    /** Handed the slots the dataset control's parts take. */
    children: (parts: ISelectorFrameParts) => React.ReactNode;
    components?: Partial<ISelectorFrameComponents>;
}

/** The fixed-size box a record selector's search, list and paging are drawn in. */
export const SelectorFrame = (props: ISelectorFrameProps) => {
    const components = { ...SelectorFrameComponents, ...props.components };
    const styles = useMemo(() => getSelectorFrameStyles(), []);
    const parts = useMemo((): ISelectorFrameParts => ({
        header: { onRender: headerProps => <WrapCompactProvider {...headerProps} className={css(headerProps.className, styles.header)} /> },
        quickFind: { onRender: quickFindProps => <DatasetControl.Ui.QuickFind.Box {...quickFindProps} className={css(quickFindProps.className, styles.quickFind)} /> },
    }), [styles]);

    return components.onRender({ className: styles.root, children: props.children(parts) });
};
