import { Section as FormSection } from "../../../../adapters/section";
import { IFormXmlSection } from "../../form-xml-form";
import { Cell } from "../cell/Cell";
import { Field } from "../field";
import { useXrmSection } from "./useXrmSection";

export interface ISectionProps {
    section: IFormXmlSection;
}

export const Section = (props: ISectionProps) => {
    const section = useXrmSection(props.section);

    return <FormSection
        id={section.id ?? section.name ?? undefined}
        cellLabelPosition={section.getCellLabelPosition()}
        showLabel={section.showlabel}
        labelWidth={section.labelwidth}
        layout={{
            lg: section.getNumberOfColumns(),
        }}
        label={section.getLabel() ?? undefined}
    >
        {section.getVisibleCells().map((cell, index) => {
            const key = cell.id ?? index;
            return <Field key={key} control={cell.control} onRenderChildren={() => <Cell key={key} cell={cell} />} />
        })}
    </FormSection>;
};