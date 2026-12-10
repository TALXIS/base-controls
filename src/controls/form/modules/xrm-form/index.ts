import type * as XrmFormNamespace from './namespace';

export * from './interfaces';
/** The parts of the FormXml form, attached to the form itself; each draws its `Form` part from the FormXml. */
export type IXrmFormParts = Omit<typeof XrmFormNamespace, 'Root'>;
/** A `Form` laid out from a Dataverse FormXml, with its parts. */
export type IXrmFormNamespace = typeof XrmFormNamespace;
