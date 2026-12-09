import { FormUi } from "../../ui";
import type { ITabProps as IUiTabProps } from "../../ui/tab";

/** Props for `Form.Tab`. */
export interface ITabProps extends IUiTabProps { }

/** One tab's columns, laid out by its width. */
export const Tab = (props: ITabProps) => {
    return <FormUi.Tab {...props} />;
};
