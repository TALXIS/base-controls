import type { IQuickFindRenderProps } from "../components";

/** A box that calls `onFocusLeave` once focus moves outside it. */
export const FindBox = (props: IQuickFindRenderProps) => <div
    ref={props.rootRef}
    className={props.className}
    onBlur={event => props.onFocusLeave && !event.currentTarget.contains(event.relatedTarget as Node | null) && props.onFocusLeave()}>
    {props.children}
</div>;
