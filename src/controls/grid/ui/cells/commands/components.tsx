import { CommandBar, IUiCommand, toCommandBarItem } from "@ui";

/** What a cell's command bar is handed. */
export interface ICellUiCommandBarRenderProps {
    className: string;
    commands: IUiCommand[];
    /** The ones that live in the overflow menu however much room the cell has. */
    overflowCommands: IUiCommand[];
    /** Put on the icon of a command drawn from an `iconUrl`. */
    imageIconClassName: string;
}

/** The replaceable pieces of the commands a cell offers. */
export interface ICellUiCommandsComponents {
    /** What the bar is drawn in. */
    onRender: (props: React.HTMLAttributes<HTMLDivElement>) => JSX.Element | null;
    onRenderCommandBar: (props: ICellUiCommandBarRenderProps) => JSX.Element | null;
}

/** The defaults for {@link ICellUiCommandsComponents}. */
export const CellUiCommandsComponents: ICellUiCommandsComponents = {
    onRender: props => <div {...props} />,
    onRenderCommandBar: props => <CommandBar
        className={props.className}
        items={props.commands.map(command => ({ ...toCommandBarItem(command, props.imageIconClassName), 'data-id': command.key }))}
        overflowItems={props.overflowCommands.map(command => ({ ...toCommandBarItem(command, props.imageIconClassName), 'data-id': command.key }))} />,
};
