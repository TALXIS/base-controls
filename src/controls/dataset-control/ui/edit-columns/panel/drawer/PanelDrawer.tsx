import { Panel } from "@ui";
import type { IColumnsPanelRenderProps } from "../components";

/** A Fluent panel that ignores Escape and stays open for clicks in a layer opened over it. */
export const PanelDrawer = (props: IColumnsPanelRenderProps) => {
    const contentRef = props.contentRef;
    //a panel or dialog opened from the editor sits in a layer of its own
    const onOuterClick = (event?: React.MouseEvent<HTMLDivElement>) => {
        const layer = (event?.target as HTMLElement | undefined)?.closest('.ms-Layer');
        if (!layer || layer.contains(contentRef.current)) {
            props.onDismiss();
        }
    };
    return <Panel
        isOpen
        headerText={props.title}
        //Escape would drop the edit without asking
        onDismiss={event => (event as KeyboardEvent | undefined)?.key === 'Escape' ? event?.preventDefault() : props.onDismiss()}
        onOuterClick={onOuterClick}
        onRenderFooterContent={() => <>{props.footer}</>}>
        {props.children}
    </Panel>;
};
