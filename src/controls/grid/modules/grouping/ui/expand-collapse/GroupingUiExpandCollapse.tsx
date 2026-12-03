import { useMemo } from "react";
import { GroupingUiExpandCollapseComponents, IGroupingUiExpandCollapseComponents } from "./components";
import { getGroupingUiExpandCollapseStyles } from "./styles";

export interface IGroupingUiExpandCollapseProps {
    expandTitle: string;
    collapseTitle: string;
    canExpand: boolean;
    canCollapse: boolean;
    onExpand: () => void;
    onCollapse: () => void;
    components?: Partial<IGroupingUiExpandCollapseComponents>;
}

/** The buttons that open and close the groups a level at a time. */
export const GroupingUiExpandCollapse = (props: IGroupingUiExpandCollapseProps) => {
    const styles = useMemo(() => getGroupingUiExpandCollapseStyles(), []);
    const components = { ...GroupingUiExpandCollapseComponents, ...props.components };

    return components.onRender({
        className: styles.root,
        children: <>
            {components.onRenderButton({ className: styles.button, action: 'expand', title: props.expandTitle, disabled: !props.canExpand, onClick: props.onExpand })}
            {components.onRenderButton({ className: styles.button, action: 'collapse', title: props.collapseTitle, disabled: !props.canCollapse, onClick: props.onCollapse })}
        </>,
    });
};
