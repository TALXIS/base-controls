import React from 'react'
import { DefaultButton, Icon, IconButton, Text } from '@fluentui/react'
import { useTheme } from '@talxis/base-controls'
import { getHomeStyles } from './styles'

interface IIdea {
    title: string
    iconName: string
    controls: string
    prompt: string
}

const IDEAS: IIdea[] = [
    {
        title: 'Sales pipeline',
        iconName: 'Financial',
        controls: 'DatasetControl · Grid · grouping and totals',
        prompt: 'Build a deals list with name, customer, stage, value and close date. Let me edit in place, colour each stage, and group by stage with the value summed per stage and a total row.',
    },
    {
        title: 'Project plan',
        iconName: 'Timeline',
        controls: 'TaskGrid · TaskGantt',
        prompt: 'Plan an office move as a tree of tasks with start and end dates, beside a Gantt chart where I can drag bars and link tasks.',
    },
    {
        title: 'Customer record',
        iconName: 'ContactCard',
        controls: 'Form · Panel · Ribbon',
        prompt: 'Add a customers list. Clicking a customer opens a form in a side panel with tabs for details and address, required fields, and Save in the ribbon.',
    },
    {
        title: 'Stores on a map',
        iconName: 'MapPin',
        controls: 'Map · DatasetControl',
        prompt: 'Show our stores in a list with a map view beside it, pins coloured by region, and the store\'s details when I click a pin.',
    },
    {
        title: 'Launch checklist',
        iconName: 'CheckList',
        controls: 'Checklist',
        prompt: 'Add a launch checklist I can tick off, rename and reorder, with the open items first.',
    },
    {
        title: 'Expenses by category',
        iconName: 'Money',
        controls: 'Grid · grouping and totals',
        prompt: 'Track expenses with date, category and amount. Group them by category with a subtotal per category and a grand total under the grid.',
    },
    {
        title: 'The app around it',
        iconName: 'GlobalNavButton',
        controls: 'Fluent UI · Nav · CommandBar',
        prompt: 'Turn this into an app with a header showing its name and a left navigation for Deals, Projects and Customers.',
    },
    {
        title: 'Your brand and language',
        iconName: 'Color',
        controls: 'Theming · Labels',
        prompt: 'Use our brand colour #5B5FC7 with a dark mode that follows the system, and show the whole UI in Czech.',
    },
]

const useCopy = () => {
    const [copied, setCopied] = React.useState<string>()
    const copy = async (text: string) => {
        await navigator.clipboard.writeText(text)
        setCopied(text)
        window.setTimeout(() => setCopied(undefined), 1500)
    }
    return { copied, copy }
}

export const Home = () => {
    const theme = useTheme()
    const styles = React.useMemo(() => getHomeStyles(theme), [theme])
    const { copied, copy } = useCopy()

    return <div className={styles.page}>
        <div className={styles.root}>
            <header className={styles.header}>
                <div className={styles.heading}>
                    <div className={styles.badge}><Icon iconName='Robot' /></div>
                    <h1 className={styles.title}>Your Base Controls app</h1>
                </div>
                <Text className={styles.lead}>
                    Grids, task plans, forms, maps and checklists, ready to build with. Your coding agent already knows every control: describe the app you want, and it builds it here.
                </Text>
            </header>

            <section className={styles.section} aria-label='Get started'>
                <h2 className={styles.sectionTitle}>Get started</h2>
                <ol className={styles.tile}>
                    <li className={styles.step}>
                        <span className={styles.stepNumber}>1</span>
                        <Text className={styles.stepTitle}>Open your coding agent here</Text>
                        <div className={styles.stepBody}>
                            <div className={styles.command}>
                                <code className={styles.commandText}><span className={styles.commandPrompt}>$</span>claude</code>
                                <IconButton iconProps={{ iconName: copied === 'claude' ? 'CheckMark' : 'Copy' }} title='Copy' ariaLabel='Copy the command' onClick={() => copy('claude')} />
                            </div>
                        </div>
                    </li>
                    <li className={styles.step}>
                        <span className={styles.stepNumber}>2</span>
                        <Text className={styles.stepTitle}>Describe what you need</Text>
                        <Text className={styles.stepBody}>Write it in your own words, or copy one of the ideas below.</Text>
                    </li>
                    <li className={styles.step}>
                        <span className={styles.stepNumber}>3</span>
                        <Text className={styles.stepTitle}>Watch it appear</Text>
                        <Text className={styles.stepBody}>This page reloads as the agent changes the code, and makes way for your app.</Text>
                    </li>
                </ol>
            </section>

            <section className={styles.section} aria-label='Ideas'>
                <div className={styles.sectionHead}>
                    <h2 className={styles.sectionTitle}>Ideas to start with</h2>
                    <Text className={styles.sectionLead}>Each prompt builds something real from the library's controls.</Text>
                </div>
                <ul className={styles.ideas}>
                    {IDEAS.map(idea => <li key={idea.title} className={styles.idea}>
                        <div className={styles.ideaHead}>
                            <span className={styles.iconSquare}><Icon iconName={idea.iconName} /></span>
                            <div>
                                <Text block className={styles.ideaTitle}>{idea.title}</Text>
                                <Text block className={styles.ideaControls}>{idea.controls}</Text>
                            </div>
                        </div>
                        <p className={styles.ideaPrompt}>{idea.prompt}</p>
                        <DefaultButton
                            className={styles.ideaAction}
                            iconProps={{ iconName: copied === idea.prompt ? 'CheckMark' : 'Copy' }}
                            text={copied === idea.prompt ? 'Copied' : 'Copy prompt'}
                            onClick={() => copy(idea.prompt)} />
                    </li>)}
                </ul>
            </section>
        </div>
    </div>
}
