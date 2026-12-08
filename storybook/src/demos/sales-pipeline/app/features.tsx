import React from 'react'
import { IGridModule, IGridProps } from '@talxis/base-controls'
import { IDataProvider, IRecord } from '@talxis/base-controls/data'
import { AT_A_GLANCE } from './atAGlance'
import { CLOSING_DEALS } from './closingDeals'
import { PIPELINE_REVIEW, useStageGrouping } from './pipelineReview'
import { READ_ONLY_LIST } from './readOnlyList'
import { SPREADSHEET } from './spreadsheet'

//turns the Features panel's switches into grid props

/** What the Features panel has switched on, with the row selection mode when rows can be selected. */
export interface IFeatureSwitches {
    rowSelection?: 'single' | 'multiple' | false
    [feature: string]: boolean | string | undefined
}

/** What is drawn around the grid. */
interface IFeatureFrameProps {
    /** Drawn beside the grid, such as panels. */
    overlays?: JSX.Element[]
    children?: JSX.Element
}

/** What a feature adds to the grid, and to what is drawn around it. */
export type IFeatureProps = Omit<Partial<IGridProps>, 'modules'> & { modules?: IGridModule[]; frame?: IFeatureFrameProps }

/** What the feature code shares. */
export interface IFeatureContext {
    switches: IFeatureSwitches
    /** The deal open in a form, if any. */
    openedDeal?: IRecord
    onOpenDeal: (deal?: IRecord) => void
}

export type IFeature = (context: IFeatureContext) => IFeatureProps

const FEATURES: { [feature: string]: IFeature } = { ...AT_A_GLANCE, ...READ_ONLY_LIST, ...SPREADSHEET, ...PIPELINE_REVIEW, ...CLOSING_DEALS }

/** The deal's name stays in view while nothing is grouped. */
const createPinnedName = (provider: IDataProvider): IGridModule => ({
    name: 'pinnedName',
    onLoad: grid => {
        grid.services.get('columns').hooks.columnDefinitions.add(columnDefs => {
            if (provider.grouping.getGroupBys().length === 0) {
                columnDefs.find(colDef => colDef.colId === 'name')!.pinned = 'left'
            }
        })
    },
})

const getBaseProps = (provider: IDataProvider): IFeatureProps => ({
    //the grid shades every other row unless told not to
    enableZebra: false,
    modules: [createPinnedName(provider)],
})

//modules and overlays add up across the features
const combine = (props: IFeatureProps, added: IFeatureProps): IFeatureProps => ({
    ...props,
    ...added,
    modules: [...props.modules ?? [], ...added.modules ?? []],
    frame: { ...props.frame, ...added.frame, overlays: [...props.frame?.overlays ?? [], ...added.frame?.overlays ?? []] },
})

export const useFeatures = (provider: IDataProvider, switches: IFeatureSwitches): IFeatureProps => {
    const [openedDeal, setOpenedDeal] = React.useState<IRecord>()
    useStageGrouping(provider, switches)
    const context: IFeatureContext = { switches, openedDeal, onOpenDeal: setOpenedDeal }
    return Object.keys(FEATURES).filter(feature => switches[feature]).map(feature => FEATURES[feature](context)).reduce(combine, getBaseProps(provider))
}

/** Draws the grid with the panels the features open. */
export const FeatureFrame = (props: IFeatureFrameProps) => <>
    {props.children}
    {props.overlays}
</>
