import React from 'react'
import { ChoiceGroup, DefaultButton, Dialog, DialogFooter, DialogType, Dropdown, ITheme, mergeStyleSets, PrimaryButton, Text, TextField, useTheme } from '@fluentui/react'
import { IAiMode, IAiSettings, LOCAL_MODEL_PRESETS, useAiSettings } from './aiSettings'

const getStyles = (theme: ITheme) => mergeStyleSets({
    fields: {
        display: 'flex',
        flexDirection: 'column',
        gap: 12,
    },
    note: {
        color: theme.semanticColors.bodySubtext,
    },
})

interface IAiSettingsDialogProps {
    isOpen: boolean
    onDismiss: () => void
}

/** Whether the assistant hands its prompt to the reader's own chat or asks a model on their computer. */
export const AiSettingsDialog = (props: IAiSettingsDialogProps) => {
    const theme = useTheme()
    const styles = React.useMemo(() => getStyles(theme), [theme])
    const [saved, save] = useAiSettings()
    const [draft, setDraft] = React.useState<IAiSettings>(saved)
    const preset = LOCAL_MODEL_PRESETS.find(candidate => candidate.baseUrl === draft.baseUrl) ?? LOCAL_MODEL_PRESETS[LOCAL_MODEL_PRESETS.length - 1]

    React.useEffect(() => {
        if (props.isOpen) {
            setDraft(saved)
        }
    }, [props.isOpen])

    const change = (changes: Partial<IAiSettings>) => setDraft(current => ({ ...current, ...changes }))

    const selectPreset = (key: string) => {
        const selected = LOCAL_MODEL_PRESETS.find(candidate => candidate.key === key)!
        change({ baseUrl: selected.baseUrl, model: selected.model })
    }

    const onSave = () => {
        save(draft)
        props.onDismiss()
    }

    return <Dialog
        hidden={!props.isOpen}
        onDismiss={props.onDismiss}
        minWidth={460}
        dialogContentProps={{ type: DialogType.normal, title: 'How the assistant answers' }}
        modalProps={{ isBlocking: false }}>
        <div className={styles.fields}>
            <ChoiceGroup
                selectedKey={draft.mode}
                onChange={(_event, option) => change({ mode: option!.key as IAiMode })}
                options={[
                    { key: 'handoff', text: 'The AI chat you already use' },
                    { key: 'local', text: 'A model on your computer' },
                ]} />
            {draft.mode === 'handoff'
                ? <Text className={styles.note}>
                    The assistant copies a prompt with the library's manual and your code. Paste it into Claude, ChatGPT or any other chat, then paste the reply back and the code updates. Nothing is sent from this page.
                </Text>
                : <>
                    <Text className={styles.note}>
                        Answers stream into the page from a server on your computer that speaks the OpenAI chat API. Nothing leaves your computer.
                    </Text>
                    <Dropdown label='Server' selectedKey={preset.key} options={LOCAL_MODEL_PRESETS.map(candidate => ({ key: candidate.key, text: candidate.text }))} onChange={(_event, option) => selectPreset(String(option!.key))} />
                    <TextField label='Address' value={draft.baseUrl} onChange={(_event, value) => change({ baseUrl: value ?? '' })} placeholder='http://localhost:11434/v1' />
                    <TextField label='Model' value={draft.model} onChange={(_event, value) => change({ model: value ?? '' })} />
                    <Text variant='small' className={styles.note}>
                        {preset.key === 'ollama'
                            ? <>Pull a coding model first, and start Ollama with <code>OLLAMA_ORIGINS=*</code> so this page may call it.</>
                            : 'Allow requests from this page in the server\'s CORS settings.'}
                        {' '}Your browser may ask whether this page may reach your computer. Small models make more mistakes.
                    </Text>
                </>}
        </div>
        <DialogFooter>
            <PrimaryButton text='Save' onClick={onSave} />
            <DefaultButton text='Cancel' onClick={props.onDismiss} />
        </DialogFooter>
    </Dialog>
}
