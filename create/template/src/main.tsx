import ReactDOM from 'react-dom'
import { mergeStyles } from '@fluentui/react'
import { App } from '@talxis/base-controls'
import { Home } from './home'

const APP_CLASS = mergeStyles({ height: '100%', display: 'flex', flexDirection: 'column' })

ReactDOM.render(<App className={APP_CLASS}><Home /></App>, document.getElementById('root'))
