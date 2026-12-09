import { IHeaderContainerComponents } from "../../../ui/column-header/container";
import { IHeaderContentComponents } from "../../../ui/column-header/content";
import { IHeaderLabelComponents } from "../../../ui/column-header/label";
import { IHeaderMenuComponents } from "../../../ui/column-header/menu";
import { IHeaderPrefixComponents } from "../../../ui/column-header/prefix";
import { IRequiredMarkerComponents } from "../../../ui/column-header/required-marker";
import { IHeaderSuffixComponents } from "../../../ui/column-header/suffix";

/** The replaceable pieces of a column header, by the part they belong to. */
export interface IHeaderRendererComponents {
    /** What the header is drawn in. */
    container?: Partial<IHeaderContainerComponents>;
    /** What the modules draw before the name. */
    prefix?: Partial<IHeaderPrefixComponents>;
    /** What the header says the column is, drawn in. */
    content?: Partial<IHeaderContentComponents>;
    /** What the column is called. */
    label?: Partial<IHeaderLabelComponents>;
    /** What says the column asks for a value. */
    requiredMarker?: Partial<IRequiredMarkerComponents>;
    /** What is drawn after the name. */
    suffix?: Partial<IHeaderSuffixComponents>;
    /** The menu the header opens. */
    menu?: Partial<IHeaderMenuComponents>;
}
