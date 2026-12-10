import { CommandBarButton as FluentCommandBarButton } from "@fluentui/react";
import type { IHeaderButtonRenderProps } from "../components";

/** A command bar button that opens the column's menu. */
export const CommandBarButton = (props: IHeaderButtonRenderProps) => <FluentCommandBarButton
    className={props.className}
    title={props.title}
    onClick={() => props.onOpenMenu()}
    //AG Grid cancels the click that follows a touch
    onTouchEnd={() => props.onOpenMenu()}>
    {props.children}
    </FluentCommandBarButton>;
