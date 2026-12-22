import type { IGuideDefinition } from '../../guide'

const loadedFrame = (title: string) => `iframe[title="${title}"][style*="height"]:not([style*="height: 0px"])`

export const guide: IGuideDefinition = {
    group: 'Controls',
    title: 'Isolated frame',
    lead: 'Runs a control in a frame of its own, so the CSS of the page around it cannot reach it.',
    iconName: 'Shield',
    imports: "import { createIsolatedComponent } from '@talxis/frontend'",
    knowledge: ['isolated-frame', 'state', 'dataset-control', 'grid'],
    sections: [
        {
            title: 'The page\'s CSS stays out',
            text: 'An old portal styles every div and button. The grid on the page breaks. The framed one does not.',
            example: 'page-css',
            demo: {
                steps: [
                    { say: 'An old portal styles every div and button, and the grid on the page breaks.', do: 'show', target: 'header:stage', pause: 2000 },
                    { say: 'The same grid in an isolated frame: the portal\'s CSS cannot reach it.', do: 'show', target: loadedFrame('Deals in an isolated frame'), pause: 2200 },
                    { say: 'Turn the portal\'s CSS off, and the grid on the page looks right again.', do: 'click', target: 'button[role=switch]', pause: 2000 },
                    { say: 'Turn it back on: only the grid on the page changes.', do: 'click', target: 'button[role=switch]', pause: 2200 },
                ],
            },
            suggestions: ['Make the portal\'s CSS paint every table cell yellow', 'Add a quick find box to the page above both grids'],
        },
        {
            title: 'Page state flows in as props',
            text: 'Every prop but `frame` goes to the content, callbacks too. The page and the frame stay in step.',
            example: 'props',
            demo: {
                steps: [
                    { say: 'The frame tells the page what it shows: six deals, two of them won.', do: 'show', target: 'text:The frame shows 6 deals.', pause: 1800 },
                    { say: 'Flip Open deals only on the page. It reaches the frame as a prop.', do: 'click', target: 'button[role=switch]', pause: 1200 },
                    { say: 'The framed grid drops the two won deals.', do: 'show', target: 'iframe[title="Deals the page filters"]', pause: 1600 },
                    { say: 'Its callback tells the page, and the page says four.', do: 'show', target: 'text:The frame shows 4 deals.', pause: 2000 },
                ],
            },
            suggestions: ['Add a search box on the page that searches the framed grid', 'Show the total value of the deals in the frame on the page'],
        },
        {
            title: 'As tall as its content, or fixed',
            text: 'A frame grows and shrinks with what it draws. Give `frame` a `height`, and the content fills it.',
            example: 'size',
            demo: {
                steps: [
                    { say: 'Two frames with the same four open deals. Only the right one has a height.', do: 'show', target: 'text:Fixed at 240 px', pause: 1800 },
                    { say: 'The left frame is exactly as tall as its grid.', do: 'show', target: loadedFrame('Deals in a frame that follows its content'), pause: 1600 },
                    { say: 'Bring in the won deals as well.', do: 'click', target: 'button[role=switch]', pause: 1000 },
                    { say: 'The left frame grows to fit all eight.', do: 'show', target: 'iframe[title="Deals in a frame that follows its content"]', pause: 1800 },
                    { say: 'The right frame keeps its 240 px, and its grid scrolls inside it.', do: 'show', target: 'iframe[title="Deals in a frame of fixed height"]', pause: 2400 },
                ],
            },
            suggestions: ['Make the fixed frame 400 px tall', 'Show the deals as a checklist in the frame'],
        },
        {
            title: 'Globals the frame\'s code reads',
            text: 'A frame is a window of its own. `prepareWindow` puts the page\'s globals on it before its code runs.',
            example: 'globals',
            demo: {
                steps: [
                    { say: 'Anna is signed in, and the portal keeps her on its window.', do: 'show', target: 'text:Anna Novak', pause: 1600 },
                    { say: 'prepareWindow hands her to the frame, which lists her two deals.', do: 'show', target: loadedFrame('My deals in an isolated frame'), pause: 2000 },
                    { say: 'Ben signs in instead, so the portal loads a new frame.', do: 'click', target: 'text:Ben Carter', pause: 600 },
                    { say: 'prepareWindow hands the new frame Ben, and it lists his three deals.', do: 'show', target: loadedFrame('My deals in an isolated frame'), pause: 2400 },
                ],
            },
            suggestions: ['Put the portal\'s currency on the frame too and show it in the header', 'Add Chloé Martin as a third user'],
        },
    ],
}
