import { IThemeColors } from '@talxis/base-controls'

export interface IPresetTheme {
    name: string
    colors: IThemeColors
}

export const PRESET_THEMES: IPresetTheme[] = [
    { name: 'Ocean', colors: { primary: '#0f6cbd', background: '#ffffff', text: '#242424' } },
    { name: 'Espresso', colors: { primary: '#8a5a3b', background: '#fbf7f2', text: '#2b211a' } },
    { name: 'Forest', colors: { primary: '#2f7d4f', background: '#f3f8f4', text: '#17291e' } },
    { name: 'Berry', colors: { primary: '#b4236c', background: '#fdf6fa', text: '#2d1320' } },
    { name: 'Midnight', colors: { primary: '#8b8cf8', background: '#18182b', text: '#ecebff' } },
    { name: 'Ember', colors: { primary: '#ff8a3d', background: '#1e1815', text: '#f6ebe3' } },
]

export const ACCENTS = [
    { id: 'teal', label: 'Teal', color: '#038387' },
    { id: 'cobalt', label: 'Cobalt', color: '#3a5bd9' },
    { id: 'violet', label: 'Violet', color: '#7c4dff' },
    { id: 'magenta', label: 'Magenta', color: '#c239b3' },
    { id: 'crimson', label: 'Crimson', color: '#d13438' },
    { id: 'amber', label: 'Amber', color: '#c77c02' },
    { id: 'olive', label: 'Olive', color: '#6b7d1a' },
    { id: 'slate', label: 'Slate', color: '#4f6b7a' },
]
