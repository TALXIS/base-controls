import { Icon } from "@fluentui/react";
import type { IRequiredMarkRenderProps } from "../components";

/** An asterisk while required, a plus while recommended. */
export const RequiredMark = (props: IRequiredMarkRenderProps) => props.requiredLevel === 'required'
    ? <span className={props.className}>*</span>
    : <Icon className={props.className} iconName='Add' />;
