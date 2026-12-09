import { useMemo } from "react";
import { useAppTheme } from "@theme";
import { IPageSizeSwitcherComponents, PageSizeSwitcherComponents } from "./components";
import { getPageSizeSwitcherStyles } from "./styles";

/** Props for the page size switcher, as plain UI. */
export interface IPageSizeSwitcherProps {
    /** Which records the page shows, e.g. "1 - 25 of 120". */
    text: string;
    /** The size drawn as the current one. */
    pageSize: number;
    /** The sizes the menu offers. */
    pageSizes: number[];
    /** The menu's header. */
    title: string;
    /** Disables the button. */
    disabled?: boolean;
    /** Called with the size the user picked. */
    onPageSizeChange: (pageSize: number) => void;
    /** Replacements for its slots. */
    components?: Partial<IPageSizeSwitcherComponents>;
}

/** The record range of the page, opening a menu of page sizes. */
export const PageSizeSwitcher = (props: IPageSizeSwitcherProps) => {
    const components = { ...PageSizeSwitcherComponents, ...props.components };
    const appTheme = useAppTheme();
    const styles = useMemo(() => getPageSizeSwitcherStyles(appTheme), [appTheme]);
    return components.onRender({
        className: styles.datasetControlPageSizeSwitcher,
        menuClassName: styles.menu,
        text: props.text,
        groups: [{
            key: 'pageSizes',
            title: props.title,
            commands: props.pageSizes.map(pageSize => ({ key: `${pageSize}`, text: `${pageSize}`, onExecute: () => props.onPageSizeChange(pageSize) })),
        }],
        selectedKey: `${props.pageSize}`,
        disabled: props.disabled,
    });
};
