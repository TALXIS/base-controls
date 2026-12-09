import { FormUi } from "../../ui";
import type { ITabsProps as IUiTabsProps } from "../../ui/tabs";

/** Props for `Form.Tabs`. */
export interface ITabsProps extends IUiTabsProps { }

/** The tab strip with the expanded tab's content. */
export const Tabs = (props: ITabsProps) => {
    return <FormUi.Tabs {...props} />;
};
