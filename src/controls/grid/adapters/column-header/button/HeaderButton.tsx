import { useGridColumnHeader } from "../root/context";
import { IHeaderButtonComponents } from "../../../ui/column-header/button";
import { GridUi } from "../../../ui";

export interface IHeaderButtonProps {
    children?: React.ReactNode;
    components?: Partial<IHeaderButtonComponents>;
}

/** What the header opens its menu with: wrap it around the name and the adornments. */
export const HeaderButton = (props: IHeaderButtonProps) => {
    const header = useGridColumnHeader();

    return <GridUi.ColumnHeader.Button
        title={header.getTitle()}
        onOpenMenu={() => header.openMenu()}
        components={props.components}>
        {props.children}
    </GridUi.ColumnHeader.Button>;
};
