import { IThemeColors } from '@talxis/frontend'

export interface IBrand {
    name: string
    iconName: string
    light: IThemeColors
    dark: IThemeColors
    /** Fluent's own font when left out. */
    font?: string
    /** How round the inputs, the buttons and the grid are. */
    corners?: string
}

export const BRANDS: IBrand[] = [
    {
        name: 'Woodgrove', iconName: 'Cafe', font: 'Georgia, serif',
        light: { primary: '#8a5a3b', background: '#fbf7f2', text: '#2b211a' },
        dark: { primary: '#e0a878', background: '#1e1815', text: '#f6ebe3' },
    },
    {
        name: 'Contoso', iconName: 'Globe',
        light: { primary: '#0f6cbd', background: '#ffffff', text: '#242424' },
        dark: { primary: '#62abf5', background: '#1b1f27', text: '#f3f6fa' },
    },
    {
        name: 'Northwind', iconName: 'Flower', corners: '8px',
        light: { primary: '#1f7a4d', background: '#f3f8f4', text: '#17291e' },
        dark: { primary: '#5fd39a', background: '#10201d', text: '#e3f4ec' },
    },
    {
        name: 'Fabrikam', iconName: 'LightningBolt', font: 'Verdana, sans-serif', corners: '0px',
        light: { primary: '#b4236c', background: '#fdf6fa', text: '#2d1320' },
        dark: { primary: '#ff7ab8', background: '#1d1226', text: '#f7ebf5' },
    },
]
