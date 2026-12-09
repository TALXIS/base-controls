import { useMemo } from "react";
import { css } from "@fluentui/react";
import type { ICellUiCommandBarRenderProps } from "@controls/grid";
import type { IUiCommand } from "@ui";
import { ITaskGridUiCommandBarComponents, TaskGridUiCommandBarComponents } from "./components";
import { getTaskGridUiCommandBarStyles } from "./styles";

export interface ITaskGridUiCommandBarProps extends ICellUiCommandBarRenderProps {
    components?: Partial<ITaskGridUiCommandBarComponents>;
}

const toMenuCommand = (first: IUiCommand, others: IUiCommand[]): IUiCommand => ({
    ...first,
    onExecute: undefined,
    onRenderMenu: undefined,
    commands: [{ ...first, iconOnly: undefined }, ...others],
});

/** The first command on the bar and the others in its menu. */
export const TaskGridUiCommandBar = (props: ITaskGridUiCommandBarProps) => {
    const { components: _, ...renderProps } = props;
    const components = { ...TaskGridUiCommandBarComponents, ...props.components };
    const styles = useMemo(() => getTaskGridUiCommandBarStyles(), []);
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
