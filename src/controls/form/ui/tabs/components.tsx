import { FormUiPivot } from "./pivot";

/** One header in the strip. */
export interface IFormUiTabsItem {
    id: string;
    label: string;
}

/** What the tab strip is handed. */
export interface IFormUiTabsRenderProps {
    tabs: IFormUiTabsItem[];
    selectedTabId: string;
    /** The selected tab's content. */
    children?: React.ReactNode;
    onSelect: (tabId: string) => void;
}

/** The replaceable pieces of the tabs. */
export interface IFormUiTabsComponents {
    /** The headers and the selected tab's content. */
    onRender: (props: IFormUiTabsRenderProps) => JSX.Element | null;
}

/** The defaults for {@link IFormUiTabsComponents}. */
export const FormUiTabComponents: IFormUiTabsComponents = {
    onRender: props => <FormUiPivot {...props} />,
};
