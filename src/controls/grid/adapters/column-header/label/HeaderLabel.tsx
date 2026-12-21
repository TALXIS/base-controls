import { useGridColumnHeader } from "../root/context";
import { IHeaderLabelComponents } from "../../../ui/column-header/label";
import { GridUi } from "../../../ui";

export interface IHeaderLabelProps {
    components?: Partial<IHeaderLabelComponents>;
}

/** What the column is called. */
export const HeaderLabel = (props: IHeaderLabelProps) => {
    const header = useGridColumnHeader();

    return <GridUi.ColumnHeader.Label name={header.getName()} components={props.components} />;
};
