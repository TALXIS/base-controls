import type { LookupManyAppearance } from "./LookupMany";
import type { IPillProps } from "./ui/pill";
import type { ISelectOptionRenderProps } from "./ui/select";
import { LookupManyUi } from "./ui";

export interface ILookupManyAppearanceComponents {
    onRenderPill: (props: IPillProps) => JSX.Element;
    onRenderOption: (props: ISelectOptionRenderProps) => JSX.Element;
}

/** How a column draws its records, by the appearance the module maps it to. */
export const getLookupManyAppearanceComponents = (appearance: LookupManyAppearance = { type: 'plain' }): ILookupManyAppearanceComponents => {
    switch (appearance.type) {
        case 'colorful': {
            return {
                onRenderPill: props => <LookupManyUi.Pill.Colorful {...props} colorPropertyName={appearance.colorPropertyName} />,
                onRenderOption: props => <LookupManyUi.Select.ColorfulOption {...props} colorPropertyName={appearance.colorPropertyName} />,
            };
        }
        case 'people': {
            return {
                onRenderPill: props => <LookupManyUi.Pill.Person {...props} imageUrlPropertyName={appearance.imageUrlPropertyName} />,
                onRenderOption: props => <LookupManyUi.Select.PersonOption {...props} imageUrlPropertyName={appearance.imageUrlPropertyName} />,
            };
        }
        case 'plain': {
            return {
                onRenderPill: props => <LookupManyUi.Pill {...props} />,
                onRenderOption: props => <LookupManyUi.Select.Option {...props} />,
            };
        }
    }
};
