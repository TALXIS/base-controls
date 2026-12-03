import React from 'react'

/** `handoff`: the reader carries the prompt to a chat of their own; `local`: a model on their computer answers. */
export type IAiMode = 'handoff' | 'local'

/** How the assistant gets its answers; kept only in this browser. */
export interface IAiSettings {
    mode: IAiMode
    /** The OpenAI-compatible endpoint of the local model, such as Ollama's. */
    baseUrl: string
    model: string
}

export interface ILocalModelPreset {
    key: string
    text: string
    baseUrl: string
    model: string
}

export const LOCAL_MODEL_PRESETS: ILocalModelPreset[] = [
    { key: 'ollama', text: 'Ollama', baseUrl: 'http://localhost:11434/v1', model: 'qwen2.5-coder:14b' },
    { key: 'lm-studio', text: 'LM Studio', baseUrl: 'http://localhost:1234/v1', model: 'qwen2.5-coder-14b-instruct' },
    { key: 'custom', text: 'Another local server', baseUrl: '', model: '' },
]

/** Chats the reader can paste a prompt into. */
export const HANDOFF_CHATS = [
    { text: 'Claude', href: 'https://claude.ai/new' },
    { text: 'ChatGPT', href: 'https://chatgpt.com/' },
]

const STORAGE_KEY = 'base-controls-docs:ai-settings'

const DEFAULT_SETTINGS: IAiSettings = {
    mode: 'handoff',
    baseUrl: LOCAL_MODEL_PRESETS[0].baseUrl,
    model: LOCAL_MODEL_PRESETS[0].model,
}

const read = (): IAiSettings => {
    try {
        const stored = JSON.parse(window.localStorage.getItem(STORAGE_KEY) ?? 'null')
        return stored?.mode === 'local' || stored?.mode === 'handoff' ? { ...DEFAULT_SETTINGS, ...stored } : DEFAULT_SETTINGS
    } catch {
        return DEFAULT_SETTINGS
    }
}

let current = read()
const listeners = new Set<(settings: IAiSettings) => void>()

export const setAiSettings = (settings: IAiSettings) => {
    current = settings
    try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(settings))
    } catch {
        //a private window keeps the settings for this page only
    }
    listeners.forEach(listener => listener(settings))
}

/** Whether the answers stream from a model on the reader's computer. */
export const isLocalModel = (settings: IAiSettings) => settings.mode === 'local' && !!settings.baseUrl && !!settings.model

/** The assistant's settings, shared by every panel on the page. */
export const useAiSettings = (): [IAiSettings, (settings: IAiSettings) => void] => {
    const [settings, setSettings] = React.useState(current)
    React.useEffect(() => {
        listeners.add(setSettings)
        return () => {
            listeners.delete(setSettings)
        }
    }, [])
    return [settings, setAiSettings]
}
