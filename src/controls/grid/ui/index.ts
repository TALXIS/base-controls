import { CellContainer } from './cell/container';
import { CellControl } from './cell/control';
import { FieldError } from './cell/field-error';
import { ResizeGrip } from './cell/resize-grip';
import { CellCommands } from './cell/commands';
import { CommandBar } from './cell/commands/command-bar';
import { CellLoading } from './cell/loading';
import { LockIcon } from './cell/lock-icon';
import { HeaderContainer } from './column-header/container';
import { HeaderButton } from './column-header/button';
import { HeaderContent } from './column-header/content';
import { HeaderLabel } from './column-header/label';
import { RequiredMarker } from './column-header/required-marker';
import { HeaderPrefix } from './column-header/prefix';
import { HeaderSuffix } from './column-header/suffix';
import { HeaderMenu } from './column-header/menu';
import { RowLoading } from './row/loading';
import { RowError } from './row/error';
import { MessageBar } from './row/error/message-bar';
import { ValueRenderer } from './value-renderer';

export type { IFileValue } from './value-renderer/file';

export const GridUi = {
    /** What draws a cell, and nothing that knows why. */
    Cell: {
        /** The element and surface a cell's content is drawn on. */
        Container: CellContainer,
        /** The room the value is drawn in. */
        Control: CellControl,
        /** What a cell says about an invalid value, with the `Icon` its slot draws. */
        FieldError,
        /** What a row is dragged taller by. */
        ResizeGrip,
        /** What a cell offers to do, with the `CommandBar` its slot draws. */
        Commands: CellCommands,
        /** What stands in for the content while the cell waits, with the `Shimmer` its slot draws. */
        Loading: CellLoading,
        /** What says the value cannot be changed, with the `Icon` its slot draws. */
        LockIcon,
    },
    /** What draws a column header, and nothing that knows which column. */
    ColumnHeader: {
        /** The element the header is drawn in. */
        Container: HeaderContainer,
        /** What the header opens its menu with, with the `CommandBarButton` its slot draws. */
        Button: HeaderButton,
        /** What the header says the column is, drawn in. */
        Content: HeaderContent,
        /** What the column is called, with the `Text` its slot draws. */
        Label: HeaderLabel,
        /** What says the column asks for a value, with the `Text` its slot draws. */
        RequiredMarker,
        /** What is drawn before the name. */
        Prefix: HeaderPrefix,
        /** What is drawn after the name. */
        Suffix: HeaderSuffix,
        /** The menu the header opens, with the `Popup` its slot draws. */
        Menu: HeaderMenu,
    },
    /** What draws a full-width row, and nothing that knows which row. */
    Row: {
        /** What a row shows while its records load, with the `Shimmer` its slot draws. */
        Loading: RowLoading,
        /** What a row shows when its records failed, with the `MessageBar` its slot draws. */
        Error: RowError,
    },
    /** A value drawn the way its type reads, with the pieces its slots draw. */
    ValueRenderer,
};

/** The grid's parts as plain UI, with no grid behind them. */
export type IGridUi = typeof GridUi;
