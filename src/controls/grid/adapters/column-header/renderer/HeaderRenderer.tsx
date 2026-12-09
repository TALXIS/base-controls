import { IColumnHeaderParams, HeaderRoot } from "../root/HeaderRoot";
import { HeaderContainer } from "../container/HeaderContainer";
import { IHeaderRendererComponents } from "./components";
import { HeaderContent } from "../content/HeaderContent";
import { HeaderLabel } from "../label/HeaderLabel";
import { HeaderMenu } from "../menu/HeaderMenu";
import { RequiredMarker } from "../required-marker/RequiredMarker";
import { HeaderPrefix } from "../prefix/HeaderPrefix";
import { HeaderSuffix } from "../suffix/HeaderSuffix";
import { ITheme } from "@theme";
import { HeaderThemeAdapter } from "../theme/HeaderThemeAdapter";

/** What a consumer sets through `colDef.headerComponentParams` to change a column's header. */
export interface IHeaderRendererParameters {
    /** The seed the header's theme is generated from, in place of the grid's own. */
    theme?: ITheme;
    components?: IHeaderRendererComponents;
}

export interface IHeaderRendererProps extends IColumnHeaderParams, IHeaderRendererParameters { }

/** A column's header: its name, and what the modules add to it. */
export const HeaderRenderer = (props: IHeaderRendererProps) => {
    const components = props.components ?? {};

    return <HeaderRoot {...props}>
        <HeaderThemeAdapter theme={props.theme}>
            <HeaderContainer components={components.container}>
                <HeaderPrefix components={components.prefix} />
                <HeaderContent components={components.content}>
                    <HeaderLabel components={components.label} />
                    <RequiredMarker components={components.requiredMarker} />
                </HeaderContent>
                <HeaderSuffix components={components.suffix} />
            </HeaderContainer>
            {/* outside the container: what it opens is drawn over the grid */}
            <HeaderMenu components={components.menu} />
        </HeaderThemeAdapter>
    </HeaderRoot>;
};
