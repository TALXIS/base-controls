import { IPageSizeSwitcherComponents } from "./components";
import { IMenuButtonProps, MenuButton } from "./menu-button";
import { RecordCount } from "./record-count";

/** Props for the page size switcher, as plain UI. */
export interface IPageSizeSwitcherProps extends Omit<IMenuButtonProps, 'components'> {
    /** Whether the text opens the menu; defaults to `true`. */
    canChangePageSize?: boolean;
    /** Replacements for its slots. */
    components?: IPageSizeSwitcherComponents;
}

const PageSizeSwitcherRoot = (props: IPageSizeSwitcherProps) => {
    const { canChangePageSize = true, components, ...menuButtonProps } = props;
    return canChangePageSize ? <MenuButton {...menuButtonProps} components={components?.menuButton} /> : <RecordCount text={props.text} components={components?.recordCount} />;
};

/** The record range of the page, opening a menu of page sizes when they can be changed. */
export const PageSizeSwitcher = Object.assign(PageSizeSwitcherRoot, {
    MenuButton,
    RecordCount,
});
