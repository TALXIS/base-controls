import { useMemo, useState } from "react";
import { HeaderItems } from "./item";
import { getClassNames } from "@core";
import { HeaderComponents, IHeaderComponents } from "./components";
import { SetIsolatedHeaderItemContext, IsolatedHeaderItemContext } from "./context";
import { getHeaderStyles } from "./styles";
import { HeaderStart } from "./start";
import { HeaderEnd } from "./end";
import { HeaderButton } from "./button";
import { HeaderItem } from "./item";

/** Props for the header, as plain UI. */
export interface IHeaderProps {
    /** The start and end regions. */
    children?: React.ReactNode;
    /** Insets the row from the edges, for a control that fills its parent. */
    isPadded?: boolean;
    /** Added to its box. */
    className?: string;
    /** Replacements for its slots. */
    components?: Partial<IHeaderComponents>;
}

const HeaderRoot = (props: IHeaderProps) => {
    const components = { ...HeaderComponents, ...props.components };
    const [isolated, setIsolated] = useState<Element>();
    const styles = useMemo(() => getHeaderStyles(!!props.isPadded), [props.isPadded]);

    return <SetIsolatedHeaderItemContext.Provider value={setIsolated}>
        <IsolatedHeaderItemContext.Provider value={isolated}>
            {components.onRender({
                className: getClassNames([styles.datasetControlHeader, props.className]),
                children: <HeaderItems>{props.children}</HeaderItems>,
            })}
        </IsolatedHeaderItemContext.Provider>
    </SetIsolatedHeaderItemContext.Provider>;
};

/** The row above the records, holding the view switcher, ribbon, quick find and other commands. */
export const Header = Object.assign(HeaderRoot, {
    /** The header's left region. */
    Start: HeaderStart,
    /** The header's right region. */
    End: HeaderEnd,
    /** A button in the header, with the `CommandButton` its slot draws. */
    Button: HeaderButton,
    /** The box around one child of a region, hidden while another part has the header. */
    Item: HeaderItem,
    /** Wraps each child in an `Item`. */
    Items: HeaderItems,
});
