import type { IGuideDefinition } from '../../guide'

export const guide: IGuideDefinition = {
    group: 'Customise',
    title: 'Theming',
    lead: 'Three colours make a whole theme, and every grid, form, menu and field follows it.',
    iconName: 'Color',
    imports: "import { AppThemeProvider, ThemeProvider, useTheme, useThemeBuilder } from '@talxis/base-controls'",
    knowledge: ['theming', 'setup'],
    usedIn: ['Sales pipeline', 'Launch checklist'],
    sections: [
        {
            title: 'Pick a theme',
            text: 'Pick a ready-made theme or your own accent, and the ribbon, grid, tags and form all change with it.',
            example: 'studio',
            demo: {
                highlights: [{ target: 'text:Espresso', label: 'Six ready-made themes' }, { target: 'text:Your accent', label: 'Or your own colour' }],
                steps: [
                    { say: 'Each card is a theme made from three colours.', do: 'show', target: 'text:Espresso' },
                    { say: 'Pick Forest: the ribbon, grid, tags and form turn green.', do: 'click', target: 'text:Forest', pause: 2000 },
                    { say: 'Midnight is a dark theme, made the same way.', do: 'click', target: 'text:Midnight', pause: 2200 },
                    { say: 'Open Your accent to choose your own colour.', do: 'click', target: 'text:Your accent', pause: 900 },
                    { say: 'Pick Amber: it lands on Midnight\'s dark background.', do: 'click', target: '[aria-label="Amber"]', pause: 900 },
                    { say: 'Pick Amber: it lands on Midnight\'s dark background.', do: 'press', text: 'Escape', pause: 2200 },
                ],
            },
            suggestions: ['Add a Lagoon theme with a turquoise accent', 'Remember the chosen theme for the next visit'],
        },
        {
            title: 'Light and dark',
            text: 'A dark theme is made the same way, from a dark background and light text.',
            example: 'dark',
            demo: {
                highlights: [{ target: 'text:Dark', label: 'Dark at load' }],
                steps: [
                    { say: 'The invoices start in the dark theme.', do: 'show', target: 'text:Overdue' },
                    { say: 'Switch to Light: every control follows.', do: 'click', target: 'text:Light', pause: 2200 },
                    { say: 'The status tags stay readable on both.', do: 'show', target: 'text:Overdue', pause: 1500 },
                    { say: 'And back to Dark.', do: 'click', target: 'text:Dark', pause: 2000 },
                ],
            },
            suggestions: ['Follow the operating system\'s dark mode setting', 'Make the dark theme\'s accent a brighter green'],
        },
        {
            title: 'Your own components',
            text: 'Your own components read the theme too, so one card looks at home in light and dark.',
            example: 'own-components',
            demo: {
                highlights: [{ target: 'text:Kraków opening team', label: 'Your card, your accent' }, { target: 'text:On leave', label: 'Tags tinted for each theme' }],
            },
            suggestions: ['Add a count of people on site at the bottom of the card', 'Draw each status as a coloured dot before the name'],
        },
        {
            title: 'One area in another theme',
            text: 'Give one area a theme of its own, such as a red alert, and leave the rest as it is.',
            example: 'area',
            demo: {
                highlights: [{ target: 'text:SH-2041 is held at customs in Rotterdam.', label: 'An area tinted red' }],
                steps: [
                    { say: 'Only the banner is red; its buttons follow its theme.', do: 'show', target: 'text:Release' },
                    { say: 'Release the shipment: the banner turns green.', do: 'click', target: 'text:Release', pause: 2000 },
                    { say: 'The grid keeps the page\'s theme.', do: 'show', target: 'cell:SH-2041/status', pause: 1800 },
                ],
            },
            suggestions: ['Use a subtle tint so the banner is a pale red', 'Put the grid in a dark side panel of its own'],
        },
    ],
}
