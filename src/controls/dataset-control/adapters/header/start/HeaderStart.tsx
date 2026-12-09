import { IHeaderStartComponents } from "../../../ui/header/start";
import { DatasetControlRegionContext } from "../../region";
import { DatasetControlUi } from "../../../ui";

/** Props for `DatasetControl.Header.Start`. */
export interface IHeaderStartProps {
    /** The parts drawn against the left. */
    children?: React.ReactNode;
    /** Added to the region's box. */
    className?: string;
    /** Replacements for the region's slots. */
    components?: Partial<IHeaderStartComponents>;
}

/** The header's left region, such as for the view switcher. */
export const HeaderStart = (props: IHeaderStartProps) => <DatasetControlRegionContext.Provider value="start">
    <DatasetControlUi.Header.Start {...props} />
</DatasetControlRegionContext.Provider>;
