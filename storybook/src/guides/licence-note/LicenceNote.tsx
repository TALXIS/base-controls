import React from 'react'
import { NotificationMessageBar } from '@talxis/base-controls'

//what pulls in ag-grid-enterprise modules
const AG_GRID_ENTERPRISE_PATTERN = /\b(Grid\.ServerSide|createServerSideRowModelModule|createCellRangeSelectionModule|createClipboardModule|createGroupingModule|TaskGrid|TaskGantt)\b/

const MESSAGES = [{
    id: 'ag-grid-licence',
    level: 'INFO' as const,
    text: "Uses AG Grid Enterprise, which needs an <a href='https://www.ag-grid.com/license-pricing/' target='_blank' rel='noreferrer'>AG Grid licence</a>.",
}]

export interface ILicenceNoteProps {
    files: { code: string }[]
}

/** Notes the AG Grid licence when the files use AG Grid Enterprise. */
export const LicenceNote = (props: ILicenceNoteProps) => props.files.some(file => AG_GRID_ENTERPRISE_PATTERN.test(file.code))
    ? <NotificationMessageBar.Root messages={MESSAGES} />
    : null
