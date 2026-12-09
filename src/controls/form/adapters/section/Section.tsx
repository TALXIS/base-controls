import { FormUi } from "../../ui";
import type { ISectionProps as IUiSectionProps } from "../../ui/section";

/** Props for `Form.Section`. */
export interface ISectionProps extends IUiSectionProps { }

/** A titled group of cells, laid out by its width. */
export const Section = (props: ISectionProps) => {
    return <FormUi.Section {...props} />;
};
