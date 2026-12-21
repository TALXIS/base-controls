import { IFieldErrorComponents } from "../../../ui/cell/field-error";
import { useGridField } from "../field/context";
import { useGridCell } from "../root/context";
import { GridUi } from "../../../ui";

export interface IFieldErrorProps {
    components?: Partial<IFieldErrorComponents>;
}

/** What a cell says about a value its record refuses. */
export const FieldError = (props: IFieldErrorProps) => {
    const field = useGridField();
    const cell = useGridCell();

    const { error, errorMessage } = field?.isValid() ?? { error: false, errorMessage: '' };
    return <GridUi.Cell.FieldError message={error ? errorMessage : undefined} alignment={cell.getAlignment()} components={props.components} />;
};
