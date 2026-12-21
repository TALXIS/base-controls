import { useEventEmitter, useLatest, useRerender } from "@core";
import { ErrorMessageBar } from "@ui/error-message-bar";
import { IUiCommand } from "@ui/slots";
import { ILoadingBoundaryComponents } from "@ui/loading-boundary";
import { IRuntimeHostComponents, IRuntimeMountErrorComponents, RuntimeHost, useRuntime } from "@controls/runtime-host";
import { IRibbonCommand } from "./interfaces";
import { IRibbon, IRibbonEvents, RibbonRuntime } from "./runtime/RibbonRuntime";
import { RibbonUi } from "./ui";
import type { ICommandBarComponents } from "./ui/command-bar";
import type { IShimmerComponents } from "./ui/shimmer";

/** Replacements for what the ribbon and its host draw. */
export interface IRibbonComponents extends Partial<Omit<IRuntimeHostComponents, 'placeholder'>> {
    /** The commands' bar. */
    commandBar?: Partial<ICommandBarComponents>;
    /** The shimmer that stands in for the commands until the first load finishes. */
    shimmer?: Partial<IShimmerComponents>;
}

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
        onRender: () => <RibbonUi.Shimmer align={props.align} components={shimmer} />,
    };
    const mountError: Partial<IRuntimeMountErrorComponents> = {
        onRender: error => <ErrorMessageBar.Root title={error.title} details={error.details} onRetry={error.onRetry} onOpenDetails={error.onOpenDetails && (() => error.onOpenDetails!())} />,
        ...props.components?.mountError,
    };

    return <RuntimeHost.Root<RibbonRuntime> createRuntime={createRuntime} onSetup={ribbon => propsRef.current.onSetup?.(ribbon)} onReady={ribbon => propsRef.current.onReady?.(ribbon)} className={props.className} components={{ container, mountError, placeholder, loadingOverlay, executeError }}>
        <RibbonMount {...props} />
    </RuntimeHost.Root>;
};

/** One mount of the ribbon: its commands, on a ready runtime. */
const RibbonMount = (props: IRibbonProps) => {
    const runtime = useRuntime<RibbonRuntime>();
    const { rerender } = useRerender();

    useEventEmitter<IRibbonEvents>(runtime.events, ['onCommandsChanged', 'onBeforeExecute', 'onAfterExecute'], rerender);

    const toCommand = (command: IRibbonCommand): IUiCommand => ({
        key: command.id,
        text: command.label,
        iconName: command.icon?.name,
        iconUrl: command.icon?.url,
        iconOnly: command.icon?.only,
        //an icon alone shows what it does only on hover
        title: command.tooltip ?? (command.icon?.only ? command.label : undefined),
        disabled: props.disabled || command.disabled || (!command.commands && runtime.isRunning(command.id)),
        commands: command.commands?.map(toCommand),
        onExecute: command.commands ? undefined : () => { runtime.executeCommand(command); },
    });

    return <RibbonUi.CommandBar commands={(runtime.getCommands() ?? []).map(toCommand)} align={props.align} components={props.components?.commandBar} />;
};
