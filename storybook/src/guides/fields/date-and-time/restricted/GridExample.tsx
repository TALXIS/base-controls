import React from 'react'
import { Stack } from '@fluentui/react'
import { Form, DateTime, usePcfContext } from '@talxis/base-controls'

const WEEKENDS = [0, 6]
const BANK_HOLIDAYS = ['2026-04-03', '2026-04-06', '2026-05-04']

const GridExample = () => {
    const context = usePcfContext()
    const [delivery, setDelivery] = React.useState<Date | null>(new Date(2026, 3, 1))
    return <Stack styles={{ root: { maxWidth: 480 } }}>
        <Form.Ui.Section label="Delivery, never at weekends or on bank holidays">
            <Form.Ui.Cell id="delivery" label="Delivery day">
                <DateTime
                    context={context}
                    parameters={{
                        value: { raw: delivery, attributes: { Format: 'DateOnly', Behavior: 2 } },
                        RestrictedDaysOfWeek: { raw: JSON.stringify(WEEKENDS) },
                        RestrictedDates: { raw: JSON.stringify(BANK_HOLIDAYS) },
                    }}
                    onNotifyOutputChanged={outputs => setDelivery(outputs.value instanceof Date ? outputs.value : null)} />
            </Form.Ui.Cell>
        </Form.Ui.Section>
    </Stack>
}
