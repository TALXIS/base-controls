import { css, Text } from "@fluentui/react";
import { CommandBar } from "@legacy";
import { ThemeProvider, useTheme, useThemeBuilder } from "@theme";
import { IUiCommand, toCommandBarItem } from "@ui";

/** What a draggable column is handed. */
export interface IDatasetControlUiEditColumnsColumnRenderProps {
    className: string;
    columnName: string;
    /** The element dragged. */
    rootRef: (element: HTMLElement | null) => void;
    /** Where the drag has moved it. */
    style: React.CSSProperties;
    /** What makes the element draggable, spread onto it. */
    dragProps: React.HTMLAttributes<HTMLElement>;
    children: React.ReactNode;
}

/** What a column's name is handed. */
export interface IDatasetControlUiEditColumnsColumnTextRenderProps {
    className: string;
    text: string;
}

/** What a column's commands are handed. */
export interface IDatasetControlUiEditColumnsColumnCommandsRenderProps {
    className: string;
    commands: IUiCommand[];
}

/** The replaceable pieces of a column in the list. */
export interface IDatasetControlUiEditColumnsColumnComponents {
    onRender: (props: IDatasetControlUiEditColumnsColumnRenderProps) => JSX.Element | null;
    onRenderText: (props: IDatasetControlUiEditColumnsColumnTextRenderProps) => JSX.Element | null;
    onRenderCommands: (props: IDatasetControlUiEditColumnsColumnCommandsRenderProps) => JSX.Element | null;
}

const ColumnRoot = (props: IDatasetControlUiEditColumnsColumnRenderProps) => {
    const theme = useTheme();
    const columnTheme = useThemeBuilder({ colors: { primary: theme.palette.themePrimary, background: theme.semanticColors.buttonBackgroundPressed, text: theme.semanticColors.bodyText } });
    return <ThemeProvider theme={columnTheme} className={props.className} ref={props.rootRef} data-column-name={props.columnName} style={props.style} {...props.dragProps}>
        {props.children}
    </ThemeProvider>;
};

/** The defaults for {@link IDatasetControlUiEditColumnsColumnComponents}. */
export const DatasetControlUiEditColumnsColumnComponents: IDatasetControlUiEditColumnsColumnComponents = {
    onRender: props => <ColumnRoot {...props} />,
    onRenderText: props => <Text className={props.className} title={props.text}>{props.text}</Text>,
    onRenderCommands: props => <CommandBar styles={{ root: css(props.className) }} items={[]} farItems={props.commands.map(command => ({
        ...toCommandBarItem(command),
        //dnd-kit swallows the click
        onClick: undefined,
        onMouseUp: command.onExecute && (() => command.onExecute!()),
    }))} />,
};
