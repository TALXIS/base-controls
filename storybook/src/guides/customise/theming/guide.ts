import type { IGuideDefinition } from '../../guide'

export const guide: IGuideDefinition = {
    group: 'Customise',
    title: 'Theming',
    lead: 'A theme is the colours and fonts every control draws in, down to the menus and panels it opens. Make one from your brand\'s accent, background and text colours, set it once around your app, and every grid, form and field follows it, in light pages and dark ones.',
    iconName: 'Color',
    imports: "import { AppThemeProvider, ThemeProvider, useTheme, useThemeBuilder } from '@talxis/base-controls'",
    knowledge: ['theming', 'setup'],
    usedIn: ['Sales pipeline', 'Launch checklist'],
    sections: [
        {
            title: 'Your brand\'s colours',
            text: '`useThemeBuilder` makes a whole theme from three colours, and `AppThemeProvider` hands it to everything inside. Pick another accent: the checkboxes, the links and the menus follow. A control takes its theme as it appears, so the example gives it `key={theme.id}` to draw it again.',
            example: 'brand',
            suggestions: ['Use a dark green brand with a cream background', 'Add a button that resets the colours to the brand\'s own'],
        },
        {
            title: 'Light and dark',
            text: 'A dark theme is made the same way, from a dark background and light text. Keep one set of colours for each and pick by what the page around it is. Switch Dark on and off.',
            example: 'dark',
            suggestions: ['Follow the operating system\'s dark mode setting', 'Make the dark theme\'s accent a brighter orange'],
        },
        {
            title: 'Your own components in the theme',
            text: '`useTheme` gives your own components the colours of the theme they are in, and `getTintColors` makes a status colour that reads on light and dark backgrounds. The same card is drawn twice here, once in each theme.',
            example: 'own-components',
            suggestions: ['Add a total of seats at the bottom of the card', 'Draw each status as a coloured dot before the name'],
        },
        {
            title: 'One area in another theme',
            text: '`ThemeProvider` gives one area its own theme and leaves the rest of the app as it is. Here a banner is tinted red with `useThemeBuilder`, and its buttons follow it.',
            example: 'area',
            suggestions: ['Make the banner green and say the store is ready to open', 'Put the grid in a dark side panel of its own'],
        },
    ],
}
