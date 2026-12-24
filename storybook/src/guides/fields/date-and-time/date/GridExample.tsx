import React from 'react'
import dayjs from 'dayjs'
import { Form, DateTime, PcfContextProvider, usePcfContext } from '@talxis/frontend'

const CULTURES = [
    { name: 'Manager in London', culture: 'en-GB', lcid: 2057 },
    { name: 'Manager in New York', culture: 'en-US', lcid: 1033 },
    { name: 'Manager in Prague', culture: 'cs-CZ', lcid: 1029 },
]

interface IOpeningFieldProps {
    opening: Date | null
    onChange: (opening: Date | null) => void
}

const OpeningField = (props: IOpeningFieldProps) => {
    const context = usePcfContext()
    return <DateTime
        context={context}
        parameters={{ value: { raw: props.opening, attributes: { Format: 'DateOnly', Behavior: 2 } } }}
        onNotifyOutputChanged={outputs => props.onChange(outputs.value ?? null)} />
}

const GridExample = () => {
    const [opening, setOpening] = React.useState<Date | null>(dayjs().add(1, 'year').month(2).date(16).startOf('day').toDate())
    return <Form.Ui.Section label="Store opening" cellLabelPosition="Top">
        {CULTURES.map(culture => <Form.Ui.Cell key={culture.culture} id={culture.culture} label={culture.name}>
            <PcfContextProvider userSettings={{ lcid: culture.lcid, formatInfoCultureName: culture.culture }}>
                <OpeningField opening={opening} onChange={setOpening} />
            </PcfContextProvider>
        </Form.Ui.Cell>)}
    </Form.Ui.Section>
}
