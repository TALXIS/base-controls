import { useMemo } from "react";
import { getClassNames, IAlignment } from "@core";
import { HeaderContentComponents, IHeaderContentComponents } from "./components";
import { getHeaderContentStyles } from "./styles";

export interface IHeaderContentProps extends React.HTMLAttributes<HTMLDivElement> {
    /** Which edge the column reads from. */
    alignment?: IAlignment;
    components?: Partial<IHeaderContentComponents>;
}

/** What a column header says it is, drawn in: wrap it around the label and what stands with it. */
export const HeaderContent = (props: IHeaderContentProps) => {
    const { alignment = 'left', className, components: _, ...divProps } = props;
    const components = { ...HeaderContentComponents, ...props.components };
    const styles = useMemo(() => getHeaderContentStyles(alignment), [alignment]);

    return components.onRender({ ...divProps, className: getClassNames([styles.content, className]) });
};
