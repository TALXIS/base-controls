import { useMemo } from "react";
import { css } from "@fluentui/react";
import type { ComponentProps } from "react";
import type { Grid } from "@controls/grid";
import type { IUiCommand } from "@ui";
import { ICommandBarComponents, CommandBarComponents } from "./components";
import { getCommandBarStyles } from "./styles";

export interface ICommandBarProps extends ComponentProps<typeof Grid.Ui.Cell.Commands.CommandBar> {
    components?: Partial<ICommandBarComponents>;
}

const toMenuCommand = (first: IUiCommand, others: IUiCommand[]): IUiCommand => ({
    ...first,
    onExecute: undefined,
    onRenderMenu: undefined,
    commands: [{ ...first, iconOnly: undefined }, ...others],
});

/** The first command on the bar and the others in its menu. */
export const CommandBar = (props: ICommandBarProps) => {
    const { components: _, ...renderProps } = props;
    const components = { ...CommandBarComponents, ...props.components };
    const styles = useMemo(() => getCommandBarStyles(), []);
    const [first, ...rest] = props.commands;
    const others = [...rest, ...props.overflowCommands];
    if (!first || others.length === 0) {
        return components.onRenderCommandBar(renderProps);
    }
    return components.onRenderCommandBar({
        ...renderProps,
        className: css(props.className, styles.singleCommand),
        commands: [toMenuCommand(first, others)],
        overflowCommands: [],
    });
};
