import { HeaderTitle } from "./title";
import { HeaderIcon } from "./icon";

/** What the header's icon is handed. */
export interface IHeaderIconRenderProps {
    className: string;
}

/** What the header's title is handed. */
export interface IHeaderTitleRenderProps {
    className: string;
    text: string;
}

/** The replaceable pieces of the error callout's header. */
export interface ICalloutHeaderComponents {
    onRender: (props: React.HTMLAttributes<HTMLDivElement>) => JSX.Element | null;
    /** Defaults to `Grid.Editing.Ui.RecordSave.ErrorCallout.Header.Icon`. */
    onRenderIcon: (props: IHeaderIconRenderProps) => JSX.Element | null;
    /** Defaults to `Grid.Editing.Ui.RecordSave.ErrorCallout.Header.Title`. */
    onRenderTitle: (props: IHeaderTitleRenderProps) => JSX.Element | null;
}

/** The defaults for {@link ICalloutHeaderComponents}. */
export const CalloutHeaderComponents: ICalloutHeaderComponents = {
    onRender: props => <div {...props} />,
    onRenderIcon: props => <HeaderIcon {...props} />,
    onRenderTitle: props => <HeaderTitle {...props} />,
};
