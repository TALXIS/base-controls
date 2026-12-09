import { TemplateSelector } from './adapters/template-selector';
import { RecordSelector } from './adapters/record-selector';
import { TemplatesUi } from './ui';

export const TemplatesNamespace = {
    /** The template selector over a provider the module makes each time it opens. */
    TemplateSelector,
    /** A searchable, paged, virtualized single-record picker over any provider. */
    RecordSelector,
    /** The templates module's parts as plain UI, with no runtime behind them. */
    Ui: TemplatesUi,
};

/** What the templates module draws, as adapters and as plain UI. */
export type ITemplatesNamespace = typeof TemplatesNamespace;
