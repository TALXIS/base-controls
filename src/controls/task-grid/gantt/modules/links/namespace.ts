import { LinkTooltipSurface } from "./adapters/surface";
import { Renderer } from "./adapters/renderer";
import { Callout } from "./adapters/callout";
import { Header } from "./adapters/header";
import { FieldList } from "./adapters/field-list";
import { Task } from "./adapters/task";
import { Predecessor } from "./adapters/predecessor";
import { Successor } from "./adapters/successor";
import { DateRange } from "./adapters/date-range";
import { LinksUi } from "./ui";

export const LinksNamespace = Object.assign(LinkTooltipSurface, {
    /** The default tooltip, built from the parts below. */
    Renderer,
    /** The callout next to the pointer. */
    Callout,
    /** The dependency's type. */
    Header,
    /** Holds the fields, one under another. */
    FieldList,
    /** The name of the task at one end of the dependency. */
    Task,
    /** The name of the dependency's predecessor. */
    Predecessor,
    /** The name of the dependency's successor. */
    Successor,
    /** The dates the dependency links. */
    DateRange,
    /** The pieces a dependency tooltip is built from besides its adapters. */
    Ui: LinksUi,
});

/** The parts a dependency tooltip is composed of; the module draws them for the hovered line. */
export type ILinksParts = Omit<typeof LinksNamespace, keyof typeof LinkTooltipSurface>;

/** Finds the dependency line under the pointer and draws its tooltip, with the parts it is composed of. */
export type ILinksNamespace = typeof LinksNamespace;
