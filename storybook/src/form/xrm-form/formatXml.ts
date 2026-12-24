/** Puts each element on its own line, indented by its depth. */
export const formatXml = (xml: string) => {
    const normalized = xml
        .replace(/>\s+</g, "><")
        .replace(/</g, "~::~<")
        .split("~::~")
        .filter(Boolean)

    let depth = 0

    return normalized
        .map((part) => {
            const trimmed = part.trim()
            if (!trimmed) {
                return ""
            }

            if (trimmed.startsWith("</")) {
                depth = Math.max(depth - 1, 0)
            }

            const line = `${"  ".repeat(depth)}${trimmed}`

            if (
                trimmed.startsWith("<")
                && !trimmed.startsWith("</")
                && !trimmed.endsWith("/>")
                && !trimmed.includes("</")
                && !trimmed.startsWith("<?")
                && !trimmed.startsWith("<!")
            ) {
                depth += 1
            }

            return line
        })
        .filter(Boolean)
        .join("\n")
}
