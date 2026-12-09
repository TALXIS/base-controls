import { IFooterStartComponents } from "../../../ui/footer/start";
import { DatasetControlRegionContext } from "../../region";
import { DatasetControlUi } from "../../../ui";

/** Props for `DatasetControl.Footer.Start`. */
export interface IFooterStartProps {
    /** The parts drawn against the left. */
    children?: React.ReactNode;
    /** Added to the region's box. */
    className?: string;
    /** Replacements for the region's slots. */
    components?: Partial<IFooterStartComponents>;
}

/** The footer's left region, such as for the record count. */
export const FooterStart = (props: IFooterStartProps) => <DatasetControlRegionContext.Provider value="start">
    <DatasetControlUi.Footer.Start {...props} />
</DatasetControlRegionContext.Provider>;
