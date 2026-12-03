import type { IDataProvider } from '@talxis/client-libraries'
import type * as ReactNS from 'react'
import type dayjsNS from 'dayjs'
import type * as Data from '../src/grid/data'
declare global {
  const provider: IDataProvider
  const React: typeof ReactNS
  namespace React { type ReactNode = ReactNS.ReactNode; type CSSProperties = ReactNS.CSSProperties; type FC<P = {}> = ReactNS.FC<P>; type ReactElement = ReactNS.ReactElement; type HTMLAttributes<T> = ReactNS.HTMLAttributes<T> }
  const dayjs: typeof dayjsNS
  const DEAL_ROWS: typeof Data.DEAL_ROWS
  const DEAL_COLUMNS: typeof Data.DEAL_COLUMNS
  const DEAL_DETAIL_COLUMNS: typeof Data.DEAL_DETAIL_COLUMNS
  const DEAL_PRIMARY_ID: typeof Data.DEAL_PRIMARY_ID
}
