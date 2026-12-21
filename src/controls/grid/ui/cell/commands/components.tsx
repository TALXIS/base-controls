import { CommandBar } from "./command-bar";
import { IUiCommand } from "@ui";

/** What a cell's command bar is handed. */
export interface ICommandBarRenderProps {
    className: string;
    commands: IUiCommand[];
    /** The ones that live in the overflow menu however much room the cell has. */
    overflowCommands: IUiCommand[];
    /** Put on the icon of a command drawn from an `iconUrl`. */
    imageIconClassName: string;
}

/** The replaceable pieces of the commands a cell offers. */
export interface ICellCommandsComponents {
    /** What the bar is drawn in. */
    onRender: (props: React.HTMLAttributes<HTMLDivElement>) => JSX.Element | null;
    /** Defaults to `Grid.Ui.Cell.Commands.CommandBar`. */
    onRenderCommandBar: (props: ICommandBarRenderProps) => JSX.Element | null;
}

/** The defaults for {@link ICellCommandsComponents}. */
export const CellCommandsComponents: ICellCommandsComponents = {
    onRender: props => <div {...props} />,
    onRenderCommandBar: props => <CommandBar {...props} />,
};
