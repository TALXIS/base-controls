import React from 'react'
import { Slider, Stack } from '@fluentui/react'
import { Card, IRibbonCommand, Ribbon } from '@talxis/frontend'

const GridExample = () => {
    const [lastChange, setLastChange] = React.useState('Signed by Fabrikam on Monday.')
    const [width, setWidth] = React.useState(760)

    const loadCommands = (): IRibbonCommand[] => [
        { id: 'edit', label: 'Edit', icon: { name: 'Edit' }, onExecute: () => setLastChange('Open for editing.') },
        { id: 'share', label: 'Share', icon: { name: 'Share' }, commands: [
            { id: 'email', label: 'By email', icon: { name: 'Mail' }, onExecute: () => setLastChange('Shared by email.') },
            { id: 'link', label: 'Copy a link', icon: { name: 'Link' }, onExecute: () => setLastChange('The link is copied.') },
        ] },
        { id: 'download', label: 'Download', icon: { name: 'Download' }, onExecute: () => setLastChange('Downloaded.') },
        { id: 'archive', label: 'Archive', icon: { name: 'Archive' }, disabled: true, tooltip: 'Only a contract that has ended can be archived', onExecute: () => setLastChange('Archived.') },
        { id: 'renew', label: 'Renew for a year', icon: { name: 'Sync' }, onExecute: () => setLastChange('Renewed for a year.') },
        { id: 'delete', label: 'Delete', icon: { name: 'Delete' }, onExecute: () => setLastChange('Deleted.') },
    ]

    return <Stack tokens={{ childrenGap: 16 }}>
        <Slider label='Width of the card' min={240} max={760} step={10} value={width} onChange={setWidth} valueFormat={value => `${value} px`} showValue styles={{ root: { maxWidth: 420 } }} />
        <Stack styles={{ root: { width, maxWidth: '100%' } }}>
            <Card.Root>
                <Card.Header>
                    <Card.Header.Start>
                        <Card.Title>Cleaning contract</Card.Title>
                    </Card.Header.Start>
                </Card.Header>
                <Ribbon.Root onLoad={loadCommands} />
                <Card.Body>{lastChange}</Card.Body>
            </Card.Root>
        </Stack>
    </Stack>
}
