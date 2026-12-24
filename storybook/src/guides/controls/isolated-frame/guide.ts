import type { IGuideDefinition } from '../../guide'

const loadedFrame = (title: string) => `iframe[title="${title}"][style*="height"]:not([style*="height: 0px"])`

export const guide: IGuideDefinition = {
    group: 'Controls',
    title: 'Isolated frame',
    lead: 'For a page whose CSS you cannot change: a frame of its own keeps your control intact.',
    iconName: 'Shield',
    imports: "import { createIsolatedComponent } from '@talxis/frontend'",
    knowledge: ['isolated-frame', 'state', 'dataset-control', 'grid'],
    sections: [
        {
            title: 'The page\'s CSS stays out',
            text: 'An old portal restyles every text and button. The framed list keeps its own look.',
            example: 'page-css',
            demo: {
                steps: [
                    { say: 'Pink Times New Roman: the old portal\'s CSS spoils the list on its page.', do: 'show', target: 'header:stage', pause: 2000 },
                    { say: 'The same list in an isolated frame looks the way you made it.', do: 'show', target: loadedFrame('Deals in an isolated frame'), pause: 2200 },
                    { say: 'Turn the portal\'s CSS off, and the list on the page recovers.', do: 'click', target: 'button[role=switch]', pause: 2000 },
                    { say: 'Turn it back on: the framed list never notices.', do: 'click', target: 'button[role=switch]', pause: 2200 },
                ],
            },
            suggestions: ['Make the portal\'s CSS paint every table cell yellow', 'Add a quick find box to the page above both grids'],
        },
        {
            title: 'The page and the frame work together',
            text: 'Pass props and callbacks as usual. The frame grows and shrinks with its content.',
            example: 'props',
            demo: {
                steps: [
                    { say: 'The list in the frame tells the page how many deals it shows.', do: 'show', target: 'text:The frame shows 6 deals.', pause: 1800 },
                    { say: 'Only the open deals, please. The switch is on the page, the list in the frame.', do: 'click', target: 'button[role=switch]', pause: 1200 },
                    { say: 'The two won deals are gone, and the frame shrinks with the list.', do: 'show', target: 'iframe[title="Deals the page filters"]', pause: 1600 },
                    { say: 'And the page knows: four deals.', do: 'show', target: 'text:The frame shows 4 deals.', pause: 2000 },
                ],
            },
            suggestions: ['Add a search box on the page that searches the framed grid', 'Show the total value of the deals in the frame on the page'],
        },
        {
            title: 'Give it the signed-in user',
            text: 'A frame is a window of its own. `prepareWindow` copies over what your code needs.',
            example: 'globals',
            demo: {
                steps: [
                    { say: 'Anna is signed in to the portal. The frame cannot see that by itself.', do: 'show', target: 'text:Anna Novak', pause: 1600 },
                    { say: 'So the page hands her over, and the frame lists her two deals.', do: 'show', target: loadedFrame('My deals in an isolated frame'), pause: 2000 },
                    { say: 'Ben signs in, and the page opens a new frame for him.', do: 'click', target: 'text:Ben Carter', pause: 600 },
                    { say: 'It lists his three deals.', do: 'show', target: loadedFrame('My deals in an isolated frame'), pause: 2400 },
                ],
            },
            suggestions: ['Put the portal\'s currency on the frame too and show it in the header', 'Add Chloé Martin as a third user'],
        },
    ],
}
