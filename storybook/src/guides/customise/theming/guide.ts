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
                steps: [
                    { say: 'Pick Forest: the ribbon, grid, tags and form turn green.', do: 'click', target: 'text:Forest', pause: 2000 },
                    { say: 'Midnight is a dark theme, made the same way.', do: 'click', target: 'text:Midnight', pause: 2200 },
                    { say: 'Open Custom accent to choose your own colour.', do: 'click', target: 'text:Custom accent', pause: 900 },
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
                steps: [
                    { say: 'Switch to Light: the ribbon, grid and tags all follow.', do: 'click', target: 'text:Light', pause: 2500 },
                    { say: 'Back to Dark: the tags stay readable on both.', do: 'click', target: 'text:Dark', pause: 2500 },
                ],
            },
            suggestions: ['Follow the operating system\'s dark mode setting', 'Make the dark theme\'s accent a brighter green'],
        },
        {
            title: 'Your own components',
            text: 'Your own components read the theme too, so one card looks at home in light and dark.',
            example: 'own-components',
            demo: {
                steps: [
                    { say: 'Your card reads its icon colour from the theme around it.', do: 'show', target: '[data-icon-name="People"]', pause: 1800 },
                    { say: 'The brand turns berry: pick it, and both cards follow.', do: 'click', target: 'button[title="Berry"]', pause: 2200 },
                    { say: 'Teal too: the same card, light and dark, without a change to its code.', do: 'click', target: 'button[title="Teal"]', pause: 2400 },
                ],
            },
            suggestions: ['Add a count of people on site at the bottom of the card', 'Draw each status as a coloured dot before the name'],
        },
        {
            title: 'One area in another theme',
            text: 'Give one area a theme of its own, such as a red alert, and leave the rest as it is.',
            example: 'area',
            demo: {
                steps: [
                    { say: 'SH-2041 is held in customs. The banner has a red theme of its own.', do: 'show', target: 'text:SH-2041 is held in Rotterdam: customs need its papers.', pause: 2000 },
                    { say: 'Send the papers: the banner turns green.', do: 'click', target: 'text:Send papers', pause: 1800 },
                    { say: 'The grid below keeps the page\'s theme throughout.', do: 'show', target: 'cell:SH-2041/status', pause: 2200 },
                ],
            },
            suggestions: ['Use a subtle tint so the banner is a pale red', 'Put the grid in a dark side panel of its own'],
        },
    ],
}
