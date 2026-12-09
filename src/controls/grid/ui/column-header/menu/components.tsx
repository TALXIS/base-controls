import { MenuPopup } from "./popup";
import { IUiCommandGroup } from "@ui";

/** What the menu a column header opens is handed. */
export interface IHeaderMenuRenderProps {
    /** Put on the menu, which is drawn outside the header. */
    className: string;
    /** One group a section, under the section's title. */
    groups: IUiCommandGroup[];
    /** The element the menu is drawn against. */
    anchor?: HTMLElement;
    onDismiss: () => void;
}

/** The replaceable pieces of the menu a column header opens. */
export interface IHeaderMenuComponents {
    /** Defaults to `Grid.Ui.ColumnHeader.Menu.Popup`. */
    onRender: (props: IHeaderMenuRenderProps) => JSX.Element | null;
}

/** The defaults for {@link IHeaderMenuComponents}. */
export const HeaderMenuComponents: IHeaderMenuComponents = {
    onRender: props => <MenuPopup {...props} />,
};
