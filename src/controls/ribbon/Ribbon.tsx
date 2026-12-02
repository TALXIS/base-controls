import { ICommandBarItemProps, IIconProps } from "@fluentui/react";
import { useEventEmitter, useLatest, useRerender } from "@core";
import { ErrorMessageBar } from "@ui/error-message-bar";
import { ILoadingBoundaryComponents } from "@ui/loading-boundary";
import { IRuntimeMountErrorComponents, RuntimeHost, useRuntime } from "@controls/runtime-host";
import { IRibbonCommand } from "./interfaces";
import { IRibbon, IRibbonEvents, RibbonRuntime } from "./runtime/RibbonRuntime";
import { IRibbonComponents } from "./components";
import { RibbonUiShimmer, RibbonUiCommandBar } from "./ui";
import { Ribbon } from "./namespace";

export interface IRibbonProps {
    /** Called on init and on every `reload()`, and may return the commands directly; the ones `hooks.commands` adds follow. */
    onLoad?: (ribbon: IRibbon) => IRibbonCommand[] | Promise<IRibbonCommand[]>;
    /** Which side the commands are drawn against; defaults to `'start'`. */
    align?: 'start' | 'end';
    /** Put on the ribbon's box. */
    className?: string;
    /** Disables every command, menus included. */
    disabled?: boolean;
    /** Called with the runtime of each mount, before its init; add hooks and subscribe here. */
    onSetup?: (ribbon: IRibbon) => void;
    /** Called once per mount when the control has loaded and is drawn. */
    onReady?: (ribbon: IRibbon) => void;
    /** Replacements for what the ribbon and its host draw. */
    components?: IRibbonComponents;
}

/** A command bar of the commands `onLoad` returns: actions run when clicked, menus open. */
export const RibbonRoot = (props: IRibbonProps) => {
    const propsRef = useLatest(props);
    const createRuntime = () => new RibbonRuntime({ onLoad: propsRef.current.onLoad && (ribbon => propsRef.current.onLoad!(ribbon)) });

    const { shimmer, container, loadingOverlay, executeError } = props.components ?? {};
    const placeholder: Partial<ILoadingBoundaryComponents> = {
        onRender: () => <RibbonUiShimmer align={props.align} components={shimmer} />,
    };
    const mountError: Partial<IRuntimeMountErrorComponents> = {
        onRender: error => <ErrorMessageBar {...error} />,
        ...props.components?.mountError,
    };

    return <RuntimeHost<RibbonRuntime> createRuntime={createRuntime} onSetup={ribbon => propsRef.current.onSetup?.(ribbon)} onReady={ribbon => propsRef.current.onReady?.(ribbon)} className={props.className} components={{ container, mountError, placeholder, loadingOverlay, executeError }}>
        <RibbonMount {...props} />
    </RuntimeHost>;
};

/** One mount of the ribbon: its commands, on a ready runtime. */
const RibbonMount = (props: IRibbonProps) => {
    const runtime = useRuntime<RibbonRuntime>();
    const { rerender } = useRerender();

    useEventEmitter<IRibbonEvents>(runtime.events, ['onCommandsChanged', 'onBeforeExecute', 'onAfterExecute'], rerender);

    const toItem = (command: IRibbonCommand): ICommandBarItemProps => {
        const item: ICommandBarItemProps = {
            key: command.id,
            text: command.label,
            iconOnly: command.icon?.only,
            //an icon alone shows what it does only on hover
            title: command.tooltip ?? (command.icon?.only ? command.label : undefined),
            iconProps: getIconProps(command),
        };
        if (command.commands) {
            return { ...item, disabled: props.disabled || command.disabled, subMenuProps: { items: command.commands.map(toItem) } };
        }
        return { ...item, disabled: props.disabled || command.disabled || runtime.isRunning(command.id), onClick: () => { runtime.executeCommand(command); } };
    };

    return <RibbonUiCommandBar items={(runtime.getCommands() ?? []).map(toItem)} align={props.align} components={props.components?.commandBar} />;
};

const getIconProps = (command: IRibbonCommand): IIconProps | undefined => {
    if (command.icon?.url) {
        return { imageProps: { src: command.icon.url } };
    }
    return command.icon?.name ? { iconName: command.icon.name } : undefined;
};
