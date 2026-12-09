import { useMemo, useState } from "react";
import { DatasetControlUiPageNumberFieldComponents, IDatasetControlUiPageNumberFieldComponents } from "./components";
import { getDatasetControlUiPageNumberFieldStyles } from "./styles";

/** Props for the page number field, as plain UI. */
export interface IDatasetControlUiPageNumberFieldProps {
    /** The page drawn as the current one. */
    pageNumber: number;
    /** Names the field for screen readers. */
    ariaLabel: string;
    /** Disables the field. */
    disabled?: boolean;
    /** Called with the page the user typed, on Enter or when the field loses focus. */
    onMoveTo: (pageNumber: number) => void;
    /** Replacements for its slots. */
    components?: Partial<IDatasetControlUiPageNumberFieldComponents>;
}

/** The current page's number, which the user can overwrite to go to another page. */
export const DatasetControlUiPageNumberField = (props: IDatasetControlUiPageNumberFieldProps) => {
    const components = { ...DatasetControlUiPageNumberFieldComponents, ...props.components };
    const [text, setText] = useState<string>();
    const styles = useMemo(() => getDatasetControlUiPageNumberFieldStyles(), []);

    const commit = () => {
        const pageNumber = Number(text);
        setText(undefined);
        if (text && Number.isInteger(pageNumber) && pageNumber >= 1 && pageNumber !== props.pageNumber) {
            props.onMoveTo(pageNumber);
        }
    };

    return components.onRender({
        className: styles.datasetControlPageNumberField,
        text: text ?? `${props.pageNumber}`,
        pageNumber: props.pageNumber,
        ariaLabel: props.ariaLabel,
        disabled: props.disabled,
        onTextChange: setText,
        onCommit: commit,
        onCancel: () => setText(undefined),
    });
};
