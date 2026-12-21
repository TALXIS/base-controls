import type { IPageNumberFieldComponents } from "./page-number-field";
import { PaginationButton } from "./button";

/** The page a paging button moves to. */
export type PaginationTarget = 'first' | 'previous' | 'next' | 'last';

/** What a paging button is handed. */
export interface IPaginationButtonRenderProps {
    className: string;
    target: PaginationTarget;
    title: string;
    disabled: boolean;
    onMove: () => void;
}

/** The replaceable pieces of the pagination. */
export interface IPaginationComponents {
    /** The box holding the buttons and the page number. */
    onRender: (props: React.HTMLAttributes<HTMLDivElement>) => JSX.Element | null;
    /** First, previous, next or last; defaults to `DatasetControl.Ui.Pagination.Button`. */
    onRenderButton: (props: IPaginationButtonRenderProps) => JSX.Element | null;
    /** The box holding the page text, the page number field and the page count. */
    onRenderPageNumber: (props: React.HTMLAttributes<HTMLDivElement>) => JSX.Element | null;
    /** The text before the page number field. */
    onRenderPageText: (props: React.HTMLAttributes<HTMLSpanElement>) => JSX.Element | null;
    /** The text after the page number field; not drawn when the count is unknown. */
    onRenderPageCount: (props: React.HTMLAttributes<HTMLSpanElement>) => JSX.Element | null;
    /** The slots of the page number field. */
    pageNumberField?: Partial<IPageNumberFieldComponents>;
}

/** The defaults for {@link IPaginationComponents}. */
export const PaginationComponents: IPaginationComponents = {
    onRender: props => <div {...props} />,
    onRenderButton: props => <PaginationButton {...props} />,
    onRenderPageNumber: props => <div {...props} />,
    onRenderPageText: props => <span {...props} />,
    onRenderPageCount: props => <span {...props} />,
};
