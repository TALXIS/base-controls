import { CommandBarButton } from "@fluentui/react";
import type { IListRecordRenderProps } from "../components";

/** A command bar button that picks the record. */
export const ListRecord = (props: IListRecordRenderProps) => <CommandBarButton className={props.className} style={props.style} text={props.text} iconProps={props.iconName ? { iconName: props.iconName } : undefined} onClick={() => props.onSelect()} />;
