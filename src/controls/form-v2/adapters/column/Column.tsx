import { FormV2Ui } from "../../ui";
import type { IColumnProps as IUiColumnProps } from "../../ui/column";

/** Props for `FormV2.Column`. */
export interface IColumnProps extends IUiColumnProps { }

/** A column of sections inside a tab. */
export const Column = (props: IColumnProps) => {
    return <FormV2Ui.Column {...props} />;
};
