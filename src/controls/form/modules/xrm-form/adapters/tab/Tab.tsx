import { Column } from "../../../../adapters/column";
import { Tab as FormTab } from "../../../../adapters/tab";
import React from "react";
import { IFormXmlTab } from "../../form-xml-form";
import { getXrmTabGridTemplateColumns } from "./getXrmTabGridTemplateColumns";
import { Section } from "../section";
import { useXrmTab } from "./useXrmTab";


export const Tab = ({ tab, id, label }: { tab: IFormXmlTab, id: string, label?: string }) => {
    tab = useXrmTab(tab);
    const columns = tab.getColumns();
    const [gridTemplateColumnsOverride, setGridTemplateColumnsOverride] = React.useState<string>();

    const onColumnsPerRowChanged = React.useCallback((newColumnsPerRow: number) => {
        setGridTemplateColumnsOverride(getXrmTabGridTemplateColumns(columns, newColumnsPerRow));
    }, [columns]);

    return <FormTab onColumnsPerRowChanged={onColumnsPerRowChanged} style={{ gridTemplateColumns: gridTemplateColumnsOverride }} key={tab.id} id={tab.id} label={tab.getLabel() ?? undefined}>
        {columns.map((col, i) => <Column key={i} dataId={`column-${tab.id ?? id}-${i}`}>
            {col.getVisibleSections().map((section, i) => <Section key={section.id ?? i} section={section} />)}
        </Column>)}
    </FormTab>
}