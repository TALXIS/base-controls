import type { IGuideDefinition } from '../../guide'

export const guide: IGuideDefinition = {
    group: 'Customise',
    title: 'Theming',
    lead: 'Three colours make a whole theme, and every grid, form, menu and field follows it.',
    iconName: 'Color',
    imports: "import { App, ThemeProvider, useTheme, useThemeBuilder } from '@talxis/frontend'",
    knowledge: ['theming', 'app'],
    usedIn: ['Sales pipeline', 'New starters'],
    sections: [
        {
            title: 'One app, four brands',
            text: 'The same app for four companies: each brand is three colours for light and three for dark.',
            example: 'brands',
            demo: {
                steps: [
                    { say: 'You sell one app to four companies. This is how Woodgrove sees it…', do: 'show', target: 'text:Woodgrove projects', pause: 1600 },
                    { say: '…and this is Northwind: green, with rounder corners.', do: 'click', target: 'text:Northwind', pause: 2400 },
                    { say: 'Fabrikam likes it bold and square.', do: 'click', target: 'text:Fabrikam', pause: 2400 },
                    { say: 'Its people work at night, so its brand has a dark mode too.', do: 'click', target: '[role=switch][aria-checked=false]', pause: 2600 },
                    { say: 'Every brand has one: Contoso, in the dark.', do: 'click', target: 'text:Contoso', pause: 2800 },
                ],
            },
            suggestions: ['Add a fifth brand, Tailspin Toys, in orange', 'Start in the operating system\'s light or dark mode', 'Remember the chosen brand for the next visit'],
        },
        {
            title: 'Three colours in, a whole theme out',
            text: 'Pick an accent and a background: the library works out every shade, border and state.',
            example: 'colours',
            demo: {
                steps: [
                    { say: 'Coral is your new brand colour. Pick it…', do: 'click', target: 'button[title="Coral"]', pause: 2000 },
                    { say: '…and every shade, button and switch is worked out from it.', do: 'show', target: 'text:Send offer', pause: 1800 },
                    { say: 'A navy background makes it a dark theme, with readable text throughout.', do: 'click', target: 'button[title="Navy"]', pause: 2600 },
                    { say: 'Amber on navy? Try as many as you like: the code above is all it takes.', do: 'click', target: 'button[title="Amber"]', pause: 2800 },
                ],
            },
            suggestions: ['Let me type my own accent as a hex colour', 'Add a crimson accent', 'Show the theme\'s name for each shade'],
        },
        {
            title: 'Your own components',
            text: 'Your own components read the same theme, so they fit in without a colour of their own.',
            example: 'own-components',
            demo: {
                steps: [
                    { say: 'This card is not from the library: you wrote it, once.', do: 'show', target: 'text:Kraków opening team', pause: 1600 },
                    { say: 'The brand turns berry, and your card follows in light and in dark.', do: 'click', target: 'button[title="Berry"]', pause: 2400 },
                    { say: 'Teal too: icon, initials and bars, with no change to the card.', do: 'click', target: 'button[title="Teal"]', pause: 2600 },
                ],
            },
            suggestions: ['Add a count of people on site at the bottom of the card', 'Draw the initials in the colour of each status'],
        },
        {
            title: 'One area in another theme',
            text: 'Give one area a theme of its own, such as a red alert, and leave the rest as it is.',
            example: 'area',
            demo: {
                steps: [
                    { say: 'A shipment is stuck. The alert is red, with a button that reads on red.', do: 'show', target: 'text:SH-2041 is held in Rotterdam: customs need its papers.', pause: 2000 },
                    { say: 'Send the papers…', do: 'click', target: 'text:Send papers', pause: 1000 },
                    { say: '…the alert turns green, and the page around it keeps its own theme.', do: 'show', target: 'cell:SH-2041/status', pause: 2600 },
                ],
            },
            suggestions: ['Use a subtle tint so the banner is a pale red', 'Put the grid in a dark area of its own'],
        },
    ],
}
