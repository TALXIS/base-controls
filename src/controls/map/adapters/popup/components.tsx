import type { IRecord } from "@talxis/client-libraries";
import type { ICardBodyComponents, IFieldListComponents, IFieldValueComponents } from "@ui";
import type { IPopupHeaderComponents } from "./header";

/** The replaceable pieces of the default popup, by the part they belong to. */
export interface IPopupRendererComponents {
    header?: IPopupHeaderComponents;
    body?: Partial<ICardBodyComponents>;
    fieldList?: Partial<IFieldListComponents>;
    /** Every column's field. */
    field?: Partial<IFieldValueComponents>;
}

/** What a pin's whole popup content is handed. */
export interface IPopupRenderProps {
    /** The record behind the pin. */
    record: IRecord;
}

/** A pin's popup content: the whole of it, or the default's parts. */
export interface IPopupComponents extends IPopupRendererComponents {
    /** The whole content, composed from `Map.Popup`'s parts; the other keys go unused with it. */
    onRender?: (props: IPopupRenderProps) => JSX.Element | null;
}
