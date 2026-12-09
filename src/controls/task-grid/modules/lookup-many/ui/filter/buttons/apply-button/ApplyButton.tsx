import { PrimaryButton } from "@fluentui/react";
import type { IFilterApplyButtonRenderProps } from "../components";

/** A primary button that applies the filter. */
export const ApplyButton = (props: IFilterApplyButtonRenderProps) => <PrimaryButton text={props.text} onClick={() => props.onApply()} />;
