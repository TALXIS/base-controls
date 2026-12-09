import { FormUi } from "../../ui";
import type { IColumnProps as IUiColumnProps } from "../../ui/column";

/** Props for `Form.Column`. */
export interface IColumnProps extends IUiColumnProps { }

/** A column of sections inside a tab. */
export const Column = (props: IColumnProps) => {
    return <FormUi.Column {...props} />;
};
