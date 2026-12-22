import React from 'react'
import { ITheme, mergeStyleSets, Text } from '@fluentui/react'
import { Map, useDataProviderEvents, useTheme } from '@talxis/frontend'
import { FREE } from './rooms'
import { Room } from './Room'

const getStyles = (theme: ITheme) => mergeStyleSets({
    floor: {
        padding: 12,
        borderRadius: 8,
        border: `2px solid ${theme.palette.neutralTertiary}`,
    },
    rooms: {
        position: 'relative',
        height: 320,
    },
    corridor: {
        position: 'absolute',
        top: '38%',
        height: '24%',
        width: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
    },
})

export const FloorPlan = () => {
    const rooms = useDataProviderEvents(['onNewDataLoaded', 'onRecordColumnValueChanged']).getRecords()
    const free = rooms.filter(room => Number(room.getValue('status')) === FREE).length
    const theme = useTheme()
    const styles = React.useMemo(() => getStyles(theme), [theme])

    return <div className={styles.floor}>
        <div className={styles.rooms}>
            <Map.Markers><Room /></Map.Markers>
            <div className={styles.corridor}><Text>Second floor: {free} of {rooms.length} rooms free</Text></div>
        </div>
    </div>
}
