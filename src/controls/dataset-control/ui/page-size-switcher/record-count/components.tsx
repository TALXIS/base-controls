/** What the record count is handed. */
export interface IRecordCountRenderProps {
    className: string;
    text: string;
}

/** The replaceable pieces of the record count. */
export interface IRecordCountComponents {
    onRender: (props: IRecordCountRenderProps) => JSX.Element | null;
}

/** The defaults for {@link IRecordCountComponents}. */
export const RecordCountComponents: IRecordCountComponents = {
    onRender: props => <span className={props.className}>{props.text}</span>,
};
