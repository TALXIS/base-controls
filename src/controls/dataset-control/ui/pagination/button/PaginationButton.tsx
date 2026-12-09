import { CommandBarButton } from "@fluentui/react";
import type { PaginationTarget, IPaginationButtonRenderProps } from "../components";

const TARGET_ICONS: Record<PaginationTarget, string> = {
    first: 'DoubleChevronLeft',
    previous: 'Back',
    next: 'Forward',
    last: 'DoubleChevronRight',
};

/** A command bar button with the icon of the page it moves to. */
export const PaginationButton = (props: IPaginationButtonRenderProps) => <CommandBarButton
    className={props.className}
    iconProps={{ iconName: TARGET_ICONS[props.target] }}
    title={props.title}
    ariaLabel={props.title}
    disabled={props.disabled}
    onClick={() => props.onMove()} />;
