/** What a group's count is handed. */
export interface IGroupingUiCountRenderProps {
    className: string;
    count: number;
}

/** The replaceable pieces of how many records a group holds. */
export interface IGroupingUiCountComponents {
    onRender: (props: IGroupingUiCountRenderProps) => JSX.Element | null;
}

/** The defaults for {@link IGroupingUiCountComponents}. */
export const GroupingUiCountComponents: IGroupingUiCountComponents = {
    onRender: props => <span className={props.className}>({props.count})</span>,
};
