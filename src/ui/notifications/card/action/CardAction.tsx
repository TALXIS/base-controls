import { DefaultButton, Icon, Link, PrimaryButton } from "@fluentui/react";
import type { ICardActionRenderProps } from "../components";

/** A Fluent link, or a primary or default button. */
export const CardAction = (props: ICardActionRenderProps) => {
    if (props.appearance === 'link') {
        return <Link className={props.className} onClick={props.onExecute}>{props.iconName && <Icon iconName={props.iconName} />}{props.text}</Link>;
    }
    const Button = props.isPrimary ? PrimaryButton : DefaultButton;
    return <Button className={props.className} text={props.text} iconProps={props.iconName ? { iconName: props.iconName } : undefined} onClick={props.onExecute} />;
};
