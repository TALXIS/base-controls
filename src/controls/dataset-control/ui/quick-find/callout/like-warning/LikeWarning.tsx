import { useMemo } from "react";
import { DatasetControlUiQuickFindLikeWarningComponents, IDatasetControlUiQuickFindLikeWarningComponents } from "./components";
import { getDatasetControlUiQuickFindLikeWarningStyles } from "./styles";

export interface IDatasetControlUiQuickFindLikeWarningProps {
    text: string;
    components?: Partial<IDatasetControlUiQuickFindLikeWarningComponents>;
}

/** Shown while the query starts with a wildcard. */
export const DatasetControlUiQuickFindLikeWarning = (props: IDatasetControlUiQuickFindLikeWarningProps) => {
    const styles = useMemo(() => getDatasetControlUiQuickFindLikeWarningStyles(), []);
    const components = { ...DatasetControlUiQuickFindLikeWarningComponents, ...props.components };
    return components.onRender({
        className: styles.likeWarning,
        children: <>
            {components.onRenderIcon({ className: styles.icon })}
            {components.onRenderText({ className: styles.text, text: props.text })}
        </>,
    });
};
