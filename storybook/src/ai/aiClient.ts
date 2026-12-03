import type { IAiSettings } from './aiSettings'

export interface IAiMessage {
    role: 'user' | 'assistant'
    content: string
}

export interface IAiRequest {
    settings: IAiSettings
    system: string[]
    messages: IAiMessage[]
    signal: AbortSignal
    onText: (textSoFar: string) => void
}

interface IChatCompletionChunk {
    choices?: { delta?: { content?: string } }[]
    error?: { message?: string }
}

const readStream = async (response: Response, onText: (textSoFar: string) => void): Promise<string> => {
    const reader = response.body!.getReader()
    const decoder = new TextDecoder()
    let buffer = ''
    let text = ''
    for (;;) {
        const { done, value } = await reader.read()
        if (done) {
            return text
        }
        buffer += decoder.decode(value, { stream: true })
        const lines = buffer.split('\n')
        buffer = lines.pop() ?? ''
        for (const line of lines) {
            const data = line.replace(/^data:\s*/, '').trim()
            if (!line.startsWith('data:') || data === '[DONE]' || !data) {
                continue
            }
            const chunk = JSON.parse(data) as IChatCompletionChunk
            if (chunk.error) {
                throw new Error(chunk.error.message ?? 'The model returned an error.')
            }
            const delta = chunk.choices?.[0]?.delta?.content
            if (delta) {
                text += delta
                onText(text)
            }
        }
    }
}

/** Streams one answer from the local model's OpenAI-compatible endpoint and resolves with its whole text. */
export const streamAiAnswer = async (request: IAiRequest): Promise<string> => {
    const { baseUrl, model } = request.settings
    try {
        const response = await fetch(`${baseUrl.replace(/\/$/, '')}/chat/completions`, {
            method: 'POST',
            signal: request.signal,
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                model,
                stream: true,
                messages: [{ role: 'system', content: request.system.join('\n\n') }, ...request.messages],
            }),
        })
        if (!response.ok || !response.body) {
            throw new Error(`The model answered ${response.status} ${response.statusText}: ${await response.text()}`)
        }
        return await readStream(response, request.onText)
    } catch (error) {
        if (request.signal.aborted) {
            throw new DOMException('Stopped', 'AbortError')
        }
        if (error instanceof TypeError) {
            throw new Error(`${baseUrl} could not be reached (${error.message}). Check that the server runs and allows requests from this page.`)
        }
        throw error
    }
}
