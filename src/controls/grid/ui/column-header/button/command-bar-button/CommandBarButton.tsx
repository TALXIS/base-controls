import { CommandBarButton } from "@fluentui/react";
import type { IHeaderContainerRenderProps } from "../components";

/** A command bar button that opens the column's menu. */
export const ContainerButton = (props: IHeaderContainerRenderProps) => <CommandBarButton
    className={props.className}
    title={props.title}
    onClick={() => props.onOpenMenu()}
    //AG Grid cancels the click that follows a touch
    onTouchEnd={() => props.onOpenMenu()}>
    {props.children}
    </CommandBarButton>;
