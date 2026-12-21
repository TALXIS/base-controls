import { useMemo } from "react";
import { ExpandCollapseComponents, IExpandCollapseComponents } from "./components";
import { getExpandCollapseStyles } from "./styles";
import { CollapseButton } from "./button";

export interface IExpandCollapseProps {
    expandTitle: string;
    collapseTitle: string;
    canExpand: boolean;
    canCollapse: boolean;
    onExpand: () => void;
    onCollapse: () => void;
    components?: Partial<IExpandCollapseComponents>;
}

const ExpandCollapseRoot = (props: IExpandCollapseProps) => {
    const styles = useMemo(() => getExpandCollapseStyles(), []);
    const components = { ...ExpandCollapseComponents, ...props.components };

    return components.onRender({
        className: styles.root,
        children: <>
            {components.onRenderButton({ className: styles.button, action: 'expand', title: props.expandTitle, disabled: !props.canExpand, onClick: props.onExpand })}
            {components.onRenderButton({ className: styles.button, action: 'collapse', title: props.collapseTitle, disabled: !props.canCollapse, onClick: props.onCollapse })}
        </>,
    });
};

/** The buttons that open and close the groups a level at a time. */
export const ExpandCollapse = Object.assign(ExpandCollapseRoot, {
    Button: CollapseButton,
});
