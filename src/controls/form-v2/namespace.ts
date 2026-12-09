import { RuntimeHost } from '@controls/runtime-host';
import { FormV2Root } from './FormV2';
import { TabsAdapter } from './adapters/tabs';
import { TabAdapter } from './adapters/tab';
import { SectionAdapter } from './adapters/section';
import { Column } from './adapters/column';
import { ControlAdapter } from './adapters/control';
import { FormV2Ui } from './ui';

/** Loads the record through `onLoad` and holds every part of the form. */
export const FormV2 = Object.assign(FormV2Root, {
    /** The tab strip; holds the `Tab`s. */
    Tabs: TabsAdapter,
    /** One tab; drawn while closed too, so its parts can be found. */
    Tab: TabAdapter,
    /** A group of controls in a card; compose it from its `Header`, `Title`, `Body` and `Footer`. */
    Section: SectionAdapter,
    /** A column of sections inside a tab. */
    Column,
    /** A field with its label. */
    Control: ControlAdapter,
    /** Provides the form's `notifications` part and draws its messages. */
    Notifications: RuntimeHost.NotificationBar,
    /** The parts as plain UI, with no form behind them. */
    Ui: FormV2Ui,
});

/** The parts of the form, attached to the form itself. */
export type IFormV2Parts = Omit<typeof FormV2, keyof typeof FormV2Root>;

/** Loads the record through `onLoad` and holds every part of the form. */
export type IFormV2Namespace = typeof FormV2;
