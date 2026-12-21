import { EventEmitter, IEventEmitter, IInternalDataProvider } from "@talxis/client-libraries";
import type { IColumn } from "@talxis/client-libraries";
import type { IUiCommand } from "@ui/slots";
import { HookRegistry, IEventSubscriber, IHookPoint } from "@core";
import type { IDatasetControl } from "../../runtime/interfaces";
import { EditColumnsSession } from "./EditColumnsSession";

/** What the column editor raises. */
export interface IEditColumnsEvents {
    /** The editor opened or closed. */
    onOpenChanged: () => void;
}

export interface IEditColumnsParameters {
    datasetControl: IDatasetControl;
}

/** A hook over the commands at the top of the column editor, which it adds to or changes in place. */
export type EditColumnsCommandsHook = (commands: IUiCommand[], session: EditColumnsSession) => void;

/** A hook over the commands of one chosen column, Remove first, which it adds to or changes in place. */
export type EditColumnsColumnCommandsHook = (commands: IUiCommand[], column: IColumn, session: EditColumnsSession) => void;

export interface IEditColumnsHooks {
    /** The commands at the top of the editor. */
    readonly commands: IHookPoint<EditColumnsCommandsHook>;
    /** Each chosen column's commands. */
    readonly columnCommands: IHookPoint<EditColumnsColumnCommandsHook>;
}

/** Opens and closes the column editor. */
export interface IEditColumns {
    /** Subscribe to the editor's events. */
    readonly events: IEventSubscriber<IEditColumnsEvents>;
    /** Whether the editor is open. */
    isOpen(): boolean;
    /** Opens the editor over a copy of the provider's columns. */
    open(): void;
    /** Closes the editor and drops whatever was not saved. */
    close(): void;
    /** Asks about unsaved changes first, then writes the edit, closes the editor and remounts the control. */
    save(): Promise<void>;
    /** The edit in progress; there only while the editor is open. */
    getSession(): EditColumnsSession | undefined;
    /** The commands at the top of the editor. */
    getCommands(session: EditColumnsSession): IUiCommand[];
    /** The commands of a chosen column, starting from Remove. */
    getColumnCommands(column: IColumn, session: EditColumnsSession, removeCommand: IUiCommand): IUiCommand[];
    readonly hooks: IEditColumnsHooks;
}

/** Whether the column editor is open, and the edit it holds while it is. */
export class EditColumns implements IEditColumns {
    public readonly events: IEventEmitter<IEditColumnsEvents> = new EventEmitter<IEditColumnsEvents>();
    private _datasetControl: IDatasetControl;
    private _session?: EditColumnsSession;
    public readonly hooks = {
        commands: new HookRegistry<EditColumnsCommandsHook>(),
        columnCommands: new HookRegistry<EditColumnsColumnCommandsHook>(),
    };

    constructor(parameters: IEditColumnsParameters) {
        this._datasetControl = parameters.datasetControl;
    }

    public isOpen(): boolean {
        return !!this._session;
    }

    /** Opens the editor over a copy of the provider's columns. */
    public open(): void {
        if (this._session) {
            return;
        }
        this._session = new EditColumnsSession({ provider: this._datasetControl.provider });
        this.events.dispatchEvent('onOpenChanged');
    }

    /** Closes the editor and drops whatever was not saved. */
    public close(): void {
        if (!this._session) {
            return;
        }
        this._session = undefined;
        this.events.dispatchEvent('onOpenChanged');
    }

    public async save(): Promise<void> {
        //resolves without writing anything when the user keeps their unsaved changes
        await (this._datasetControl.provider as IInternalDataProvider).executeWithUnsavedChangesBlocker(async () => {
            this._session?.save();
            this.close();
            //the next mount restores the setup this one keeps as it goes
            await this._datasetControl.reload();
        });
    }

    public getSession(): EditColumnsSession | undefined {
        return this._session;
    }

    /** The commands at the top of the editor. */
    public getCommands(session: EditColumnsSession): IUiCommand[] {
        const commands: IUiCommand[] = [];
        this.hooks.commands.apply(commands, session);
        return commands;
    }

    /** The commands of a chosen column, starting from Remove. */
    public getColumnCommands(column: IColumn, session: EditColumnsSession, removeCommand: IUiCommand): IUiCommand[] {
        const commands = [removeCommand];
        this.hooks.columnCommands.apply(commands, column, session);
        return commands;
    }
}
