import Editor from "@monaco-editor/react"
import { Stack, Text, mergeStyleSets } from "@fluentui/react"
import { useState } from "react"
import { baseEditorOptions, useMonacoTheme } from "../shared/monacoEditor"
import { formatXml } from "./formatXml"

interface IFormXmlEditorProps {
    value: string
    onChange: (value: string) => void
    hideLabel?: boolean
}

const styles = mergeStyleSets({
    root: {
        width: "100%",
        display: "flex",
        flexDirection: "column",
        minHeight: 520,
    },
    label: {
        marginBottom: 8,
        flexShrink: 0,
    },
    frame: {
        flex: 1,
        minHeight: 520,
        height: 520,
        overflow: "hidden",
    },
})

export const FormXmlEditor = (props: IFormXmlEditorProps) => {
    const monacoTheme = useMonacoTheme()
    const { hideLabel, onChange, value } = props
    //formatting what is being typed would move the cursor
    const [initialValue] = useState(() => formatXml(value))

    return <Stack className={styles.root}>
        {!hideLabel && (
            <Text variant="medium" className={styles.label}>
                FormXml
            </Text>
        )}
        <div className={styles.frame}>
            <Editor
                height="520px"
                defaultLanguage="xml"
                language="xml"
                defaultValue={initialValue}
                onChange={(nextValue) => onChange(nextValue ?? "")}
                options={{
                    ...baseEditorOptions,
                    formatOnPaste: true,
                    formatOnType: true,
                    padding: { top: 12, bottom: 12 },
                }}
                theme={monacoTheme}
            />
        </div>
    </Stack>
}
