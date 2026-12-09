import { XrmFormRoot } from './XrmForm';
import { Tabs } from './adapters/tabs';
import { Tab } from './adapters/tab';
import { Section } from './adapters/section';
import { Cell } from './adapters/cell';
import { Control } from './adapters/control';
import { Field } from './adapters/field';
import { Ribbon } from './adapters/ribbon';
import { Notifications } from './adapters/notifications';

/** A `Form` laid out from a Dataverse FormXml, with a Microsoft-compatible form context. */
export const XrmForm = Object.assign(XrmFormRoot, {
    /** The FormXml's tabs. */
    Tabs,
    /** One FormXml tab with its columns. */
    Tab,
    /** One FormXml section with its cells. */
    Section,
    /** One FormXml cell with its control. */
    Cell,
    /** The control of a FormXml cell. */
    Control,
    /** Binds a FormXml control's attribute to the record's field. */
    Field,
    /** The ribbon, saving through the form context. */
    Ribbon,
    /** The form context's notifications with the record's validation messages. */
    Notifications,
});

/** The parts of the FormXml form, attached to the form itself; each draws its `Form` part from the FormXml. */
export type IXrmFormParts = Omit<typeof XrmForm, keyof typeof XrmFormRoot>;

/** A `Form` laid out from a Dataverse FormXml, with its parts. */
export type IXrmFormNamespace = typeof XrmForm;
