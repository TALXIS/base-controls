import React from 'react'
import { Icon, ITheme, mergeStyleSets, Text, useTheme } from '@fluentui/react'

interface ILayer {
    name: string
    packageName: string
    iconName: string
    groups: { label: string, items: string[] }[]
}

const UI_LAYER: ILayer = {
    name: 'UI layer',
    packageName: '@talxis/base-controls',
    iconName: 'GridViewSmall',
    groups: [
        { label: 'Controls', items: ['Grid', 'Form', 'Task plan + Gantt', 'Map', 'Checklist', 'Ribbon', 'Fields'] },
        { label: 'Change any piece', items: ['Theme', 'Labels', 'Slots', 'Hooks', 'Modules'] },
    ],
}

const DATA_LAYER: ILayer = {
    name: 'Data layer',
    packageName: '@talxis/client-libraries',
    iconName: 'Database',
    groups: [
        { label: 'Providers', items: ['Memory', 'Dataverse FetchXML', 'Your own API'] },
        { label: 'What they hold', items: ['Records', 'Columns and data types', 'Metadata', 'Sort, filter, page', 'Saving', 'Events', 'Formatting and parsing'] },
    ],
}

const getStyles = (theme: ITheme) => mergeStyleSets({
    root: {
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'stretch',
    },
    hosts: {
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: 12,
        '@media (max-width: 640px)': {
            gridTemplateColumns: '1fr',
        },
    },
    host: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 10,
        padding: '12px 16px',
        borderRadius: 12,
        fontWeight: 600,
        border: `2px dashed ${theme.palette.neutralTertiaryAlt}`,
        color: theme.semanticColors.bodyText,
    },
    hostIcon: {
        fontSize: 20,
        color: theme.palette.themePrimary,
    },
    link: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 8,
        height: 40,
        fontSize: 12,
        fontWeight: 600,
        textTransform: 'uppercase',
        letterSpacing: 1,
        color: theme.semanticColors.bodySubtext,
    },
    layer: {
        display: 'grid',
        gridTemplateColumns: '220px 1fr',
        gap: 20,
        alignItems: 'center',
        padding: '20px 24px',
        borderRadius: 16,
        '@media (max-width: 760px)': {
            gridTemplateColumns: '1fr',
            padding: 16,
            gap: 12,
        },
    },
    uiLayer: {
        color: theme.palette.white,
        background: `linear-gradient(120deg, ${theme.palette.themeDarker}, ${theme.palette.themePrimary})`,
        boxShadow: theme.effects.elevation8,
    },
    dataLayer: {
        color: theme.palette.white,
        background: 'linear-gradient(120deg, #00363a, #038387)',
        boxShadow: theme.effects.elevation8,
    },
    identity: {
        display: 'flex',
        alignItems: 'center',
        gap: 12,
    },
    identityIcon: {
        fontSize: 28,
    },
    name: {
        display: 'block',
        fontSize: 20,
        fontWeight: 700,
        color: 'inherit',
    },
    packageName: {
        display: 'block',
        fontFamily: 'Consolas, Menlo, monospace',
        fontSize: 12,
        color: 'rgba(255, 255, 255, 0.85)',
    },
    groups: {
        display: 'flex',
        flexDirection: 'column',
        gap: 10,
    },
    group: {
        display: 'flex',
        flexWrap: 'wrap',
        alignItems: 'center',
        gap: 6,
    },
    groupLabel: {
        minWidth: 130,
        fontSize: 12,
        fontWeight: 600,
        textTransform: 'uppercase',
        letterSpacing: 0.5,
        color: 'rgba(255, 255, 255, 0.75)',
    },
    chip: {
        padding: '3px 10px',
        borderRadius: 12,
        fontSize: 13,
        color: '#ffffff',
        background: 'rgba(255, 255, 255, 0.16)',
        border: '1px solid rgba(255, 255, 255, 0.25)',
    },
})

const Arrow = (props: { label: string, className: string }) => <div className={props.className}>
    <Icon iconName='SortDown' />{props.label}<Icon iconName='SortDown' />
</div>

/** The hosts, the UI layer and the data layer, stacked. */
export const LayersDiagram = () => {
    const theme = useTheme()
    const styles = React.useMemo(() => getStyles(theme), [theme])

    const renderLayer = (layer: ILayer, className: string) => <div className={`${styles.layer} ${className}`}>
        <div className={styles.identity}>
            <Icon iconName={layer.iconName} className={styles.identityIcon} />
            <span>
                <Text className={styles.name}>{layer.name}</Text>
                <Text className={styles.packageName}>{layer.packageName}</Text>
            </span>
        </div>
        <div className={styles.groups}>
            {layer.groups.map(group => <div key={group.label} className={styles.group}>
                <span className={styles.groupLabel}>{group.label}</span>
                {group.items.map(item => <span key={item} className={styles.chip}>{item}</span>)}
            </div>)}
        </div>
    </div>

    return <div className={styles.root} role='img' aria-label='Your React app or a Power Apps PCF control hosts the UI layer, which draws the data layer'>
        <div className={styles.hosts}>
            <div className={styles.host}><Icon iconName='Code' className={styles.hostIcon} />Your React app</div>
            <div className={styles.host}><Icon iconName='PowerApps' className={styles.hostIcon} />Power Apps, as a PCF control</div>
        </div>
        <Arrow label='host' className={styles.link} />
        {renderLayer(UI_LAYER, styles.uiLayer)}
        <Arrow label='draws' className={styles.link} />
        {renderLayer(DATA_LAYER, styles.dataLayer)}
    </div>
}
