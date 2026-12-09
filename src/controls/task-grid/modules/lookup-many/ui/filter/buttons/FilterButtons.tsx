import { useMemo } from "react";
import { ILookupManyUiFilterButtonsComponents, LookupManyUiFilterButtonsComponents } from "./components";
import { getLookupManyUiFilterButtonsStyles } from "./styles";

export interface ILookupManyUiFilterButtonsProps {
    applyText: string;
    clearText: string;
    isClearDisabled: boolean;
    onApply: () => void;
    onClear: () => void;
    components?: Partial<ILookupManyUiFilterButtonsComponents>;
}

/** The filter's Apply and Clear. */
export const LookupManyUiFilterButtons = (props: ILookupManyUiFilterButtonsProps) => {
    const styles = useMemo(() => getLookupManyUiFilterButtonsStyles(), []);
    const components = { ...LookupManyUiFilterButtonsComponents, ...props.components };
    return components.onRender({
        className: styles.buttons,
        children: <>
            {components.onRenderApplyButton({ text: props.applyText, onApply: props.onApply })}
            {components.onRenderClearButton({ text: props.clearText, disabled: props.isClearDisabled, onClear: props.onClear })}
        </>,
    });
};
