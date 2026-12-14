import { useMemo } from "react";
import { MessageBar as FluentMessageBar, MessageBarType } from "@fluentui/react";
import { WrapCompactProvider } from "../../layout";
import type { IErrorMessageBarRenderProps } from "../components";
import { getMessageBarStyles } from "./styles";

/** A Fluent error message bar whose commands show only their icons once they do not fit beside the title. */
export const MessageBar = (props: IErrorMessageBarRenderProps) => {
    const styles = useMemo(() => getMessageBarStyles(), []);
    return <FluentMessageBar className={props.className} messageBarType={MessageBarType.error} isMultiline={false} styles={{ content: styles.content, text: styles.text, innerText: styles.innerText }}>
        <WrapCompactProvider className={styles.line}>
            {props.children}
            {props.actions}
        </WrapCompactProvider>
    </FluentMessageBar>;
};
