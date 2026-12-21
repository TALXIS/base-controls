import { useGridColumnHeader } from "../root/context";
import { IHeaderContentComponents } from "../../../ui/column-header/content";
import { GridUi } from "../../../ui";

export interface IHeaderContentProps {
    children?: React.ReactNode;
    components?: Partial<IHeaderContentComponents>;
}

/** What the header says the column is: wrap it around the label and what stands with it. */
export const HeaderContent = (props: IHeaderContentProps) => {
    const header = useGridColumnHeader();

    return <GridUi.ColumnHeader.Content alignment={header.getAlignment()} components={props.components}>{props.children}</GridUi.ColumnHeader.Content>;
};
