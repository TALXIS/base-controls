import { IHeaderComponents } from "../../ui/header";
import { useDatasetControl } from "../root/context";
import { DatasetControlUi } from "../../ui";
import { HeaderStart } from "./start";
import { HeaderEnd } from "./end";

/** Props for `DatasetControl.Header`. */
export interface IHeaderProps {
    /** `Header.Start` and `Header.End`. */
    children?: React.ReactNode;
    /** Added to the header's box. */
    className?: string;
    /** Replacements for the header's slots. */
    components?: Partial<IHeaderComponents>;
}

const HeaderRoot = (props: IHeaderProps) => {
    const runtime = useDatasetControl();
    return <DatasetControlUi.Header isPadded={runtime.getHeight() === '100%'} {...props} />;
};

/** The row above the records, with `Start` and `End` regions for its parts. */
export const Header = Object.assign(HeaderRoot, {
    /** The header's left region, such as for the view switcher. */
    Start: HeaderStart,
    /** The header's right region, such as for the ribbon, Edit columns and the quick find. */
    End: HeaderEnd,
});
