import React from 'react'
import { Text } from '@fluentui/react'
import { Card, IUiCommand, Ribbon } from '@talxis/frontend'

type Alignment = 'left' | 'center' | 'right'

const ICONS: Record<Alignment, string> = { left: 'AlignLeft', center: 'AlignCenter', right: 'AlignRight' }

const GridExample = () => {
    const [isBold, setIsBold] = React.useState(false)
    const [isItalic, setIsItalic] = React.useState(false)
    const [alignment, setAlignment] = React.useState<Alignment>('left')

    const align = (value: Alignment, text: string): IUiCommand => ({ key: value, text, iconName: ICONS[value], checked: alignment === value, onExecute: () => setAlignment(value) })

    const commands: IUiCommand[] = [
        { key: 'bold', text: 'Bold', iconName: 'Bold', iconOnly: true, title: 'Bold', checked: isBold, onExecute: () => setIsBold(!isBold) },
        { key: 'italic', text: 'Italic', iconName: 'Italic', iconOnly: true, title: 'Italic', checked: isItalic, onExecute: () => setIsItalic(!isItalic) },
        { key: 'align', text: 'Align', iconName: ICONS[alignment], commands: [
            align('left', 'Left'),
            align('center', 'Centre'),
            align('right', 'Right'),
        ] },
    ]

    return <Card.Root>
        <Ribbon.Ui.CommandBar commands={commands} />
        <Card.Body>
            <Text block variant='xxLarge' styles={{ root: { fontWeight: isBold ? 600 : 400, fontStyle: isItalic ? 'italic' : 'normal', textAlign: alignment } }}>
                Grand opening, Saturday at nine
            </Text>
        </Card.Body>
    </Card.Root>
}
