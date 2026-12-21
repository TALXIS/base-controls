/** Something the user can run, drawn by a slot as a button or a menu item. */
export interface IUiCommand {
    key: string;
    text: string;
    /** A short note drawn after the text, such as a tag. */
    secondaryText?: string;
    /** A Fluent UI icon name. */
    iconName?: string;
    /** An image drawn in place of the icon. */
    iconUrl?: string;
    /** Drawn as the icon alone; the text stays for menus and screen readers. */
    iconOnly?: boolean;
    /** The tooltip, when it says more than the text. */
    title?: string;
    disabled?: boolean;
    checked?: boolean;
    /** Drawn as an action that destroys something, such as in the error colour. */
    destructive?: boolean;
    /** Opened as a submenu instead of running the command. */
    commands?: IUiCommand[];
    /** Draws the command's menu in place of `commands`. */
    onRenderMenu?: (props: IUiCommandMenuRenderProps) => React.ReactNode;
    onExecute?: (parameters?: IUiCommandExecuteParameters) => void;
}

/** How a command was run. */
export interface IUiCommandExecuteParameters {
    /** Whether Shift was held, such as to add to a sort rather than replace it. */
    shiftKey: boolean;
}

/** What a command's own menu is handed. */
export interface IUiCommandMenuRenderProps {
    /** Closes the menu. */
    onDismiss: () => void;
}

/** Commands under an optional heading. */
export interface IUiCommandGroup {
    key: string;
    title?: string;
    /** A Fluent UI icon name drawn beside the title. */
    iconName?: string;
    commands: IUiCommand[];
}

/** A button that opens a menu of commands. */
export interface IUiMenuButtonRenderProps {
    className: string;
    text: string;
    /** The tooltip, when it says more than the text. */
    title?: string;
    iconName?: string;
    groups: IUiCommandGroup[];
    /** The command drawn as the current one. */
    selectedKey?: string;
    disabled?: boolean;
    /** Whether only the icon is drawn. */
    isCompact?: boolean;
    /** Put on the menu, which is drawn outside the button. */
    menuClassName?: string;
    onMenuOpen?: () => void;
}

/** A box the user ticks. */
export interface IUiCheckboxRenderProps {
    className: string;
    checked: boolean;
    /** Some but not all of what it stands for is ticked. */
    indeterminate?: boolean;
    disabled?: boolean;
    ariaLabel?: string;
    onToggle: () => void;
}

/** A point in the viewport. */
export interface IUiPoint {
    left: number;
    top: number;
}

/** A surface drawn next to an element or a point. */
export interface IUiCalloutRenderProps {
    className: string;
    anchor: HTMLElement | React.RefObject<HTMLElement> | IUiPoint;
    children?: React.ReactNode;
    onDismiss?: () => void;
}

/** A placeholder drawn while something loads. */
export interface IUiShimmerRenderProps {
    className: string;
    isLoading: boolean;
    /** What is drawn once it has loaded. */
    children?: React.ReactNode;
}
