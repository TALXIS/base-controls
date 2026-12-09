import { useEventEmitter, useRerender } from "@core";
import type { ICardComponents } from "@ui";
import { Section, ISectionEvents } from "./Section";
import { FormV2Ui } from "../../ui";
import { useFormV2, useProvideFormSection } from "../root";
import { useOptionalFormTab } from "../tab";
import { FormSectionContext } from "./context";
import { SectionHeader } from "./header";
import { SectionTitle } from "./title";
import { SectionBody } from "./body";
import { SectionFooter } from "./footer";

/** Props for `FormV2.Section`. */
export interface ISectionAdapterProps {
    /** Unique among the form's sections; `form.sections.get(name)` finds it. */
    name: string;
    /** Initial value; `Section.Title` shows it. */
    label?: string;
    /** Initial value; defaults to `true`. */
    visible?: boolean;
    /** Its `Header`, `Body` and `Footer`. */
    children?: React.ReactNode;
    /** Replacements for the card's slots. */
    components?: Partial<ICardComponents>;
}

const SectionAdapterRoot = (props: ISectionAdapterProps) => {
    const { name, label, visible } = props;
    const form = useFormV2();
    const tab = useOptionalFormTab();
    const section = useProvideFormSection(name, () => new Section({ name, form, tab, label, visible }));
    const { rerender } = useRerender();

    useEventEmitter<ISectionEvents>(section.events, 'onVisibleChanged', rerender);

    return <FormSectionContext.Provider value={section}>
        <FormV2Ui.Section hidden={!section.isVisible()} components={props.components}>
            {props.children}
        </FormV2Ui.Section>
    </FormSectionContext.Provider>;
};

/** A group of controls in a card, composed of `Section.Header`, `Section.Body` and `Section.Footer`. */
export const SectionAdapter = Object.assign(SectionAdapterRoot, {
    /** The header row; `Header.Start` and `Header.End` are its two sides. */
    Header: SectionHeader,
    /** The section's label. */
    Title: SectionTitle,
    /** The controls, laid out by the section's width. */
    Body: SectionBody,
    /** The bottom band; `Footer.Start` and `Footer.End` are its two sides. */
    Footer: SectionFooter,
});
