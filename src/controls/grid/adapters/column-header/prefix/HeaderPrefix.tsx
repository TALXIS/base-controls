import { renderAdornments } from "../renderer/adornments";
import { useGridColumnHeader } from "../root/context";
import { IHeaderPrefixComponents } from "../../../ui/column-header/prefix";
import { GridUi } from "../../../ui";

export interface IHeaderPrefixProps {
    components?: Partial<IHeaderPrefixComponents>;
}

/** What the modules draw before what names the column. */
export const HeaderPrefix = (props: IHeaderPrefixProps) => {
    const header = useGridColumnHeader();

    return <GridUi.ColumnHeader.Prefix alignment={header.getAlignment()} components={props.components}>
        {renderAdornments(header.getAdornments('prefix'))}
    </GridUi.ColumnHeader.Prefix>;
};
