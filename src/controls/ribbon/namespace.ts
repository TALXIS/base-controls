import { RibbonRoot } from './Ribbon';
import { RibbonUi } from './ui';

/** A command bar of the commands `onLoad` returns: actions run when clicked, menus open. */
export const Ribbon = Object.assign(RibbonRoot, {
    /** The ribbon as plain UI, with no runtime behind it. */
    Ui: RibbonUi,
});

/** The parts of the ribbon, attached to the ribbon itself. */
export type IRibbonParts = Omit<IRibbonNamespace, keyof typeof RibbonRoot>;

/** A command bar of the commands `onLoad` returns, with its parts. */
export type IRibbonNamespace = typeof Ribbon;
