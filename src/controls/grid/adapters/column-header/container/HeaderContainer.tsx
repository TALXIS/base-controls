import { useGridColumnHeader } from "../root/context";
import { IHeaderContainerComponents } from "../../../ui/column-header/container";
import { GridUi } from "../../../ui";

export interface IHeaderContainerProps {
    children?: React.ReactNode;
    components?: Partial<IHeaderContainerComponents>;
}

/** What the header is drawn in: wrap it around the name and the adornments. */
export const HeaderContainer = (props: IHeaderContainerProps) => {
    const header = useGridColumnHeader();

    return <GridUi.ColumnHeader.Container
        title={header.getTitle()}
        onOpenMenu={() => header.openMenu()}
        components={props.components}>
        {props.children}
    </GridUi.ColumnHeader.Container>;
};
