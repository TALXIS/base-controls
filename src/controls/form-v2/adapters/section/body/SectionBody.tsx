import { FormV2Ui } from "../../../ui";
import type { ISectionBodyProps as IUiSectionBodyProps } from "../../../ui/section/body";
import { useFormSection } from "../context";

/** Props for `FormV2.Section.Body`. */
export interface ISectionBodyProps extends IUiSectionBodyProps { }

/** The section's controls, laid out by its width. */
export const SectionBody = (props: ISectionBodyProps) => {
    //called only to throw outside a section
    useFormSection();
    return <FormV2Ui.Section.Body {...props} />;
};
