import { CommandBarButton } from "@fluentui/react";
import { IDatasetControlUiPageNumberFieldComponents } from "./page-number-field";

/** The page a paging button moves to. */
export type DatasetControlUiPaginationTarget = 'first' | 'previous' | 'next' | 'last';

/** What a paging button is handed. */
export interface IDatasetControlUiPaginationButtonRenderProps {
    className: string;
    target: DatasetControlUiPaginationTarget;
    title: string;
    disabled: boolean;
    onMove: () => void;
}

/** The replaceable pieces of the pagination. */
export interface IDatasetControlUiPaginationComponents {
    /** The box holding the buttons and the page number. */
    onRender: (props: React.HTMLAttributes<HTMLDivElement>) => JSX.Element | null;
    /** One of the first, previous, next and last page buttons. */
    onRenderButton: (props: IDatasetControlUiPaginationButtonRenderProps) => JSX.Element | null;
    /** The box holding the page text, the page number field and the page count. */
    onRenderPageNumber: (props: React.HTMLAttributes<HTMLDivElement>) => JSX.Element | null;
    /** The text before the page number field. */
    onRenderPageText: (props: React.HTMLAttributes<HTMLSpanElement>) => JSX.Element | null;
    /** The text after the page number field; not drawn when the count is unknown. */
    onRenderPageCount: (props: React.HTMLAttributes<HTMLSpanElement>) => JSX.Element | null;
    /** The slots of the page number field. */
    pageNumberField?: Partial<IDatasetControlUiPageNumberFieldComponents>;
}

const TARGET_ICONS: Record<DatasetControlUiPaginationTarget, string> = {
    first: 'DoubleChevronLeft',
    previous: 'Back',
    next: 'Forward',
    last: 'DoubleChevronRight',
};

/** The defaults for {@link IDatasetControlUiPaginationComponents}. */
export const DatasetControlUiPaginationComponents: IDatasetControlUiPaginationComponents = {
    onRender: props => <div {...props} />,
    onRenderButton: props => <CommandBarButton
        className={props.className}
        iconProps={{ iconName: TARGET_ICONS[props.target] }}
        title={props.title}
        ariaLabel={props.title}
        disabled={props.disabled}
        onClick={() => props.onMove()} />,
    onRenderPageNumber: props => <div {...props} />,
    onRenderPageText: props => <span {...props} />,
    onRenderPageCount: props => <span {...props} />,
};
