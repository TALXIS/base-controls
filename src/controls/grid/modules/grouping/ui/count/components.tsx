import { CountText } from "./text";
/** What a group's count is handed. */
export interface ICountRenderProps {
    className: string;
    count: number;
}

/** The replaceable pieces of how many records a group holds. */
export interface ICountComponents {
    /** Defaults to `Grid.Grouping.Ui.Count.Text`. */
    onRender: (props: ICountRenderProps) => JSX.Element | null;
}

/** The defaults for {@link ICountComponents}. */
export const CountComponents: ICountComponents = {
    onRender: props => <CountText {...props} />,
};
