import { CommandBar, ICommandBarProps } from "@legacy";
import { IDatasetControlUiPageNumberFieldComponents } from "./page-number-field";

/** The replaceable pieces of the pagination. */
export interface IDatasetControlUiPaginationComponents {
    /** The paging buttons, as the command bar's `items`. */
    onRender: (props: ICommandBarProps) => JSX.Element | null;
    /** The box holding the page text, the page number field and the page count. */
    onRenderPageNumber: (props: React.HTMLAttributes<HTMLDivElement>) => JSX.Element | null;
    /** The text before the page number field. */
    onRenderPageText: (props: React.HTMLAttributes<HTMLSpanElement>) => JSX.Element | null;
    /** The text after the page number field; not drawn when the count is unknown. */
    onRenderPageCount: (props: React.HTMLAttributes<HTMLSpanElement>) => JSX.Element | null;
    /** The slots of the page number field. */
    pageNumberField?: Partial<IDatasetControlUiPageNumberFieldComponents>;
}

/** The defaults for {@link IDatasetControlUiPaginationComponents}. */
export const DatasetControlUiPaginationComponents: IDatasetControlUiPaginationComponents = {
    onRender: props => <CommandBar {...props} />,
    onRenderPageNumber: props => <div {...props} />,
    onRenderPageText: props => <span {...props} />,
    onRenderPageCount: props => <span {...props} />,
};
