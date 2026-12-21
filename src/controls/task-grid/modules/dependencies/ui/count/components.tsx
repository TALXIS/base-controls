import { CountIcon } from "./icon";
import { CountArrow } from "./arrow";
import { CountText } from "./count/CountText";

/** What the link icon is handed. */
export interface ICountIconRenderProps {
    className: string;
}

/** What the arrow is handed. */
export interface ICountArrowRenderProps {
    className: string;
    direction: 'predecessors' | 'successors';
}

/** What the number is handed. */
export interface ICountTextRenderProps {
    className: string;
    count: number;
}

/** The replaceable pieces of {@link DependencyCount}. */
export interface ICountComponents {
    onRender: (props: React.HTMLAttributes<HTMLDivElement>) => JSX.Element | null;
    /** Defaults to `TaskGrid.Dependencies.Ui.Count.Icon`. */
    onRenderIcon: (props: ICountIconRenderProps) => JSX.Element | null;
    /** Points down for predecessors and up for successors; defaults to `TaskGrid.Dependencies.Ui.Count.Arrow`. */
    onRenderArrow: (props: ICountArrowRenderProps) => JSX.Element | null;
    /** Defaults to `TaskGrid.Dependencies.Ui.Count.Count`. */
    onRenderCount: (props: ICountTextRenderProps) => JSX.Element | null;
}

/** The defaults for {@link ICountComponents}. */
export const CountComponents: ICountComponents = {
    onRender: props => <div {...props} />,
    onRenderIcon: props => <CountIcon {...props} />,
    onRenderArrow: props => <CountArrow {...props} />,
    onRenderCount: props => <CountText {...props} />,
};
