import { IIconProps } from "@fluentui/react";
import { IAlignment } from "@core";
import { IControl, ILookupProperty, IOutputs, IParameters, IStringProperty, ITwoOptionsProperty } from "@pcf";
import type { ICell } from "../cell/root/Cell";
import type { IGrid } from "../../runtime/grid";
import { IColumn, IDataProvider, IRecord } from "@talxis/client-libraries";
import { IValueRendererComponents } from "../../ui/value-renderer/components";

export interface IGridValueRendererParameters extends IParameters {
    /** A lookup's also carries the views it searches, for a control hook to narrow. */
    value: { raw: any; getAllViews?: ILookupProperty['getAllViews'] };
    ColumnAlignment: Omit<ComponentFramework.PropertyTypes.EnumProperty<IAlignment>, 'type'>;
    CellType: Omit<ComponentFramework.PropertyTypes.EnumProperty<'renderer' | 'editor'>, 'type'>;
    EnableNavigation: Omit<ITwoOptionsProperty, 'attributes'>;
    /** Whether option set values are drawn as tags in their colours. */
    EnableOptionSetColors?: Omit<ITwoOptionsProperty, 'attributes'>;
    /** Whether the value stands for the record, drawn as a link to it where navigation is on. */
    IsPrimaryColumn?: Omit<ITwoOptionsProperty, 'attributes'>;
    /** Whether the value wraps onto as many lines as it needs. */
    IsMultiline?: Omit<ITwoOptionsProperty, 'attributes'>;
    /** Whether the row grows to fit the value, up to six lines. */
    IsAutoHeight?: Omit<ITwoOptionsProperty, 'attributes'>;
    Column: {
        raw: IColumn | undefined;
    }
    /** The cell this is drawn in: what it may do there and what it offers. */
    Cell: {
        raw: ICell | undefined;
    }
    /** Always the main provider, even when the cell is drawn by a child data provider. */
    Provider: {
        raw: IDataProvider;
    }
    Record: {
        raw: IRecord;
    }
    /** The grid the value is drawn in, which opens records. */
    Runtime: {
        raw: IGrid;
    }
    PrefixIcon: {
        raw: IIconProps | null;
    }
    SuffixIcon: {
        raw: IIconProps | null;
    }
    /** Text shown when the cell has no value. Left unset, `---` is used. */
    Placeholder?: IStringProperty;
}

export interface IGridValueRenderer extends IControl<IGridValueRendererParameters, IOutputs, never> {
    /** Put on the element the value is drawn in, alongside its own class. */
    className?: string;
    components?: Partial<IValueRendererComponents>;
}
