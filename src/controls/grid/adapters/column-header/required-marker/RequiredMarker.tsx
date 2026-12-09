import { useGridColumnHeader } from "../root/context";
import { IRequiredMarkerComponents } from "../../../ui/column-header/required-marker";
import { GridUi } from "../../../ui";

export interface IRequiredMarkerProps {
    components?: Partial<IRequiredMarkerComponents>;
}

/** What says the column asks for a value. */
export const RequiredMarker = (props: IRequiredMarkerProps) => {
    const header = useGridColumnHeader();

    return <GridUi.ColumnHeader.RequiredMarker isRequired={header.isRequired()} components={props.components} />;
};
