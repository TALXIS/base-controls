/** How a ribbon command's icon is drawn. */
export interface IRibbonCommandIcon {
    /** A Fluent icon name. */
    name?: string;
    /** An image drawn in place of `name`. */
    url?: string;
    /** Drawn as the icon alone, with the label kept for the overflow menu and screen readers. */
    only?: boolean;
}

/** What every ribbon command has. */
export interface IRibbonCommandBase {
    /** Stable across loads. */
    id: string;
    label: string;
    tooltip?: string;
    icon?: IRibbonCommandIcon;
    /** The ribbon also disables an action while it runs. */
    disabled?: boolean;
}

/** A command the ribbon runs when clicked. */
export interface IRibbonActionCommand extends IRibbonCommandBase {
    onExecute: () => Promise<void> | void;
    commands?: never;
}

/** A command that opens a menu of further commands. */
export interface IRibbonMenuCommand extends IRibbonCommandBase {
    commands: IRibbonCommand[];
    onExecute?: never;
}

/** What the ribbon draws: a button that runs, or a menu. */
export type IRibbonCommand = IRibbonActionCommand | IRibbonMenuCommand;
