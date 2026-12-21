import { useMemo } from "react";
import { IFilterButtonsComponents, FilterButtonsComponents } from "./components";
import { getFilterButtonsStyles } from "./styles";
import { ApplyButton } from "./apply-button";
import { ClearButton } from "./clear-button";

export interface IFilterButtonsProps {
    applyText: string;
    clearText: string;
    isClearDisabled: boolean;
    onApply: () => void;
    onClear: () => void;
    components?: Partial<IFilterButtonsComponents>;
}

const FilterButtonsRoot = (props: IFilterButtonsProps) => {
    const styles = useMemo(() => getFilterButtonsStyles(), []);
    const components = { ...FilterButtonsComponents, ...props.components };
    return components.onRender({
        className: styles.buttons,
        children: <>
            {components.onRenderApplyButton({ text: props.applyText, onApply: props.onApply })}
            {components.onRenderClearButton({ text: props.clearText, disabled: props.isClearDisabled, onClear: props.onClear })}
        </>,
    });
};

/** The filter's Apply and Clear. */
export const FilterButtons = Object.assign(FilterButtonsRoot, {
    /** A primary button that applies the filter. */
    ApplyButton,
    /** A default button that clears what the filter compares with. */
    ClearButton,
});
