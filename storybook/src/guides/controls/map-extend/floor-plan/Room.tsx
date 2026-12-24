import React from 'react'
import { Callout, DirectionalHint, ITheme, Link, mergeStyleSets, Text } from '@fluentui/react'
import { Map, useDataProviderEvents, useMap, useMapRecord, useTheme } from '@talxis/frontend'
import { BUSY, FREE, STATUSES } from './rooms'

const getStyles = (theme: ITheme, color: string) => mergeStyleSets({
    room: {
        position: 'absolute',
        boxSizing: 'border-box',
        border: `2px solid ${color}`,
        borderRadius: 4,
        background: `${color}26`,
        color: theme.semanticColors.bodyText,
        font: 'inherit',
        cursor: 'pointer',
        ':hover': {
            background: `${color}40`,
        },
    },
})

//drawn once for each record with a position
export const Room = () => {
    useDataProviderEvents(['onRecordColumnValueChanged'])
    const room = useMapRecord()
    const { latitude, longitude } = useMap().getPoint(room)!
    const [isOpen, setIsOpen] = React.useState(false)
    const buttonRef = React.useRef<HTMLButtonElement>(null)
    const theme = useTheme()
    const status = Number(room.getValue('status'))
    const color = STATUSES.find(option => option.Value === status)!.Color
    const styles = React.useMemo(() => getStyles(theme, color), [theme, color])

    const book = () => {
        room.setValue('status', BUSY)
        room.save()
        setIsOpen(false)
    }

    return <>
        <button ref={buttonRef} type='button' className={styles.room} style={{ left: `${longitude}%`, top: `${latitude}%`, width: `${room.getValue('width')}%`, height: `${room.getValue('height')}%` }} onClick={() => setIsOpen(true)}>
            <Text block variant='mediumPlus'>{room.getFormattedValue('name')}</Text>
            <Text>{room.getFormattedValue('seats')} seats</Text>
        </button>
        {isOpen && <Callout target={buttonRef} directionalHint={DirectionalHint.topCenter} onDismiss={() => setIsOpen(false)}>
            <Map.Popup.Header statusColumnName='status' />
            <Map.Ui.Popup.Body>
                <Map.Popup.FieldList>
                    <Map.Popup.Field columnName='seats' iconName='People' />
                    <Map.Popup.Field columnName='equipment' iconName='TVMonitor' />
                </Map.Popup.FieldList>
            </Map.Ui.Popup.Body>
            <Map.Ui.Popup.Footer>
                <Map.Ui.Popup.Footer.End>
                    <Link disabled={status !== FREE} onClick={book}>Book for an hour</Link>
                </Map.Ui.Popup.Footer.End>
            </Map.Ui.Popup.Footer>
        </Callout>}
    </>
}
