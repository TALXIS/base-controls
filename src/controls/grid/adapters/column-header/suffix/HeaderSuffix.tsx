import { renderAdornments } from "../renderer/adornments";
import { useGridColumnHeader } from "../root/context";
import { IHeaderSuffixComponents } from "../../../ui/column-header/suffix";
import { GridUi } from "../../../ui";

export interface IHeaderSuffixProps {
    components?: Partial<IHeaderSuffixComponents>;
}

/** What the modules draw after the column's name. */
export const HeaderSuffix = (props: IHeaderSuffixProps) => {
    const header = useGridColumnHeader();

    return <GridUi.ColumnHeader.Suffix components={props.components}>
        {renderAdornments(header.getAdornments('suffix'))}
    </GridUi.ColumnHeader.Suffix>;
};
