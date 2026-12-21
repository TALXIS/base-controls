import type { IHeaderComponents } from "../header";
import type { ITooltipCalloutComponents } from "../../../../ui/tooltip/callout";
import type { ICardBodyComponents, ICardFooterComponents, IFieldListComponents, IFieldDateRangeComponents, IFieldProgressComponents } from "@ui";

/** The replaceable pieces of the default tooltip, by the part they belong to. */
export interface IRendererComponents {
    callout?: Partial<ITooltipCalloutComponents>;
    header?: IHeaderComponents;
    body?: Partial<ICardBodyComponents>;
    footer?: Partial<ICardFooterComponents>;
    fieldList?: Partial<IFieldListComponents>;
    progress?: Partial<IFieldProgressComponents>;
    dateRange?: Partial<IFieldDateRangeComponents>;
}
