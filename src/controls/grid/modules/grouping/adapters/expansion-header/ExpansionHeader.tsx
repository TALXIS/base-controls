import { useRerender } from "@core";
import { useLabels } from "@labels";
import { useGridModule } from "../../../../useGridModule";
import { HeaderRoot, IColumnHeaderParams } from "../../../../adapters/column-header/root/HeaderRoot";
import { HeaderThemeAdapter } from "../../../../adapters/column-header/theme/HeaderThemeAdapter";
import { GRID_GROUPING_LABELS } from "../../labels";
import { IExpansionHeaderComponents } from "./components";
import { GroupingUi } from "../../ui";

export interface IExpansionHeaderProps extends IColumnHeaderParams {
    components?: IExpansionHeaderComponents;
}

/** Opens and closes the groups a level at a time. */
export const ExpansionHeader = (props: IExpansionHeaderProps) => {
    //the grouping module is loaded wherever this header draws
    const grouping = useGridModule('grouping');
    const labels = useLabels(GRID_GROUPING_LABELS);
    const { rerender } = useRerender();
    const expandedLevel = grouping.getExpandedLevel();

    const onStepLevel = (step: number) => {
        grouping.setExpandedLevel(expandedLevel + step);
        rerender();
    };

    //no container: it draws the menu button this column lacks
    return <HeaderRoot {...props}>
        <HeaderThemeAdapter>
            <GroupingUi.ExpandCollapse
                expandTitle={labels.get('gridGrouping.expandLevel')}
                collapseTitle={labels.get('gridGrouping.collapseLevel')}
                canExpand={expandedLevel < grouping.getDeepestLevel()}
                canCollapse={expandedLevel >= 0}
                onExpand={() => onStepLevel(1)}
                onCollapse={() => onStepLevel(-1)}
                components={props.components?.expandCollapse} />
        </HeaderThemeAdapter>
    </HeaderRoot>;
};
