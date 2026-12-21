import { MessageBar, MessageBarType } from "@fluentui/react";
import type { ICellErrorRenderProps } from "../components";

/** An error message bar. */
export const CellError = (props: ICellErrorRenderProps) => <MessageBar messageBarType={MessageBarType.error}>{props.message}</MessageBar>;
