import { useLabels } from "@labels";
import { useDatasetControlModule } from "@controls/dataset-control";
import type { IListRecordRenderProps } from "../../ui/record-selector/list";
import { RecordSelector } from "../record-selector/RecordSelector";
import { TEMPLATES_LABELS } from "../../labels";
import { TemplatesUi } from "../../ui";

export interface ITemplateSelectorProps {
    onTemplateSelected: (templateId: string) => void;
}

/** The template selector over a provider the module makes each time it opens. */
export const TemplateSelector = (props: ITemplateSelectorProps) => {
    const templates = useDatasetControlModule('templates');
    const labels = useLabels(TEMPLATES_LABELS);
    const onRenderRecord = templates.components.list?.onRenderRecord ?? ((recordProps: IListRecordRenderProps) => <TemplatesUi.RecordSelector.List.Record {...recordProps} />);
    return <RecordSelector
        createProvider={() => templates.createTemplatesProvider()}
        labels={{ searchPlaceholder: labels.get('templates.searchTemplates'), noRecordsFound: labels.get('templates.noTemplates') }}
        onRecordSelected={props.onTemplateSelected}
        components={{
            frame: templates.components.selector,
            list: { ...templates.components.list, onRenderRecord: recordProps => onRenderRecord({ ...recordProps, iconName: 'AddToShoppingList' }) },
        }} />;
};
