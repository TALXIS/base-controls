import { FormRoot } from './Form';
import { Tabs } from './adapters/tabs';
import { Tab } from './adapters/tab';
import { Section } from './adapters/section';
import { Column } from './adapters/column';
import { Field } from './adapters/field';
import { Cell } from './adapters/cell';
import { Control } from './adapters/control';
import { Ribbon } from './adapters/ribbon';
import { Notifications } from './adapters/notifications';
import { XrmForm } from './modules/xrm-form/namespace';
import { FormUi } from './ui';

/** Loads the record through `onLoad` and holds the form's parts. */
export const Form = Object.assign(FormRoot, {
    /** The tab strip with the expanded tab's content. */
    Tabs,
    /** One tab's columns. */
    Tab,
    /** A titled group of cells. */
    Section,
    /** A column of sections inside a tab. */
    Column,
    /** Binds what is inside it to a field of the record. */
    Field,
    /** A field's cell with its label. */
    Cell,
    /** The control of the field around it, with the `Renderer` its slot draws. */
    Control,
    /** The save button and the unsaved changes warning. */
    Ribbon,
    /** The messages passed in, then the record's validation messages. */
    Notifications,
    /** The form laid out from a Dataverse FormXml, with a Microsoft-compatible form context. */
    Xrm: XrmForm,
    /** The form's parts as plain UI, with no record behind them. */
    Ui: FormUi,
});

/** The parts of the form, attached to the form itself. */
export type IFormParts = Omit<typeof Form, keyof typeof FormRoot>;

/** Loads the record through `onLoad` and holds the form's parts. */
export type IFormNamespace = typeof Form;
