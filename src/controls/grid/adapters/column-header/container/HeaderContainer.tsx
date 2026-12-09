import { useGridColumnHeader } from "../root/context";
import { ColumnHeaderUi, IColumnHeaderUiContainerComponents } from "../../../ui/column-header";

export interface IColumnHeaderContainerProps {
    children?: React.ReactNode;
    components?: Partial<IColumnHeaderUiContainerComponents>;
}

/** What the header is drawn in: wrap it around the name and the adornments. */
export const ColumnHeaderContainer = (props: IColumnHeaderContainerProps) => {
    const header = useGridColumnHeader();

    return <ColumnHeaderUi.Container
        title={header.getTitle()}
        onOpenMenu={() => header.openMenu()}
        components={props.components}>
        {props.children}
    </ColumnHeaderUi.Container>;
};
